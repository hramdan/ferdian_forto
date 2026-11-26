"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Star, Volume2, Sparkles } from "lucide-react";
import confetti from "canvas-confetti";
import { portfolioData } from "@/data/portfolioData";
import { playWoodyPullSound } from "@/lib/soundFx";

interface WoodyCharacterProps {
  onSpeak?: (quote: string) => void;
}

export default function WoodyCharacter({ onSpeak }: WoodyCharacterProps) {
  const [isPulling, setIsPulling] = useState(false);
  const [currentQuote, setCurrentQuote] = useState<string | null>(null);
  const [imageLoaded, setImageLoaded] = useState(true);

  const pullString = () => {
    if (isPulling) return;
    setIsPulling(true);

    // Pick random Woody quote
    const quotes = portfolioData.quotes.woody;
    const quote = quotes[Math.floor(Math.random() * quotes.length)];
    setCurrentQuote(quote);
    if (onSpeak) onSpeak(quote);

    playWoodyPullSound();

    // Star confetti burst
    try {
      confetti({
        particleCount: 25,
        spread: 60,
        origin: { y: 0.7 },
        colors: ["#FED130", "#C0000C", "#4AA3E0", "#1D4ED8"],
        shapes: ["star", "circle"],
      });
    } catch {
      // Confetti fallback
    }

    setTimeout(() => {
      setIsPulling(false);
    }, 800);
  };

  return (
    <div className="relative flex flex-col items-center group">
      
      {/* Speech Bubble Above Woody */}
      {currentQuote && (
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 z-30 w-64 sm:w-72 bg-white border-[2.5px] border-toy-midnight rounded-2xl p-3 shadow-toy-lg animate-in fade-in zoom-in-95 pointer-events-none">
          <div className="flex items-center gap-1.5 mb-1">
            <Star className="w-3.5 h-3.5 text-tertiary-red fill-tertiary-red" />
            <span className="font-display font-black text-[11px] text-tertiary-red uppercase tracking-wider">
              Sheriff Woody says:
            </span>
          </div>
          <p className="text-xs font-bold text-toy-midnight leading-snug italic">
            &ldquo;{currentQuote}&rdquo;
          </p>
          {/* Bubble Pointer Arrow */}
          <div className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 w-4 h-4 bg-white border-b-[2.5px] border-r-[2.5px] border-toy-midnight rotate-45" />
        </div>
      )}

      {/* Main Woody Cardboard Cutout / Avatar Container */}
      <div
        onClick={pullString}
        className="relative w-44 sm:w-52 h-64 sm:h-72 cursor-pointer transition-transform duration-200 hover:scale-105 active:scale-95"
        title="Pull Woody's Voice String!"
      >
        {/* Glow & Hard Shadow */}
        <div className="absolute inset-x-4 bottom-2 h-6 bg-toy-midnight/25 rounded-full blur-sm" />

        {/* Woody Character Render */}
        <div className="relative w-full h-full">
          <Image
            src="/images/woody.svg"
            alt="Sheriff Woody Toy Character"
            fill
            className="object-contain drop-shadow-[0_8px_0_rgba(30,41,59,0.3)] select-none hover:rotate-1 transition-transform"
            priority
          />
        </div>

        {/* Tactile Pull-String Ring Widget on Woody's Back */}
        <div className="absolute -right-2 sm:-right-4 top-1/2 -translate-y-1/2 flex items-center gap-1">
          {/* String Line */}
          <div
            className={`h-0.5 bg-amber-900 border-t border-dashed border-amber-950 transition-all duration-300 ${
              isPulling ? "w-12 sm:w-16" : "w-5 sm:w-7"
            }`}
          />
          {/* White Plastic Pull Ring */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              pullString();
            }}
            className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white border-[2.5px] border-toy-midnight flex items-center justify-center shadow-toy transition-transform ${
              isPulling ? "scale-90 translate-x-3 bg-secondary-yellow" : "hover:scale-110 animate-bounce"
            }`}
            title="Click to pull voice string!"
          >
            <div className="w-4 h-4 rounded-full border-2 border-toy-midnight bg-slate-100" />
          </button>
        </div>

        {/* Floating "PULL STRING!" Helper Pill */}
        <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap bg-tertiary-red text-white text-[10px] font-black uppercase px-2.5 py-1 rounded-full border-2 border-toy-midnight shadow-toy flex items-center gap-1 group-hover:scale-105 transition-transform">
          <Volume2 className="w-3 h-3 text-secondary-yellow" />
          <span>PULL VOICE STRING!</span>
        </div>
      </div>
    </div>
  );
}
