import type { Genre, MediaType } from "@/lib/tmdb";
export default function BrowseFilters({ type, genres, selected }: { type: MediaType; genres: Genre[]; selected: Record<string, string> }) {
  const inputClass = "w-full rounded-xl border border-white/15 bg-[#19191F] px-3 py-3 text-sm text-[#F5F0E9] outline-none focus:border-[#D9B98C]";
  return <form action={`/${type === "movie" ? "movies" : "tv"}`} className="mb-10 grid gap-3 rounded-2xl border border-white/10 bg-white/3 p-4 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1.5fr_1fr_auto] lg:items-end" aria-label="Filter titles">
    <label className="block text-xs text-[#A6A5AF]">Genre<select name="genre" defaultValue={selected.genre || ""} className={`mt-2 ${inputClass}`}><option value="">All genres</option>{genres.map(g => <option key={g.id} value={g.id}>{g.name}</option>)}</select></label>
    <label className="block text-xs text-[#A6A5AF]">Year<input name="year" type="number" min="1900" max="2100" defaultValue={selected.year || ""} placeholder="Any year" className={`mt-2 ${inputClass}`}/></label>
    <label className="block text-xs text-[#A6A5AF]">Sort by<select name="sort" defaultValue={selected.sort || "popularity.desc"} className={`mt-2 ${inputClass}`}><option value="popularity.desc">Most popular</option><option value="vote_average.desc">Top rated</option><option value={type === "movie" ? "primary_release_date.desc" : "first_air_date.desc"}>Newest first</option>{type === "movie" && <option value="revenue.desc">Highest grossing</option>}</select></label>
    <label className="block text-xs text-[#A6A5AF]">Min rating<select name="rating" defaultValue={selected.rating || ""} className={`mt-2 ${inputClass}`}><option value="">Any rating</option><option value="6">6+</option><option value="7">7+</option><option value="8">8+</option><option value="9">9+</option></select></label>
    <button type="submit" className="rounded-xl bg-[#C4545A] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#D7656B]">Apply filters</button>
  </form>;
}
