"use client";

import React, { useState } from "react";
import { Loader } from "./Loader";
import { Navbar } from "./Navbar";
import { Hero } from "./Hero";
import { ExperienceSection } from "./ExperienceSection";
import { BookingSection } from "./BookingSection";
import { WorkspaceSection } from "./WorkspaceSection";
import { SnacksDrinksSection } from "./SnacksDrinksSection";
import { AboutSection } from "./AboutSection";
import { ContactSection } from "./ContactSection";
import { Footer } from "./Footer";

export function HomeClient() {
  const [introDone, setIntroDone] = useState(false);

  return (
    <>
      <Loader onComplete={() => setIntroDone(true)} />
      <Navbar />
      <main className="flex-1">
        <Hero ready={introDone} />
        <ExperienceSection />
        <BookingSection />
        <WorkspaceSection />
        <SnacksDrinksSection />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
