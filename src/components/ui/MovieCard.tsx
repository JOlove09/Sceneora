import Link from "next/link";
import Image from "next/image";
import { Star } from "lucide-react";
import type { TMDBMovie } from "@/lib/tmdb";

interface MovieCardProps {
  movie: TMDBMovie;
}

export default function MovieCard({
  movie,
}: MovieCardProps) {
  const poster = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : null;

  const year = movie.release_date
    ? movie.release_date.slice(0, 4)
    : "Coming soon";

  return (
    <Link
  href={`/movie/${movie.id}`}
  className="group block min-w-0"
  aria-label={`View details for ${movie.title}`}
>
      <div className="relative aspect-2/3 overflow-hidden rounded-2xl border border-white/10 bg-[#19191F]">
        {poster ? (
          <Image
            src={poster}
            alt={`${movie.title} poster`}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center p-4 text-center text-sm text-[#A6A5AF]">
            Poster unavailable
          </div>
        )}

        <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent" />

        <div className="absolute bottom-3 left-3 flex items-center gap-1 rounded-lg bg-black/75 px-2.5 py-1.5 backdrop-blur-md">
          <Star
            size={13}
            className="fill-[#D9B98C] text-[#D9B98C]"
          />
          <span className="text-xs font-bold text-white">
            {movie.vote_average.toFixed(1)}
          </span>
        </div>
      </div>

      <div className="mt-3">
        <h3 className="line-clamp-1 text-sm font-semibold text-[#F5F0E9]">
          {movie.title}
        </h3>

        <p className="mt-1 text-xs text-[#A6A5AF]">
          {year}
        </p>
      </div>
    </Link>
  );
}
