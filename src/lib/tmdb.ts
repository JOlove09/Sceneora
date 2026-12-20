import "server-only";

const TMDB_BASE = "https://api.themoviedb.org/3";
export type MediaType = "movie" | "tv";
export type CatalogItem = {
  id: number; title?: string; name?: string; overview: string;
  poster_path: string | null; backdrop_path: string | null;
  release_date?: string; first_air_date?: string;
  vote_average: number; vote_count?: number; popularity?: number;
  genre_ids?: number[]; media_type?: MediaType | "person";
};
export interface TMDBMovie extends CatalogItem { title: string; release_date: string; }
export interface TMDBTV extends CatalogItem { name: string; first_air_date: string; }
export interface TMDBPage<T> { page: number; results: T[]; total_pages: number; total_results: number; }
export interface Genre { id: number; name: string; }
export interface Video { key: string; site: string; type: string; official: boolean; name: string; }
export interface Credit { id: number; name: string; character?: string; job?: string; profile_path: string | null; known_for_department?: string; }
export interface Provider { provider_id: number; provider_name: string; logo_path: string | null; }
export interface MovieDetails extends TMDBMovie {
  tagline: string; runtime: number | null; status: string; genres: Genre[];
  credits?: { cast: Credit[]; crew: Credit[] };
  videos?: { results: Video[] };
  recommendations?: TMDBPage<TMDBMovie>;
  "watch/providers"?: { results: Record<string, { link: string; flatrate?: Provider[]; rent?: Provider[]; buy?: Provider[] }> };
}
export interface Season { id: number; name: string; season_number: number; episode_count: number; air_date: string | null; overview: string; poster_path: string | null; }
export interface Episode { id: number; name: string; episode_number: number; overview: string; air_date: string | null; runtime: number | null; still_path: string | null; vote_average: number; }
export interface SeasonDetails extends Season { episodes: Episode[]; }
export interface TVDetails extends TMDBTV {
  tagline: string; genres: Genre[]; number_of_seasons: number; number_of_episodes: number;
  seasons: Season[]; episode_run_time: number[]; status: string;
  credits?: { cast: Credit[]; crew: Credit[] }; videos?: { results: Video[] };
  recommendations?: TMDBPage<TMDBTV>;
  "watch/providers"?: { results: Record<string, { link: string; flatrate?: Provider[]; rent?: Provider[]; buy?: Provider[] }> };
}
export interface Person { id: number; name: string; biography: string; birthday: string | null; place_of_birth: string | null; profile_path: string | null; known_for_department: string; combined_credits?: { cast: (CatalogItem & { media_type: MediaType; character?: string })[] }; }
export interface SearchPerson { id: number; name: string; profile_path: string | null; known_for_department?: string; media_type: "person"; }
export type SearchItem = (CatalogItem & { media_type: MediaType }) | SearchPerson;

function queryString(query: Record<string, string | number | undefined> = {}) {
  const params = new URLSearchParams();
  Object.entries(query).forEach(([k, v]) => { if (v !== undefined && String(v).trim()) params.set(k, String(v)); });
  if (!params.has("language")) params.set("language", "en-US");
  return params.toString();
}
export async function fetchTMDB<T>(path: string, query: Record<string, string | number | undefined> = {}): Promise<T | null> {
  const token = process.env.TMDB_READ_ACCESS_TOKEN;
  if (!token) throw new Error("TMDB_READ_ACCESS_TOKEN is missing. Add it to .env.local and restart the server.");
  const url = `${TMDB_BASE}${path}?${queryString(query)}`;
  const res = await fetch(url, {
    headers: { Authorization: `Bearer ${token}`, accept: "application/json" },
    next: { revalidate: 1800 },
  });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`TMDB request failed (${res.status})`);
  return res.json() as Promise<T>;
}
const numberPage = (p: number) => Math.min(500, Math.max(1, Number.isFinite(p) ? Math.floor(p) : 1));
const validId = (id: number) => Number.isSafeInteger(id) && id > 0;
export const tmdbImage = (path: string | null | undefined, size: "w185" | "w342" | "w500" | "w780" | "w1280" | "original" = "w500") => path && path.startsWith("/") ? `https://image.tmdb.org/t/p/${size}${path}` : null;
export const itemTitle = (item: CatalogItem) => item.title ?? item.name ?? "Untitled";
export const itemYear = (item: CatalogItem) => (item.release_date ?? item.first_air_date ?? "").slice(0, 4) || "TBA";

