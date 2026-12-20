"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Shuffle, ArrowRight, Star, Sparkles } from "lucide-react";
import type { TMDBMovie } from "@/lib/tmdb";
import { displayYear, imageUrl } from "@/lib/media";
export default function TonightsPick({movies}:{movies:TMDBMovie[]}){
 const [index,setIndex]=useState(0);if(!movies.length)return <p className="p-16 text-center text-[#A6A5AF]">No movie suggestions are available right now.</p>;const movie=movies[index],backdrop=imageUrl(movie.backdrop_path,"w1280");
 function shuffle(){if(movies.length<2)return;setIndex(i=>{const offset=1+Math.floor(Math.random()*(movies.length-1));return (i+offset)%movies.length})}
 return <section className="relative isolate overflow-hidden rounded-3xl border border-white/10 bg-[#19191F] px-7 py-16 sm:px-12 sm:py-24">{backdrop&&<Image src={backdrop} fill sizes="100vw" alt="" className="-z-20 object-cover opacity-50"/>}<div className="absolute inset-0 -z-10 bg-linear-to-r from-[#0B0B0F] via-[#0B0B0F]/85 to-[#0B0B0F]/40"/><div className="relative max-w-2xl"><p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-[#D9B98C]"><Sparkles size={17}/> SCENEORA&apos;S PICK FOR TONIGHT</p><h2 className="mt-5 font-display text-4xl sm:text-6xl">{movie.title}</h2><p className="mt-5 flex items-center gap-3 text-sm text-[#D9B98C]"><Star size={16} className="fill-current"/>{movie.vote_average.toFixed(1)} / 10 <span className="text-[#A6A5AF]">{displayYear(movie)}</span></p><p className="mt-6 line-clamp-4 max-w-xl leading-8 text-[#D3CDD0]">{movie.overview||"A story worth checking out tonight."}</p><div className="mt-8 flex flex-wrap gap-3"><Link href={`/movie/${movie.id}`} className="inline-flex items-center gap-2 rounded-xl bg-[#C4545A] px-6 py-3 font-semibold text-white">Explore this movie <ArrowRight size={18}/></Link><button onClick={shuffle} type="button" className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-black/20 px-6 py-3 font-semibold text-white hover:bg-white/10"><Shuffle size={18}/> Surprise me again</button></div></div></section>
}
