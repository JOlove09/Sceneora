"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  BookmarkPlus,
  Check,
  CheckCheck,
  ChevronDown,
  CirclePlay,
  LoaderCircle,
  Trash2,
} from "lucide-react";
import type { CatalogItem, MediaType } from "@/lib/tmdb";
import { displayTitle, displayYear } from "@/lib/media";

type WatchStatus = "watchlist" | "watching" | "watched";
type SavedItem = { id: string; status: WatchStatus };

const options = [
  { status: "watchlist", label: "Want to Watch", description: "Save for later", Icon: BookmarkPlus },
  { status: "watching", label: "Watching", description: "I'm watching this", Icon: CirclePlay },
  { status: "watched", label: "Watched", description: "I've finished it", Icon: CheckCheck },
] as const;

export default function WatchlistButton({
  type,
  item,
}: {
  type: MediaType;
  item: CatalogItem;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [saved, setSaved] = useState<SavedItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [open, setOpen] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    fetch(`/api/library?type=${type}&id=${item.id}`, { cache: "no-store" })
      .then(async (res) => {
        if (res.status === 401) return null;
        if (!res.ok) throw new Error("Couldn't check your library.");
        const data = await res.json();
        return (data.items?.[0] as SavedItem | undefined) ?? null;
      })
      .then((value) => {
        if (active) setSaved(value);
      })
      .catch(() => {
        if (active) setError("Couldn't check your library. You can retry below.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [type, item.id]);

  function redirectToLogin() {
    router.push(`/login?next=${encodeURIComponent(pathname)}`);
  }

  async function setStatus(status: WatchStatus | null) {
    if (saving) return;
    setError("");
    setSaving(true);
    try {
      const method = status === null ? "DELETE" : saved ? "PATCH" : "POST";
      const body = status === null
        ? { type, id: item.id }
        : saved
          ? { id: saved.id, status }
          : {
              type,
              id: item.id,
              status,
              title: displayTitle(item),
              poster_path: item.poster_path,
              year: displayYear(item),
              rating: item.vote_average,
            };
      const res = await fetch("/api/library", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (res.status === 401) {
        redirectToLogin();
        return;
      }
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Couldn't update your library.");
      if (status === null) {
        setSaved(null);
      } else {
        if (!data.item?.id) throw new Error("The server didn't confirm the update. Please reload.");
        setSaved({ id: data.item.id, status });
      }
      setOpen(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Couldn't update your library.");
    } finally {
      setSaving(false);
    }
  }

  const selected = options.find((option) => option.status === saved?.status);
  const SelectedIcon = selected?.Icon ?? BookmarkPlus;

  return (
    <div className="w-full max-w-sm">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={`library-choices-${type}-${item.id}`}
        disabled={loading || saving}
        onClick={() => setOpen((previous) => !previous)}
        className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-[#D9B98C]/40 bg-[#D9B98C]/10 px-5 py-3 text-sm font-semibold text-[#F5F0E9] transition-colors hover:bg-[#D9B98C]/20 disabled:cursor-wait disabled:opacity-60 sm:w-auto"
      >
        {loading || saving ? <LoaderCircle size={17} className="animate-spin" /> : <SelectedIcon size={18} className="text-[#D9B98C]" />}
        {loading ? "Checking library…" : selected ? selected.label : "Add to My Library"}
        <ChevronDown size={16} className={`ml-1 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <div
          id={`library-choices-${type}-${item.id}`}
          className="mt-3 space-y-1 rounded-2xl border border-white/15 bg-[#19191F] p-2 shadow-2xl"
        >
          <p className="px-3 pb-2 pt-2 text-xs font-bold uppercase tracking-[0.18em] text-[#D9B98C]">
            Choose a watch status
          </p>
          {options.map(({ status, label, description, Icon }) => (
            <button
              key={status}
              type="button"
              disabled={saving}
              onClick={() => void setStatus(status)}
              className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left transition-colors hover:bg-white/10 disabled:opacity-50"
            >
              <Icon size={19} className="shrink-0 text-[#D9B98C]" />
              <span className="flex-1">
                <span className="block text-sm font-semibold text-white">{label}</span>
                <span className="block text-xs text-[#A6A5AF]">{description}</span>
              </span>
              {saved?.status === status && <Check size={17} className="text-[#D9B98C]" />}
            </button>
          ))}
          {saved && (
            <button
              type="button"
              disabled={saving}
              onClick={() => void setStatus(null)}
              className="flex w-full items-center gap-3 rounded-xl border-t border-white/10 px-3 py-3 text-left text-sm text-red-300 transition-colors hover:bg-red-400/10 disabled:opacity-50"
            >
              <Trash2 size={18} /> Remove from my library
            </button>
          )}
          <Link href="/watchlist" className="block rounded-xl px-3 py-2 text-center text-xs text-[#D9B98C] underline underline-offset-4 hover:text-white">
            View My Library
          </Link>
        </div>
      )}
      {error && <p role="alert" className="mt-2 text-xs text-red-300">{error}</p>}
    </div>
  );
}
