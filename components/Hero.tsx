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

      const tl = gsap.timeline({ defaults: { ease: "power3.out", force3D: true } });

      tl.fromTo(
        bgVisualRef.current,
        { scale: 1.05, opacity: 0.65 },
        { scale: 1.01, opacity: 1, duration: 1.1, ease: "power2.out" },
        0
      )
        .fromTo(
          [line1Ref.current, line2Ref.current],
          { yPercent: 100, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.75, stagger: 0.1, ease: "power3.out" },
          0.12
        )
        .fromTo(
          copyRef.current,
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55 },
          0.34
        )
        .fromTo(
          ctaRef.current,
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55 },
          0.44
        )
        .fromTo(
          scrollIndRef.current,
          { opacity: 0, y: 8 },
          { opacity: 1, y: 0, duration: 0.5 },
          0.7
        );

      // Desktop-only subtle scroll parallax
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        gsap.to(bgVisualRef.current, {
          yPercent: 7,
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
      className="relative flex min-h-[100svh] w-full items-end sm:items-center overflow-hidden bg-[#1D110C] pt-28 pb-20 sm:pt-24 sm:pb-16"
    >
      {/* Clean, Simple, No-People Pool Lounge Background */}
      <div
        ref={bgVisualRef}
        className="pointer-events-none absolute inset-0 z-0 will-change-transform"
      >
        <Image
          src="/images/hero-clean.jpg"
          alt="LOOP 8 emerald green felt and dark walnut pool table"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[64%_42%] sm:object-center opacity-95 brightness-[0.9] contrast-[1.04]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1D110C] via-[#1D110C]/48 to-[#1D110C]/25 sm:bg-gradient-to-r sm:from-[#1D110C]/92 sm:via-[#1D110C]/46 sm:to-transparent" />
        <div className="hidden sm:block absolute inset-0 bg-gradient-to-t from-[#1D110C]/85 via-transparent to-[#1D110C]/40" />
      </div>

      {/* Minimal Editorial Content */}
      <div className="relative z-20 mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="max-w-lg">
          <h1 className="text-[2.15rem] sm:text-[2.85rem] lg:text-[3.5rem] font-bold uppercase leading-[1.02] tracking-[-0.03em] text-[#F6F2EB] drop-shadow-[0_4px_20px_rgba(18,10,6,0.65)]">
            <span className="block overflow-hidden">
              <span ref={line1Ref} className="block will-change-transform">
                YOUR GAME.
              </span>
            </span>
            <span className="block overflow-hidden">
              <span
                ref={line2Ref}
                className="block text-transparent bg-clip-text bg-gradient-to-r from-[#F6F2EB] via-[#F6F2EB] to-[#D9B48A] will-change-transform"
              >
                YOUR LOOP.
              </span>
            </span>
          </h1>

          <p
            ref={copyRef}
            className="mt-4 max-w-md text-[15px] sm:text-base lg:text-lg leading-[1.6] text-[#F6F2EB]/86"
          >
            Pool, PS5, table games and good company. Find your next favourite
            way to play.
          </p>

          <div
            ref={ctaRef}
            className="mt-7 flex flex-wrap items-center gap-3 sm:gap-4"
          >
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Link
                href="/booking"
                className="group inline-flex min-h-[50px] items-center justify-center gap-3 rounded-full bg-[#F6F2EB] pl-6 pr-2.5 py-2 text-xs sm:text-[13px] font-semibold uppercase tracking-[0.15em] text-[#23150F] ring-1 ring-[#D9B48A]/50 shadow-[0_14px_34px_rgba(12,6,3,0.5)] transition-all hover:bg-[#EFE6D8]"
              >
                <span>BOOK YOUR GAME</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#23150F] text-[#F6F2EB] transition-transform duration-200 group-hover:scale-105 group-hover:bg-[#6B442E]">
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            </motion.div>

            <motion.a
              href="#experiences"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="group inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full border border-[#D9B48A]/45 bg-[#1D110C]/75 px-6 py-3 text-xs sm:text-[13px] font-semibold uppercase tracking-[0.15em] text-[#F6F2EB] transition-all hover:border-[#F6F2EB] hover:bg-[#2E1C14]"
            >
              <span>EXPLORE CLUB</span>
              <ArrowDown className="h-3.5 w-3.5 text-[#D9B48A] transition-transform duration-200 group-hover:translate-y-0.5" />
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
          className="group flex flex-col items-center gap-2 text-[#B8A89B] transition-colors hover:text-[#D9B48A]"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.26em]">
            SCROLL
          </span>
          <span className="flex h-8 w-5 items-start justify-center rounded-full border border-[#F6F2EB]/25 p-1">
            <ArrowDown className="h-3 w-3 animate-bounce text-[#D9B48A]" />
          </span>
        </a>
      </div>
    </section>
  );
}
