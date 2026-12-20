import type { Metadata } from "next";
import AppShell from "@/components/layout/AppShell";
import CollectionsPage from "@/components/account/CollectionsPage";
export const metadata:Metadata={title:"My Collections"};
export default function Page(){return <AppShell><main className="mx-auto max-w-7xl px-6 py-16 lg:px-10"><p className="text-xs uppercase tracking-[0.3em] text-[#D9B98C]">CURATE YOUR WORLD</p><h1 className="mt-4 font-display text-5xl">My <em className="text-[#D9B98C]">collections.</em></h1><p className="mb-10 mt-4 text-[#A6A5AF]">Build lists of films and shows for any mood, moment or memory.</p><CollectionsPage/></main></AppShell>}
