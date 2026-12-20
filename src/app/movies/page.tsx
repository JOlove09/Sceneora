import type { Metadata } from "next";
import BrowsePage from "@/components/ui/BrowsePage";
export const metadata: Metadata = { title: "Explore Movies", description: "Browse and filter real movies by genre, rating and release year." };
export default function MoviesPage({searchParams}:{searchParams:Promise<Record<string,string|string[]|undefined>>}) {return <BrowsePage type="movie" searchParams={searchParams}/>;}
