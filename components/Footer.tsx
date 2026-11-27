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
    <footer className="relative overflow-hidden border-t border-[#2B9B62]/20 bg-[#070E0A] pt-20 pb-12 felt-texture">
      {/* Large Subtle Number 8 Background Graphic */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -bottom-24 select-none font-mono text-[22rem] sm:text-[32rem] font-extrabold leading-none text-[#176B45]/[0.08]"
      >
        8
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 border-b border-[#F3F2E9]/10 pb-14 lg:grid-cols-12">
          {/* Brand Statement */}
          <div className="lg:col-span-5">
            <Loop8Logo size="lg" />
            <p className="mt-7 text-2xl sm:text-3xl font-bold uppercase leading-[1.08] tracking-[-0.03em] text-[#F3F2E9]">
              {footerStatement.map((line, i) => (
                <span
                  key={line}
                  className={`block ${
                    i === footerStatement.length - 1 ? "text-[#A6FF6B]" : ""
                  }`}
                >
                  {line}
                </span>
              ))}
            </p>
          </div>

          {/* Experiences & Play */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#8B918A]">
              PLAY
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-[#F3F2E9]/78">
              <li>
                <Link href="/#pool" className="transition-colors hover:text-[#A6FF6B]">
                  Pool
                </Link>
              </li>
              <li>
                <Link href="/#ps5" className="transition-colors hover:text-[#A6FF6B]">
                  PS5
                </Link>
              </li>
              <li>
                <Link
                  href="/#table-games"
                  className="transition-colors hover:text-[#A6FF6B]"
                >
                  Table Games
                </Link>
              </li>
            </ul>
          </div>

          {/* Club & Booking */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#8B918A]">
              CLUB
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-[#F3F2E9]/78">
              <li>
                <Link
                  href="/#workspace"
                  className="transition-colors hover:text-[#A6FF6B]"
                >
                  Workspace
                </Link>
              </li>
              <li>
                <Link
                  href="/#snacks-drinks"
                  className="transition-colors hover:text-[#A6FF6B]"
                >
                  Snacks &amp; Drinks
                </Link>
              </li>
              <li>
                <Link
                  href="/booking"
                  className="transition-colors hover:text-[#A6FF6B]"
                >
                  Booking
                </Link>
              </li>
              <li>
                <Link
                  href="/#contact"
                  className="transition-colors hover:text-[#A6FF6B]"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Social */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#8B918A]">
              CONNECT
            </h3>
            <div className="mt-5 space-y-3 text-sm text-[#F3F2E9]/78">
              <p>{contact.address ?? "Club address to be announced"}</p>
              {contact.phoneDisplay && (
                <a
                  href={`tel:${contact.phoneDisplay.replace(/\s+/g, "")}`}
                  className="block transition-colors hover:text-[#A6FF6B]"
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
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#F3F2E9]/15 px-3.5 py-1.5 text-xs text-[#F3F2E9] transition-colors hover:border-[#A6FF6B] hover:text-[#A6FF6B]"
                  >
                    <InstagramIcon className="h-3.5 w-3.5" />
                    <span>Instagram</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F3F2E9]/10 px-3.5 py-1.5 text-xs text-[#8B918A]">
                    <InstagramIcon className="h-3.5 w-3.5" />
                    <span>Instagram (Soon)</span>
                  </span>
                )}

                {whatsappHref && (
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#2B9B62]/45 bg-[#176B45]/25 px-3.5 py-1.5 text-xs text-[#A6FF6B] transition-colors hover:bg-[#2B9B62] hover:text-[#080A08]"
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
          <p className="font-mono text-xs text-[#8B918A]">
            © 2026 LOOP 8. All rights reserved.
          </p>
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#8B918A]/80">
            PREMIUM POOL &amp; PLAY CLUB
          </p>
        </div>
      </div>
    </footer>
  );
}
