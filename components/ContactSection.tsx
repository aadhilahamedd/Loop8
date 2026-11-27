"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { contact } = SITE_CONFIG;

  useGSAP(
    () => {
      if (!sectionRef.current) return;

      const prefersReduced =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReduced) return;

      gsap.fromTo(
        ".contact-reveal",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.09,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            once: true,
          },
        }
      );
    },
    { scope: sectionRef }
  );

  const whatsappHref = contact.whatsappNumber
    ? `https://wa.me/${contact.whatsappNumber.replace(/\D/g, "")}`
    : null;

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-[#0B1C13] py-16 sm:py-24 lg:py-32 felt-texture"
    >
      {/* Subtle pool-ball-inspired architectural rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 -top-28 h-[460px] w-[460px] rounded-full border border-[#A6FF6B]/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-12 h-[320px] w-[320px] rounded-full border border-[#2B9B62]/20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -bottom-24 h-72 w-72 rounded-full bg-[#176B45]/30 blur-[110px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Heading Column */}
          <div className="lg:col-span-6">
            <p className="contact-reveal mb-4 font-mono text-xs uppercase tracking-[0.24em] text-[#A6FF6B]">
              VISIT &amp; CONNECT
            </p>
            <h2 className="contact-reveal text-4xl sm:text-6xl font-bold uppercase leading-[0.95] tracking-[-0.035em] text-[#F3F2E9]">
              YOUR NEXT GAME
              <br />
              STARTS HERE.
            </h2>
            <p className="contact-reveal mt-6 max-w-md text-base sm:text-lg leading-relaxed text-[#F3F2E9]/78">
              Bring your friends. Pick your game. We&apos;ll see you at LOOP 8.
            </p>

            {/* WhatsApp CTA renders ONLY when a real number is configured */}
            {whatsappHref && (
              <div className="contact-reveal mt-9">
                <motion.a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#A6FF6B] px-7 py-4 text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-[#080A08] shadow-[0_0_32px_rgba(166,255,107,0.3)] transition-colors hover:bg-[#F3F2E9]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>MESSAGE ON WHATSAPP</span>
                  <ArrowUpRight className="h-4 w-4" />
                </motion.a>
              </div>
            )}
          </div>

          {/* Details Card Grid */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Address */}
            <div className="contact-reveal rounded-2xl border border-[#F3F2E9]/12 bg-[#080A08]/60 p-6 backdrop-blur-md">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-[#176B45]/40 text-[#A6FF6B]">
                <MapPin className="h-5 w-5" />
              </div>
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#8B918A]">
                SHOP ADDRESS
              </p>
              <p className="mt-2 text-sm sm:text-base text-[#F3F2E9]">
                {contact.address ?? "Club address to be announced"}
              </p>
              {contact.googleMapsUrl ? (
                <a
                  href={contact.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.16em] text-[#A6FF6B] hover:underline"
                >
                  <span>OPEN IN MAPS</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              ) : (
                <span className="mt-4 block font-mono text-[11px] text-[#8B918A]/80">
                  Google Maps link pending
                </span>
              )}
            </div>

            {/* Phone */}
            <div className="contact-reveal rounded-2xl border border-[#F3F2E9]/12 bg-[#080A08]/60 p-6 backdrop-blur-md">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-[#176B45]/40 text-[#A6FF6B]">
                <Phone className="h-5 w-5" />
              </div>
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#8B918A]">
                PHONE
              </p>
              {contact.phoneDisplay ? (
                <a
                  href={`tel:${contact.phoneDisplay.replace(/\s+/g, "")}`}
                  className="mt-2 block text-sm sm:text-base text-[#F3F2E9] hover:text-[#A6FF6B] transition-colors"
                >
                  {contact.phoneDisplay}
                </a>
              ) : (
                <p className="mt-2 text-sm sm:text-base text-[#F3F2E9]/70">
                  Phone number to be announced
                </p>
              )}
              {contact.hours && (
                <p className="mt-3 font-mono text-[11px] text-[#8B918A]">
                  {contact.hours}
                </p>
              )}
            </div>

            {/* Instagram */}
            <div className="contact-reveal rounded-2xl border border-[#F3F2E9]/12 bg-[#080A08]/60 p-6 backdrop-blur-md">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-[#176B45]/40 text-[#A6FF6B]">
                <InstagramIcon className="h-5 w-5" />
              </div>
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#8B918A]">
                INSTAGRAM
              </p>
              {contact.instagramUrl && contact.instagramHandle ? (
                <a
                  href={contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1.5 text-sm sm:text-base text-[#F3F2E9] hover:text-[#A6FF6B] transition-colors"
                >
                  <span>{contact.instagramHandle}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              ) : (
                <p className="mt-2 text-sm sm:text-base text-[#F3F2E9]/70">
                  Official handle coming soon
                </p>
              )}
            </div>

            {/* WhatsApp */}
            <div className="contact-reveal rounded-2xl border border-[#F3F2E9]/12 bg-[#080A08]/60 p-6 backdrop-blur-md">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-[#176B45]/40 text-[#A6FF6B]">
                <MessageCircle className="h-5 w-5" />
              </div>
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#8B918A]">
                WHATSAPP
              </p>
              {whatsappHref && contact.phoneDisplay ? (
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1.5 text-sm sm:text-base text-[#F3F2E9] hover:text-[#A6FF6B] transition-colors"
                >
                  <span>Chat with LOOP 8</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              ) : (
                <p className="mt-2 text-sm sm:text-base text-[#F3F2E9]/70">
                  WhatsApp contact available soon
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