export async function getTrendingMovies() { return (await fetchTMDB<TMDBPage<TMDBMovie>>("/trending/movie/week"))?.results ?? []; }
export async function getTrendingTV() { return (await fetchTMDB<TMDBPage<TMDBTV>>("/trending/tv/week"))?.results ?? []; }
export async function getMovieDetails(id: number) { return validId(id) ? fetchTMDB<MovieDetails>(`/movie/${id}`, { append_to_response: "videos,credits,recommendations,watch/providers" }) : null; }
export async function getTVDetails(id: number) { return validId(id) ? fetchTMDB<TVDetails>(`/tv/${id}`, { append_to_response: "videos,credits,recommendations,watch/providers" }) : null; }
export async function getSeasonDetails(id: number, season: number) { return validId(id) && Number.isInteger(season) && season >= 0 ? fetchTMDB<SeasonDetails>(`/tv/${id}/season/${season}`) : null; }
export async function getPersonDetails(id: number) { return validId(id) ? fetchTMDB<Person>(`/person/${id}`, { append_to_response: "combined_credits" }) : null; }
export async function getDiscoverMovies(page = 1, filters: { genre?: string; year?: string; sort?: string; rating?: string } = {}) {
  const allowedSort = new Set(["popularity.desc", "vote_average.desc", "primary_release_date.desc", "revenue.desc"]);
  return (await fetchTMDB<TMDBPage<TMDBMovie>>("/discover/movie", {
    page: numberPage(page), include_adult: "false", sort_by: allowedSort.has(filters.sort ?? "") ? filters.sort : "popularity.desc",
    with_genres: /^\d{1,5}$/.test(filters.genre ?? "") ? filters.genre : undefined,
    primary_release_year: /^\d{4}$/.test(filters.year ?? "") ? filters.year : undefined,
    "vote_average.gte": /^\d(?:\.\d)?$/.test(filters.rating ?? "") ? filters.rating : undefined,
    "vote_count.gte": filters.sort === "vote_average.desc" ? 100 : undefined,
  })) ?? { page: 1, results: [], total_pages: 0, total_results: 0 };
}
export async function getDiscoverTV(page = 1, filters: { genre?: string; year?: string; sort?: string; rating?: string } = {}) {
  const allowedSort = new Set(["popularity.desc", "vote_average.desc", "first_air_date.desc"]);
  return (await fetchTMDB<TMDBPage<TMDBTV>>("/discover/tv", {
    page: numberPage(page), include_adult: "false", sort_by: allowedSort.has(filters.sort ?? "") ? filters.sort : "popularity.desc",
    with_genres: /^\d{1,5}$/.test(filters.genre ?? "") ? filters.genre : undefined,
    first_air_date_year: /^\d{4}$/.test(filters.year ?? "") ? filters.year : undefined,
    "vote_average.gte": /^\d(?:\.\d)?$/.test(filters.rating ?? "") ? filters.rating : undefined,
    "vote_count.gte": filters.sort === "vote_average.desc" ? 100 : undefined,
  })) ?? { page: 1, results: [], total_pages: 0, total_results: 0 };
}
export async function getGenres(type: MediaType) { return (await fetchTMDB<{ genres: Genre[] }>(`/genre/${type}/list`))?.genres ?? []; }
export async function searchCatalog(term: string, page = 1, kind: "multi" | "movie" | "tv" | "person" = "multi") {
  if (!term.trim()) return { page: 1, results: [] as SearchItem[], total_pages: 0, total_results: 0 };
  const data = await fetchTMDB<TMDBPage<SearchItem>>(`/search/${kind}`, { query: term.slice(0, 100), page: numberPage(page), include_adult: "false" });
  if (data && kind !== "multi") data.results = data.results.map(item => ({ ...item, media_type: kind } as SearchItem));
  return data ?? { page: 1, results: [], total_pages: 0, total_results: 0 };
}
export async function getRecommendations(type: MediaType, id: number) {
  return validId(id) ? (await fetchTMDB<TMDBPage<CatalogItem>>(`/${type}/${id}/recommendations`))?.results ?? [] : [];
}
