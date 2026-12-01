import React from "react";
import Link from "next/link";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { Loop8Logo } from "./Loop8Logo";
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

export function Footer() {
  const { contact, footerStatement } = SITE_CONFIG;
  const whatsappHref = contact.whatsappNumber
    ? `https://wa.me/${contact.whatsappNumber.replace(/\D/g, "")}`
    : null;

  return (
    <footer className="relative overflow-hidden border-t border-[#C89D70]/20 bg-[#1A0F0A] pt-16 sm:pt-20 pb-12 coffee-atmosphere">
      {/* Large Subtle Number 8 Background Graphic */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -bottom-24 select-none font-mono text-[22rem] sm:text-[32rem] font-extrabold leading-none text-[#C89D70]/[0.07]"
      >
        8
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8">
        <div className="grid gap-10 sm:gap-12 border-b border-[#F6F2EB]/12 pb-12 sm:pb-14 lg:grid-cols-12">
          {/* Brand Statement */}
          <div className="lg:col-span-5">
            <Loop8Logo size="lg" variant="light" />
            <p className="mt-6 sm:mt-7 text-2xl sm:text-3xl font-bold uppercase leading-[1.08] tracking-[-0.03em] text-[#F6F2EB]">
              {footerStatement.map((line, i) => (
                <span
                  key={line}
                  className={`block ${
                    i === footerStatement.length - 1 ? "text-[#D9B48A]" : ""
                  }`}
                >
                  {line}
                </span>
              ))}
            </p>
          </div>

          {/* Experiences & Play */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#B8A89B]">
              PLAY
            </h3>
            <ul className="mt-4 sm:mt-5 space-y-3 text-sm text-[#F6F2EB]/80">
              <li>
                <Link href="/#pool" className="transition-colors hover:text-[#D9B48A]">
                  Pool
                </Link>
              </li>
              <li>
                <Link href="/#ps5" className="transition-colors hover:text-[#D9B48A]">
                  PS5
                </Link>
              </li>
              <li>
                <Link
                  href="/#table-games"
                  className="transition-colors hover:text-[#D9B48A]"
                >
                  Table Games
                </Link>
              </li>
            </ul>
          </div>

          {/* Club & Booking */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#B8A89B]">
              CLUB
            </h3>
            <ul className="mt-4 sm:mt-5 space-y-3 text-sm text-[#F6F2EB]/80">
              <li>
                <Link
                  href="/#workspace"
                  className="transition-colors hover:text-[#D9B48A]"
                >
                  Workspace
                </Link>
              </li>
              <li>
                <Link
                  href="/#snacks-drinks"
                  className="transition-colors hover:text-[#D9B48A]"
                >
                  Snacks &amp; Drinks
                </Link>
              </li>
              <li>
                <Link
                  href="/booking"
                  className="transition-colors hover:text-[#D9B48A]"
                >
                  Booking
                </Link>
              </li>
              <li>
                <Link
                  href="/#contact"
                  className="transition-colors hover:text-[#D9B48A]"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Social */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#B8A89B]">
              CONNECT
            </h3>
            <div className="mt-4 sm:mt-5 space-y-3 text-sm text-[#F6F2EB]/80">
              <p>{contact.address ?? "Club address to be announced"}</p>
              {contact.phoneDisplay && (
                <a
                  href={`tel:${contact.phoneDisplay.replace(/\s+/g, "")}`}
                  className="block transition-colors hover:text-[#D9B48A]"
                >
                  {contact.phoneDisplay}
                </a>
              )}

              <div className="flex flex-wrap items-center gap-3 pt-2">
                {contact.instagramUrl ? (
                  <a
                    href={contact.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#F6F2EB]/20 px-3.5 py-1.5 text-xs text-[#F6F2EB] transition-colors hover:border-[#D9B48A] hover:text-[#D9B48A]"
                  >
                    <InstagramIcon className="h-3.5 w-3.5" />
                    <span>Instagram</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F6F2EB]/12 px-3.5 py-1.5 text-xs text-[#B8A89B]">
                    <InstagramIcon className="h-3.5 w-3.5" />
                    <span>Instagram (Soon)</span>
                  </span>
                )}

                {whatsappHref && (
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#C89D70]/45 bg-[#6B442E]/35 px-3.5 py-1.5 text-xs text-[#D9B48A] transition-colors hover:bg-[#F6F2EB] hover:text-[#23150F]"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>WhatsApp</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <p className="font-mono text-xs text-[#B8A89B]">
            © 2026 LOOP 8. All rights reserved.
          </p>
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#B8A89B]/80">
            PREMIUM POOL &amp; PLAY CLUB
          </p>
        </div>
      </div>
    </footer>
  );
}
