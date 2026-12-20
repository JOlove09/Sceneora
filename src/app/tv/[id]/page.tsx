import { Suspense } from "react";
import { notFound } from "next/navigation";
import AppShell from "@/components/layout/AppShell";
import DetailView from "@/components/ui/DetailView";
import { getTVDetails } from "@/lib/tmdb";
import { idFromParam } from "@/lib/safe";
type Props={params:Promise<{id:string}>};
async function Content({params}:Props){const {id}=await params;const n=idFromParam(id);if(!n)notFound();const tv=await getTVDetails(n);if(!tv)notFound();return <DetailView type="tv" data={tv}/>;}
export default function TVDetailPage({params}:Props){return <AppShell><Suspense fallback={<div className="mx-auto max-w-7xl animate-pulse px-6 py-20"><div className="h-96 rounded-3xl bg-[#19191F]"/></div>}><Content params={params}/></Suspense></AppShell>}
