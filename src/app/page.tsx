"use client";

import React from "react";
import AndyCloudsCanvas from "@/components/AndyCloudsCanvas";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import MarqueeTicker from "@/components/MarqueeTicker";
import ExperienceSection from "@/components/ExperienceSection";
import LeadershipSection from "@/components/LeadershipSection";
import PublicationSection from "@/components/PublicationSection";
import CertificationSection from "@/components/CertificationSection";
import AwardsSection from "@/components/AwardsSection";
import SkillToyBlocks from "@/components/SkillToyBlocks";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import WoodyAudioPlayer from "@/components/WoodyAudioPlayer";

export default function Home() {
  return (
    <div className="relative min-h-screen flex flex-col justify-between">
      {/* Background Interactive Andy's Room Clouds Canvas */}
      <AndyCloudsCanvas />

      {/* Woody Toybox Intro & Mini Audio Player */}
      <WoodyAudioPlayer />

      {/* Main Foreground Content */}
      <div className="relative z-10 flex flex-col flex-1">
        <Navbar />
        <main className="flex-1">
          <Hero />
          <MarqueeTicker />
          <ExperienceSection />
          <LeadershipSection />
          <PublicationSection />
          <CertificationSection />
          <AwardsSection />
          <SkillToyBlocks />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </div>
  );
}
