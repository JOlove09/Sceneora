"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Brain, Clock3, Heart, LoaderCircle, MapPin, Sparkles, Star, WandSparkles } from "lucide-react";
import { imageUrl } from "@/lib/media";
import {
  SCENE_COUNTRIES, SENSE_MOODS,
  type SceneDuration, type SceneIntensity, type SceneMood,
} from "@/lib/scene-sense";
import type { TMDBMovie } from "@/lib/tmdb";

type Pick = TMDBMovie & { runtime: number | null; why: string };
const durations: { value: SceneDuration; label: string }[] = [
  { value: "90", label: "90 minutes" }, { value: "120", label: "2 hours" },
  { value: "180", label: "3 hours" }, { value: "any", label: "Any length" }
];
const intensities: { value: SceneIntensity; label: string; description: string }[] = [
  { value: "gentle", label: "Gentle", description: "No horror or thrillers" },
  { value: "balanced", label: "Balanced", description: "Some surprises" },
  { value: "intense", label: "Intense", description: "Bring the tension" },
];
const icons = { comfort: Heart, thrill: Sparkles, emotional: Heart, wonder: WandSparkles, laugh: Sparkles, mystery: Brain };

export default function SceneSenseExplorer({ initialCountry = "" }: { initialCountry?: string }) {
  const [mood, setMood] = useState<SceneMood>("comfort");
  const [duration, setDuration] = useState<SceneDuration>("120");
  const [intensity, setIntensity] = useState<SceneIntensity>("balanced");
  const [country, setCountry] = useState(initialCountry);
  const [items, setItems] = useState<Pick[] | null>(null);
  const [personalized, setPersonalized] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function discover() {
    if (busy) return;
    setBusy(true); setItems(null); setError("");
    const query = new URLSearchParams({ mood, duration, intensity });
    if (country) query.set("country", country);
    try {
      const response = await fetch(`/api/scene-sense?${query.toString()}`, { cache: "no-store" });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Discovery is temporarily unavailable.");
      setItems(data.items || []);
      setPersonalized(Boolean(data.personalized));
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Couldn't fetch recommendations.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-10">
      <div className="rounded-3xl border border-[#D9B98C]/20 bg-[#19191F] p-5 shadow-2xl shadow-black/10 sm:p-8">
        <div className="mb-8 flex items-start gap-3">
          <span className="rounded-xl bg-[#C4545A]/15 p-3 text-[#D9B98C]"><Sparkles size={22}/></span>
          <div>
            <h2 className="font-display text-3xl">Start with a <em className="text-[#D9B98C]">feeling.</em></h2>
            <p className="mt-2 text-sm leading-6 text-[#A6A5AF]">Choose a mood and a few preferences. SceneSense finds real films that fit your night.</p>
          </div>
        </div>

        <fieldset>
          <legend className="mb-4 text-sm font-semibold uppercase tracking-[0.13em] text-[#D9B98C]">01 / Your mood</legend>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {SENSE_MOODS.map(option => {
              const Icon = icons[option.id];
              const selected = mood === option.id;
              return <button key={option.id} type="button" aria-pressed={selected} onClick={() => setMood(option.id)}
                className={`flex min-h-25 items-center gap-3 rounded-2xl border p-4 text-left transition-all hover:-translate-y-0.5 ${selected ? "border-[#D9B98C] bg-[#D9B98C]/10" : "border-white/10 bg-[#101015] hover:border-white/30"}`}>
                <Icon size={22} className={selected ? "text-[#D9B98C]" : "text-[#C4545A]"}/>
                <span><strong className="block text-sm">{option.label}</strong><span className="mt-1 block text-xs text-[#A6A5AF]">{option.subline}</span></span>
              </button>;
            })}
          </div>
        </fieldset>

        <div className="mt-9 grid gap-9 md:grid-cols-2">
          <fieldset>
            <legend className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.13em] text-[#D9B98C]"><Clock3 size={16}/> 02 / Your time</legend>
            <div className="flex flex-wrap gap-2">
              {durations.map(option => <button type="button" key={option.value} aria-pressed={duration === option.value} onClick={() => setDuration(option.value)}
                className={`rounded-xl border px-4 py-3 text-xs font-semibold transition-colors ${duration === option.value ? "border-[#C4545A] bg-[#C4545A] text-white" : "border-white/15 bg-[#101015] text-[#D1CBD2] hover:border-white/40"}`}>
                {option.label}
              </button>)}
            </div>
          </fieldset>
          <fieldset>
            <legend className="mb-4 text-sm font-semibold uppercase tracking-[0.13em] text-[#D9B98C]">03 / Your intensity</legend>
            <div className="flex flex-wrap gap-2">
              {intensities.map(option => <button type="button" key={option.value} title={option.description} aria-pressed={intensity === option.value} onClick={() => setIntensity(option.value)}
                className={`rounded-xl border px-4 py-3 text-xs font-semibold transition-colors ${intensity === option.value ? "border-[#C4545A] bg-[#C4545A] text-white" : "border-white/15 bg-[#101015] text-[#D1CBD2] hover:border-white/40"}`}>
                {option.label}
              </button>)}
            </div>
          </fieldset>
        </div>

        <div className="mt-9 max-w-sm">
          <label htmlFor="sense-country" className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.13em] text-[#D9B98C]"><MapPin size={16}/> 04 / Cinema destination <span className="normal-case tracking-normal text-[#A6A5AF]">(optional)</span></label>
          <select id="sense-country" value={country} onChange={event => setCountry(event.target.value)}
            className="w-full rounded-xl border border-white/15 bg-[#101015] px-4 py-3 text-sm text-white focus:border-[#D9B98C] focus:outline-none">
            <option value="">Anywhere in the world</option>
            {SCENE_COUNTRIES.map(option => <option key={option.code} value={option.code}>{option.name}</option>)}
          </select>
          <Link href="/passport" className="mt-2 inline-block text-xs text-[#D9B98C] hover:underline">Explore your ScenePassport →</Link>
        </div>

        <div className="mt-9 border-t border-white/10 pt-7">
          <button type="button" disabled={busy} onClick={() => void discover()}
            className="inline-flex items-center gap-3 rounded-xl bg-[#C4545A] px-7 py-4 font-semibold text-white transition-colors hover:bg-[#D7656B] disabled:cursor-not-allowed disabled:opacity-60">
            {busy ? <LoaderCircle className="animate-spin" size={19}/> : <WandSparkles size={19}/>}
            {busy ? "Discovering your films…" : "Find my next film"} <ArrowRight size={18}/>
          </button>
          <p className="mt-3 max-w-2xl text-xs leading-6 text-[#A6A5AF]">
            Discovery is based on TMDB genres, runtimes and audience ratings. Mood and intensity are suggestions, not guaranteed content or suitability labels.
          </p>
        </div>
      </div>

      {error && <div role="alert" className="rounded-2xl border border-red-400/30 bg-red-500/10 p-5 text-sm text-red-200">{error}</div>}

      {items && <section aria-live="polite" className="space-y-5">
        <div>
          <p className="text-xs font-semibold tracking-[0.2em] text-[#D9B98C]">YOUR SCENESENSE EDIT</p>
          <h2 className="mt-3 font-display text-4xl">A story for <em className="text-[#D9B98C]">tonight.</em></h2>
          <p className="mt-3 text-sm text-[#A6A5AF]">
            {personalized ? "Your watched films helped refine these picks; we left out films you've marked as watched." : "Curated from your choices. Sign in and mark films as watched to personalise future picks."}
          </p>
        </div>
        {items.length ? <div className="grid gap-4 sm:grid-cols-2">
          {items.map(item => <Link key={item.id} href={`/movie/${item.id}`} className="group flex gap-4 rounded-2xl border border-white/10 bg-[#19191F] p-4 transition-colors hover:border-[#D9B98C]/40">
            <div className="relative aspect-2/3 w-25 shrink-0 overflow-hidden rounded-xl bg-[#24242B] sm:w-30">
              {item.poster_path ? <Image src={imageUrl(item.poster_path)!} alt={`${item.title} poster`} fill sizes="120px" className="object-cover transition-transform group-hover:scale-105"/> : <span className="flex h-full items-center justify-center text-xs text-[#A6A5AF]">No poster</span>}
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="line-clamp-2 font-semibold group-hover:text-[#D9B98C]">{item.title}</h3>
              <p className="mt-2 flex flex-wrap items-center gap-2 text-xs text-[#A6A5AF]"><Star size={13} className="fill-[#D9B98C] text-[#D9B98C]"/> {item.vote_average.toFixed(1)} / 10 · {item.runtime ?? "?"} min</p>
              <p className="mt-3 line-clamp-3 text-xs leading-6 text-[#CFBDC7]">{item.why}</p>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#D9B98C]">View details <ArrowRight size={14}/></span>
            </div>
          </Link>)}
        </div> : <p className="rounded-2xl border border-white/10 bg-[#19191F] p-8 text-[#A6A5AF]">
          No reliable matches for this combination. Try “Any length”, “Balanced” intensity, or “Anywhere in the world”.
        </p>}
      </section>}
    </div>
  );
}
