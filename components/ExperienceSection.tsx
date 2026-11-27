"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Gamepad2 } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";
import { TableGamesSlider } from "./TableGamesSlider";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [poolHovered, setPoolHovered] = useState(false);
  const [ps5Hovered, setPs5Hovered] = useState(false);

  const { pool, ps5, table } = SITE_CONFIG.experiences;

  useGSAP(
    () => {
      if (!sectionRef.current) return;

      const prefersReduced =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReduced) return;

      gsap.fromTo(
        ".exp-heading-reveal",
        { y: 34, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".exp-header",
            start: "top 82%",
            once: true,
          },
        }
      );

      gsap.utils.toArray<HTMLElement>(".exp-card").forEach((card) => {
        gsap.fromTo(
          card,
          { y: 44, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              once: true,
            },
          }
        );

        const mask = card.querySelector(".exp-image-mask");
        if (mask) {
          gsap.fromTo(
            mask,
            { clipPath: "inset(12% 0% 12% 0% round 16px)", scale: 1.07 },
            {
              clipPath: "inset(0% 0% 0% 0% round 16px)",
              scale: 1,
              duration: 1.0,
              ease: "power3.out",
              scrollTrigger: {
                trigger: card,
                start: "top 82%",
                once: true,
              },
            }
          );
        }
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="experiences"
      ref={sectionRef}
      className="relative w-full bg-[#080A08] py-16 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        {/* Section Header */}
        <div className="exp-header mb-12 sm:mb-20 flex flex-col justify-between gap-5 sm:gap-6 border-b border-[#F3F2E9]/10 pb-8 sm:pb-10 lg:flex-row lg:items-end">
          <div>
            <p className="exp-heading-reveal mb-4 font-mono text-xs uppercase tracking-[0.24em] text-[#A6FF6B]">
              THE EXPERIENCES
            </p>
            <h2 className="exp-heading-reveal text-4xl sm:text-6xl lg:text-7xl font-bold uppercase leading-[0.95] tracking-[-0.035em] text-[#F3F2E9]">
              THREE WAYS
              <br />
              TO PLAY.
            </h2>
          </div>
          <p className="exp-heading-reveal max-w-md text-base sm:text-lg leading-relaxed text-[#8B918A]">
            Whether you&apos;re here to compete, chill, or challenge your
            friends, there&apos;s a game waiting.
          </p>
        </div>

        {/* Experience Cards Stack */}
        <div className="flex flex-col gap-10 sm:gap-12">
          {/* ==============================================================
              CATEGORY 01 — 8 BALL POOL ("THE POOL CLUB")
              ============================================================== */}
          <article
            id="pool"
            onMouseEnter={() => setPoolHovered(true)}
            onMouseLeave={() => setPoolHovered(false)}
            className="exp-card group relative overflow-hidden rounded-3xl border border-[#2B9B62]/25 bg-[#0D1610] felt-texture p-6 sm:p-10 lg:p-12"
          >
            <div
              className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#2B9B62]/20 blur-[100px] transition-opacity duration-500 group-hover:opacity-100 opacity-70"
              aria-hidden="true"
            />

            <div className="relative z-10 grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-6 flex flex-col justify-between">
                <div>
                  <div className="mb-6 flex items-center gap-3">
                    <span className="font-mono text-xs tracking-[0.22em] text-[#A6FF6B]">
                      {pool.index}
                    </span>
                    <span className="h-px w-8 bg-[#2B9B62]/60" />
                    <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#F3F2E9]/70">
                      {pool.category}
                    </span>
                    <span className="ml-auto rounded-full border border-[#A6FF6B]/30 bg-[#080A08]/60 px-3 py-1 font-mono text-[11px] text-[#A6FF6B]">
                      ₹250 / HR
                    </span>
                  </div>

                  <h3 className="text-3xl sm:text-5xl font-bold uppercase tracking-[-0.03em] text-[#F3F2E9]">
                    {pool.title}
                  </h3>
                  <p className="mt-4 max-w-lg text-base sm:text-lg text-[#F3F2E9]/78 leading-relaxed">
                    {pool.description}
                  </p>

                  <ul className="mt-8 space-y-3 border-t border-[#F3F2E9]/10 pt-6">
                    {pool.details.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm sm:text-base text-[#F3F2E9]/80"
                      >
                        <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#176B45]/50 text-[#A6FF6B]">
                          <Check className="h-3 w-3" />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-9 flex flex-wrap items-center justify-between gap-6">
                  <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                    <Link
                      href="/booking"
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#2B9B62] px-5 py-2.5 sm:px-6 sm:py-3.5 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.15em] text-[#080A08] transition-colors hover:bg-[#A6FF6B]"
                    >
                      <span>{pool.cta}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                    </Link>
                  </motion.div>

                  {/* Interactive Billiard Balls */}
                  <div className="flex items-center gap-3" aria-hidden="true">
                    <motion.div
                      animate={{
                        x: poolHovered ? 6 : 0,
                        rotate: poolHovered ? 48 : 0,
                      }}
                      transition={{ type: "spring", stiffness: 180, damping: 18 }}
                      className="cue-ball-sphere h-9 w-9 rounded-full"
                    />
                    <motion.div
                      animate={{
                        x: poolHovered ? 10 : 0,
                        rotate: poolHovered ? 65 : 0,
                      }}
                      transition={{
                        type: "spring",
                        stiffness: 150,
                        damping: 16,
                        delay: 0.04,
                      }}
                      className="eight-ball-sphere flex h-11 w-11 items-center justify-center rounded-full"
                    >
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#F3F2E9] font-mono text-[11px] font-bold text-[#080A08]">
                        8
                      </span>
                    </motion.div>
                    <motion.div
                      animate={{
                        x: poolHovered ? 12 : 0,
                        rotate: poolHovered ? 40 : 0,
                      }}
                      transition={{
                        type: "spring",
                        stiffness: 160,
                        damping: 18,
                        delay: 0.08,
                      }}
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-[radial-gradient(circle_at_30%_30%,#3ec47c,#176B45_55%,#092e1d_100%)] shadow-[0_10px_20px_rgba(0,0,0,0.65)]"
                    >
                      <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#F3F2E9] font-mono text-[9px] font-bold text-[#080A08]">
                        6
                      </span>
                    </motion.div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 relative">
                <div className="exp-image-mask relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#2B9B62]/30 bg-[#080A08]">
                  <Image
                    src={pool.image}
                    alt="LOOP 8 emerald green 8-ball pool table close-up"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080A08]/70 via-transparent to-transparent" />

                  <motion.div
                    aria-hidden="true"
                    animate={{
                      x: poolHovered ? 24 : 0,
                      y: poolHovered ? -10 : 0,
                    }}
                    transition={{ type: "spring", stiffness: 160, damping: 20 }}
                    className="pointer-events-none absolute -left-8 bottom-8 flex items-center -rotate-[18deg] opacity-90"
                  >
                    <div className="h-[8px] w-[110px] rounded-l-full bg-gradient-to-b from-[#232623] to-[#080A08]" />
                    <div className="h-[7px] w-[6px] bg-[#2B9B62]" />
                    <div className="h-[6px] w-[160px] bg-gradient-to-b from-[#eedcc0] to-[#9b764c]" />
                    <div className="h-[5px] w-[10px] bg-[#F3F2E9]" />
                    <div className="h-[5px] w-[5px] rounded-r-full bg-[#A6FF6B]" />
                  </motion.div>

                  <div className="absolute bottom-4 right-4 rounded-full border border-[#F3F2E9]/15 bg-[#080A08]/75 px-3.5 py-1.5 backdrop-blur-md">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#A6FF6B]">
                      TABLE 1 &amp; TABLE 2
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </article>

          {/* ==============================================================
              CATEGORY 02 — PS5 GAMING ("CONSOLE ARENA")
              ============================================================== */}
          <article
            id="ps5"
            onMouseEnter={() => setPs5Hovered(true)}
            onMouseLeave={() => setPs5Hovered(false)}
            className="exp-card group relative overflow-hidden rounded-3xl border border-[#F3F2E9]/12 bg-[#111511] p-6 sm:p-10 lg:p-12"
          >
            <div
              className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-[#2563EB]/15 blur-[110px]"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-[#2B9B62]/18 blur-[110px]"
              aria-hidden="true"
            />

            <motion.div
              aria-hidden="true"
              animate={{
                x: ps5Hovered ? "125%" : "-125%",
                opacity: ps5Hovered ? 0.55 : 0,
              }}
              transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-[#A6FF6B]/14 to-transparent"
            />

            <div className="relative z-10 grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-6 order-2 lg:order-1 relative">
                <div className="exp-image-mask relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#F3F2E9]/12 bg-[#080A08]">
                  <Image
                    src={ps5.image}
                    alt="LOOP 8 PlayStation 5 console arena setup"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080A08]/80 via-transparent to-transparent" />

                  <motion.div
                    animate={{ y: [0, -7, 0] }}
                    transition={{
                      duration: 3.8,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="absolute top-4 right-4 flex items-center gap-2.5 rounded-2xl border border-[#F3F2E9]/15 bg-[#080A08]/80 px-4 py-2.5 backdrop-blur-md shadow-[0_12px_30px_rgba(0,0,0,0.5)]"
                  >
                    <Gamepad2 className="h-4 w-4 text-[#A6FF6B]" />
                    <span className="font-mono text-[11px] tracking-[0.18em] text-[#F3F2E9]">
                      △ ○ × □
                    </span>
                  </motion.div>

                  <div className="absolute bottom-4 left-4 rounded-full border border-[#60A5FA]/30 bg-[#080A08]/75 px-3.5 py-1.5 backdrop-blur-md">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#93C5FD]">
                      CONSOLE 1 &amp; CONSOLE 2
                    </span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col justify-between">
                <div>
                  <div className="mb-6 flex items-center gap-3">
                    <span className="font-mono text-xs tracking-[0.22em] text-[#A6FF6B]">
                      {ps5.index}
                    </span>
                    <span className="h-px w-8 bg-[#60A5FA]/60" />
                    <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#F3F2E9]/70">
                      {ps5.category}
                    </span>
                    <span className="ml-auto rounded-full border border-[#60A5FA]/30 bg-[#080A08]/60 px-3 py-1 font-mono text-[11px] text-[#93C5FD]">
                      ₹150 / HR
                    </span>
                  </div>

                  <h3 className="text-3xl sm:text-5xl font-bold uppercase tracking-[-0.03em] text-[#F3F2E9]">
                    {ps5.title}
                  </h3>
                  <p className="mt-4 max-w-lg text-base sm:text-lg text-[#F3F2E9]/78 leading-relaxed">
                    {ps5.description}
                  </p>

                  <ul className="mt-6 space-y-2.5">
                    {ps5.details.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm sm:text-base text-[#8B918A]"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#60A5FA]" />
                        <span className="text-[#F3F2E9]/82">{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7 border-t border-[#F3F2E9]/10 pt-6">
                    <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.24em] text-[#8B918A]">
                      FEATURED TITLES
                    </p>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      {ps5.games.map((game, i) => (
                        <motion.div
                          key={game.name}
                          initial={{ x: 18, opacity: 0 }}
                          whileInView={{ x: 0, opacity: 1 }}
                          viewport={{ once: true, amount: 0.4 }}
                          transition={{ delay: i * 0.08, duration: 0.45 }}
                          whileHover={{
                            y: -4,
                            borderColor: "rgba(166,255,107,0.45)",
                          }}
                          className="rounded-xl border border-[#F3F2E9]/10 bg-[#080A08]/80 px-3 py-3 transition-colors"
                        >
                          <span className="block font-mono text-[9px] tracking-[0.18em] text-[#2B9B62]">
                            {game.tag}
                          </span>
                          <span className="mt-1 block text-xs sm:text-sm font-semibold text-[#F3F2E9]">
                            {game.name}
                          </span>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-7 sm:mt-8">
                  <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="inline-block">
                    <Link
                      href="/booking"
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#F3F2E9]/20 bg-[#F3F2E9] px-5 py-2.5 sm:px-6 sm:py-3.5 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.15em] text-[#080A08] transition-colors hover:bg-[#A6FF6B] hover:border-[#A6FF6B]"
                    >
                      <span>{ps5.cta}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                    </Link>
                  </motion.div>
                </div>
              </div>
            </div>
          </article>

          {/* ==============================================================
              CATEGORY 03 — TABLE GAMES ("THE SOCIAL TABLE" EDITORIAL SLIDER)
              ============================================================== */}
          <article
            id="table-games"
            className="exp-card relative overflow-hidden rounded-3xl border border-[#C89B54]/20 bg-gradient-to-br from-[#16120D] via-[#111511] to-[#0A130D] p-6 sm:p-10 lg:p-12"
          >
            <div
              className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#C89B54]/12 blur-[110px]"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -left-24 -bottom-24 h-72 w-72 rounded-full bg-[#176B45]/18 blur-[110px]"
              aria-hidden="true"
            />

            <div className="relative z-10">
              {/* Header */}
              <div className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
                <div>
                  <div className="mb-4 flex items-center gap-3">
                    <span className="font-mono text-xs tracking-[0.22em] text-[#A6FF6B]">
                      {table.index}
                    </span>
                    <span className="h-px w-8 bg-[#C89B54]/60" />
                    <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#F3F2E9]/70">
                      {table.category}
                    </span>
                  </div>
                  <h3 className="text-3xl sm:text-5xl font-bold uppercase tracking-[-0.03em] text-[#F3F2E9]">
                    {table.title}
                  </h3>
                </div>
                <p className="max-w-md text-base sm:text-lg text-[#F3F2E9]/75 leading-relaxed">
                  {table.description}
                </p>
              </div>

              {/* Animated Horizontal Image Slider */}
              <TableGamesSlider slides={table.slides} />
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
