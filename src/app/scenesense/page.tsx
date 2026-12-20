import { Suspense } from "react";
import type { Metadata } from "next";
import AppShell from "@/components/layout/AppShell";
import SceneSenseExplorer from "@/components/features/SceneSenseExplorer";

export const metadata: Metadata = {
  title: "SceneSense — Find films by feeling",
  description: "Discover real films by mood, runtime, intensity and cinematic destination."
};

type Props = { searchParams: Promise<{ country?: string | string[] }> };
async function Explorer({ searchParams }: Props) {
  const params = await searchParams;
  const incoming = Array.isArray(params.country) ? params.country[0] : params.country;
  const initialCountry = incoming && /^[A-Z]{2}$/.test(incoming) ? incoming : "";
  return <SceneSenseExplorer initialCountry={initialCountry}/>;
}
export default function Page({ searchParams }: Props) {
  return <AppShell>
    <main className="mx-auto max-w-7xl px-6 py-14 lg:px-10">
      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C4545A]">SCENEORA ORIGINAL / SCENESENSE</p>
      <h1 className="mt-5 font-display text-5xl sm:text-6xl">Don&apos;t search by genre. <em className="text-[#D9B98C]">Start with you.</em></h1>
      <p className="my-8 max-w-2xl text-base leading-8 text-[#A6A5AF]">Tell us what you feel like watching. We&apos;ll find films shaped around your mood, time and the stories you already love.</p>
      <Suspense fallback={<div className="rounded-3xl bg-[#19191F] p-10 text-[#A6A5AF]">Preparing your SceneSense studio…</div>}>
        <Explorer searchParams={searchParams}/>
      </Suspense>
    </main>
  </AppShell>;
}
