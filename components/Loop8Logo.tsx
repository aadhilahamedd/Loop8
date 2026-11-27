import React from "react";

interface Loop8LogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  showMarkOnly?: boolean;
}

export function Loop8Logo({
  className = "",
  size = "md",
  showMarkOnly = false,
}: Loop8LogoProps) {
  const dimensions = {
    sm: { mark: 26, text: "text-base tracking-[0.2em]", gap: "gap-2" },
    md: { mark: 32, text: "text-lg sm:text-xl tracking-[0.22em]", gap: "gap-2.5" },
    lg: { mark: 42, text: "text-2xl sm:text-3xl tracking-[0.22em]", gap: "gap-3.5" },
  }[size];

  return (
    <span
      className={`inline-flex items-center ${dimensions.gap} select-none ${className}`}
      aria-label="LOOP 8"
    >
      {/* Custom Geometric 8-Ball & Cue Emblem */}
      <svg
        width={dimensions.mark}
        height={dimensions.mark}
        viewBox="0 0 44 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
        aria-hidden="true"
      >
        {/* Outer emerald felt ring */}
        <circle
          cx="22"
          cy="22"
          r="20"
          fill="#0B110D"
          stroke="#2B9B62"
          strokeWidth="1.6"
        />
        {/* Subtle inner neon-green precision track */}
        <circle
          cx="22"
          cy="22"
          r="16.2"
          stroke="#A6FF6B"
          strokeOpacity="0.24"
          strokeWidth="0.9"
        />
        {/* Minimal angled cue-line accent */}
        <path
          d="M5.5 36.5L13 29"
          stroke="#A6FF6B"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <circle cx="14.2" cy="27.8" r="1.1" fill="#F3F2E9" />
        {/* Glossy 8-ball inner white circle */}
        <circle cx="22.5" cy="21.5" r="9.4" fill="#F3F2E9" />
        {/* Geometric interlocking 8 */}
        <circle
          cx="22.5"
          cy="18.1"
          r="2.45"
          stroke="#080A08"
          strokeWidth="1.9"
        />
        <circle
          cx="22.5"
          cy="24.5"
          r="3.05"
          stroke="#080A08"
          strokeWidth="1.9"
        />
      </svg>

      {/* Clean Geometric LOOP 8 Wordmark */}
      {!showMarkOnly && (
        <span
          className={`inline-flex items-baseline font-semibold uppercase leading-none text-[#F3F2E9] ${dimensions.text}`}
        >
          <span className="font-bold">LOOP</span>
          <span className="ml-1.5 font-mono font-bold text-[#A6FF6B]">8</span>
        </span>
      )}
    </span>
  );
}
