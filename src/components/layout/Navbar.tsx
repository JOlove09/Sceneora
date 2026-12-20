"use client";
import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Clapperboard, Menu, X, Search, Bookmark, UserRound } from "lucide-react";
const links = [{ name:"Home",href:"/" },{ name:"Movies",href:"/movies" },{ name:"TV Shows",href:"/tv" },{ name:"Discover",href:"/discover" },{ name:"SceneSense",href:"/scenesense" },{ name:"ScenePassport",href:"/passport" },{ name:"Tonight",href:"/tonight" },{ name:"Community",href:"/community" }];
function NavbarContent() {
  const [open,setOpen] = useState(false); const [signedIn,setSignedIn] = useState(false); const pathname = usePathname();
  useEffect(() => { let alive = true; fetch("/api/auth/me", { credentials: "same-origin" }).then(r=>r.json()).then(d=>{if(alive) setSignedIn(Boolean(d.user));}).catch(()=>{}); return ()=>{alive=false}; },[pathname]);
  return <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0B0B0F]/90 backdrop-blur-2xl">
    <nav aria-label="Main navigation" className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-5 px-5 lg:px-10">
      <Link href="/" className="flex shrink-0 items-center gap-2.5" onClick={()=>setOpen(false)}><Clapperboard size={26} className="text-[#C4545A]"/><span className="text-xl font-extrabold tracking-[0.12em] text-[#F5F0E9] sm:text-2xl">SCENEORA</span></Link>
      <div className="hidden items-center gap-6 xl:flex">{links.map(l=><Link key={l.href} href={l.href} className={`text-sm transition-colors hover:text-white ${pathname===l.href ? "font-semibold text-[#D9B98C]" : "text-[#AAA5AF]"}`}>{l.name}</Link>)}</div>
      <div className="ml-auto flex items-center gap-1 sm:gap-2"><Link href="/search" className="rounded-full p-2.5 text-[#F5F0E9] hover:bg-white/10" aria-label="Search"><Search size={19}/></Link><Link href="/watchlist" className="rounded-full p-2.5 text-[#F5F0E9] hover:bg-white/10" aria-label="My library"><Bookmark size={19}/></Link><Link href={signedIn?"/profile":"/login"} className="rounded-full p-2.5 text-[#F5F0E9] hover:bg-white/10" aria-label={signedIn?"My profile":"Sign in"}><UserRound size={19}/></Link><button className="rounded-full p-2.5 text-[#F5F0E9] xl:hidden" onClick={()=>setOpen(v=>!v)} aria-label={open?"Close menu":"Open menu"} aria-expanded={open} aria-controls="mobile-nav">{open?<X size={22}/>:<Menu size={22}/>}</button></div>
    </nav>
    {open && <div id="mobile-nav" className="border-t border-white/10 bg-[#19191F] px-6 py-3 xl:hidden">{links.map(l=><Link key={l.href} href={l.href} onClick={()=>setOpen(false)} className="block rounded-lg px-3 py-3 text-sm text-[#F5F0E9] hover:bg-white/10">{l.name}</Link>)}</div>}
  </header>;
}


export default function Navbar() {
  return <Suspense fallback={<div aria-hidden="true" className="h-18 border-b border-white/10 bg-[#0B0B0F]"/>}>
    <NavbarContent/>
  </Suspense>;
}
