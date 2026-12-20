"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  BookmarkPlus,
  CheckCheck,
  CirclePlay,
  Film,
  LoaderCircle,
  Search,
  Trash2,
  Tv,
} from "lucide-react";
import { imageUrl } from "@/lib/media";

type WatchStatus = "watchlist" | "watching" | "watched";
type StatusFilter = "all" | WatchStatus;
type TypeFilter = "all" | "movie" | "tv";
type LibraryItem = {
  id: string;
  media_id: number;
  media_type: "movie" | "tv";
  title: string;
  poster_path: string | null;
  status: WatchStatus;
  release_year: string | null;
  vote_average: number | null;
};

const statuses = [
  { value: "all", label: "All Titles" },
  { value: "watchlist", label: "Want to Watch" },
  { value: "watching", label: "Watching" },
  { value: "watched", label: "Watched" },
] as const;

const statusLabels: Record<WatchStatus, string> = {
  watchlist: "Want to Watch",
  watching: "Watching",
  watched: "Watched",
};

export default function WatchlistPage() {
  const [items, setItems] = useState<LibraryItem[]>([]);
  const [filter, setFilter] = useState<StatusFilter>("all");
  const [typeFilter, setTypeFilter] = useState<TypeFilter>("all");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [signedIn, setSignedIn] = useState(true);
  const [error, setError] = useState("");
  const [pendingId, setPendingId] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/library", { cache: "no-store" })
      .then(async (response) => {
        if (response.status === 401) return { unauthorized: true, items: [] };
        const result = await response.json();
        if (!response.ok) throw new Error(result.error || "Couldn't load your library.");
        return { unauthorized: false, items: result.items as LibraryItem[] };
      })
      .then((result) => {
        if (!active) return;
        setSignedIn(!result.unauthorized);
        setItems(result.items ?? []);
      })
      .catch((err) => {
        if (active) setError(err instanceof Error ? err.message : "Couldn't load your library.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => { active = false; };
  }, []);

  const counts = useMemo(() => ({
    all: items.length,
    watchlist: items.filter((x) => x.status === "watchlist").length,
    watching: items.filter((x) => x.status === "watching").length,
    watched: items.filter((x) => x.status === "watched").length,
  }), [items]);

  const visible = useMemo(() => items.filter((item) =>
    (filter === "all" || item.status === filter) &&
    (typeFilter === "all" || item.media_type === typeFilter) &&
    item.title.toLocaleLowerCase().includes(search.trim().toLocaleLowerCase())
  ), [items, filter, typeFilter, search]);

  async function changeStatus(item: LibraryItem, next: WatchStatus | null) {
    if (pendingId) return;
    setError("");
    setPendingId(item.id);
    try {
      const response = await fetch("/api/library", {
        method: next === null ? "DELETE" : "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(next === null
          ? { type: item.media_type, id: item.media_id }
          : { id: item.id, status: next }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Couldn't update this title.");
      if (next === null) {
        setItems((current) => current.filter((x) => x.id !== item.id));
      } else {
        if (!result.item?.id) throw new Error("The server didn't confirm the change.");
        setItems((current) => current.map((x) => x.id === item.id ? { ...x, status: next } : x));
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Couldn't update this title.");
    } finally {
      setPendingId(null);
    }
  }

  if (loading) return (
    <div className="flex items-center justify-center gap-3 py-28 text-[#A6A5AF]">
      <LoaderCircle size={22} className="animate-spin" /> Loading your personal library…
    </div>
  );

  if (!signedIn) return (
    <div className="rounded-3xl border border-white/10 bg-[#19191F] px-6 py-16 text-center sm:p-16">
      <BookmarkPlus size={40} className="mx-auto text-[#D9B98C]" />
      <h2 className="mt-5 font-display text-3xl">Your cinema, your stories.</h2>
      <p className="mx-auto mt-3 max-w-md text-[#A6A5AF]">Sign in to save, track and revisit movies and TV shows in your private library.</p>
      <Link href="/login?next=%2Fwatchlist" className="mt-7 inline-block rounded-xl bg-[#C4545A] px-6 py-3 font-semibold text-white hover:bg-[#D7656B]">Sign in</Link>
    </div>
  );

  return (
    <div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {([
          { status: "all", title: "All titles", count: counts.all, Icon: Film },
          { status: "watchlist", title: "Want to Watch", count: counts.watchlist, Icon: BookmarkPlus },
          { status: "watching", title: "Watching", count: counts.watching, Icon: CirclePlay },
          { status: "watched", title: "Watched", count: counts.watched, Icon: CheckCheck },
        ] as const).map(({ status, title, count, Icon }) => (
          <button
            type="button"
            key={status}
            onClick={() => setFilter(status)}
            aria-pressed={filter === status}
            className={`flex items-center gap-4 rounded-2xl border p-5 text-left transition-colors ${filter === status ? "border-[#D9B98C]/50 bg-[#D9B98C]/10" : "border-white/10 bg-[#19191F] hover:border-white/25"}`}
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#C4545A]/15 text-[#D9B98C]"><Icon size={21} /></span>
            <span><span className="block text-2xl font-bold tabular-nums">{count}</span><span className="block text-xs text-[#A6A5AF]">{title}</span></span>
          </button>
        ))}
      </div>

      <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2" aria-label="Filter by watch status">
          {statuses.map(({ value, label }) => (
            <button key={value} type="button" onClick={() => setFilter(value)} aria-pressed={filter === value}
              className={`rounded-full px-4 py-2.5 text-xs font-semibold transition-colors sm:text-sm ${filter === value ? "bg-[#C4545A] text-white" : "border border-white/15 text-[#A6A5AF] hover:text-white"}`}>{label}</button>
          ))}
        </div>
        <label className="flex items-center gap-2 text-sm text-[#A6A5AF]">
          Show
          <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value as TypeFilter)} className="rounded-lg border border-white/15 bg-[#19191F] px-3 py-2 text-white">
            <option value="all">Movies & TV</option><option value="movie">Movies only</option><option value="tv">TV shows only</option>
          </select>
        </label>
      </div>

      <label className="relative mt-5 block max-w-md">
        <Search size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#A6A5AF]" />
        <span className="sr-only">Search titles in your library</span>
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Find a title in your library…" className="w-full rounded-xl border border-white/15 bg-[#19191F] py-3 pl-11 pr-4 text-sm text-white placeholder:text-[#A6A5AF] focus:border-[#D9B98C] focus:outline-none" />
      </label>
      {error && <p role="alert" className="mt-5 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-200">{error}</p>}

      {visible.length ? (
        <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {visible.map((item) => (
            <article key={item.id} className="flex min-w-0 gap-4 rounded-2xl border border-white/10 bg-[#19191F] p-4 transition-colors hover:border-[#D9B98C]/30">
              <Link href={`/${item.media_type}/${item.media_id}`} aria-label={`View ${item.title}`} className="relative aspect-2/3 w-24 shrink-0 overflow-hidden rounded-xl bg-[#26262E]">
                {item.poster_path ? (
                  <Image src={imageUrl(item.poster_path)!} alt={`${item.title} poster`} fill sizes="96px" className="object-cover" />
                ) : <span className="flex h-full items-center justify-center p-2 text-center text-xs text-[#A6A5AF]">No poster</span>}
              </Link>
              <div className="flex min-w-0 flex-1 flex-col">
                <Link href={`/${item.media_type}/${item.media_id}`} className="line-clamp-2 text-sm font-semibold text-[#F5F0E9] hover:text-[#D9B98C]">{item.title}</Link>
                <p className="mt-1 flex items-center gap-1 text-xs text-[#A6A5AF]">{item.media_type === "tv" ? <Tv size={13} /> : <Film size={13} />}{item.release_year || "TBA"} · {item.media_type === "tv" ? "TV show" : "Movie"}</p>
                <span className="mt-3 self-start rounded-full bg-[#D9B98C]/10 px-2.5 py-1 text-[11px] font-medium text-[#D9B98C]">{statusLabels[item.status]}</span>
                <label className="mt-3 text-xs text-[#A6A5AF]">
                  Change status
                  <select
                    value={item.status}
                    disabled={pendingId !== null}
                    onChange={(event) => void changeStatus(item, event.target.value as WatchStatus)}
                    className="mt-1 w-full rounded-lg border border-white/15 bg-[#0B0B0F] px-2 py-2 text-sm text-white disabled:opacity-50"
                  >
                    <option value="watchlist">Want to Watch</option>
                    <option value="watching">Watching</option>
                    <option value="watched">Watched</option>
                  </select>
                </label>
                <button type="button" disabled={pendingId !== null} onClick={() => void changeStatus(item, null)} className="mt-3 flex items-center gap-1 self-start text-xs text-red-300 hover:text-red-200 disabled:opacity-50">
                  {pendingId === item.id ? <LoaderCircle size={14} className="animate-spin" /> : <Trash2 size={14} />} Remove
                </button>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="mt-8 rounded-2xl border border-white/10 bg-[#19191F] px-6 py-14 text-center">
          <BookmarkPlus size={32} className="mx-auto text-[#D9B98C]" />
          <h2 className="mt-4 font-display text-2xl">No titles here yet.</h2>
          <p className="mt-2 text-sm text-[#A6A5AF]">Try a different filter, or find your next favourite.</p>
          <Link href="/discover" className="mt-6 inline-flex rounded-xl bg-[#C4545A] px-5 py-3 text-sm font-semibold text-white hover:bg-[#D7656B]">Explore movies & TV</Link>
        </div>
      )}
    </div>
  );
}
