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

      tl.to(
        cueBallWrapRef.current,
        { opacity: 1, scale: 1, duration: 0.28 },
        0.04
      )
        .to(targetSpotRef.current, { opacity: 1, scale: 1, duration: 0.28 }, 0.08)
        .to(brandRef.current, { y: 0, opacity: 1, duration: 0.35 }, 0.1)
        .to(cueRef.current, { xPercent: -56, opacity: 1, duration: 0.32 }, 0.08)
        .to(aimLineRef.current, { scaleX: 1, opacity: 0.65, duration: 0.2 }, 0.26)
        .to(cueRef.current, { xPercent: -64, duration: 0.14, ease: "sine.inOut" }, 0.4)
        .to(cueRef.current, { xPercent: -44, duration: 0.1, ease: "power4.in" }, 0.54)
        .to(aimLineRef.current, { opacity: 0, duration: 0.1 }, 0.62)
        .to(impactRingRef.current, { scale: 2.3, opacity: 0.85, duration: 0.18 }, 0.63)
        .to(impactRingRef.current, { scale: 3.3, opacity: 0, duration: 0.26 }, 0.78)
        .to(cueRef.current, { xPercent: -130, opacity: 0, duration: 0.35, ease: "power2.in" }, 0.7)
        .to(trailRef.current, { scaleX: 1, opacity: 0.65, duration: 0.16 }, 0.65)
        .to(trailRef.current, { scaleX: 0.15, opacity: 0, duration: 0.25, ease: "power2.in" }, 0.82)
        .to(cueBallWrapRef.current, { x: 0, duration: 0.44, ease: "power3.out" }, 0.65)
        .to(cueBallInnerRef.current, { rotation: 420, duration: 0.48, ease: "power2.out" }, 0.65)
        .to(targetSpotRef.current, { scale: 1.35, opacity: 0, duration: 0.2 }, 0.96)
        .to(cueBallWrapRef.current, { scale: 1.05, opacity: 0, duration: 0.18 }, 1.02)
        .to(eightBallWrapRef.current, { scale: 1, opacity: 1, duration: 0.24, ease: "back.out(1.3)" }, 1.04)
        .fromTo(
          eightBallFaceRef.current,
          { x: -16, y: 8, rotation: -32, scale: 0.84 },
          { x: 0, y: 0, rotation: 0, scale: 1, duration: 0.45, ease: "power3.out" },
          1.06
        )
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
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#1D110C] coffee-atmosphere will-change-transform"
    >
      {/* Espresso Pool Table Rail Architecture */}
      <div
        className="pointer-events-none absolute inset-4 sm:inset-8 rounded-3xl border border-[#C89D70]/22"
        aria-hidden="true"
      >
        <div className="absolute -left-1.5 -top-1.5 h-5 w-5 rounded-full border border-[#C89D70]/40 bg-[#140B08]" />
        <div className="absolute -right-1.5 -top-1.5 h-5 w-5 rounded-full border border-[#C89D70]/40 bg-[#140B08]" />
        <div className="absolute -left-1.5 -bottom-1.5 h-5 w-5 rounded-full border border-[#C89D70]/40 bg-[#140B08]" />
        <div className="absolute -right-1.5 -bottom-1.5 h-5 w-5 rounded-full border border-[#C89D70]/40 bg-[#140B08]" />
        <div className="absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-[#C89D70]/18 to-transparent" />
      </div>

      {/* Warm crema overhead lamp glow */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_40%_at_50%_48%,rgba(200,157,112,0.16)_0%,rgba(107,68,46,0.08)_45%,transparent_72%)]"
        aria-hidden="true"
      />

      {/* Interactive Cue & Ball Stage */}
      <div
        ref={stageRef}
        className="relative flex h-44 sm:h-48 w-full max-w-xl scale-[0.76] sm:scale-100 items-center justify-center will-change-transform"
      >
        <div
          className="absolute left-1/2 top-1/2 h-px w-[84%] -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-transparent via-[#F6F2EB]/12 to-transparent"
          aria-hidden="true"
        />

        <div
          ref={targetSpotRef}
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[#D9B48A]/35"
        >
          <span className="absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D9B48A]/70" />
        </div>

        <div
          ref={aimLineRef}
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-[1.5px] w-[82px] -translate-x-[82px] -translate-y-1/2 bg-gradient-to-r from-[#D9B48A]/85 via-[#C89D70]/40 to-transparent"
        />

        {/* Pool Cue Stick */}
        <div
          ref={cueRef}
          className="pointer-events-none absolute left-1/2 top-1/2 flex -translate-y-1/2 items-center will-change-transform"
          style={{ width: "360px", marginLeft: "-198px" }}
          aria-hidden="true"
        >
          <div className="h-[11px] w-[138px] rounded-l-full bg-gradient-to-b from-[#3b251b] via-[#1c100b] to-[#0f0805]" />
          <div className="h-[10px] w-[3px] bg-[#D9B48A]" />
          <div className="h-[10px] w-[8px] bg-[#6B442E]" />
          <div
            className="h-[8px] w-[190px] bg-gradient-to-b from-[#f3e4cc] via-[#d2b184] to-[#8a673f]"
            style={{ clipPath: "polygon(0 0, 100% 18%, 100% 82%, 0 100%)" }}
          />
          <div className="h-[6px] w-[12px] bg-[#F6F2EB]" />
          <div className="h-[6px] w-[5px] rounded-r-full bg-[#D9B48A]" />
        </div>

        {/* Impact Shockwave Ring */}
        <div
          ref={impactRingRef}
          className="pointer-events-none absolute left-1/2 top-1/2 h-12 w-12 -translate-x-[106px] -translate-y-1/2 rounded-full border border-[#D9B48A]/85 will-change-transform"
          aria-hidden="true"
        />

        {/* Rolling Speed Trail */}
        <div
          ref={trailRef}
          className="pointer-events-none absolute left-1/2 top-1/2 h-6 w-28 -translate-x-[104px] -translate-y-1/2 rounded-full bg-gradient-to-r from-transparent via-[#D9B48A]/24 to-[#F6F2EB]/32 will-change-transform"
          aria-hidden="true"
        />

        {/* Warm Ivory Cue Ball */}
        <div
          ref={cueBallWrapRef}
          className="cue-ball-sphere absolute left-1/2 top-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full will-change-transform"
          aria-hidden="true"
        >
          <div ref={cueBallInnerRef} className="relative h-full w-full will-change-transform">
            <span className="absolute left-[26%] top-[34%] h-1.5 w-1.5 rounded-full bg-[#6B442E]/85" />
            <span className="absolute right-[24%] bottom-[32%] h-1.5 w-1.5 rounded-full bg-[#6B442E]/55" />
          </div>
          <div className="ball-gloss pointer-events-none absolute inset-0 rounded-full" />
        </div>

        {/* 3D Glossy Espresso 8-Ball */}
        <div
          ref={eightBallWrapRef}
          className="eight-ball-sphere absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center overflow-hidden rounded-full will-change-transform"
          aria-hidden="true"
        >
          <div
            ref={eightBallFaceRef}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F6F2EB] will-change-transform"
          >
            <span className="font-mono text-lg font-extrabold leading-none text-[#23150F]">
              8
            </span>
          </div>
          <div className="ball-gloss pointer-events-none absolute inset-0 rounded-full" />
          <div className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-[#D9B48A]/25" />
        </div>
      </div>

      {/* Minimal Brand & Progress Bar */}
      <div ref={brandRef} className="mt-7 flex flex-col items-center gap-4">
        <Loop8Logo size="md" variant="light" />
        <div className="flex items-center gap-3">
          <div className="h-[2px] w-36 overflow-hidden rounded-full bg-[#F6F2EB]/15">
            <div
              ref={progressBarRef}
              className="h-full w-full rounded-full bg-gradient-to-r from-[#6B442E] via-[#C89D70] to-[#F6F2EB] will-change-transform"
            />
          </div>
          <span
            ref={progressTextRef}
            className="w-9 font-mono text-[11px] tracking-[0.2em] text-[#B8A89B]"
          >
            00%
          </span>
        </div>
      </div>

      <button
        type="button"
        onClick={finishLoader}
        className="absolute bottom-7 right-7 sm:bottom-10 sm:right-10 font-mono text-[10px] uppercase tracking-[0.24em] text-[#B8A89B] transition-colors hover:text-[#F6F2EB]"
      >
        SKIP →
      </button>
    </div>
  );
}
