import { getTrendingTV } from "@/lib/tmdb";
import MediaGrid from "@/components/ui/MediaGrid";
import SectionTitle from "@/components/ui/SectionTitle";
export default async function TvShelf(){const shows=await getTrendingTV();return <section id="tv" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-16 lg:px-10"><SectionTitle eyebrow="THE SMALL SCREEN" title="Series worth staying in for" subtitle="A new favorite is only one episode away." href="/tv"/><MediaGrid items={shows.slice(0,10)} type="tv"/></section>}
