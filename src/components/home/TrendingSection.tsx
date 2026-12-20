
import { Suspense } from "react";
import { Flame } from "lucide-react";
import MediaCard from "@/components/ui/MediaCard";
import { getTrendingMovies } from "@/lib/tmdb";

async function TrendingMovieGrid() {
  const movies = await getTrendingMovies();

  if (movies.length === 0) {
    return (
      <p className="text-[#A6A5AF]">
        No trending movies are available right now.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-5">
      {movies.slice(0, 10).map((movie) => (
        <MediaCard key={movie.id} item={movie} type="movie" />
      ))}
    </div>
  );
}

function TrendingSkeleton() {
  return (
    <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-5">
      {Array.from({ length: 10 }).map((_, index) => (
        <div key={index}>
          <div className="aspect-2/3 animate-pulse rounded-2xl bg-[#19191F]" />
          <div className="mt-3 h-4 w-3/4 animate-pulse rounded bg-[#24242C]" />
        </div>
      ))}
    </div>
  );
}

export default function TrendingSection() {
  return (
    <section
      id="trending"
      className="mx-auto max-w-7xl px-6 py-20 lg:px-10"
    >
      <div className="mb-10">
        <div className="mb-4 flex items-center gap-2 text-[#C4545A]">
          <Flame size={17} />
          <span className="text-xs font-bold uppercase tracking-[0.25em]">
            Popular right now
          </span>
        </div>

        <h2 className="font-display text-4xl text-[#F5F0E9] md:text-5xl">
          Trending This Week
        </h2>

        <p className="mt-4 text-[#A6A5AF]">
          Discover the films everyone&apos;s talking about.
        </p>
      </div>

      <Suspense fallback={<TrendingSkeleton />}>
        <TrendingMovieGrid />
      </Suspense>
    </section>
  );
}
