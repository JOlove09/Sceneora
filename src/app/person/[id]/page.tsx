import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import AppShell from "@/components/layout/AppShell";
import MediaCard from "@/components/ui/MediaCard";
import { getPersonDetails, type MediaType } from "@/lib/tmdb";
import { idFromParam } from "@/lib/safe";
import { imageUrl } from "@/lib/media";
type Props={params:Promise<{id:string}>};
async function Content({params}:Props){const {id}=await params;const n=idFromParam(id);if(!n)notFound();const person=await getPersonDetails(n);if(!person)notFound();const credits=Array.from(new Map((person.combined_credits?.cast||[]).filter(item=>item.media_type==="movie"||item.media_type==="tv").sort((a,b)=>(b.popularity||0)-(a.popularity||0)).map(item=>[`${item.media_type}-${item.id}`,item])).values()).slice(0,20);return <main className="mx-auto max-w-7xl px-6 py-16 lg:px-10"><Link href="/search?type=person" className="text-sm text-[#D9B98C]">← Back to search</Link><div className="mt-10 grid gap-10 md:grid-cols-[260px_1fr]"><div className="relative aspect-3/4 max-w-[270px] overflow-hidden rounded-2xl bg-[#19191F]">{person.profile_path?<Image src={imageUrl(person.profile_path,"w500")!} alt={person.name} fill sizes="270px" className="object-cover"/>:<div className="flex h-full items-center justify-center">No photo</div>}</div><div><p className="text-xs uppercase tracking-[0.25em] text-[#D9B98C]">{person.known_for_department||"Film & television"}</p><h1 className="mt-3 font-display text-5xl">{person.name}</h1><p className="mt-4 text-sm text-[#A6A5AF]">{[person.birthday,person.place_of_birth].filter(Boolean).join(" · ")}</p><h2 className="mt-9 font-display text-2xl">Biography</h2><p className="mt-4 whitespace-pre-line leading-8 text-[#A6A5AF]">{person.biography||"Biography not currently available."}</p></div></div><section className="mt-18"><h2 className="mb-9 font-display text-4xl">Known for</h2><div className="grid grid-cols-2 gap-x-4 gap-y-9 sm:grid-cols-3 lg:grid-cols-5">{credits.map(item=><MediaCard key={`${item.media_type}-${item.id}`} item={item} type={item.media_type as MediaType}/>)}</div></section></main>}
export default function PersonPage({params}:Props){return <AppShell><Suspense fallback={<p className="p-20 text-center">Loading person…</p>}><Content params={params}/></Suspense></AppShell>}
