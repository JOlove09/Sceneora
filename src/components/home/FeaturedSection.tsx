
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Clapperboard,
  Star,
  CalendarDays,
} from "lucide-react";
import { getTrendingMovies } from "@/lib/tmdb";

async function FeaturedMovie() {
  const movies = await getTrendingMovies();

  const movie =
    movies.find(
      (item) => item.backdrop_path && item.overview
    ) ?? movies[0];

  if (!movie) {
    return (
      <p className="text-[#A6A5AF]">
        Featured movies are temporarily unavailable.
      </p>
    );
  }

  const backdrop = movie.backdrop_path
    ? `https://image.tmdb.org/t/p/w1280${movie.backdrop_path}`
    : null;

  const year = movie.release_date
    ? movie.release_date.slice(0, 4)
    : "Coming soon";

  return (
    <div className="relative isolate min-h-[540px] overflow-hidden rounded-3xl border border-white/10 bg-[#19191F] md:min-h-[600px]">

      {/* Movie backdrop */}
      {backdrop && (
        <Image
          src={backdrop}
          alt=""
          fill
          sizes="100vw"
          className="absolute -z-20 object-cover object-center"
        />
      )}

      {/* Cinematic overlays */}
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-[#0B0B0F] via-[#0B0B0F]/85 to-[#0B0B0F]/20" />

      <div className="absolute inset-0 -z-10 bg-linear-to-t from-[#0B0B0F] via-transparent to-transparent" />

      {/* Content */}
      <div className="flex min-h-[540px] items-end px-7 py-12 sm:px-12 md:min-h-[600px] md:py-16 lg:px-16">

        <div className="max-w-2xl">

          {/* Featured label */}
          <div className="mb-6 flex items-center gap-3">
            <Clapperboard
              size={18}
              className="text-[#D9B98C]"
            />

            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#D9B98C]">
              Sceneora Spotlight
            </span>
          </div>

          {/* Movie title */}
          <h3 className="font-display text-4xl font-medium leading-tight text-[#F5F0E9] sm:text-5xl lg:text-6xl">
            {movie.title}
          </h3>

          {/* Metadata */}
          <div className="mt-6 flex flex-wrap items-center gap-5 text-sm text-[#D3CDD0]">

            <span className="flex items-center gap-2">
              <Star
                size={17}
                className="fill-[#D9B98C] text-[#D9B98C]"
              />
              {movie.vote_average.toFixed(1)} / 10
            </span>

            <span className="flex items-center gap-2">
              <CalendarDays size={16} />
              {year}
            </span>

            <span className="rounded-full border border-white/20 px-3 py-1 text-xs">
              Featured Film
            </span>
          </div>

          {/* Synopsis */}
          <p className="mt-7 line-clamp-4 max-w-xl text-sm leading-7 text-[#D3CDD0] sm:text-base">
            {movie.overview ||
              "Discover this extraordinary story on Sceneora."}
          </p>

          {/* Actions */}
          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              href={`/movie/${movie.id}`}
              className="inline-flex items-center gap-3 rounded-xl bg-[#C4545A] px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#D7656B]"
            >
              View Details
              <ArrowRight size={18} />
            </Link>

            <Link
              href="/#trending"
              className="inline-flex items-center gap-3 rounded-xl border border-white/20 bg-black/30 px-7 py-4 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/10"
            >
              Browse Trending
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

function FeaturedSkeleton() {
  return (
    <div className="flex min-h-[540px] animate-pulse items-end rounded-3xl border border-white/10 bg-[#19191F] p-10">
      <div className="w-full max-w-xl space-y-5">
        <div className="h-4 w-40 rounded bg-white/10" />
        <div className="h-14 w-4/5 rounded bg-white/10" />
        <div className="h-5 w-1/2 rounded bg-white/10" />
        <div className="h-20 w-full rounded bg-white/10" />
        <div className="h-12 w-40 rounded bg-white/10" />
      </div>
    </div>
  );
}

export default function FeaturedSection() {
  return (
    <section
      id="featured"
      className="mx-auto max-w-7xl px-6 py-16 lg:px-10"
    >
      <div className="mb-9">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-[#C4545A]">
          THE FEATURED EXPERIENCE
        </p>

        <h2 className="font-display text-4xl text-[#F5F0E9] md:text-5xl">
          In the Spotlight
        </h2>

        <p className="mt-4 text-[#A6A5AF]">
          A story worth discovering.
        </p>
      </div>

      <Suspense fallback={<FeaturedSkeleton />}>
        <FeaturedMovie />
      </Suspense>
    </section>
  );
}
