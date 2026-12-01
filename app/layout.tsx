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
    "Pool, PS5 console gaming, table games, and a calm space to work. Your game. Your loop.",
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
      "Pool, PS5, table games and good company. Find your next favourite way to play.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#23150F",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#F6F2EB] text-[#23150F] font-sans selection:bg-[#C89D70]/35 selection:text-[#23150F] relative">
        {children}
      </body>
    </html>
  );
}
