import type { Metadata } from "next";
import Link from "next/link";
import { Globe2 } from "lucide-react";
import AppShell from "@/components/layout/AppShell";
import WatchlistPage from "@/components/account/WatchlistPage";

export const metadata: Metadata = { title: "My Library" };

export default function Page() {
  return (
    <AppShell>
      <main className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#D9B98C]">YOUR PERSONAL CINEMA</p>
        <h1 className="mt-4 font-display text-5xl">My <em className="text-[#D9B98C]">Library.</em></h1>
        <p className="mb-10 mt-4 max-w-2xl text-[#A6A5AF]">A home for every movie and series you want to watch, are watching or have finished.</p>
        <Link href="/passport" className="mb-8 flex items-center justify-between gap-4 rounded-2xl border border-[#D9B98C]/25 bg-[#D9B98C]/5 p-5 transition-colors hover:border-[#D9B98C]/50">
          <div className="flex items-center gap-3"><Globe2 className="shrink-0 text-[#D9B98C]" size={23}/><div><p className="font-semibold text-[#F5F0E9]">Your watched titles unlock ScenePassport stamps.</p><p className="mt-1 text-xs text-[#A6A5AF]">Every destination begins with a story. See your cinematic world.</p></div></div>
          <span className="shrink-0 text-sm text-[#D9B98C]">Open passport →</span>
        </Link>
        <WatchlistPage />
      </main>
    </AppShell>
  );
}
