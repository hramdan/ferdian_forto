"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Star, Rocket, Award, GraduationCap, ArrowRight, ShieldCheck, Handshake, MapPin } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";
import HeroCard from "./herocard";
import {
  StarburstBadge,
  DieCutSticker,
  BarcodeStamp,
} from "./BrutalistBadges";
import { SPRING_TOY_POP, EASE_OUT_EXPO } from "@/lib/scrollMotion";
import { playBuzzLaserSound } from "@/lib/soundFx";

export default function Hero() {
  const [activeSpeaker, setActiveSpeaker] = useState<{
    name: string;
    quote: string;
    color: string;
  } | null>(null);

  const handleBuzzQuote = () => {
    const quotes = portfolioData.quotes.buzz;
    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
    setActiveSpeaker({
      name: "Buzz Lightyear",
      quote: randomQuote,
      color: "#006495",
    });

    playBuzzLaserSound();
  };

  return (
    <section id="about" className="relative z-10 pt-4 pb-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: Narrative & Badges Collage */}
          <div className="lg:col-span-7 flex flex-col gap-5">
            
            {/* Top Varied Brutalist Badges Strip */}
            <div className="flex flex-wrap items-center gap-3">
              <DieCutSticker
                text={portfolioData.profile.status}
                bg="bg-white"
                rotation="-rotate-2"
                hasTape={true}
                icon={<span className="w-2.5 h-2.5 rounded-full bg-toy-lime animate-pulse border border-black" />}
              />

              <DieCutSticker
                text="Universitas Brawijaya"
                subtext="Business Admin"
                bg="bg-secondary-yellow"
                rotation="rotate-3"
                hasTape={true}
                icon={<GraduationCap className="w-3.5 h-3.5 text-black" />}
              />

              <DieCutSticker
                text="Based in Depok"
                bg="bg-sky-200"
                rotation="-rotate-3"
                icon={<MapPin className="w-3.5 h-3.5 text-primary" />}
              />
            </div>

            {/* Main Headline */}
            <div className="flex flex-col gap-2">
              <span className="text-xs sm:text-sm font-extrabold text-white uppercase tracking-wider bg-black/80 px-3 py-1 rounded-md w-fit border-2 border-black rotate-[-1deg] shadow-[3px_3px_0px_#000]">
                {portfolioData.profile.tagline}
              </span>
              <h1 className="font-display font-black text-4xl sm:text-5xl md:text-6xl text-white drop-shadow-[0_4px_0_#000000] leading-[1.1]">
                Hi, I&apos;m <span className="text-secondary-yellow underline decoration-tertiary-red decoration-wavy decoration-2">Ferdian Trikusuma</span>
              </h1>
            </div>

            {/* Sub-narrative Card */}
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ ...SPRING_TOY_POP, delay: 0.08 }}
              className="bg-[#FFFDF5] border-[3px] border-black rounded-3xl p-6 sm:p-7 shadow-[6px_6px_0px_#000] flex flex-col gap-4 relative"
            >
              
              {/* Starburst Corner Badge: GPA 3.79 */}
              <div className="absolute -top-7 -right-5 z-20">
                <StarburstBadge
                  text="GPA 3.79"
                  subtext="BRAWIJAYA"
                  bg="#84CC16"
                  textColor="#000000"
                  rotation="rotate-6"
                  size="md"
                />
              </div>

              {/* Tape Accent */}
              <div className="absolute -top-3.5 left-10 w-12 h-4 bg-amber-100/90 border-x border-amber-300 shadow-sm -rotate-2 pointer-events-none" />

              <p className="text-black/90 text-sm sm:text-base leading-relaxed font-semibold pt-1">
                {portfolioData.profile.bio}
              </p>

              {/* Relevant Courses Pill Cloud */}
              <div className="flex flex-col gap-1.5 pt-2 border-t-2 border-black/10">
                <span className="text-[10px] font-black uppercase tracking-wider text-slate-600">
                  Relevant Academic Courses:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {portfolioData.profile.relevantCourses.slice(0, 7).map((c, idx) => (
                    <span
                      key={idx}
                      className="text-[10px] font-bold bg-white text-black px-2 py-0.5 rounded-md border border-black shadow-[1.5px_1.5px_0px_#000]"
                    >
                      {c}
                    </span>
                  ))}
                  <span className="text-[10px] font-extrabold text-primary bg-sky-100 px-2 py-0.5 rounded-md border border-primary">
                    +{portfolioData.profile.relevantCourses.length - 7} more
                  </span>
                </div>
              </div>

              {/* Asymmetrical Tactile Badges Cluster */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t-2 border-black/15">
                <div className="flex flex-wrap items-center gap-2">
                  <DieCutSticker
                    text="2+ YRS PR EXP"
                    bg="bg-amber-200"
                    rotation="-rotate-2"
                    icon={<Award className="w-4 h-4 text-amber-900" />}
                  />

                  <DieCutSticker
                    text="100+ Alliances"
                    bg="bg-sky-200"
                    rotation="rotate-2"
                    icon={<Handshake className="w-4 h-4 text-primary" />}
                  />

                  <DieCutSticker
                    text="BNSP Certified"
                    bg="bg-rose-200"
                    rotation="-rotate-1"
                    icon={<ShieldCheck className="w-4 h-4 text-tertiary-red" />}
                  />
                </div>

                <BarcodeStamp code="FERDIAN-PR-2026" label="AUTHENTIC BIO" />
              </div>
            </motion.div>

            {/* Companion Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                onClick={handleBuzzQuote}
                className="btn-toy inline-flex items-center gap-2 bg-primary-fixed hover:bg-sky-200 text-black font-extrabold text-xs sm:text-sm px-4 py-2.5 rounded-xl border-[2.5px] border-black shadow-[4px_4px_0px_#000]"
              >
                <Rocket className="w-4 h-4 text-primary" />
                <span>Buzz Lightyear Comms!</span>
              </button>

              <Link
                href="#contact"
                className="btn-toy inline-flex items-center gap-2 bg-tertiary-red hover:bg-red-700 text-white font-extrabold text-xs sm:text-sm px-5 py-2.5 rounded-xl border-[2.5px] border-black shadow-[4px_4px_0px_#000]"
              >
                <span>Connect with Ferdian</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Speech Bubble Dialog Box */}
            {activeSpeaker && (
              <div className="bg-white border-[3px] border-black rounded-2xl p-4 shadow-[5px_5px_0px_#000] flex items-start gap-3 animate-in fade-in slide-in-from-bottom-2">
                <div className="w-9 h-9 rounded-full bg-secondary-yellow border-2 border-black flex items-center justify-center shrink-0 shadow-[2px_2px_0px_#000]">
                  <Star className="w-5 h-5 text-tertiary-red fill-tertiary-red" />
                </div>
                <div className="flex flex-col gap-1">
                  <span
                    className="font-display font-extrabold text-xs uppercase tracking-wide"
                    style={{ color: activeSpeaker.color }}
                  >
                    {activeSpeaker.name} says:
                  </span>
                  <p className="text-sm font-bold text-black italic">
                    &ldquo;{activeSpeaker.quote}&rdquo;
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Right Column: 3D Action Figure Hero Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: 3 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ ...SPRING_TOY_POP, delay: 0.14 }}
            className="lg:col-span-5 flex items-center justify-center w-full"
          >
            
            {/* 3D Action Figure Toy Packaging Card Wrapper */}
            <div className="relative w-full max-w-[390px] flex items-center justify-center">
              {/* Starburst Corner Badge */}
              <div className="absolute -top-3 -right-2 z-40 pointer-events-none">
                <StarburstBadge
                  text="PR PRO"
                  subtext="NEW 2026"
                  bg="#FED130"
                  textColor="#000000"
                  rotation="rotate-12"
                  size="sm"
                />
              </div>

              <HeroCard
                imageSrc="/images/ferdian-hero.png"
                name="FERDIAN TRIKUSUMA"
                role="LAUNCH READY • PR & CORP COMMS"
                onPop={() => {
                  try {
                    const actionQuotes = [
                      "To Strategic Communications... and Beyond!",
                      "Crisis averted! 100+ strategic media alliances locked and loaded.",
                      "This isn't just regular PR—this is communicating with style!",
                      "Press release cleared by Star Command with GPA 3.79 precision!",
                      "Board of Directors protocol briefing ready in T-minus 5 seconds!",
                      "Corporate storytelling energized and ready for launch!",
                    ];
                    const q = actionQuotes[Math.floor(Math.random() * actionQuotes.length)];
                    setActiveSpeaker({
                      name: "Action Figure Ferdian",
                      quote: q,
                      color: "#1b3c8c",
                    });
                  } catch {}
                }}
              />
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}
