import { Suspense } from "react";
import Link from "next/link";
import { Film, Tv, Compass, ArrowUpRight, Sparkles, Bookmark } from "lucide-react";
import AppShell from "@/components/layout/AppShell";
import Hero from "@/components/home/Hero";
import FeaturedSection from "@/components/home/FeaturedSection";
import TrendingSection from "@/components/home/TrendingSection";
import TvShelf from "@/components/home/TvShelf";
const categories=[{title:"The movies",desc:"Classics, cult favorites, and what's next.",href:"/movies",icon:Film,tag:"BIG SCREEN"},{title:"The series",desc:"Unforgettable stories, episode by episode.",href:"/tv",icon:Tv,tag:"SMALL SCREEN"},{title:"The discovery",desc:"Follow a genre, a feeling, or a hidden gem.",href:"/discover",icon:Compass,tag:"YOUR JOURNEY"}];
export default function HomePage(){return <AppShell><main><Hero/><FeaturedSection/><TrendingSection/><Suspense fallback={<div className="mx-auto max-w-7xl px-6 py-16 text-[#A6A5AF]">Discovering TV series…</div>}><TvShelf/></Suspense>
     <section className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
       <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#C4545A]">ONLY ON SCENEORA</p>
       <h2 className="mt-4 font-display text-4xl sm:text-5xl">More than a movie <em className="text-[#D9B98C]">database.</em></h2>
       <p className="mt-4 max-w-2xl text-[#A6A5AF]">Let your mood lead the way, then discover the world one film at a time.</p>
       <div className="mt-8 grid gap-5 md:grid-cols-2">
         <Link href="/scenesense" className="group rounded-3xl border border-[#C4545A]/30 bg-[radial-gradient(ellipse_at_top_right,#4B2632,#19191F_65%)] p-8 transition-all hover:-translate-y-1 hover:border-[#D9B98C]/45">
           <Sparkles size={28} className="text-[#D9B98C]"/>
           <p className="mt-8 text-xs font-bold uppercase tracking-[0.18em] text-[#D9B98C]">SCENESENSE / FIND YOUR FEELING</p>
           <h3 className="mt-3 font-display text-3xl">A movie for <em>your mood.</em></h3>
           <p className="mt-4 text-sm leading-7 text-[#C8C0C7]">Pick a feeling, your time and the intensity. Get movie suggestions that actually fit your night.</p>
           <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#D9B98C]">Discover by mood <ArrowUpRight size={16}/></span>
         </Link>
         <Link href="/passport" className="group rounded-3xl border border-[#D9B98C]/25 bg-[radial-gradient(ellipse_at_top_right,#3E3A39,#19191F_65%)] p-8 transition-all hover:-translate-y-1 hover:border-[#D9B98C]/50">
           <Compass size={28} className="text-[#D9B98C]"/>
           <p className="mt-8 text-xs font-bold uppercase tracking-[0.18em] text-[#D9B98C]">SCENEPASSPORT / WORLD CINEMA</p>
           <h3 className="mt-3 font-display text-3xl">Stories without <em>borders.</em></h3>
           <p className="mt-4 text-sm leading-7 text-[#C8C0C7]">Your Watched list becomes a passport of cinematic countries, milestones and new adventures.</p>
           <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#D9B98C]">Open your passport <ArrowUpRight size={16}/></span>
         </Link>
       </div>
     </section>
     <section className="mx-auto max-w-7xl px-6 py-16 lg:px-10"><p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-[#C4545A]">THE SCENEORA EXPERIENCE</p><h2 className="font-display text-4xl sm:text-5xl">Where will the story <em className="text-[#D9B98C]">take you?</em></h2><div className="mt-9 grid gap-5 md:grid-cols-3">{categories.map(({title,desc,href,icon:Icon,tag})=><Link key={href} href={href} className="group rounded-3xl border border-white/10 bg-[#19191F] p-8 transition-all duration-300 hover:-translate-y-1 hover:border-[#C4545A]/50"><div className="mb-10 flex items-center justify-between"><div className="rounded-2xl bg-[#C4545A]/10 p-4 text-[#C4545A]"><Icon size={26}/></div><ArrowUpRight className="text-[#D9B98C] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"/></div><p className="text-xs tracking-[0.25em] text-[#D9B98C]">{tag}</p><h3 className="mt-3 font-display text-3xl">{title}</h3><p className="mt-3 text-sm leading-7 text-[#A6A5AF]">{desc}</p></Link>)}</div></section><section className="mx-auto max-w-7xl px-6 py-16 lg:px-10"><div className="relative overflow-hidden rounded-3xl border border-[#D9B98C]/20 bg-[radial-gradient(ellipse_at_top_right,#59272D_0%,#19191F_55%,#0B0B0F_100%)] px-8 py-14 sm:px-14"><Sparkles className="mb-5 text-[#D9B98C]"/><h2 className="max-w-xl font-display text-4xl sm:text-5xl">Make every movie night <em className="text-[#D9B98C]">your own.</em></h2><p className="mt-5 max-w-lg leading-7 text-[#B9B4BD]">Save your watchlist, share reviews and curate collections that tell your story.</p><div className="mt-8 flex flex-wrap gap-3"><Link href="/watchlist" className="inline-flex items-center gap-2 rounded-xl bg-[#C4545A] px-6 py-3 font-semibold text-white"><Bookmark size={18}/> My Library</Link><Link href="/for-you" className="rounded-xl border border-white/20 px-6 py-3 font-semibold">Picks for you</Link></div></div></section></main></AppShell>}
