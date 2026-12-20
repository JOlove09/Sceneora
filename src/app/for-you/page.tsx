import type { Metadata } from "next";
import AppShell from "@/components/layout/AppShell";
import ForYouPage from "@/components/account/ForYouPage";
export const metadata:Metadata={title:"For You"};
export default function Page(){return <AppShell><main className="mx-auto max-w-7xl px-6 py-16 lg:px-10"><p className="text-xs uppercase tracking-[0.3em] text-[#C4545A]">A LITTLE MORE PERSONAL</p><h1 className="mt-4 font-display text-5xl">Picked <em className="text-[#D9B98C]">for you.</em></h1><p className="mb-10 mt-5 text-[#A6A5AF]">Based on what you&apos;ve been watching and saving.</p><ForYouPage/></main></AppShell>}
