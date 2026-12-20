import Link from "next/link";
import Image from "next/image";
import { Film, Star, Tv, ArrowUpRight } from "lucide-react";
import type { CatalogItem, MediaType } from "@/lib/tmdb";
import { imageUrl, displayTitle, displayYear } from "@/lib/media";

export default function MediaCard({ item, type, priority = false }: { item: CatalogItem; type: MediaType; priority?: boolean }) {
  const title = displayTitle(item);
  const poster = imageUrl(item.poster_path, "w500");
  return <Link href={`/${type}/${item.id}`} aria-label={`View ${title}`} className="group block min-w-0 focus-visible:rounded-2xl">
    <div className="relative aspect-2/3 overflow-hidden rounded-2xl border border-white/10 bg-[#22212A] shadow-lg shadow-black/10 transition-all duration-500 group-hover:-translate-y-1.5 group-hover:border-[#D9B98C]/45 group-hover:shadow-[0_20px_45px_rgba(0,0,0,0.5)]">
      {poster ? <Image src={poster} alt={`${title} poster`} fill priority={priority} sizes="(max-width: 640px) 48vw, (max-width: 1024px) 30vw, 18vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.07]"/> : <div className="flex h-full flex-col items-center justify-center gap-3 text-[#A6A5AF]">{type === "tv" ? <Tv/> : <Film/>}<span className="text-xs">Poster unavailable</span></div>}
      <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/75 via-transparent to-transparent opacity-80"/>
      <span className="absolute bottom-3 left-3 flex items-center gap-1 rounded-full border border-white/15 bg-black/60 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur-md"><Star size={13} className="fill-[#D9B98C] text-[#D9B98C]"/> {item.vote_average > 0 ? item.vote_average.toFixed(1) : "NR"}</span>
      <span className="absolute bottom-3 right-3 rounded-full bg-black/50 p-2 text-white opacity-0 backdrop-blur-md transition-opacity duration-300 group-hover:opacity-100"><ArrowUpRight size={16}/></span>
    </div>
    <div className="px-0.5 pt-3"><h3 className="line-clamp-1 font-semibold text-[#F5F0E9] transition-colors group-hover:text-[#D9B98C]">{title}</h3><p className="mt-1 text-xs text-[#AAA5AF]">{displayYear(item)} <span className="mx-1 text-[#685E69]">•</span> {type === "tv" ? "TV Series" : "Movie"}</p></div>
  </Link>;
}
