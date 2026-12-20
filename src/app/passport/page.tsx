import type { Metadata } from "next";
import AppShell from "@/components/layout/AppShell";
import ScenePassport from "@/components/features/ScenePassport";
export const metadata: Metadata = {
  title: "ScenePassport — Your world of cinema",
  description: "Collect cinematic destinations and explore world cinema through your watched films and TV shows.",
};
export default function Page() {
  return <AppShell>
    <main className="mx-auto max-w-7xl px-6 py-14 lg:px-10">
      <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#C4545A]">SCENEORA ORIGINAL / SCENEPASSPORT</p>
      <h1 className="mt-5 font-display text-5xl sm:text-6xl">One passport. <em className="text-[#D9B98C]">A world of stories.</em></h1>
      <p className="mb-10 mt-6 max-w-3xl leading-8 text-[#A6A5AF]">Every country has stories worth discovering. Your ScenePassport grows automatically when you mark films and TV shows as watched in your personal library.</p>
      <ScenePassport/>
    </main>
  </AppShell>;
}
