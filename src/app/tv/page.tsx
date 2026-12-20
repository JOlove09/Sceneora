import type { Metadata } from "next";
import BrowsePage from "@/components/ui/BrowsePage";
export const metadata: Metadata = { title: "Explore TV Shows", description: "Find TV series, explore seasons and track episodes." };
export default function TVPage({searchParams}:{searchParams:Promise<Record<string,string|string[]|undefined>>}) {return <BrowsePage type="tv" searchParams={searchParams}/>;}
