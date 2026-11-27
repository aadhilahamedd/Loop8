"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function SnacksDrinksSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const { snacksAndDrinks } = SITE_CONFIG;
  const items = snacksAndDrinks.categories;

  useGSAP(
    () => {
      if (!sectionRef.current) return;

      const prefersReduced =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReduced) return;

      gsap.fromTo(
        ".cafe-reveal",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".cafe-card-image",
        { clipPath: "inset(10% 0% 10% 0% round 16px)", scale: 1.06 },
        {
          clipPath: "inset(0% 0% 0% 0% round 16px)",
          scale: 1,
          duration: 0.95,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".cafe-gallery",
            start: "top 85%",
            once: true,
          },
        }
      );
    },
    { scope: sectionRef }
  );

  const scrollByCard = (direction: -1 | 1) => {
    const next = (activeIndex + direction + items.length) % items.length;
    setActiveIndex(next);
    if (trackRef.current) {
      const cardEl = trackRef.current.children[next] as HTMLElement | undefined;
      if (cardEl) {
        trackRef.current.scrollTo({
          left: cardEl.offsetLeft - 8,
          behavior: "smooth",
        });
      }
    }
  };

  return (
    <section
      id="snacks-drinks"
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-[#0E0D0B] py-16 sm:py-24 lg:py-32"
    >
      {/* Subtle warm café + emerald atmospheric glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-16 h-96 w-96 rounded-full bg-[#C89B54]/10 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-10 h-80 w-80 rounded-full bg-[#176B45]/16 blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        {/* Header Row */}
        <div className="mb-14 flex flex-col justify-between gap-6 border-b border-[#F3F2E9]/10 pb-10 lg:flex-row lg:items-end">
          <div>
            <p className="cafe-reveal mb-4 font-mono text-xs uppercase tracking-[0.24em] text-[#A6FF6B]">
              {snacksAndDrinks.label}
            </p>
            <h2 className="cafe-reveal text-4xl sm:text-6xl font-bold uppercase leading-[0.95] tracking-[-0.035em] text-[#F3F2E9]">
              {snacksAndDrinks.heading[0]}
              <br />
              <span className="text-[#F3F2E9]/72">
                {snacksAndDrinks.heading[1]}
              </span>
            </h2>
          </div>

          <div className="cafe-reveal flex flex-col items-start gap-5 lg:items-end">
            <p className="max-w-md text-base sm:text-lg leading-relaxed text-[#8B918A] lg:text-right">
              {snacksAndDrinks.description}
            </p>

            {/* Minimal Gallery Scroll Controls */}
            <div className="flex items-center gap-2.5">
              <motion.button
                type="button"
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.94 }}
                onClick={() => scrollByCard(-1)}
                aria-label="Previous refreshment category"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F3F2E9]/15 bg-[#111511]/80 text-[#F3F2E9] transition-colors hover:border-[#A6FF6B] hover:text-[#A6FF6B]"
              >
                <ArrowLeft className="h-4 w-4" />
              </motion.button>
              <motion.button
                type="button"
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.94 }}
                onClick={() => scrollByCard(1)}
                aria-label="Next refreshment category"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F3F2E9]/15 bg-[#111511]/80 text-[#F3F2E9] transition-colors hover:border-[#A6FF6B] hover:text-[#A6FF6B]"
              >
                <ArrowRight className="h-4 w-4" />
              </motion.button>
            </div>
          </div>
        </div>

        {/* Horizontal Editorial Menu Gallery */}
        <div
          ref={trackRef}
          className="cafe-gallery flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {items.map((item, idx) => (
            <motion.article
              key={item.id}
              onMouseEnter={() => setActiveIndex(idx)}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="group relative w-[82vw] sm:w-[320px] lg:w-[310px] shrink-0 snap-start overflow-hidden rounded-3xl border border-[#F3F2E9]/10 bg-[#121411] p-4 transition-colors hover:border-[#2B9B62]/45"
            >
              <div className="cafe-card-image relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#080A08]">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) 82vw, 320px"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080A08]/65 via-transparent to-transparent" />
                <span className="absolute left-3.5 top-3.5 rounded-full border border-[#F3F2E9]/15 bg-[#080A08]/75 px-2.5 py-1 font-mono text-[10px] tracking-[0.2em] text-[#A6FF6B] backdrop-blur-md">
                  {item.index}
                </span>
              </div>

              <div className="mt-4 px-1 pb-1">
                <span className="block font-mono text-[10px] uppercase tracking-[0.22em] text-[#8B918A]">
                  {item.subtitle}
                </span>
                <h3 className="mt-1.5 text-xl font-semibold tracking-tight text-[#F3F2E9] transition-colors group-hover:text-[#A6FF6B]">
                  {item.title}
                </h3>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Calm minimal pagination indicator */}
        <div className="mt-6 flex items-center justify-center gap-2">
          {items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setActiveIndex(idx);
                if (trackRef.current) {
                  const cardEl = trackRef.current.children[idx] as
                    | HTMLElement
                    | undefined;
                  if (cardEl) {
                    trackRef.current.scrollTo({
                      left: cardEl.offsetLeft - 8,
                      behavior: "smooth",
                    });
                  }
                }
              }}
              aria-label={`Highlight ${item.title}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                activeIndex === idx
                  ? "w-8 bg-[#A6FF6B]"
                  : "w-2 bg-[#F3F2E9]/20 hover:bg-[#2B9B62]"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
