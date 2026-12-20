import { Suspense } from "react";
import { Film, Tv } from "lucide-react";
import AppShell from "@/components/layout/AppShell";
import MediaGrid from "./MediaGrid";
import Pagination from "./Pagination";
import BrowseFilters from "./BrowseFilters";
import { getDiscoverMovies, getDiscoverTV, getGenres, type MediaType } from "@/lib/tmdb";
import { one, pageNumber } from "@/lib/safe";

type BrowseProps = { type: MediaType; searchParams: Promise<Record<string,string | string[] | undefined>> };
async function BrowseResults({ type, searchParams }: BrowseProps) {
  const p = await searchParams;
  const filter = { genre: one(p.genre), year: one(p.year), sort: one(p.sort), rating: one(p.rating) };
  const page = pageNumber(one(p.page));
  const [data, genres] = await Promise.all([type === "movie" ? getDiscoverMovies(page, filter) : getDiscoverTV(page, filter), getGenres(type)]);
  const path = type === "movie" ? "/movies" : "/tv";
  return <><BrowseFilters type={type} genres={genres} selected={filter}/><div className="mb-6 flex items-center justify-between text-xs text-[#A6A5AF]"><span>{data.total_results.toLocaleString("en-US")} titles</span><span>Page {data.page}</span></div><MediaGrid type={type} items={data.results}/><Pagination page={page} total={data.total_pages} path={path} params={filter}/></>;
}
function LoadingGrid(){return <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-5">{Array.from({length:15},(_,i)=><div key={i} className="aspect-2/3 animate-pulse rounded-2xl bg-[#19191F]"/>)}</div>}
export default function BrowsePage({type,searchParams}:BrowseProps) {
 const isMovie=type==="movie"; const Icon=isMovie?Film:Tv;
 return <AppShell><main className="mx-auto max-w-7xl px-6 pb-12 pt-16 lg:px-10"><div className="mb-10"><p className="mb-5 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.28em] text-[#D9B98C]"><Icon size={18}/> THE SCENEORA COLLECTION</p><h1 className="font-display text-5xl leading-tight sm:text-6xl">Explore <em className="text-[#D9B98C]">{isMovie?"Movies":"TV Shows"}.</em></h1><p className="mt-5 max-w-2xl leading-7 text-[#A6A5AF]">{isMovie?"From timeless classics to the latest releases. Find your next favorite story.":"Discover brilliant television, from captivating limited series to shows you can revisit forever."}</p></div><Suspense fallback={<LoadingGrid/>}><BrowseResults type={type} searchParams={searchParams}/></Suspense></main></AppShell>;
}
