import type { CatalogItem, MediaType } from "@/lib/tmdb";
import MediaCard from "./MediaCard";
export default function MediaGrid({ items, type }: { items: CatalogItem[]; type: MediaType }) {
  if (!items.length) return <div className="rounded-2xl border border-white/10 bg-[#19191F] px-8 py-20 text-center text-[#A6A5AF]">No titles matched your selection. Try another filter.</div>;
  return <div className="grid grid-cols-2 gap-x-4 gap-y-9 sm:grid-cols-3 md:gap-x-5 lg:grid-cols-4 xl:grid-cols-5">{items.map(item => <MediaCard item={item} type={type} key={`${type}-${item.id}`}/>)}</div>;
}
