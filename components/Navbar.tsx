"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Loop8Logo } from "./Loop8Logo";
import { SITE_CONFIG } from "@/lib/site-config";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <>
      <motion.header
        initial={{ y: -18, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "border-b border-[#F3F2E9]/10 bg-[#080A08]/88 backdrop-blur-xl py-3"
            : "border-b border-transparent bg-transparent py-4 sm:py-5"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 sm:px-8">
          {/* Single Clean Logo */}
          <Link
            href="/"
            onClick={handleLinkClick}
            className="shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A6FF6B] rounded-md"
            aria-label="LOOP 8 Home"
          >
            <Loop8Logo size="sm" />
          </Link>

          {/* Desktop Navigation */}
          <nav
            className="hidden xl:flex items-center gap-7"
            aria-label="Main navigation"
          >
            {SITE_CONFIG.navLinks.map((link) => (
              <Link
                key={link.href}
                href={`/${link.href}`}
                className="group relative whitespace-nowrap text-[13px] font-medium tracking-[0.03em] text-[#F3F2E9]/76 transition-colors hover:text-[#F3F2E9]"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-[#A6FF6B] transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </nav>

          {/* Desktop CTA -> Dedicated Booking Page */}
          <div className="hidden xl:flex items-center shrink-0">
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              <Link
                href="/booking"
                className="group inline-flex items-center gap-2 rounded-full bg-[#176B45] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F3F2E9] ring-1 ring-[#A6FF6B]/35 transition-colors hover:bg-[#2B9B62] hover:text-[#080A08]"
              >
                <span>BOOK NOW</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </motion.div>
          </div>

          {/* Mobile / Tablet Controls */}
          <div className="flex xl:hidden items-center gap-2">
            <Link
              href="/booking"
              onClick={handleLinkClick}
              className="inline-flex items-center gap-1 rounded-full bg-[#176B45] px-3.5 py-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#F3F2E9] ring-1 ring-[#A6FF6B]/30 active:scale-95 transition-transform"
            >
              <span>BOOK</span>
              <ArrowUpRight className="h-3 w-3" />
            </Link>

            <motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#F3F2E9]/15 bg-[#111511]/85 text-[#F3F2E9] backdrop-blur-md"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </motion.button>
          </div>
        </div>
      </motion.header>

      {/* Mobile / Tablet Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: "inset(0% 0% 100% 0%)" }}
            animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ opacity: 0, clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto bg-[#080A08]/98 px-5 pt-24 pb-8 backdrop-blur-2xl xl:hidden felt-texture"
          >
            <nav className="flex flex-col gap-2.5" aria-label="Mobile navigation">
              {SITE_CONFIG.navLinks.map((link, index) => (
                <motion.div
                  key={link.href}
                  initial={{ x: -14, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.04 + index * 0.04, duration: 0.28 }}
                >
                  <Link
                    href={`/${link.href}`}
                    onClick={handleLinkClick}
                    className="flex items-baseline justify-between border-b border-[#F3F2E9]/10 py-3 text-xl sm:text-2xl font-semibold tracking-tight text-[#F3F2E9] active:text-[#A6FF6B]"
                  >
                    <span>{link.label}</span>
                    <span className="font-mono text-xs text-[#2B9B62]">
                      0{index + 1}
                    </span>
                  </Link>
                </motion.div>
              ))}
            </nav>

            <motion.div
              initial={{ y: 14, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.26, duration: 0.3 }}
              className="mt-6 flex flex-col gap-3.5"
            >
              <Link
                href="/booking"
                onClick={handleLinkClick}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#2B9B62] py-4 text-sm font-semibold uppercase tracking-[0.16em] text-[#080A08]"
              >
                <span>BOOK NOW</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <p className="text-center font-mono text-[10px] uppercase tracking-[0.22em] text-[#8B918A]">
                {SITE_CONFIG.tagline}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
