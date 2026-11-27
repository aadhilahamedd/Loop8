import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "LOOP 8 — Premium Pool & Play Club",
  description:
    "Pool, PS5 console gaming, table games, and a calm space to work. Play beyond the ordinary at LOOP 8.",
  keywords: [
    "LOOP 8",
    "8-ball pool club",
    "PS5 gaming lounge",
    "table games",
    "billiards lounge",
    "gaming club",
  ],
  openGraph: {
    title: "LOOP 8 — Premium Pool & Play Club",
    description:
      "Pool, console gaming, table games and a space to work. Everything you need for a perfect break.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#080A08",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} dark h-full antialiased`}
    >
      <body className="min-h-full bg-[#080A08] text-[#F3F2E9] font-sans selection:bg-[#A6FF6B]/25 selection:text-[#F3F2E9] relative">
        <div className="grain-overlay fixed inset-0 z-40" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
