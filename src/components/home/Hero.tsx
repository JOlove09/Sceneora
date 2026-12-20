
"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, Play, Sparkles } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative isolate flex min-h-[85vh] items-center overflow-hidden"
    >
      {/* Cinematic gradient background */}
      <div
        className="absolute inset-0 -z-20"
        style={{
          background:
            "radial-gradient(ellipse at 75% 35%, #59272D 0%, #24151C 35%, #0B0B0F 75%)",
        }}
      />

      {/* Decorative light effects */}
      <div className="absolute -right-32 top-20 -z-10 h-115 w-115 rounded-full bg-[#C4545A]/10 blur-[110px]" />
      <div className="absolute bottom-0 left-0 -z-10 h-48 w-full bg-linear-to-t from-[#0B0B0F] to-transparent" />

      <div className="mx-auto grid w-full max-w-7xl items-center gap-14 px-6 py-24 lg:grid-cols-2 lg:px-10">

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="mb-7 flex items-center gap-2">
            <Sparkles
              size={17}
              className="text-[#D9B98C]"
            />

            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#D9B98C]">
              Welcome to Sceneora
            </span>
          </div>

          <h1 className="font-display max-w-2xl text-5xl leading-[1.12] font-medium text-[#F5F0E9] sm:text-6xl lg:text-7xl">
            Every story
            <br />
            deserves to be
            <br />
            <span className="italic text-[#D9B98C]">
              discovered.
            </span>
          </h1>

          <p className="mt-8 max-w-lg text-base leading-8 text-[#B9B4BD] sm:text-lg">
            Discover extraordinary films, unforgettable
            television series, and stories that stay with
            you long after the credits roll.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/#movies"
              className="inline-flex items-center gap-3 rounded-xl bg-[#C4545A] px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#D7656B] hover:shadow-[0_12px_35px_rgba(196,84,90,0.3)]"
            >
              Explore Cinema
              <ArrowRight size={18} />
            </Link>

            <Link
              href="/#discover"
              className="inline-flex items-center gap-3 rounded-xl border border-white/20 bg-white/5 px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:border-white/40 hover:bg-white/10"
            >
              <Play size={17} />
              Discover Sceneora
            </Link>
          </div>

          <div className="mt-14 flex items-center gap-4 border-l-2 border-[#C4545A] pl-5">
            <span className="text-xs uppercase tracking-[0.2em] text-[#A6A5AF]">
              Movies · TV Shows · Discoveries
            </span>
          </div>
        </motion.div>

        {/* Cinematic art panel */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative hidden h-122.5 lg:block"
        >
          <div className="absolute inset-5 rotate-6 rounded-4xl border border-[#D9B98C]/20 bg-[#C4545A]/10" />

          <div className="absolute inset-5 -rotate-3 overflow-hidden rounded-4xl border border-white/15 bg-linear-to-br from-[#38262D] via-[#17171D] to-[#0B0B0F] shadow-2xl">

            <div className="absolute -right-24 -top-20 h-80 w-80 rounded-full border-45 border-[#C4545A]/20" />

            <div className="absolute bottom-16 left-10 h-52 w-52 rounded-full bg-[#C4545A]/20 blur-[75px]" />

            <div className="relative flex h-full flex-col justify-between p-10">
              <div className="flex items-center justify-between">
                <span className="text-xs tracking-[0.35em] text-[#D9B98C]">
                  SCENEORA
                </span>
                <span className="text-xs text-[#A6A5AF]">
                  EST. 2026
                </span>
              </div>

              <div className="text-center">
                <span className="font-display text-[130px] leading-none text-[#C4545A]/30">
                  S
                </span>

                <h2 className="font-display text-4xl text-[#F5F0E9]">
                  Beyond the Screen
                </h2>

                <p className="mt-4 text-sm text-[#B9B4BD]">
                  A universe of unforgettable stories.
                </p>
              </div>

              <div className="flex items-center justify-between border-t border-white/10 pt-5 text-xs uppercase tracking-[0.2em] text-[#A6A5AF]">
                <span>Discover</span>
                <span>Explore</span>
                <span>Remember</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
