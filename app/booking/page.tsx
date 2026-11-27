import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { BookingSection } from "@/components/BookingSection";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Book Your Game — LOOP 8",
  description:
    "Reserve an 8-Ball Pool table (₹250/hr) or PS5 console setup (₹150/hr) at LOOP 8 via WhatsApp.",
};

export default function BookingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#080A08]">
      <Navbar />
      <main className="flex-1 pt-14 sm:pt-16">
        <BookingSection standalone />
      </main>
      <Footer />
    </div>
  );
}
