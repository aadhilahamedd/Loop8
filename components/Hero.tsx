"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface HeroProps {
  ready?: boolean;
}

export function Hero({ ready = true }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const bgVisualRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const cueStickRef = useRef<HTMLDivElement>(null);
  const eightBallRef = useRef<HTMLDivElement>(null);
  const line1Ref = useRef<HTMLSpanElement>(null);
  const line2Ref = useRef<HTMLSpanElement>(null);
  const copyRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const scrollIndRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!ready || !sectionRef.current) return;

      const prefersReduced =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (prefersReduced) return;

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      // Pool table visual glides subtly into position
      tl.fromTo(
        bgVisualRef.current,
        { scale: 1.07, opacity: 0.5 },
        { scale: 1.01, opacity: 1, duration: 1.25, ease: "power2.out" },
        0
      )
        // Clean, restrained line-by-line heading entrance
        .fromTo(
          [line1Ref.current, line2Ref.current],
          { yPercent: 100, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.85, stagger: 0.12, ease: "power3.out" },
          0.16
        )
        .fromTo(
          copyRef.current,
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.65 },
          0.42
        )
        .fromTo(
          ctaRef.current,
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6 },
          0.54
        )
        // Diagonal cue stick enters smoothly
        .fromTo(
          cueStickRef.current,
          { x: -140, y: 80, opacity: 0 },
          { x: 0, y: 0, opacity: 1, duration: 1.1, ease: "power3.out" },
          0.3
        )
        // 8-ball rolls slightly into resting spot
        .fromTo(
          eightBallRef.current,
          { x: -34, rotation: -62, opacity: 0, scale: 0.94 },
          { x: 0, rotation: 0, opacity: 1, scale: 1, duration: 1.0, ease: "power3.out" },
          0.4
        )
        .fromTo(
          scrollIndRef.current,
          { opacity: 0, y: 8 },
          { opacity: 1, y: 0, duration: 0.55 },
          0.8
        );

      // Desktop-only subtle scroll parallax (mobile stays 100% native 60fps scroll)
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        gsap.to(bgVisualRef.current, {
          yPercent: 8,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });

        gsap.to(eightBallRef.current, {
          y: -26,
          rotation: 16,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      });
    },
    { scope: sectionRef, dependencies: [ready] }
  );

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative flex min-h-[100svh] w-full items-end sm:items-center overflow-hidden bg-[#080A08] pt-28 pb-24 sm:pt-24 sm:pb-16"
    >
      {/* Background Cinematic Pool Table Photography — Rich & Dominant on Every Screen */}
      <div
        ref={bgVisualRef}
        className="pointer-events-none absolute inset-0 z-0 will-change-transform"
      >
        <Image
          src="/images/hero-pool.jpg"
          alt="LOOP 8 emerald green pool table in dramatic dark lighting"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[62%_38%] sm:object-center opacity-95 brightness-[0.88] contrast-[1.08] saturate-[1.15]"
        />
        {/* Clean directional vignette: keeps emerald pool table vivid while text stays razor-sharp */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#080A08] via-[#080A08]/45 to-[#080A08]/25 sm:bg-gradient-to-r sm:from-[#080A08]/92 sm:via-[#080A08]/48 sm:to-transparent" />
        <div className="hidden sm:block absolute inset-0 bg-gradient-to-t from-[#080A08]/90 via-transparent to-[#080A08]/45" />
      </div>

      {/* Pure Radial Gradient Emerald Light Reflection (no CSS blur filter) */}
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(circle_at_72%_28%,rgba(43,155,98,0.28)_0%,rgba(23,107,69,0.1)_38%,transparent_66%)]"
      />

      {/* Architectural Diagonal Pool Cue Stick Composition */}
      <div
        ref={cueStickRef}
        aria-hidden="true"
        className="pointer-events-none absolute right-[-12%] sm:right-[-4%] lg:right-[3%] bottom-[16%] sm:bottom-[20%] z-10 hidden sm:flex items-center -rotate-[24deg] will-change-transform opacity-90"
      >
        <div className="absolute -bottom-5 left-10 right-6 h-5 rounded-full bg-[#080A08]/75 blur-lg" />
        <div className="h-[7px] w-[7px] rounded-l-full bg-[#2B9B62] shadow-[0_0_12px_rgba(166,255,107,0.7)]" />
        <div className="h-[7px] w-[14px] bg-[#F3F2E9]" />
        <div
          className="h-[10px] w-[240px] lg:w-[320px] bg-gradient-to-b from-[#eedcc0] via-[#cca878] to-[#876238]"
          style={{ clipPath: "polygon(0 16%, 100% 0, 100% 100%, 0 84%)" }}
        />
        <div className="h-[12px] w-[10px] bg-[#2B9B62]" />
        <div className="h-[13px] w-[190px] lg:w-[240px] rounded-r-full bg-gradient-to-b from-[#252a25] via-[#0f120f] to-[#050605]" />
      </div>

      {/* Focal 3D Glossy 8-Ball */}
      <div
        ref={eightBallRef}
        aria-hidden="true"
        className="eight-ball-sphere pointer-events-none absolute right-[8%] sm:right-[14%] lg:right-[17%] top-[20%] sm:top-[25%] z-10 hidden sm:flex h-24 w-24 lg:h-32 lg:w-32 items-center justify-center rounded-full will-change-transform"
      >
        <div className="flex h-11 w-11 lg:h-14 lg:w-14 items-center justify-center rounded-full bg-[#F3F2E9] shadow-[inset_0_2px_4px_rgba(0,0,0,0.45)]">
          <span className="font-mono text-2xl lg:text-3xl font-extrabold leading-none text-[#080A08]">
            8
          </span>
        </div>
        <div className="ball-gloss absolute inset-0 rounded-full" />
        <div className="absolute inset-0 rounded-full ring-1 ring-inset ring-[#A6FF6B]/20" />
      </div>

      {/* Minimal Editorial Content */}
      <div className="relative z-20 mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="max-w-lg sm:max-w-xl">
          <h1 className="text-[2.75rem] sm:text-5xl lg:text-[4.5rem] font-bold uppercase leading-[0.96] tracking-[-0.035em] text-[#F3F2E9] drop-shadow-[0_4px_24px_rgba(0,0,0,0.65)]">
            <span className="block overflow-hidden">
              <span ref={line1Ref} className="block will-change-transform">
                YOUR GAME.
              </span>
            </span>
            <span className="block overflow-hidden">
              <span
                ref={line2Ref}
                className="block text-transparent bg-clip-text bg-gradient-to-r from-[#F3F2E9] via-[#F3F2E9] to-[#A6FF6B] will-change-transform"
              >
                YOUR LOOP.
              </span>
            </span>
          </h1>

          <p
            ref={copyRef}
            className="mt-4 sm:mt-5 max-w-md text-[15.5px] sm:text-lg leading-[1.6] text-[#F3F2E9]/88"
          >
            Pool, PS5, table games and good company. Find your next favourite
            way to play.
          </p>

          <div
            ref={ctaRef}
            className="mt-6 sm:mt-8 flex flex-wrap items-center gap-3 sm:gap-3.5"
          >
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              <Link
                href="/booking"
                className="group inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#2B9B62] px-5.5 py-3 sm:px-7 sm:py-3.5 text-xs sm:text-[13px] font-semibold uppercase tracking-[0.13em] text-[#080A08] shadow-[0_0_28px_rgba(43,155,98,0.4)] transition-colors hover:bg-[#A6FF6B]"
              >
                <span>BOOK YOUR GAME</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </motion.div>

            <motion.a
              href="#experiences"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-[#F3F2E9]/28 bg-[#080A08]/65 px-5.5 py-3 sm:px-7 sm:py-3.5 text-xs sm:text-[13px] font-semibold uppercase tracking-[0.13em] text-[#F3F2E9] transition-colors hover:border-[#2B9B62] hover:bg-[#176B45]/30"
            >
              <span>EXPLORE CLUB</span>
            </motion.a>
          </div>
        </div>
      </div>

      {/* Minimal Scroll Indicator */}
      <div
        ref={scrollIndRef}
        className="hidden sm:flex absolute bottom-7 left-1/2 z-20 -translate-x-1/2 flex-col items-center gap-2"
      >
        <a
          href="#experiences"
          aria-label="Scroll to experiences"
          className="group flex flex-col items-center gap-2 text-[#8B918A] transition-colors hover:text-[#A6FF6B]"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.26em]">
            SCROLL
          </span>
          <span className="flex h-8 w-5 items-start justify-center rounded-full border border-[#F3F2E9]/20 p-1">
            <ArrowDown className="h-3 w-3 animate-bounce text-[#A6FF6B]" />
          </span>
        </a>
      </div>
    </section>
  );
}
