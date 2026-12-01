"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { motion } from "framer-motion";
import { ArrowUpRight, MapPin, MessageCircle, Phone } from "lucide-react";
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
      className="relative w-full overflow-hidden bg-[#2B1911] py-16 sm:py-24 lg:py-32 coffee-atmosphere"
    >
      {/* Subtle architectural pool-ball rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 -top-28 h-[460px] w-[460px] rounded-full border border-[#D9B48A]/12"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-12 h-[320px] w-[320px] rounded-full border border-[#C89D70]/20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_10%_90%,rgba(200,157,112,0.14),transparent_48%)]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Heading Column */}
          <div className="lg:col-span-6">
            <p className="contact-reveal mb-3 sm:mb-4 font-mono text-xs uppercase tracking-[0.24em] text-[#D9B48A]">
              VISIT &amp; CONNECT
            </p>
            <h2 className="contact-reveal text-[2.3rem] sm:text-6xl font-bold uppercase leading-[0.95] tracking-[-0.035em] text-[#F6F2EB]">
              YOUR NEXT GAME
              <br />
              STARTS HERE.
            </h2>
            <p className="contact-reveal mt-5 sm:mt-6 max-w-md text-[15.5px] sm:text-lg leading-relaxed text-[#F6F2EB]/78">
              Bring your friends. Pick your game. We&apos;ll see you at LOOP 8.
            </p>

            {whatsappHref && (
              <div className="contact-reveal mt-8">
                <motion.a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex min-h-[46px] items-center gap-2.5 rounded-full bg-[#F6F2EB] px-6 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-[#23150F] transition-colors hover:bg-[#D9B48A]"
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
            <div className="contact-reveal rounded-2xl border border-[#F6F2EB]/14 bg-[#1E110B] p-6">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-[#6B442E]/45 text-[#D9B48A]">
                <MapPin className="h-5 w-5" />
              </div>
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#B8A89B]">
                SHOP ADDRESS
              </p>
              <p className="mt-2 text-sm sm:text-base text-[#F6F2EB]">
                {contact.address ?? "Club address to be announced"}
              </p>
              {contact.googleMapsUrl ? (
                <a
                  href={contact.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.16em] text-[#D9B48A] hover:underline"
                >
                  <span>OPEN IN MAPS</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              ) : (
                <span className="mt-4 block font-mono text-[11px] text-[#B8A89B]/80">
                  Google Maps link pending
                </span>
              )}
            </div>

            <div className="contact-reveal rounded-2xl border border-[#F6F2EB]/14 bg-[#1E110B] p-6">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-[#6B442E]/45 text-[#D9B48A]">
                <Phone className="h-5 w-5" />
              </div>
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#B8A89B]">
                PHONE
              </p>
              {contact.phoneDisplay ? (
                <a
                  href={`tel:${contact.phoneDisplay.replace(/\s+/g, "")}`}
                  className="mt-2 block text-sm sm:text-base text-[#F6F2EB] hover:text-[#D9B48A] transition-colors"
                >
                  {contact.phoneDisplay}
                </a>
              ) : (
                <p className="mt-2 text-sm sm:text-base text-[#F6F2EB]/72">
                  Phone number to be announced
                </p>
              )}
              {contact.hours && (
                <p className="mt-3 font-mono text-[11px] text-[#B8A89B]">
                  {contact.hours}
                </p>
              )}
            </div>

            <div className="contact-reveal rounded-2xl border border-[#F6F2EB]/14 bg-[#1E110B] p-6">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-[#6B442E]/45 text-[#D9B48A]">
                <InstagramIcon className="h-5 w-5" />
              </div>
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#B8A89B]">
                INSTAGRAM
              </p>
              {contact.instagramUrl && contact.instagramHandle ? (
                <a
                  href={contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1.5 text-sm sm:text-base text-[#F6F2EB] hover:text-[#D9B48A] transition-colors"
                >
                  <span>{contact.instagramHandle}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              ) : (
                <p className="mt-2 text-sm sm:text-base text-[#F6F2EB]/72">
                  Official handle coming soon
                </p>
              )}
            </div>

            <div className="contact-reveal rounded-2xl border border-[#F6F2EB]/14 bg-[#1E110B] p-6">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-[#6B442E]/45 text-[#D9B48A]">
                <MessageCircle className="h-5 w-5" />
              </div>
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#B8A89B]">
                WHATSAPP
              </p>
              {whatsappHref && contact.phoneDisplay ? (
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1.5 text-sm sm:text-base text-[#F6F2EB] hover:text-[#D9B48A] transition-colors"
                >
                  <span>Chat with LOOP 8</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              ) : (
                <p className="mt-2 text-sm sm:text-base text-[#F6F2EB]/72">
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
