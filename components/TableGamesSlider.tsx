"use client";

import React, {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { AnimatePresence, motion, PanInfo } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { TableGameSlide } from "@/lib/site-config";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface TableGamesSliderProps {
  slides: TableGameSlide[];
}

const AUTOPLAY_MS = 4500;

function subscribeReducedMotion(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

export function TableGamesSlider({ slides }: TableGamesSliderProps) {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const prefersReduced = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );
  const wrapperRef = useRef<HTMLDivElement>(null);

  const total = slides.length;

  const paginate = useCallback(
    (newDirection: number) => {
      setDirection(newDirection);
      setCurrent((prev) => (prev + newDirection + total) % total);
    },
    [total]
  );

  const goTo = (index: number) => {
    if (index === current) return;
    setDirection(index > current ? 1 : -1);
    setCurrent(index);
  };

  // Autoplay every 4.5s, paused on hover/interaction or reduced motion
  useEffect(() => {
    if (isPaused || prefersReduced || total <= 1) return;
    const timer = window.setInterval(() => {
      paginate(1);
    }, AUTOPLAY_MS);
    return () => window.clearInterval(timer);
  }, [isPaused, prefersReduced, paginate, total]);

  // GSAP subtle scroll reveal for the slider frame
  useGSAP(
    () => {
      if (!wrapperRef.current || prefersReduced) return;
      gsap.fromTo(
        ".tg-slider-frame",
        { clipPath: "inset(8% 0% 8% 0% round 20px)", opacity: 0.4 },
        {
          clipPath: "inset(0% 0% 0% 0% round 20px)",
          opacity: 1,
          duration: 1.0,
          ease: "power3.out",
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: "top 84%",
            once: true,
          },
        }
      );
    },
    { scope: wrapperRef, dependencies: [prefersReduced] }
  );

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (info.offset.x < -45) {
      paginate(1);
    } else if (info.offset.x > 45) {
      paginate(-1);
    }
  };

  const activeSlide = slides[current];
  const prevIndex = (current - 1 + total) % total;
  const nextIndex = (current + 1) % total;

  return (
    <div
      ref={wrapperRef}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={() => setIsPaused(true)}
      className="relative"
      aria-roledescription="carousel"
      aria-label="Table games gallery"
    >
      {/* Desktop: Featured Editorial Image + Adjacent Preview Cards */}
      <div className="tg-slider-frame grid items-center gap-5 lg:grid-cols-12">
        {/* Main Featured Slide */}
        <div className="lg:col-span-8 relative overflow-hidden rounded-2xl border border-[#C89B54]/25 bg-[#080A08]">
          <div className="relative aspect-[4/4] sm:aspect-[4/3] w-full overflow-hidden">
            <AnimatePresence initial={false} custom={direction} mode="popLayout">
              <motion.div
                key={activeSlide.id}
                custom={direction}
                initial={
                  prefersReduced
                    ? { opacity: 0 }
                    : {
                        x: direction > 0 ? 56 : -56,
                        opacity: 0,
                        scale: 1.06,
                      }
                }
                animate={{ x: 0, opacity: 1, scale: 1 }}
                exit={
                  prefersReduced
                    ? { opacity: 0 }
                    : {
                        x: direction > 0 ? -42 : 42,
                        opacity: 0,
                        scale: 0.97,
                      }
                }
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.18}
                onDragEnd={handleDragEnd}
                className="absolute inset-0 cursor-grab active:cursor-grabbing"
              >
                <Image
                  src={activeSlide.image}
                  alt={activeSlide.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  className="object-cover select-none pointer-events-none"
                  priority={current === 0}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080A08]/92 via-[#080A08]/25 to-transparent" />

                {/* Editorial Caption Overlay */}
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-semibold tracking-[0.2em] text-[#A6FF6B]">
                      {activeSlide.index}
                    </span>
                    <span className="h-px w-6 bg-[#C89B54]/60" />
                    <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#F3F2E9]/75">
                      {activeSlide.category}
                    </span>
                  </div>
                  <h4 className="mt-2 text-2xl sm:text-4xl font-bold tracking-tight text-[#F3F2E9]">
                    {activeSlide.name}
                  </h4>
                  <p className="mt-2 max-w-lg text-sm sm:text-base text-[#F3F2E9]/78">
                    {activeSlide.description}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Desktop Adjacent Previews Column */}
        <div className="hidden lg:flex lg:col-span-4 flex-col gap-4">
          {[
            { label: "UP NEXT", idx: nextIndex, slide: slides[nextIndex] },
            { label: "PREVIOUS", idx: prevIndex, slide: slides[prevIndex] },
          ].map(({ label, idx, slide }) => (
            <motion.button
              key={label}
              type="button"
              onClick={() => goTo(idx)}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.98 }}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#F3F2E9]/12 bg-[#080A08] text-left transition-colors hover:border-[#2B9B62]/55"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src={slide.image}
                  alt={slide.alt}
                  fill
                  sizes="30vw"
                  className="object-cover opacity-75 transition-all duration-500 group-hover:scale-105 group-hover:opacity-95"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080A08]/90 via-[#080A08]/35 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <span className="block font-mono text-[10px] uppercase tracking-[0.22em] text-[#A6FF6B]">
                    {label} · {slide.index}
                  </span>
                  <span className="mt-1 block text-lg font-semibold text-[#F3F2E9]">
                    {slide.name}
                  </span>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Controls & Pagination Bar */}
      <div className="mt-5 sm:mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        {/* Pagination Indicators + Game Quick Select */}
        <div className="flex flex-nowrap sm:flex-wrap items-center gap-2 overflow-x-auto pb-1 sm:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {slides.map((slide, idx) => {
            const active = idx === current;
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => goTo(idx)}
                aria-label={`View ${slide.name}`}
                aria-current={active ? "true" : undefined}
                className={`inline-flex shrink-0 items-center gap-2 rounded-full px-3.5 py-2 sm:py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-all ${
                  active
                    ? "bg-[#176B45] text-[#F3F2E9] ring-1 ring-[#A6FF6B]/45"
                    : "border border-[#F3F2E9]/12 bg-[#080A08]/70 text-[#8B918A] hover:border-[#2B9B62]/50 hover:text-[#F3F2E9]"
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    active ? "bg-[#A6FF6B]" : "bg-[#8B918A]/50"
                  }`}
                />
                <span>{slide.name}</span>
              </button>
            );
          })}
        </div>

        {/* Minimal Prev / Next Controls */}
        <div className="flex items-center gap-2.5">
          <motion.button
            type="button"
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
            onClick={() => paginate(-1)}
            aria-label="Previous table game"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F3F2E9]/15 bg-[#080A08]/80 text-[#F3F2E9] transition-colors hover:border-[#A6FF6B] hover:text-[#A6FF6B]"
          >
            <ArrowLeft className="h-4 w-4" />
          </motion.button>
          <motion.button
            type="button"
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
            onClick={() => paginate(1)}
            aria-label="Next table game"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F3F2E9]/15 bg-[#080A08]/80 text-[#F3F2E9] transition-colors hover:border-[#A6FF6B] hover:text-[#A6FF6B]"
          >
            <ArrowRight className="h-4 w-4" />
          </motion.button>
        </div>
      </div>
    </div>
  );
}
