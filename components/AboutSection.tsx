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
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.08,
          ease: "power2.out",
          force3D: true,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 84%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".about-image-mask",
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: "power2.out",
          force3D: true,
          scrollTrigger: {
            trigger: ".about-image-mask",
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
      id="about"
      ref={sectionRef}
      className="relative w-full bg-[#F6F2EB] py-16 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        {/* Top Editorial Row */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-5">
            <p className="about-reveal mb-3 sm:mb-4 font-mono text-xs uppercase tracking-[0.24em] text-[#6B442E]">
              {about.label}
            </p>
            <h2 className="about-reveal text-[2.3rem] sm:text-6xl font-bold uppercase leading-[0.95] tracking-[-0.035em] text-[#23150F]">
              MORE THAN
              <br />A GAME.
            </h2>
          </div>

          <div className="lg:col-span-7">
            <p className="about-reveal text-[15.5px] sm:text-xl leading-relaxed text-[#746257] font-normal">
              {about.body}
            </p>
          </div>
        </div>

        {/* Wide Editorial Lounge Visual */}
        <div className="mt-10 sm:mt-16">
          <div className="about-image-mask relative aspect-[16/10] sm:aspect-[21/10] w-full overflow-hidden rounded-3xl border border-[#23150F]/12 bg-[#23150F]">
            <Image
              src={about.image}
              alt="LOOP 8 luxury pool tables and gaming lounge interior"
              fill
              sizes="(max-width: 1280px) 100vw, 1280px"
              className="object-cover sepia-[0.18]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#23150F]/75 via-[#23150F]/10 to-transparent" />
            <div className="absolute bottom-4 left-4 sm:bottom-8 sm:left-8 flex items-center gap-3 rounded-full border border-[#F6F2EB]/20 bg-[#23150F]/85 px-4 py-2">
              <span className="h-2 w-2 rounded-full bg-[#D9B48A]" />
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#F6F2EB]">
                LOOP 8 · POOL &amp; PLAY CLUB
              </span>
            </div>
          </div>
        </div>

        {/* Minimal Visual Highlights */}
        <div className="about-reveal mt-8 sm:mt-10 grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6">
          {about.highlights.map((item) => (
            <div
              key={item.label}
              className="group rounded-2xl border border-[#23150F]/12 bg-[#EFE9DF] p-5 sm:p-6 transition-colors hover:border-[#6B442E]/45"
            >
              <span className="block font-mono text-3xl sm:text-4xl font-bold tracking-tight text-[#23150F]">
                {item.value}
              </span>
              <span className="mt-2 block text-xs sm:text-sm uppercase tracking-[0.14em] text-[#746257]">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
