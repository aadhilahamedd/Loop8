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
        ".cafe-card-image",
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.06,
          ease: "power2.out",
          force3D: true,
          scrollTrigger: {
            trigger: ".cafe-gallery",
            start: "top 88%",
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
      className="relative w-full overflow-hidden bg-[#23150F] py-16 sm:py-24 lg:py-32 coffee-atmosphere"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_88%_18%,rgba(200,157,112,0.14),transparent_42%),radial-gradient(circle_at_12%_85%,rgba(107,68,46,0.18),transparent_45%)]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8">
        {/* Header Row */}
        <div className="mb-12 sm:mb-14 flex flex-col justify-between gap-6 border-b border-[#F6F2EB]/12 pb-8 sm:pb-10 lg:flex-row lg:items-end">
          <div>
            <div className="cafe-reveal mb-3 sm:mb-4 flex flex-wrap items-center gap-3">
              <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#D9B48A]">
                {snacksAndDrinks.label}
              </p>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D9B48A]/45 bg-[#D9B48A]/15 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D9B48A]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#D9B48A] animate-pulse" />
                CAFÉ LAUNCHING SOON
              </span>
            </div>
            <h2 className="cafe-reveal text-[2.25rem] sm:text-6xl font-bold uppercase leading-[0.95] tracking-[-0.035em] text-[#F6F2EB]">
              {snacksAndDrinks.heading[0]}
              <br />
              <span className="text-[#D9B48A]">
                {snacksAndDrinks.heading[1]}
              </span>
            </h2>
          </div>

          <div className="cafe-reveal flex flex-col items-start gap-5 lg:items-end">
            <p className="max-w-md text-[15px] sm:text-lg leading-relaxed text-[#B8A89B] lg:text-right">
              {snacksAndDrinks.description} Snacks available now — drinks &amp;
              café menu launching soon.
            </p>

            <div className="flex items-center gap-2.5">
              <motion.button
                type="button"
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.94 }}
                onClick={() => scrollByCard(-1)}
                aria-label="Previous refreshment category"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F6F2EB]/18 bg-[#1A0F0A]/80 text-[#F6F2EB] transition-colors hover:border-[#D9B48A] hover:text-[#D9B48A]"
              >
                <ArrowLeft className="h-4 w-4" />
              </motion.button>
              <motion.button
                type="button"
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.94 }}
                onClick={() => scrollByCard(1)}
                aria-label="Next refreshment category"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F6F2EB]/18 bg-[#1A0F0A]/80 text-[#F6F2EB] transition-colors hover:border-[#D9B48A] hover:text-[#D9B48A]"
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
              className="group relative w-[82vw] sm:w-[320px] lg:w-[310px] shrink-0 snap-start overflow-hidden rounded-3xl border border-[#C89D70]/20 bg-[#2E1C14] p-4 transition-colors hover:border-[#D9B48A]/55"
            >
              <div className="cafe-card-image relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#1A0F0A]">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) 82vw, 320px"
                  className="object-cover sepia-[0.14] transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A0F0A]/65 via-transparent to-transparent" />
                <span className="absolute left-3.5 top-3.5 rounded-full border border-[#F6F2EB]/20 bg-[#23150F]/85 px-2.5 py-1 font-mono text-[10px] tracking-[0.2em] text-[#D9B48A]">
                  {item.index}
                </span>
                <span
                  className={`absolute right-3.5 top-3.5 rounded-full px-2.5 py-1 font-mono text-[9px] font-semibold uppercase tracking-[0.18em] ${
                    item.available
                      ? "bg-[#F6F2EB] text-[#23150F]"
                      : "border border-[#D9B48A]/35 bg-[#23150F]/85 text-[#F6F2EB]/85"
                  }`}
                >
                  {item.available ? "Available Now" : "Coming Soon"}
                </span>
              </div>

              <div className="mt-4 px-1 pb-1">
                <span className="block font-mono text-[10px] uppercase tracking-[0.22em] text-[#B8A89B]">
                  {item.subtitle}
                </span>
                <h3 className="mt-1.5 text-xl font-semibold tracking-tight text-[#F6F2EB] transition-colors group-hover:text-[#D9B48A]">
                  {item.title}
                </h3>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Minimal pagination indicator */}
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
                  ? "w-8 bg-[#D9B48A]"
                  : "w-2 bg-[#F6F2EB]/22 hover:bg-[#C89D70]"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
