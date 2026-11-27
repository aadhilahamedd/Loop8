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
        { y: 32, opacity: 0 },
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
        ".ws-image-frame",
        { clipPath: "inset(10% 0% 10% 0% round 20px)", scale: 1.06 },
        {
          clipPath: "inset(0% 0% 0% 0% round 20px)",
          scale: 1,
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".ws-image-frame",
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
      id="workspace"
      ref={sectionRef}
      className="relative w-full border-y border-[#F3F2E9]/8 bg-[#0B0E0B] py-16 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6">
            <p className="ws-reveal mb-4 font-mono text-xs uppercase tracking-[0.24em] text-[#2B9B62]">
              {workspace.label}
            </p>
            <h2 className="ws-reveal text-3xl sm:text-5xl lg:text-[3.4rem] font-bold uppercase leading-[0.98] tracking-[-0.035em] text-[#F3F2E9]">
              {workspace.heading[0]}
              <br />
              <span className="text-[#F3F2E9]/60">{workspace.heading[1]}</span>
            </h2>
            <p className="ws-reveal mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-[#8B918A]">
              {workspace.description}
            </p>

            {/* Calm Minimal Highlights Grid */}
            <div className="ws-reveal mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {workspace.highlights.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-[#F3F2E9]/8 bg-[#111511]/70 p-5 transition-colors hover:border-[#2B9B62]/40"
                >
                  <h3 className="text-sm font-semibold tracking-wide text-[#F3F2E9]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#8B918A]">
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
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#F3F2E9]/18 bg-[#111511] px-5 py-2.5 sm:px-7 sm:py-3.5 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.15em] text-[#F3F2E9] transition-colors hover:border-[#A6FF6B] hover:text-[#A6FF6B]"
              >
                <span>{workspace.cta}</span>
                <ArrowUpRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </motion.a>
            </div>
          </div>

          {/* Right Calm Workspace Visual */}
          <div className="lg:col-span-6">
            <div className="relative">
              <div className="ws-image-frame relative aspect-[3/2] w-full overflow-hidden rounded-3xl border border-[#F3F2E9]/10 bg-[#111511]">
                <Image
                  src={workspace.image}
                  alt="LOOP 8 calm laptop-friendly workspace corner"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080A08]/65 via-transparent to-transparent" />
              </div>

              {/* Minimal Animated Laptop / Cursor Visual Widget */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.6 }}
                className="mt-4 sm:mt-0 sm:absolute sm:-bottom-6 sm:left-6 flex items-center gap-3.5 rounded-2xl border border-[#2B9B62]/30 bg-[#080A08]/92 px-5 py-3.5 backdrop-blur-xl shadow-[0_20px_40px_rgba(0,0,0,0.6)]"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#176B45]/30 text-[#A6FF6B]">
                  <Laptop className="h-4 w-4" />
                </div>
                <div className="font-mono text-xs">
                  <div className="flex items-center gap-1.5 text-[#F3F2E9]">
                    <span>focus_mode</span>
                    <motion.span
                      animate={{ opacity: [1, 0, 1] }}
                      transition={{ duration: 1.1, repeat: Infinity, ease: "linear" }}
                      className="inline-block h-3.5 w-[2px] bg-[#A6FF6B]"
                      aria-hidden="true"
                    />
                  </div>
                  <span className="text-[10px] uppercase tracking-[0.18em] text-[#8B918A]">
                    WORK · STUDY · UNWIND
                  </span>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
