import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { UserRound, ArrowUpRight } from "lucide-react";
import AppShell from "@/components/layout/AppShell";
import SearchForm from "@/components/search/SearchForm";
import MediaCard from "@/components/ui/MediaCard";
import Pagination from "@/components/ui/Pagination";
import { searchCatalog, type MediaType } from "@/lib/tmdb";
import { imageUrl } from "@/lib/media";
import { one, pageNumber } from "@/lib/safe";
export const metadata: Metadata = { title:"Search", description:"Search films, television and people." };
type Props={searchParams:Promise<Record<string,string|string[]|undefined>>};
async function SearchResults({searchParams}:Props){
 const s=await searchParams; const q=one(s.q).trim().slice(0,100), type=one(s.type); const kind=(new Set(["multi","movie","tv","person"]).has(type)?type:"multi") as "multi"|"movie"|"tv"|"person"; const page=pageNumber(one(s.page));
 if(!q) return <p className="py-20 text-center text-[#A6A5AF]">Start typing to find your next obsession.</p>;
 const data=await searchCatalog(q,page,kind);
 return <><p className="mb-7 text-sm text-[#A6A5AF]">{data.total_results.toLocaleString("en-US")} results for <span className="text-[#F5F0E9]">“{q}”</span></p>{data.results.length?<div className="grid grid-cols-2 gap-x-4 gap-y-9 sm:grid-cols-3 lg:grid-cols-5">{data.results.map(item=>item.media_type==="person" ? <Link key={`person-${item.id}`} href={`/person/${item.id}`} className="group block"><div className="relative aspect-2/3 overflow-hidden rounded-2xl border border-white/10 bg-[#19191F]">{item.profile_path?<Image src={imageUrl(item.profile_path)||""} alt={item.name} fill sizes="20vw" className="object-cover transition-transform group-hover:scale-105"/>:<div className="flex h-full items-center justify-center"><UserRound size={42} className="text-[#A6A5AF]"/></div>}</div><p className="mt-3 font-semibold group-hover:text-[#D9B98C]">{item.name}</p><span className="text-xs text-[#A6A5AF]">Person <ArrowUpRight size={12} className="inline"/></span></Link>:<MediaCard key={`${item.media_type||kind}-${item.id}`} item={item} type={(item.media_type==="tv"||kind==="tv"?"tv":"movie") as MediaType}/>)}</div>:<div className="py-24 text-center text-[#A6A5AF]">No results. Try a different title or person&apos;s name.</div>}<Pagination page={page} total={data.total_pages} path="/search" params={{q,type:kind}}/></>;
}
export default function SearchPage({searchParams}:Props){return <AppShell><main className="mx-auto max-w-7xl px-6 py-16 lg:px-10"><p className="text-xs font-bold uppercase tracking-[0.3em] text-[#C4545A]">EXPLORE THE UNIVERSE</p><h1 className="mt-4 font-display text-5xl sm:text-6xl">Find your <em className="text-[#D9B98C]">next favorite.</em></h1><Suspense fallback={<div className="mt-9 h-16 rounded-xl bg-[#19191F]"/>}><SearchForm/></Suspense><div className="mt-12"><Suspense fallback={<div className="py-20 text-center text-[#A6A5AF]">Searching the catalogue…</div>}><SearchResults searchParams={searchParams}/></Suspense></div></main></AppShell>}
