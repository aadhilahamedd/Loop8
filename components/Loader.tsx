"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Loop8Logo } from "./Loop8Logo";

gsap.registerPlugin(useGSAP);

interface LoaderProps {
  onComplete?: () => void;
}

const SESSION_KEY = "loop8_intro_seen";

export function Loader({ onComplete }: LoaderProps) {
  const [visible, setVisible] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const aimLineRef = useRef<HTMLDivElement>(null);
  const targetSpotRef = useRef<HTMLDivElement>(null);
  const cueRef = useRef<HTMLDivElement>(null);
  const cueBallWrapRef = useRef<HTMLDivElement>(null);
  const cueBallInnerRef = useRef<HTMLDivElement>(null);
  const eightBallWrapRef = useRef<HTMLDivElement>(null);
  const eightBallFaceRef = useRef<HTMLDivElement>(null);
  const impactRingRef = useRef<HTMLDivElement>(null);
  const trailRef = useRef<HTMLDivElement>(null);
  const brandRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const progressTextRef = useRef<HTMLSpanElement>(null);
  const finishedRef = useRef(false);

  const finishLoader = () => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    try {
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // Ignore storage errors
    }
    setVisible(false);
    onComplete?.();
  };

  useEffect(() => {
    try {
      if (sessionStorage.getItem(SESSION_KEY) === "1") {
        finishLoader();
        return;
      }
    } catch {
      // Continue normally
    }

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      finishLoader();
      return;
    }

    const failsafe = window.setTimeout(() => {
      finishLoader();
    }, 2800);

    return () => window.clearTimeout(failsafe);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useGSAP(
    () => {
      if (!visible || !containerRef.current) return;

      const prefersReduced =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReduced) return;

      const progObj = { value: 0 };

      const tl = gsap.timeline({
        defaults: { ease: "power3.out", force3D: true },
        onComplete: () => {
          finishLoader();
        },
      });

      gsap.set(cueRef.current, { xPercent: -130, opacity: 0 });
      gsap.set(aimLineRef.current, {
        scaleX: 0,
        opacity: 0,
        transformOrigin: "left center",
      });
      gsap.set(targetSpotRef.current, { scale: 0.5, opacity: 0 });
      gsap.set(cueBallWrapRef.current, { x: -82, scale: 0.92, opacity: 0 });
      gsap.set(eightBallWrapRef.current, { scale: 0.78, opacity: 0 });
      gsap.set(impactRingRef.current, { scale: 0.2, opacity: 0 });
      gsap.set(trailRef.current, {
        scaleX: 0,
        opacity: 0,
        transformOrigin: "left center",
      });
      gsap.set(brandRef.current, { y: 12, opacity: 0 });
      gsap.set(progressBarRef.current, {
        scaleX: 0,
        transformOrigin: "left center",
      });

      // Zero-re-render GPU progress bar & direct textContent counter
      tl.to(
        progressBarRef.current,
        { scaleX: 1, duration: 1.55, ease: "power2.inOut" },
        0.05
      ).to(
        progObj,
        {
          value: 100,
          duration: 1.55,
          ease: "power2.inOut",
          onUpdate: () => {
            if (progressTextRef.current) {
              progressTextRef.current.textContent = `${String(
                Math.round(progObj.value)
              ).padStart(2, "0")}%`;
            }
          },
        },
        0.05
      );

      // 1. Cue ball, target spot & brand appear
      tl.to(
        cueBallWrapRef.current,
        { opacity: 1, scale: 1, duration: 0.28 },
        0.04
      )
        .to(targetSpotRef.current, { opacity: 1, scale: 1, duration: 0.28 }, 0.08)
        .to(brandRef.current, { y: 0, opacity: 1, duration: 0.35 }, 0.1)
        // 2. Cue glides in, aims, pulls back
        .to(cueRef.current, { xPercent: -56, opacity: 1, duration: 0.32 }, 0.08)
        .to(aimLineRef.current, { scaleX: 1, opacity: 0.65, duration: 0.2 }, 0.26)
        .to(cueRef.current, { xPercent: -64, duration: 0.14, ease: "sine.inOut" }, 0.4)
        // 3. Crisp strike forward
        .to(cueRef.current, { xPercent: -44, duration: 0.1, ease: "power4.in" }, 0.54)
        .to(aimLineRef.current, { opacity: 0, duration: 0.1 }, 0.62)
        // Emerald shockwave ring
        .to(impactRingRef.current, { scale: 2.3, opacity: 0.85, duration: 0.18 }, 0.63)
        .to(impactRingRef.current, { scale: 3.3, opacity: 0, duration: 0.26 }, 0.78)
        // Cue recoils out
        .to(cueRef.current, { xPercent: -130, opacity: 0, duration: 0.35, ease: "power2.in" }, 0.7)
        // Speed trail
        .to(trailRef.current, { scaleX: 1, opacity: 0.65, duration: 0.16 }, 0.65)
        .to(trailRef.current, { scaleX: 0.15, opacity: 0, duration: 0.25, ease: "power2.in" }, 0.82)
        // 4. Cue ball rolls smoothly to center
        .to(cueBallWrapRef.current, { x: 0, duration: 0.44, ease: "power3.out" }, 0.65)
        .to(cueBallInnerRef.current, { rotation: 420, duration: 0.48, ease: "power2.out" }, 0.65)
        .to(targetSpotRef.current, { scale: 1.35, opacity: 0, duration: 0.2 }, 0.96)
        // 5. Morph into 3D 8-ball
        .to(cueBallWrapRef.current, { scale: 1.05, opacity: 0, duration: 0.18 }, 1.02)
        .to(eightBallWrapRef.current, { scale: 1, opacity: 1, duration: 0.24, ease: "back.out(1.3)" }, 1.04)
        .fromTo(
          eightBallFaceRef.current,
          { x: -16, y: 8, rotation: -32, scale: 0.84 },
          { x: 0, y: 0, rotation: 0, scale: 1, duration: 0.45, ease: "power3.out" },
          1.06
        )
        // 6. Pure GPU transform exit (zero clip-path repaint!)
        .to(
          [stageRef.current, brandRef.current],
          { y: -16, opacity: 0, duration: 0.24, ease: "power2.in" },
          1.6
        )
        .to(
          containerRef.current,
          { yPercent: -100, duration: 0.48, ease: "power4.inOut" },
          1.68
        );
    },
    { scope: containerRef, dependencies: [visible] }
  );

  if (!visible) return null;

  return (
    <div
      ref={containerRef}
      role="status"
      aria-label="Loading LOOP 8"
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#070B08] felt-texture will-change-transform"
    >
      {/* Pool Table Rail Architecture */}
      <div
        className="pointer-events-none absolute inset-4 sm:inset-8 rounded-3xl border border-[#2B9B62]/20"
        aria-hidden="true"
      >
        <div className="absolute -left-1.5 -top-1.5 h-5 w-5 rounded-full border border-[#2B9B62]/40 bg-[#050705]" />
        <div className="absolute -right-1.5 -top-1.5 h-5 w-5 rounded-full border border-[#2B9B62]/40 bg-[#050705]" />
        <div className="absolute -left-1.5 -bottom-1.5 h-5 w-5 rounded-full border border-[#2B9B62]/40 bg-[#050705]" />
        <div className="absolute -right-1.5 -bottom-1.5 h-5 w-5 rounded-full border border-[#2B9B62]/40 bg-[#050705]" />
        <div className="absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-[#2B9B62]/15 to-transparent" />
      </div>

      {/* Pure radial gradient overhead pool-lamp glow (no CSS blur filter) */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_40%_at_50%_48%,rgba(43,155,98,0.22)_0%,rgba(23,107,69,0.08)_45%,transparent_72%)]"
        aria-hidden="true"
      />

      {/* Interactive Cue & Ball Stage */}
      <div
        ref={stageRef}
        className="relative flex h-44 sm:h-48 w-full max-w-xl scale-[0.76] sm:scale-100 items-center justify-center will-change-transform"
      >
        <div
          className="absolute left-1/2 top-1/2 h-px w-[84%] -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-transparent via-[#F3F2E9]/10 to-transparent"
          aria-hidden="true"
        />

        {/* Center Target Spot Ring */}
        <div
          ref={targetSpotRef}
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[#A6FF6B]/30"
        >
          <span className="absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#A6FF6B]/60" />
        </div>

        {/* Precision Aiming Line */}
        <div
          ref={aimLineRef}
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-[1.5px] w-[82px] -translate-x-[82px] -translate-y-1/2 bg-gradient-to-r from-[#A6FF6B]/85 via-[#A6FF6B]/40 to-transparent"
        />

        {/* Pool Cue Stick */}
        <div
          ref={cueRef}
          className="pointer-events-none absolute left-1/2 top-1/2 flex -translate-y-1/2 items-center will-change-transform"
          style={{ width: "360px", marginLeft: "-198px" }}
          aria-hidden="true"
        >
          <div className="h-[11px] w-[138px] rounded-l-full bg-gradient-to-b from-[#272c27] via-[#0f120f] to-[#050605]" />
          <div className="h-[10px] w-[3px] bg-[#C89B54]" />
          <div className="h-[10px] w-[8px] bg-[#2B9B62]" />
          <div
            className="h-[8px] w-[190px] bg-gradient-to-b from-[#f0dec0] via-[#d2b184] to-[#8a673f]"
            style={{ clipPath: "polygon(0 0, 100% 18%, 100% 82%, 0 100%)" }}
          />
          <div className="h-[6px] w-[12px] bg-[#F3F2E9]" />
          <div className="h-[6px] w-[5px] rounded-r-full bg-[#A6FF6B]" />
        </div>

        {/* Impact Shockwave Ring */}
        <div
          ref={impactRingRef}
          className="pointer-events-none absolute left-1/2 top-1/2 h-12 w-12 -translate-x-[106px] -translate-y-1/2 rounded-full border border-[#A6FF6B]/80 will-change-transform"
          aria-hidden="true"
        />

        {/* Rolling Speed Trail */}
        <div
          ref={trailRef}
          className="pointer-events-none absolute left-1/2 top-1/2 h-6 w-28 -translate-x-[104px] -translate-y-1/2 rounded-full bg-gradient-to-r from-transparent via-[#A6FF6B]/22 to-[#F3F2E9]/32 will-change-transform"
          aria-hidden="true"
        />

        {/* White Cue Ball */}
        <div
          ref={cueBallWrapRef}
          className="cue-ball-sphere absolute left-1/2 top-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full will-change-transform"
          aria-hidden="true"
        >
          <div ref={cueBallInnerRef} className="relative h-full w-full will-change-transform">
            <span className="absolute left-[26%] top-[34%] h-1.5 w-1.5 rounded-full bg-[#176B45]/85" />
            <span className="absolute right-[24%] bottom-[32%] h-1.5 w-1.5 rounded-full bg-[#176B45]/55" />
          </div>
          <div className="ball-gloss pointer-events-none absolute inset-0 rounded-full" />
        </div>

        {/* 3D Glossy Black 8-Ball */}
        <div
          ref={eightBallWrapRef}
          className="eight-ball-sphere absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center overflow-hidden rounded-full will-change-transform"
          aria-hidden="true"
        >
          <div
            ref={eightBallFaceRef}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F3F2E9] will-change-transform"
          >
            <span className="font-mono text-lg font-extrabold leading-none text-[#080A08]">
              8
            </span>
          </div>
          <div className="ball-gloss pointer-events-none absolute inset-0 rounded-full" />
          <div className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-[#A6FF6B]/22" />
        </div>
      </div>

      {/* Minimal Brand & GPU-driven Progress Bar */}
      <div ref={brandRef} className="mt-7 flex flex-col items-center gap-4">
        <Loop8Logo size="md" />
        <div className="flex items-center gap-3">
          <div className="h-[2px] w-36 overflow-hidden rounded-full bg-[#F3F2E9]/10">
            <div
              ref={progressBarRef}
              className="h-full w-full rounded-full bg-gradient-to-r from-[#176B45] via-[#2B9B62] to-[#A6FF6B] will-change-transform"
            />
          </div>
          <span
            ref={progressTextRef}
            className="w-9 font-mono text-[11px] tracking-[0.2em] text-[#8B918A]"
          >
            00%
          </span>
        </div>
      </div>

      {/* Skip Button */}
      <button
        type="button"
        onClick={finishLoader}
        className="absolute bottom-7 right-7 sm:bottom-10 sm:right-10 font-mono text-[10px] uppercase tracking-[0.24em] text-[#8B918A] transition-colors hover:text-[#A6FF6B]"
      >
        SKIP →
      </button>
    </div>
  );
}
