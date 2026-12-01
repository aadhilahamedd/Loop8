"use client";

import React, { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { motion } from "framer-motion";
import { ArrowUpRight, Laptop } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function WorkspaceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { workspace } = SITE_CONFIG;

  useGSAP(
    () => {
      if (!sectionRef.current) return;

      const prefersReduced =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReduced) return;

      gsap.fromTo(
        ".ws-reveal",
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
        ".ws-image-frame",
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: "power2.out",
          force3D: true,
          scrollTrigger: {
            trigger: ".ws-image-frame",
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
      id="workspace"
      ref={sectionRef}
      className="relative w-full bg-[#F6F2EB] py-16 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6">
            <p className="ws-reveal mb-3 sm:mb-4 font-mono text-xs uppercase tracking-[0.24em] text-[#6B442E]">
              {workspace.label}
            </p>
            <h2 className="ws-reveal text-[2.25rem] sm:text-5xl lg:text-[3.4rem] font-bold uppercase leading-[0.98] tracking-[-0.035em] text-[#23150F]">
              {workspace.heading[0]}
              <br />
              <span className="text-[#746257]">{workspace.heading[1]}</span>
            </h2>
            <p className="ws-reveal mt-5 sm:mt-6 max-w-xl text-[15px] sm:text-lg leading-relaxed text-[#746257]">
              {workspace.description}
            </p>

            {/* Calm Minimal Highlights Grid */}
            <div className="ws-reveal mt-8 sm:mt-10 grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
              {workspace.highlights.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-[#23150F]/12 bg-[#FCF9F4] p-5 transition-colors hover:border-[#6B442E]/45"
                >
                  <h3 className="text-[15px] sm:text-sm font-semibold tracking-wide text-[#23150F]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] sm:text-sm leading-relaxed text-[#746257]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="ws-reveal mt-7 sm:mt-9">
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#23150F]/25 bg-[#23150F] px-5 py-2.5 sm:px-7 sm:py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F6F2EB] transition-colors hover:bg-[#6B442E] hover:border-[#6B442E]"
              >
                <span>{workspace.cta}</span>
                <ArrowUpRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </motion.a>
            </div>
          </div>

          {/* Right Calm Workspace Visual */}
          <div className="lg:col-span-6">
            <div className="relative">
              <div className="ws-image-frame relative aspect-[3/2] w-full overflow-hidden rounded-3xl border border-[#23150F]/12 bg-[#23150F]">
                <Image
                  src={workspace.image}
                  alt="LOOP 8 calm laptop-friendly workspace corner"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover sepia-[0.18]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#23150F]/65 via-transparent to-transparent" />
              </div>

              {/* Minimal Laptop / Cursor Visual Widget */}
              <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-6 sm:left-6 flex items-center gap-3.5 rounded-2xl border border-[#C89D70]/35 bg-[#23150F] px-5 py-3.5 shadow-[0_16px_32px_rgba(35,21,15,0.28)]">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#6B442E]/45 text-[#D9B48A]">
                  <Laptop className="h-4 w-4" />
                </div>
                <div className="font-mono text-xs">
                  <div className="flex items-center gap-1.5 text-[#F6F2EB]">
                    <span>focus_mode</span>
                    <span
                      className="inline-block h-3.5 w-[2px] animate-pulse bg-[#D9B48A]"
                      aria-hidden="true"
                    />
                  </div>
                  <span className="text-[10px] uppercase tracking-[0.18em] text-[#B8A89B]">
                    WORK · STUDY · UNWIND
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
