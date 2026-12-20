import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
export default function Pagination({ page, total, path, params }: { page: number; total: number; path: string; params?: Record<string,string> }) {
  const last = Math.min(500, total);
  if (last < 2) return null;
  const url = (n: number) => { const qs = new URLSearchParams(params); qs.set("page", String(n)); return `${path}?${qs.toString()}`; };
  return <nav aria-label="Pagination" className="mt-14 flex flex-wrap items-center justify-center gap-4 text-sm">
    {page > 1 ? <Link href={url(page - 1)} className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 hover:bg-white/10"><ChevronLeft size={17}/> Previous</Link> : <span className="px-5 py-3 text-[#66616A]">Previous</span>}
    <span className="text-[#D9B98C]" aria-live="polite">Page {page} of {last}</span>
    {page < last ? <Link href={url(page + 1)} className="inline-flex items-center gap-2 rounded-full bg-[#C4545A] px-5 py-3 font-semibold text-white hover:bg-[#D7656B]">Next <ChevronRight size={17}/></Link> : <span className="px-5 py-3 text-[#66616A]">Next</span>}
  </nav>;
}
