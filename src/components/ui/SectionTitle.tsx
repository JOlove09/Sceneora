import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
export default function SectionTitle({ eyebrow, title, subtitle, href }: { eyebrow: string; title: string; subtitle?: string; href?: string }) {
  return <div className="mb-8 flex flex-wrap items-end justify-between gap-4"><div><p className="mb-3 text-xs font-bold uppercase tracking-[0.28em] text-[#C4545A]">{eyebrow}</p><h2 className="font-display text-3xl leading-tight text-[#F5F0E9] sm:text-4xl">{title}</h2>{subtitle && <p className="mt-3 text-sm leading-6 text-[#A6A5AF]">{subtitle}</p>}</div>{href && <Link href={href} className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm text-[#D9B98C] transition-colors hover:border-[#D9B98C] hover:bg-white/5">See all <ArrowUpRight size={16}/></Link>}</div>;
}
