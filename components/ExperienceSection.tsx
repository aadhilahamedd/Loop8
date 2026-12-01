"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";
import { TableGamesSlider } from "./TableGamesSlider";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { pool, ps5, table } = SITE_CONFIG.experiences;

  useGSAP(
    () => {
      if (!sectionRef.current) return;

      const prefersReduced =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReduced) return;

      gsap.fromTo(
        ".exp-simple-reveal",
        { y: 22, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.08,
          ease: "power2.out",
          force3D: true,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 86%",
            once: true,
          },
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="experiences"
      ref={sectionRef}
      className="relative w-full bg-[#F6F2EB] py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        {/* Clean, Clear Section Header */}
        <div className="mb-10 sm:mb-14 flex flex-col justify-between gap-4 border-b border-[#23150F]/12 pb-7 sm:pb-9 lg:flex-row lg:items-end">
          <div>
            <p className="exp-simple-reveal mb-2.5 font-mono text-xs uppercase tracking-[0.22em] text-[#6B442E]">
              THE EXPERIENCES
            </p>
            <h2 className="exp-simple-reveal text-[2.15rem] sm:text-5xl lg:text-6xl font-bold uppercase leading-[0.98] tracking-[-0.03em] text-[#23150F]">
              THREE WAYS TO PLAY.
            </h2>
          </div>
          <p className="exp-simple-reveal max-w-md text-[15px] sm:text-base leading-relaxed text-[#746257]">
            Pool, PS5 gaming, and classic table games — pick your vibe and start
            playing.
          </p>
        </div>

        {/* Simple, Scannable 3-Card Overview Grid */}
        <div className="grid gap-6 md:grid-cols-3">
          {/* 01 — 8-BALL POOL */}
          <article
            id="pool"
            className="exp-simple-reveal group flex flex-col overflow-hidden rounded-3xl border border-[#23150F]/12 bg-[#FCF9F4] shadow-[0_12px_32px_rgba(35,21,15,0.06)] transition-colors hover:border-[#6B442E]/45"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#23150F]">
              <Image
                src={pool.image}
                alt="LOOP 8 8-ball pool tables"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#23150F]/65 via-transparent to-transparent" />
              <span className="absolute left-4 top-4 rounded-full bg-[#23150F]/88 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#D9B48A]">
                01 · POOL
              </span>
              <span className="absolute bottom-4 right-4 rounded-full bg-[#F6F2EB] px-3 py-1 font-mono text-xs font-bold text-[#23150F]">
                ₹250 / hr
              </span>
            </div>

            <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
              <div>
                <h3 className="text-xl sm:text-2xl font-bold uppercase tracking-[-0.02em] text-[#23150F]">
                  {pool.title}
                </h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-[#746257]">
                  2 full-size 8-ball pool tables for casual matches or friendly
                  tournaments.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="rounded-full bg-[#EFE9DF] px-3 py-1 text-xs font-medium text-[#23150F]">
                    2 Pool Tables
                  </span>
                  <span className="rounded-full bg-[#EFE9DF] px-3 py-1 text-xs font-medium text-[#23150F]">
                    Book 1 or Both
                  </span>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#23150F]/10">
                <motion.div whileTap={{ scale: 0.98 }}>
                  <Link
                    href="/booking"
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#23150F] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F6F2EB] transition-colors hover:bg-[#6B442E]"
                  >
                    <span>Book Pool Table</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </motion.div>
              </div>
            </div>
          </article>

          {/* 02 — PS5 GAMING */}
          <article
            id="ps5"
            className="exp-simple-reveal group flex flex-col overflow-hidden rounded-3xl border border-[#23150F]/12 bg-[#FCF9F4] shadow-[0_12px_32px_rgba(35,21,15,0.06)] transition-colors hover:border-[#6B442E]/45"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#23150F]">
              <Image
                src={ps5.image}
                alt="LOOP 8 PlayStation 5 console setups"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#23150F]/65 via-transparent to-transparent" />
              <span className="absolute left-4 top-4 rounded-full bg-[#23150F]/88 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#D9B48A]">
                02 · PS5
              </span>
              <span className="absolute bottom-4 right-4 rounded-full bg-[#F6F2EB] px-3 py-1 font-mono text-xs font-bold text-[#23150F]">
                From ₹150 / hr
              </span>
            </div>

            <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
              <div>
                <h3 className="text-xl sm:text-2xl font-bold uppercase tracking-[-0.02em] text-[#23150F]">
                  {ps5.title}
                </h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-[#746257]">
                  2 PS5 setups for solo play or 2–4 player team matches on the
                  big screen.
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {ps5.games.map((g) => (
                    <span
                      key={g.name}
                      className="rounded-full bg-[#EFE9DF] px-3 py-1 text-xs font-medium text-[#23150F]"
                    >
                      {g.name}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#23150F]/10">
                <motion.div whileTap={{ scale: 0.98 }}>
                  <Link
                    href="/booking"
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#23150F] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F6F2EB] transition-colors hover:bg-[#6B442E]"
                  >
                    <span>Book PS5 Session</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </motion.div>
              </div>
            </div>
          </article>

          {/* 03 — TABLE GAMES */}
          <article className="exp-simple-reveal group flex flex-col overflow-hidden rounded-3xl border border-[#23150F]/12 bg-[#FCF9F4] shadow-[0_12px_32px_rgba(35,21,15,0.06)] transition-colors hover:border-[#6B442E]/45">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#23150F]">
              <Image
                src={table.slides[0].image}
                alt="LOOP 8 classic table and board games"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#23150F]/65 via-transparent to-transparent" />
              <span className="absolute left-4 top-4 rounded-full bg-[#23150F]/88 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#D9B48A]">
                03 · TABLE GAMES
              </span>
              <span className="absolute bottom-4 right-4 rounded-full bg-[#F6F2EB] px-3 py-1 font-mono text-xs font-bold text-[#23150F]">
                5 Games
              </span>
            </div>

            <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
              <div>
                <h3 className="text-xl sm:text-2xl font-bold uppercase tracking-[-0.02em] text-[#23150F]">
                  {table.title}
                </h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-[#746257]">
                  Relaxed tabletop games for friends, quick rematches, and good
                  company.
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {table.slides.map((s) => (
                    <span
                      key={s.id}
                      className="rounded-full bg-[#EFE9DF] px-3 py-1 text-xs font-medium text-[#23150F]"
                    >
                      {s.name}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#23150F]/10">
                <a
                  href="#table-games"
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#23150F] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F6F2EB] transition-colors hover:bg-[#6B442E]"
                >
                  <span>View All 5 Games</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </article>
        </div>

        {/* Dedicated Clean Table Games Gallery */}
        <div
          id="table-games"
          className="mt-10 sm:mt-14 overflow-hidden rounded-3xl border border-[#C89D70]/22 bg-[#23150F] p-5 sm:p-8 lg:p-10"
        >
          <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#D9B48A]">
                TABLE GAMES GALLERY
              </p>
              <h3 className="mt-1.5 text-2xl sm:text-3xl font-bold uppercase tracking-[-0.02em] text-[#F6F2EB]">
                CHESS · LUDO · RUMMY · UNO · MONOPOLY
              </h3>
            </div>
            <p className="text-sm text-[#B8A89B]">
              Swipe or tap to browse every table game at LOOP 8.
            </p>
          </div>

          <TableGamesSlider slides={table.slides} />
        </div>
      </div>
    </section>
  );
}
