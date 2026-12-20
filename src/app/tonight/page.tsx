import { Suspense } from "react";
import type { Metadata } from "next";
import AppShell from "@/components/layout/AppShell";
import TonightsPick from "@/components/home/TonightsPick";
import { getTrendingMovies } from "@/lib/tmdb";
export const metadata:Metadata={title:"Tonight's Pick",description:"Can't decide? Let Sceneora choose a movie from what's trending."};
async function Pick(){return <TonightsPick movies={await getTrendingMovies()}/>}
export default function Page(){return <AppShell><main className="mx-auto max-w-7xl px-6 py-16 lg:px-10"><p className="text-xs uppercase tracking-[0.3em] text-[#C4545A]">DECISION FATIGUE, GONE</p><h1 className="mt-4 font-display text-5xl">Something great <em className="text-[#D9B98C]">tonight.</em></h1><p className="mb-10 mt-5 text-[#A6A5AF]">One moment, one movie. Find a new favorite from the trending selection.</p><Suspense fallback={<div className="h-96 animate-pulse rounded-3xl bg-[#19191F]"/>}><Pick/></Suspense></main></AppShell>}
