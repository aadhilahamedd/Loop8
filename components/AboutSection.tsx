"use client";

import React, { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { SITE_CONFIG } from "@/lib/site-config";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { about } = SITE_CONFIG;

  useGSAP(
    () => {
      if (!sectionRef.current) return;

      const prefersReduced =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReduced) return;

      gsap.fromTo(
        ".about-reveal",
        { y: 34, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 78%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".about-image-mask",
        { clipPath: "inset(0% 0% 14% 0% round 24px)", scale: 1.07 },
        {
          clipPath: "inset(0% 0% 0% 0% round 24px)",
          scale: 1,
          duration: 1.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".about-image-mask",
            start: "top 82%",
            once: true,
          },
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative w-full bg-[#080A08] py-16 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        {/* Top Editorial Row */}
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-5">
            <p className="about-reveal mb-4 font-mono text-xs uppercase tracking-[0.24em] text-[#A6FF6B]">
              {about.label}
            </p>
            <h2 className="about-reveal text-4xl sm:text-6xl font-bold uppercase leading-[0.95] tracking-[-0.035em] text-[#F3F2E9]">
              MORE THAN
              <br />A GAME.
            </h2>
          </div>

          <div className="lg:col-span-7">
            <p className="about-reveal text-lg sm:text-xl leading-relaxed text-[#F3F2E9]/80 font-normal">
              {about.body}
            </p>
          </div>
        </div>

        {/* Wide Editorial Lounge Visual */}
        <div className="mt-12 sm:mt-16">
          <div className="about-image-mask relative aspect-[16/9] sm:aspect-[21/10] w-full overflow-hidden rounded-3xl border border-[#F3F2E9]/10 bg-[#111511]">
            <Image
              src={about.image}
              alt="LOOP 8 luxury pool tables and gaming lounge interior"
              fill
              sizes="(max-width: 1280px) 100vw, 1280px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#080A08]/75 via-[#080A08]/10 to-transparent" />
            <div className="absolute bottom-5 left-5 sm:bottom-8 sm:left-8 flex items-center gap-3 rounded-full border border-[#F3F2E9]/15 bg-[#080A08]/75 px-4 py-2 backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-[#2B9B62]" />
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#F3F2E9]">
                LOOP 8 · POOL &amp; PLAY CLUB
              </span>
            </div>
          </div>
        </div>

        {/* Minimal Visual Highlights */}
        <div className="about-reveal mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {about.highlights.map((item) => (
            <div
              key={item.label}
              className="group rounded-2xl border border-[#F3F2E9]/10 bg-[#111511]/60 p-6 transition-colors hover:border-[#2B9B62]/45"
            >
              <span className="block font-mono text-3xl sm:text-4xl font-bold tracking-tight text-[#A6FF6B]">
                {item.value}
              </span>
              <span className="mt-2 block text-xs sm:text-sm uppercase tracking-[0.14em] text-[#F3F2E9]/75">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
