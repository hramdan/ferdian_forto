"use client";

import React from "react";
import Link from "next/link";
import { Star, Heart, ArrowUp } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative z-10 border-t-[3px] border-toy-midnight bg-white pt-8 pb-10 px-4 shadow-toy-lg">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Left Branding */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-secondary-yellow border-2 border-toy-midnight flex items-center justify-center shadow-toy">
            <Star className="w-5 h-5 text-tertiary-red fill-tertiary-red" />
          </div>
          <div className="flex flex-col">
            <span className="font-display font-black text-base text-toy-midnight">
              Ferdian Trikusuma
            </span>
            <span className="text-xs font-bold text-primary">
              Public Relations &amp; Corporate Communication Strategist
            </span>
          </div>
        </div>

        {/* Center Tagline */}
        <div className="text-center md:text-left">
          <p className="text-xs font-bold text-slate-600">
            Storytelling to Infinity and Beyond. Handcrafted with playful wonder.
          </p>
          <p className="text-[11px] text-slate-400 font-semibold mt-0.5">
            All toys safely packed in Andy&apos;s Room. &copy; {new Date().getFullYear()} Ferdian Trikusuma.
          </p>
        </div>

        {/* Right Scroll-to-Top Button */}
        <button
          onClick={scrollToTop}
          className="btn-toy inline-flex items-center gap-1.5 px-4 py-2 rounded-full border-2 border-toy-midnight bg-secondary-yellow hover:bg-amber-300 text-toy-midnight text-xs font-black shadow-toy"
        >
          <span>Back to Top</span>
          <ArrowUp className="w-3.5 h-3.5" />
        </button>

      </div>
    </footer>
  );
}
