import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Compass, Sparkles } from "lucide-react";
import { notFound } from "next/navigation";
import AppShell from "@/components/layout/AppShell";
import MediaGrid from "@/components/ui/MediaGrid";
import { countryName, flagEmoji } from "@/lib/scene-sense";
import { fetchTMDB, type TMDBMovie, type TMDBPage } from "@/lib/tmdb";

type Props = { params: Promise<{ code: string }> };
export const metadata: Metadata = { title: "Explore world cinema | ScenePassport" };

async function CountryCinema({ params }: Props) {
  const { code: rawCode } = await params;
  const code = rawCode.toUpperCase();
  if (!/^[A-Z]{2}$/.test(code)) notFound();

  const result = await fetchTMDB<TMDBPage<TMDBMovie>>("/discover/movie", {
    with_origin_country: code,
    sort_by: "popularity.desc",
    "vote_count.gte": 20,
    "primary_release_date.lte": new Date().toISOString().slice(0, 10),
    include_adult: "false",
    page: 1,
  });
  return <main className="mx-auto max-w-7xl px-6 py-14 lg:px-10">
    <Link href="/passport" className="inline-flex items-center gap-2 text-sm text-[#D9B98C] hover:underline"><ArrowLeft size={16}/> Back to ScenePassport</Link>
    <p className="mt-9 text-xs font-bold uppercase tracking-[0.25em] text-[#C4545A]">PASSPORT DESTINATION</p>
    <div className="mt-4 flex items-center gap-4">
      <span className="text-5xl" aria-hidden="true">{flagEmoji(code)}</span>
      <h1 className="font-display text-5xl">{countryName(code)} <em className="text-[#D9B98C]">on screen.</em></h1>
    </div>
    <p className="mt-5 max-w-2xl leading-7 text-[#A6A5AF]">Explore films associated with this production country. Mark a film as watched to add its country stamp to your passport.</p>
    <div className="mt-7 flex flex-wrap gap-3">
      <Link href={`/scenesense?country=${code}`} className="inline-flex items-center gap-2 rounded-xl bg-[#C4545A] px-5 py-3 text-sm font-semibold text-white"><Sparkles size={16}/> Match this country to my mood</Link>
      <Link href="/movies" className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-5 py-3 text-sm"><Compass size={16}/> Browse all movies</Link>
    </div>
    <section className="mt-12">
      <h2 className="mb-7 font-display text-3xl">Your next <em className="text-[#D9B98C]">discovery.</em></h2>
      {result?.results.length ? <MediaGrid type="movie" items={result.results}/> :
        <div className="rounded-2xl border border-white/10 bg-[#19191F] p-9 text-[#A6A5AF]">No films found for this destination right now. Try another country.</div>}
      <p className="mt-8 text-xs text-[#A6A5AF]">Country matches reflect TMDB production metadata, not necessarily the setting, language or nationality of the cast.</p>
    </section>
  </main>;
}

export default function Page({ params }: Props) {
  return <AppShell>
    <Suspense fallback={<main className="mx-auto max-w-7xl px-6 py-20 text-[#A6A5AF]">Finding your next cinematic destination…</main>}>
      <CountryCinema params={params}/>
    </Suspense>
  </AppShell>;
}
