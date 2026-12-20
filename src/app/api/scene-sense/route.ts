import { currentUser } from "@/lib/auth/session";
import { dbRequest } from "@/lib/auth/supabase";
import { fetchTMDB, getMovieDetails, type TMDBMovie, type TMDBPage } from "@/lib/tmdb";
import {
  SENSE_MOODS, isDuration, isIntensity, isMood, validCountry,
  type SceneDuration
} from "@/lib/scene-sense";

type LibraryEntry = { media_type: "movie" | "tv"; media_id: number; status: string };
type SenseItem = TMDBMovie & { runtime: number | null; why: string };
const mins: Record<SceneDuration, number | undefined> = { "90": 90, "120": 120, "180": 180, any: undefined };

export async function GET(request: Request) {
  const url = new URL(request.url);
  const mood = url.searchParams.get("mood");
  const duration = url.searchParams.get("duration") ?? "120";
  const intensity = url.searchParams.get("intensity") ?? "balanced";
  const country = url.searchParams.get("country");

  if (!isMood(mood) || !isDuration(duration) || !isIntensity(intensity)
    || !validCountry(country) || url.searchParams.toString().length > 250) {
    return Response.json({ error: "Choose a valid mood and discovery preference." }, { status: 400 });
  }
  const profile = SENSE_MOODS.find(m => m.id === mood)!;
  const runtimeMax = mins[duration];
  try {
    // The first visit works for guests. Signed-in members additionally get watched
    // titles removed and a modest boost for their previously watched genres.
    let history: LibraryEntry[] = [];
    const session = await currentUser();
    if (session) {
      history = await dbRequest(`library_items?select=media_type,media_id,status&user_id=eq.${session.user.id}&limit=200`, { token: session.token }) as LibraryEntry[];
    }
    const watched = new Set(history.filter(x => x.status === "watched" && x.media_type === "movie").map(x => x.media_id));
    const watchlist = new Set(history.filter(x => x.status === "watchlist" && x.media_type === "movie").map(x => x.media_id));
    const recentWatched = history.filter(x => x.status === "watched" && x.media_type === "movie").slice(0, 4);
    const tasteGenres = new Map<number, number>();
    await Promise.all(recentWatched.map(async item => {
      try {
        const data = await getMovieDetails(item.media_id);
        data?.genres.forEach(g => tasteGenres.set(g.id, (tasteGenres.get(g.id) || 0) + 1));
      } catch { /* Taste boost is optional; discovery remains available. */ }
    }));

    const common = {
      with_genres: profile.genres.join("|"),
      "vote_count.gte": 50,
      "primary_release_date.lte": new Date().toISOString().slice(0, 10),
      include_adult: "false",
      ...(runtimeMax ? { "with_runtime.lte": runtimeMax } : {}),
      ...(country ? { with_origin_country: country } : {}),
      ...(intensity === "gentle" ? { without_genres: "27,53" } : {}),
    };
    const [popular, acclaimed] = await Promise.all([
      fetchTMDB<TMDBPage<TMDBMovie>>("/discover/movie", { ...common, sort_by: "popularity.desc", page: 1 }),
      fetchTMDB<TMDBPage<TMDBMovie>>("/discover/movie", { ...common, sort_by: "vote_average.desc", "vote_count.gte": 130, page: 1 }),
    ]);
    const unique = new Map<number, TMDBMovie>();
    [...(popular?.results ?? []), ...(acclaimed?.results ?? [])].forEach(item => {
      if (item.id > 0 && !watched.has(item.id)) unique.set(item.id, item);
    });
    const ranked = [...unique.values()].map(item => {
      const genres = item.genre_ids ?? [];
      const hits = genres.filter(g => profile.genres.includes(g)).length;
      const taste = genres.reduce((n, g) => n + (tasteGenres.get(g) || 0), 0);
      const quality = Math.min(10, item.vote_average || 0);
      const score = hits * 4 + taste * 0.7 + quality * 0.9
        + Math.log10(Math.max(1, item.vote_count ?? 1)) * 0.6
        + (watchlist.has(item.id) ? 2.2 : 0)
        + (intensity === "intense" && genres.includes(53) ? 1.5 : 0);
      return { item, score, taste, hits };
    }).sort((a, b) => b.score - a.score);

    // Confirm actual runtimes instead of guessing from genre metadata.
    const candidates = ranked.slice(0, 15);
    const results: SenseItem[] = [];
    for (let offset = 0; offset < candidates.length && results.length < 8; offset += 5) {
      const group = candidates.slice(offset, offset + 5);
      const details = await Promise.all(group.map(async r => {
        try { return await getMovieDetails(r.item.id); }
        catch { return null; }
      }));
      details.forEach((detail, index) => {
        const candidate = group[index];
        if (!detail || !detail.poster_path || results.length >= 8) return;
        if (runtimeMax && (detail.runtime === null || detail.runtime <= 0 || detail.runtime > runtimeMax)) return;
        const matched = detail.genres.filter(g => profile.genres.includes(g.id)).slice(0, 2).map(g => g.name.toLowerCase());
        const why = candidate.taste > 0
          ? `Matches your viewing history and interest in ${matched.join(" and ") || profile.theme}.`
          : `Selected for its ${matched.join(" and ") || profile.theme} themes and audience response.`;
        results.push({ ...detail, genre_ids: candidate.item.genre_ids, why });
      });
    }
    return Response.json(
      { items: results, personalized: recentWatched.length > 0, excludedWatched: watched.size, mood: profile.label },
      { headers: { "Cache-Control": "private, no-store" } }
    );
  } catch (error) {
    return Response.json(
      { error: error instanceof Error ? "Couldn't load SceneSense picks. Please try again." : "Discovery is unavailable." },
      { status: 502 }
    );
  }
}
