import React from "react";
import Image from "next/image";

interface Loop8LogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  variant?: "light" | "dark";
}

export function Loop8Logo({
  className = "",
  size = "md",
  variant = "light",
}: Loop8LogoProps) {
  const dimensions = {
    sm: {
      width: 120,
      height: 36,
      imgClasses: "h-7 sm:h-8 w-auto",
      subClasses: "mt-0.5 text-[8.5px] sm:text-[9px] tracking-[0.28em]",
    },
    md: {
      width: 152,
      height: 45,
      imgClasses: "h-9 sm:h-10 w-auto",
      subClasses: "mt-1 text-[10px] sm:text-[11px] tracking-[0.3em]",
    },
    lg: {
      width: 186,
      height: 56,
      imgClasses: "h-12 sm:h-14 w-auto",
      subClasses: "mt-1.5 text-[11px] sm:text-xs tracking-[0.32em]",
    },
  }[size];

  const isDark = variant === "dark";
  const src = isDark
    ? "/images/loop8-mark-dark.png"
    : "/images/loop8-mark-light.png";

  return (
    <span
      className={`inline-flex flex-col items-center select-none ${className}`}
      aria-label="LOOP 8 Gaming Lounge"
    >
      <Image
        src={src}
        alt="LOOP 8"
        width={dimensions.width}
        height={dimensions.height}
        priority
        className={`${dimensions.imgClasses} object-contain`}
      />
      <span
        className={`font-sans font-semibold uppercase leading-none ${
          isDark ? "text-[#6B442E]" : "text-[#F6F2EB]/92"
        } ${dimensions.subClasses}`}
      >
        GAMING LOUNGE
      </span>
    </span>
  );
}
