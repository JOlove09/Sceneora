import { currentUser } from "@/lib/auth/session";
import { dbRequest } from "@/lib/auth/supabase";
import { fetchTMDB } from "@/lib/tmdb";
import { countryName } from "@/lib/scene-sense";

type WatchedItem = { media_type: "movie" | "tv"; media_id: number; title: string };
type Country = { iso_3166_1: string; name: string };
type FilmMetadata = { production_countries?: Country[] };
type TVMetadata = { origin_country?: string[] };
type Stamp = { code: string; name: string; titles: { id: number; type: "movie" | "tv"; title: string }[]; count: number };

export async function GET() {
  const session = await currentUser();
  if (!session) return Response.json({ error: "Sign in to open your ScenePassport." }, { status: 401 });
  try {
    // The passport is computed directly from existing watched library entries.
    // No duplicate records, new database tables, or service-role permissions are required.
    const watched = await dbRequest(
      `library_items?select=media_type,media_id,title&user_id=eq.${session.user.id}&status=eq.watched&order=created_at.desc&limit=60`,
      { token: session.token }
    ) as WatchedItem[];
    const results: { item: WatchedItem; countries: string[] }[] = [];
    let unavailable = 0;
    for (let offset = 0; offset < watched.length; offset += 5) {
      const batch = watched.slice(offset, offset + 5);
      const data = await Promise.all(batch.map(async item => {
        try {
          if (item.media_type === "movie") {
            const details = await fetchTMDB<FilmMetadata>(`/movie/${item.media_id}`);
            return { item, countries: (details?.production_countries || []).map(c => c.iso_3166_1) };
          }
          const details = await fetchTMDB<TVMetadata>(`/tv/${item.media_id}`);
          return { item, countries: details?.origin_country || [] };
        } catch {
          return { item, countries: [] as string[] };
        }
      }));
      data.forEach(entry => {
        const countries = [...new Set(entry.countries.filter(code => /^[A-Z]{2}$/.test(code)))];
        if (!countries.length) unavailable++;
        results.push({ ...entry, countries });
      });
    }
    const stamps = new Map<string, Stamp>();
    results.forEach(({ item, countries }) => countries.forEach(code => {
      const stamp = stamps.get(code) ?? { code, name: countryName(code), titles: [], count: 0 };
      stamp.count++;
      stamp.titles.push({ id: item.media_id, type: item.media_type, title: item.title });
      stamps.set(code, stamp);
    }));
    const countries = [...stamps.values()].sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
    const seenCountries = new Set(countries.map(c => c.code));
    const destinations = ["JP", "KR", "IN", "FR", "IT", "ES", "US", "GB", "BR", "DE", "MX", "TR"]
      .filter(code => !seenCountries.has(code)).slice(0, 4);
    return Response.json({
      stamps: countries,
      destinations,
      totalWatched: watched.length,
      unknownOrigin: unavailable,
      limited: watched.length === 60,
      milestones: [
        { title: "First Frame", target: 1, current: Math.min(countries.length, 1), description: "Explore your first cinematic destination." },
        { title: "Border Crosser", target: 3, current: Math.min(countries.length, 3), description: "Watch titles from three countries." },
        { title: "Global Explorer", target: 10, current: Math.min(countries.length, 10), description: "Explore ten cinematic destinations." },
      ],
    }, { headers: { "Cache-Control": "private, no-store" } });
  } catch {
    return Response.json({ error: "Could not load your ScenePassport. Please try again." }, { status: 502 });
  }
}
