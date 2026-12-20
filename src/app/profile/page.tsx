import type { Metadata } from "next";
import AppShell from "@/components/layout/AppShell";
import ProfilePage from "@/components/account/ProfilePage";
export const metadata:Metadata={title:"My Profile"};
export default function Page(){return <AppShell><main className="mx-auto max-w-7xl px-6 py-16 lg:px-10"><p className="text-xs uppercase tracking-[0.28em] text-[#D9B98C]">THE PERSON BEHIND THE TASTE</p><h1 className="mb-10 mt-4 font-display text-5xl">My Sceneora.</h1><ProfilePage/></main></AppShell>}
