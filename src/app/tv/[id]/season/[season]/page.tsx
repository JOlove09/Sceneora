import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import AppShell from "@/components/layout/AppShell";
import { getTVDetails, getSeasonDetails } from "@/lib/tmdb";
import { idFromParam } from "@/lib/safe";
import EpisodeGuide from "@/components/account/EpisodeGuide";
type Props={params:Promise<{id:string;season:string}>};
async function Content({params}:Props){const p=await params;const id=idFromParam(p.id),season=Number(p.season);if(!id||!/^\d+$/.test(p.season)||!Number.isSafeInteger(season))notFound();const [show,data]=await Promise.all([getTVDetails(id),getSeasonDetails(id,season)]);if(!show||!data)notFound();return <main className="mx-auto max-w-7xl px-6 py-16 lg:px-10"><Link href={`/tv/${id}`} className="inline-flex items-center gap-2 text-sm text-[#D9B98C]"><ArrowLeft size={18}/> Back to {show.name}</Link><p className="mt-10 text-xs uppercase tracking-[0.3em] text-[#C4545A]">EPISODE GUIDE</p><h1 className="mt-4 font-display text-5xl">{show.name} <span className="text-[#D9B98C]">· {data.name}</span></h1><p className="mt-5 max-w-3xl leading-7 text-[#A6A5AF]">{data.overview||`Explore all ${data.episodes.length} episodes.`}</p><div className="mt-12"><EpisodeGuide tv={id} season={season} episodes={data.episodes}/></div></main>}
export default function SeasonPage({params}:Props){return <AppShell><Suspense fallback={<p className="p-20 text-center text-[#A6A5AF]">Loading episodes…</p>}><Content params={params}/></Suspense></AppShell>}
