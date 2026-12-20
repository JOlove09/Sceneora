import type { Metadata } from "next";
import AppShell from "@/components/layout/AppShell";
import CommunityFeed from "@/components/account/CommunityFeed";
export const metadata:Metadata={title:"Community"};
export default function Page(){return <AppShell><main className="mx-auto max-w-4xl px-6 py-16"><p className="text-xs uppercase tracking-[0.3em] text-[#C4545A]">BEYOND THE CREDITS</p><h1 className="mt-4 font-display text-5xl">The <em className="text-[#D9B98C]">conversation.</em></h1><p className="mb-10 mt-5 text-[#A6A5AF]">The stories we love make us talk. Discover what other film and TV fans are saying. Spoilers are hidden until you choose to reveal them.</p><CommunityFeed/></main></AppShell>}
