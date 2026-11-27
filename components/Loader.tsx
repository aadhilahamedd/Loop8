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
  const [progress, setProgress] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const lampRef = useRef<HTMLDivElement>(null);
  const aimLineRef = useRef<HTMLDivElement>(null);
  const targetSpotRef = useRef<HTMLDivElement>(null);
  const cueRef = useRef<HTMLDivElement>(null);
  const cueBallWrapRef = useRef<HTMLDivElement>(null);
  const cueBallInnerRef = useRef<HTMLDivElement>(null);
  const cueBallShadowRef = useRef<HTMLDivElement>(null);
  const eightBallWrapRef = useRef<HTMLDivElement>(null);
  const eightBallFaceRef = useRef<HTMLDivElement>(null);
  const impactGlowRef = useRef<HTMLDivElement>(null);
  const impactRing1Ref = useRef<HTMLDivElement>(null);
  const impactRing2Ref = useRef<HTMLDivElement>(null);
  const chalkSparksRef = useRef<HTMLDivElement>(null);
  const trailRef = useRef<HTMLDivElement>(null);
  const brandRef = useRef<HTMLDivElement>(null);
  const finishedRef = useRef(false);

  const finishLoader = () => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    try {
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // Ignore storage errors in restricted environments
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

    // Hard safety timeout so loader can never block the website
    const failsafe = window.setTimeout(() => {
      finishLoader();
    }, 3600);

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
      const sparks = chalkSparksRef.current
        ? Array.from(chalkSparksRef.current.children)
        : [];

      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        onComplete: () => {
          finishLoader();
        },
      });

      // Initial states
      gsap.set(lampRef.current, { opacity: 0, scale: 0.85 });
      gsap.set(cueRef.current, { xPercent: -135, opacity: 0 });
      gsap.set(aimLineRef.current, { scaleX: 0, opacity: 0, transformOrigin: "left center" });
      gsap.set(targetSpotRef.current, { scale: 0.4, opacity: 0 });
      gsap.set(cueBallWrapRef.current, { x: -86, scale: 0.9, opacity: 0 });
      gsap.set(cueBallShadowRef.current, { x: -86, scaleX: 0.85, opacity: 0 });
      gsap.set(eightBallWrapRef.current, { scale: 0.78, opacity: 0 });
      gsap.set(impactGlowRef.current, { scale: 0.2, opacity: 0 });
      gsap.set([impactRing1Ref.current, impactRing2Ref.current], {
        scale: 0.15,
        opacity: 0,
      });
      gsap.set(sparks, { x: 0, y: 0, scale: 0, opacity: 0 });
      gsap.set(trailRef.current, {
        scaleX: 0,
        opacity: 0,
        transformOrigin: "left center",
      });
      gsap.set(brandRef.current, { y: 14, opacity: 0 });

      // Smooth progress bar across the sequence
      tl.to(
        progObj,
        {
          value: 100,
          duration: 2.15,
          ease: "power2.inOut",
          onUpdate: () => setProgress(Math.round(progObj.value)),
        },
        0.08
      );

      // 1. Overhead emerald pool lamp warms up, cue ball & target spot appear
      tl.to(lampRef.current, { opacity: 1, scale: 1, duration: 0.5 }, 0)
        .to(
          [cueBallWrapRef.current, cueBallShadowRef.current],
          { opacity: 1, scale: 1, duration: 0.35, ease: "power2.out" },
          0.06
        )
        .to(
          targetSpotRef.current,
          { opacity: 1, scale: 1, duration: 0.35 },
          0.12
        )
        .to(brandRef.current, { y: 0, opacity: 1, duration: 0.45 }, 0.14)
        // 2. Cue enters smoothly & aiming sightline locks onto the center spot
        .to(
          cueRef.current,
          { xPercent: -56, opacity: 1, duration: 0.38, ease: "power2.out" },
          0.1
        )
        .to(
          aimLineRef.current,
          { scaleX: 1, opacity: 0.7, duration: 0.26, ease: "power2.out" },
          0.32
        )
        // 3. Deliberate pull-back for tactile anticipation
        .to(
          cueRef.current,
          { xPercent: -65, duration: 0.2, ease: "sine.inOut" },
          0.48
        )
        // 4. Crisp strike forward!
        .to(
          cueRef.current,
          { xPercent: -44, duration: 0.11, ease: "power4.in" },
          0.68
        )
        .to(
          aimLineRef.current,
          { opacity: 0, duration: 0.12 },
          0.76
        )
        // Subtle tactile micro-shake on the table stage at impact
        .to(
          stageRef.current,
          { x: 3, duration: 0.04, ease: "power2.out" },
          0.78
        )
        .to(
          stageRef.current,
          { x: -2, duration: 0.05, ease: "power2.inOut" },
          0.82
        )
        .to(
          stageRef.current,
          { x: 0, duration: 0.08, ease: "power2.out" },
          0.87
        )
        // Neon emerald impact flash + dual shockwaves + chalk dust sparks
        .to(
          impactGlowRef.current,
          { scale: 1.6, opacity: 1, duration: 0.14, ease: "power2.out" },
          0.78
        )
        .to(
          impactGlowRef.current,
          { scale: 2.5, opacity: 0, duration: 0.4, ease: "power2.out" },
          0.92
        )
        .to(
          impactRing1Ref.current,
          { scale: 2.2, opacity: 0.85, duration: 0.2, ease: "power2.out" },
          0.78
        )
        .to(
          impactRing1Ref.current,
          { scale: 3.4, opacity: 0, duration: 0.32, ease: "power2.out" },
          0.95
        )
        .to(
          impactRing2Ref.current,
          { scale: 1.8, opacity: 0.55, duration: 0.22, ease: "power2.out" },
          0.83
        )
        .to(
          impactRing2Ref.current,
          { scale: 2.8, opacity: 0, duration: 0.32, ease: "power2.out" },
          1.0
        )
        // Chalk dust burst particles
        .to(
          sparks,
          {
            x: (i) => [-22, -14, -8, 12, 18, 26][i % 6],
            y: (i) => [-24, 22, -16, -26, 20, -10][i % 6],
            scale: 1,
            opacity: 0.9,
            duration: 0.24,
            ease: "power2.out",
          },
          0.79
        )
        .to(
          sparks,
          {
            opacity: 0,
            scale: 0.2,
            duration: 0.28,
            ease: "power2.in",
          },
          1.02
        )
        // Cue glides cleanly out of frame
        .to(
          cueRef.current,
          { xPercent: -130, opacity: 0, duration: 0.45, ease: "power2.in" },
          0.86
        )
        // Speed motion streak
        .to(
          trailRef.current,
          { scaleX: 1, opacity: 0.72, duration: 0.2, ease: "power2.out" },
          0.8
        )
        .to(
          trailRef.current,
          { scaleX: 0.15, opacity: 0, duration: 0.34, ease: "power2.in" },
          1.0
        )
        // 5. Cue ball rolls with realistic deceleration & contact shadow
        .to(
          [cueBallWrapRef.current, cueBallShadowRef.current],
          { x: 0, duration: 0.54, ease: "power3.out" },
          0.8
        )
        .to(
          cueBallInnerRef.current,
          { rotation: 460, duration: 0.58, ease: "power2.out" },
          0.8
        )
        .to(
          targetSpotRef.current,
          { scale: 1.4, opacity: 0, duration: 0.25 },
          1.18
        )
        // 6. Seamless morph into glossy 3D 8-ball with spherical face sweep
        .to(
          cueBallWrapRef.current,
          { scale: 1.06, opacity: 0, duration: 0.22, ease: "power2.inOut" },
          1.24
        )
        .to(
          eightBallWrapRef.current,
          { scale: 1, opacity: 1, duration: 0.3, ease: "back.out(1.35)" },
          1.26
        )
        .fromTo(
          eightBallFaceRef.current,
          { x: -20, y: 10, rotation: -38, scale: 0.82 },
          { x: 0, y: 0, rotation: 0, scale: 1, duration: 0.65, ease: "power3.out" },
          1.3
        )
        .to(
          eightBallWrapRef.current,
          {
            boxShadow:
              "inset -8px -10px 18px rgba(0,0,0,0.92), inset 4px 4px 12px rgba(255,255,255,0.22), 0 26px 54px rgba(0,0,0,0.88), 0 0 72px rgba(43,155,98,0.58)",
            duration: 0.42,
          },
          1.6
        )
        // 7. Two-stage cinematic exit reveal into the main website
        .to(
          [stageRef.current, brandRef.current],
          { y: -18, opacity: 0, duration: 0.32, ease: "power2.in" },
          2.1
        )
        .to(
          containerRef.current,
          {
            clipPath: "inset(0% 0% 100% 0%)",
            duration: 0.62,
            ease: "power4.inOut",
          },
          2.22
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
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#070B08] felt-texture"
      style={{ clipPath: "inset(0% 0% 0% 0%)" }}
    >
      {/* Pool Table Rail Architecture with Corner Pockets & Sight Diamonds */}
      <div
        className="pointer-events-none absolute inset-4 sm:inset-8 rounded-3xl border border-[#2B9B62]/20"
        aria-hidden="true"
      >
        {/* Corner & Side Pockets */}
        <div className="absolute -left-1.5 -top-1.5 h-5 w-5 rounded-full border border-[#2B9B62]/40 bg-[#050705]" />
        <div className="absolute -right-1.5 -top-1.5 h-5 w-5 rounded-full border border-[#2B9B62]/40 bg-[#050705]" />
        <div className="absolute -left-1.5 -bottom-1.5 h-5 w-5 rounded-full border border-[#2B9B62]/40 bg-[#050705]" />
        <div className="absolute -right-1.5 -bottom-1.5 h-5 w-5 rounded-full border border-[#2B9B62]/40 bg-[#050705]" />
        <div className="absolute left-1/2 -top-1.5 h-4 w-4 -translate-x-1/2 rounded-full border border-[#2B9B62]/40 bg-[#050705]" />
        <div className="absolute left-1/2 -bottom-1.5 h-4 w-4 -translate-x-1/2 rounded-full border border-[#2B9B62]/40 bg-[#050705]" />

        {/* Subtle Rail Sight Diamonds */}
        <div className="hidden sm:block absolute left-1/4 top-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-[#A6FF6B]/35" />
        <div className="hidden sm:block absolute left-3/4 top-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-[#A6FF6B]/35" />
        <div className="hidden sm:block absolute left-1/4 bottom-0 h-1.5 w-1.5 -translate-x-1/2 translate-y-1/2 rotate-45 bg-[#A6FF6B]/35" />
        <div className="hidden sm:block absolute left-3/4 bottom-0 h-1.5 w-1.5 -translate-x-1/2 translate-y-1/2 rotate-45 bg-[#A6FF6B]/35" />

        {/* Center Baulk Line */}
        <div className="absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-[#2B9B62]/15 to-transparent" />
      </div>

      {/* Overhead Linear Pool-Table Lamp Glow */}
      <div
        ref={lampRef}
        className="pointer-events-none absolute left-1/2 top-1/2 h-[360px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(43,155,98,0.3)_0%,rgba(23,107,69,0.14)_42%,transparent_72%)] blur-[95px]"
        aria-hidden="true"
      />

      {/* Interactive Cue & Ball Stage */}
      <div
        ref={stageRef}
        className="relative flex h-44 sm:h-48 w-full max-w-xl scale-[0.76] sm:scale-100 items-center justify-center will-change-transform"
      >
        {/* Table Horizontal Sightline */}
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

        {/* Precision Aiming Line from Cue Ball to Center Spot */}
        <div
          ref={aimLineRef}
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-[1.5px] w-[86px] -translate-x-[86px] -translate-y-1/2 bg-gradient-to-r from-[#A6FF6B]/85 via-[#A6FF6B]/40 to-transparent"
        />

        {/* Pool Cue Stick entering from left */}
        <div
          ref={cueRef}
          className="pointer-events-none absolute left-1/2 top-1/2 flex -translate-y-1/2 items-center will-change-transform"
          style={{ width: "370px", marginLeft: "-204px" }}
          aria-hidden="true"
        >
          {/* Ebony Butt */}
          <div className="h-[11px] w-[142px] rounded-l-full bg-gradient-to-b from-[#272c27] via-[#0f120f] to-[#050605] shadow-[0_8px_16px_rgba(0,0,0,0.85)]" />
          {/* Emerald & Brass Collar */}
          <div className="h-[10px] w-[3px] bg-[#C89B54]" />
          <div className="h-[10px] w-[8px] bg-[#2B9B62]" />
          {/* Tapered Maple Shaft */}
          <div
            className="h-[8px] w-[196px] bg-gradient-to-b from-[#f0dec0] via-[#d2b184] to-[#8a673f] shadow-[0_6px_12px_rgba(0,0,0,0.75)]"
            style={{ clipPath: "polygon(0 0, 100% 18%, 100% 82%, 0 100%)" }}
          />
          {/* Ivory Ferrule */}
          <div className="h-[6px] w-[12px] bg-[#F3F2E9]" />
          {/* Chalked Emerald Tip */}
          <div className="h-[6px] w-[5px] rounded-r-full bg-[#A6FF6B] shadow-[0_0_12px_rgba(166,255,107,0.85)]" />
        </div>

        {/* Impact Glow, Dual Shockwave Rings & Chalk Sparks */}
        <div
          ref={impactGlowRef}
          className="pointer-events-none absolute left-1/2 top-1/2 h-24 w-24 -translate-x-[126px] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(166,255,107,0.9)_0%,rgba(43,155,98,0.38)_45%,transparent_72%)] blur-md"
          aria-hidden="true"
        />
        <div
          ref={impactRing1Ref}
          className="pointer-events-none absolute left-1/2 top-1/2 h-12 w-12 -translate-x-[110px] -translate-y-1/2 rounded-full border border-[#A6FF6B]/80"
          aria-hidden="true"
        />
        <div
          ref={impactRing2Ref}
          className="pointer-events-none absolute left-1/2 top-1/2 h-12 w-12 -translate-x-[110px] -translate-y-1/2 rounded-full border border-[#2B9B62]/70"
          aria-hidden="true"
        />
        <div
          ref={chalkSparksRef}
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-[108px] -translate-y-1/2"
          aria-hidden="true"
        >
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <span
              key={i}
              className="absolute h-1.5 w-1.5 rounded-full bg-[#A6FF6B] shadow-[0_0_6px_#A6FF6B]"
            />
          ))}
        </div>

        {/* Rolling Speed Trail */}
        <div
          ref={trailRef}
          className="pointer-events-none absolute left-1/2 top-1/2 h-7 w-32 -translate-x-[108px] -translate-y-1/2 rounded-full bg-gradient-to-r from-transparent via-[#A6FF6B]/22 to-[#F3F2E9]/38 blur-[6px]"
          aria-hidden="true"
        />

        {/* Ground Contact Shadow under Rolling Ball */}
        <div
          ref={cueBallShadowRef}
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 mt-9 h-3 w-16 -translate-x-1/2 rounded-full bg-black/80 blur-md"
        />

        {/* White Cue Ball */}
        <div
          ref={cueBallWrapRef}
          className="cue-ball-sphere absolute left-1/2 top-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full will-change-transform"
          aria-hidden="true"
        >
          <div ref={cueBallInnerRef} className="relative h-full w-full">
            <span className="absolute left-[26%] top-[34%] h-1.5 w-1.5 rounded-full bg-[#176B45]/85" />
            <span className="absolute right-[24%] bottom-[32%] h-1.5 w-1.5 rounded-full bg-[#176B45]/55" />
            <span className="absolute left-[58%] top-[20%] h-1 w-1 rounded-full bg-[#176B45]/45" />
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
            className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F3F2E9] shadow-[inset_0_1px_3px_rgba(0,0,0,0.45)]"
          >
            <span className="font-mono text-lg font-extrabold leading-none text-[#080A08]">
              8
            </span>
          </div>
          <div className="ball-gloss pointer-events-none absolute inset-0 rounded-full" />
          <div className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-[#A6FF6B]/22" />
        </div>
      </div>

      {/* Minimal Brand & Progress Bar */}
      <div ref={brandRef} className="mt-8 flex flex-col items-center gap-4">
        <Loop8Logo size="md" />
        <div className="flex items-center gap-3">
          <div className="h-[2px] w-40 overflow-hidden rounded-full bg-[#F3F2E9]/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#176B45] via-[#2B9B62] to-[#A6FF6B] transition-all duration-75"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="w-9 font-mono text-[11px] tracking-[0.2em] text-[#8B918A]">
            {String(progress).padStart(2, "0")}%
          </span>
        </div>
      </div>

      {/* Subtle Skip Button */}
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
