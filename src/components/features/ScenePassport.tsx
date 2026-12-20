"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Check, Compass, Film, Globe2, LoaderCircle, RefreshCcw, Trophy } from "lucide-react";
import { countryName, flagEmoji } from "@/lib/scene-sense";

type Stamp = { code: string; name: string; count: number; titles: { id: number; type: "movie" | "tv"; title: string }[] };
type Milestone = { title: string; target: number; current: number; description: string };
type Passport = { stamps: Stamp[]; destinations: string[]; totalWatched: number; unknownOrigin: number; limited: boolean; milestones: Milestone[] };

export default function ScenePassport() {
  const [data, setData] = useState<Passport | null>(null);
  const [loading, setLoading] = useState(true);
  const [unauthorized, setUnauthorized] = useState(false);
  const [error, setError] = useState("");
  const load = useCallback(async (signal?: AbortSignal) => {
    try {
      const response = await fetch("/api/passport", { cache: "no-store", signal });
      if (response.status === 401) { setUnauthorized(true); setData(null); return; }
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Passport is temporarily unavailable.");
      setUnauthorized(false);
      setError("");
      setData(result);
    } catch (cause) {
      if (signal?.aborted) return;
      setError(cause instanceof Error ? cause.message : "Couldn't open your passport.");
    } finally { if (!signal?.aborted) setLoading(false); }
  }, []);
  useEffect(() => {
    const controller = new AbortController();
    void Promise.resolve().then(() => load(controller.signal));
    return () => controller.abort();
  }, [load]);

  if (loading) return <div className="flex min-h-60 items-center justify-center gap-3 text-[#A6A5AF]"><LoaderCircle className="animate-spin" size={20}/> Opening your cinematic passport…</div>;
  if (unauthorized) return <div className="rounded-3xl border border-[#D9B98C]/20 bg-[#19191F] p-10 text-center">
    <BookOpen size={38} className="mx-auto text-[#D9B98C]"/>
    <h2 className="mt-5 font-display text-3xl">A passport for your stories.</h2>
    <p className="mx-auto mt-3 max-w-md text-[#A6A5AF]">Sign in to collect destinations automatically when you mark films or shows as watched in My Library.</p>
    <Link href="/login?next=%2Fpassport" className="mt-7 inline-flex rounded-xl bg-[#C4545A] px-6 py-3 font-semibold text-white">Sign in to Sceneora</Link>
  </div>;
  if (error) return <div role="alert" className="rounded-2xl border border-red-400/30 bg-red-500/10 p-6 text-red-200">{error} <button type="button" onClick={() => { setLoading(true); void load(); }} className="ml-3 underline">Retry</button></div>;
  if (!data) return null;

  const nextCountries = data.destinations.length ? data.destinations : data.stamps.slice(-4).map(s => s.code);
  return <div className="space-y-12">
    <div className="grid gap-4 sm:grid-cols-3">
      {[
        { label: "Countries explored", number: data.stamps.length, Icon: Globe2 },
        { label: "Watched titles scanned", number: data.totalWatched, Icon: Film },
        { label: "Journey milestones", number: data.milestones.filter(m => m.current >= m.target).length, Icon: Trophy },
      ].map(row => <div key={row.label} className="rounded-2xl border border-white/10 bg-[#19191F] p-6">
        <row.Icon className="mb-4 text-[#D9B98C]" size={24}/>
        <strong className="block text-3xl">{row.number}</strong><span className="mt-1 block text-sm text-[#A6A5AF]">{row.label}</span>
      </div>)}
    </div>

    <section>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C4545A]">YOUR STAMPS</p>
          <h2 className="mt-2 font-display text-3xl">Destinations <em className="text-[#D9B98C]">unlocked.</em></h2>
        </div>
        <button type="button" onClick={() => { setLoading(true); void load(); }} className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-4 py-2 text-sm hover:bg-white/10"><RefreshCcw size={15}/> Refresh passport</button>
      </div>
      {data.stamps.length ? <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {data.stamps.map(stamp => <article key={stamp.code} className="overflow-hidden rounded-2xl border border-[#D9B98C]/25 bg-[#19191F] p-6 transition-colors hover:border-[#D9B98C]/60">
          <div className="flex items-start justify-between gap-3">
            <span className="text-5xl" aria-hidden="true">{flagEmoji(stamp.code)}</span>
            <span className="rounded-full border border-[#D9B98C]/30 bg-[#D9B98C]/10 px-3 py-1 text-xs font-semibold text-[#D9B98C]">STAMPED</span>
          </div>
          <h3 className="mt-5 font-display text-2xl">{stamp.name}</h3>
          <p className="mt-1 text-sm text-[#A6A5AF]">{stamp.count} watched {stamp.count === 1 ? "title" : "titles"} associated with this country</p>
          <div className="mt-4 border-t border-white/10 pt-4">
            <p className="mb-2 text-xs uppercase tracking-[0.12em] text-[#D9B98C]">From your library</p>
            {stamp.titles.slice(0, 3).map(title => <Link key={`${title.type}-${title.id}`} href={`/${title.type}/${title.id}`} className="block truncate py-1 text-sm text-[#CFC7CE] hover:text-[#D9B98C]">{title.title}</Link>)}
          </div>
          <Link href={`/passport/explore/${stamp.code}`} className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#D9B98C] hover:underline">Explore more from {stamp.name} <ArrowRight size={14}/></Link>
        </article>)}
      </div> : <div className="rounded-3xl border border-white/10 bg-[#19191F] p-10 text-center">
        <Compass className="mx-auto text-[#D9B98C]" size={34}/>
        <h3 className="mt-4 font-display text-2xl">Your first stamp is waiting.</h3>
        <p className="mx-auto mt-3 max-w-lg text-sm leading-7 text-[#A6A5AF]">Mark a movie or TV show as <strong>Watched</strong> in My Library. Come back here to see its production countries and start collecting destinations.</p>
        <Link href="/watchlist" className="mt-6 inline-flex rounded-xl bg-[#C4545A] px-6 py-3 font-semibold text-white">Open My Library</Link>
      </div>}
    </section>

    <section>
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C4545A]">YOUR JOURNEY</p>
      <h2 className="mt-2 font-display text-3xl">Milestones and <em className="text-[#D9B98C]">memories.</em></h2>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {data.milestones.map(m => {
          const complete = m.current >= m.target;
          return <div key={m.title} className="rounded-2xl border border-white/10 bg-[#19191F] p-6">
            <span className={`inline-flex rounded-xl p-3 ${complete ? "bg-[#D9B98C]/20 text-[#D9B98C]" : "bg-white/5 text-[#A6A5AF]"}`}>{complete ? <Check/> : <Trophy/>}</span>
            <h3 className="mt-4 font-display text-xl">{m.title}</h3>
            <p className="mt-2 text-xs leading-6 text-[#A6A5AF]">{m.description}</p>
            <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full bg-[#C4545A]" style={{ width: `${100 * m.current / m.target}%` }}/></div>
            <p className="mt-2 text-right text-xs text-[#D9B98C]">{m.current}/{m.target} destinations</p>
          </div>;
        })}
      </div>
    </section>

    <section className="rounded-3xl border border-[#D9B98C]/25 bg-[radial-gradient(ellipse_at_top_right,#51303C,#19191F_60%)] p-6 sm:p-9">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#D9B98C]">NEXT DESTINATION</p>
      <h2 className="mt-2 font-display text-3xl">Go somewhere <em>new.</em></h2>
      <p className="mt-3 max-w-xl text-sm leading-7 text-[#C7BFC7]">Discover cinema from another country, then pair your destination with a mood through SceneSense. A watched title adds its country stamp automatically.</p>
      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {nextCountries.map(code => <div key={code} className="rounded-2xl border border-white/10 bg-black/25 p-5">
          <span className="text-3xl" aria-hidden="true">{flagEmoji(code)}</span>
          <h3 className="mt-3 font-semibold">{countryName(code)}</h3>
          <Link href={`/passport/explore/${code}`} className="mt-3 block text-xs text-[#D9B98C] hover:underline">Explore films →</Link>
          <Link href={`/scenesense?country=${code}`} className="mt-2 block text-xs text-[#D9B98C] hover:underline">Match my mood →</Link>
        </div>)}
      </div>
    </section>

    {(data.limited || data.unknownOrigin > 0) && <p className="text-xs leading-6 text-[#A6A5AF]">
      {data.limited ? "The first 60 recently saved watched titles are included in this version. " : ""}
      {data.unknownOrigin ? `${data.unknownOrigin} watched titles have no available country data or could not be matched.` : ""}
    </p>}
    <p className="text-xs leading-6 text-[#A6A5AF]">
      ScenePassport uses TMDB production countries for films and origin countries for television. Co-productions can earn more than one stamp. These are industry metadata, not necessarily where a story is set. Passport progress is calculated from your private Watched list.
    </p>
  </div>;
}
