"use client";

import React from "react";
import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolioData";
import { Blocks, Sparkles, Star, Zap } from "lucide-react";
import { VIEWPORT_CARD, EASE_OUT_EXPO } from "@/lib/scrollMotion";

export default function SkillToyBlocks() {
  const { strategy, execution, media } = portfolioData.skillRows;

  const renderToyBlock = (
    item: { letter: string; name: string; tag: string; color: string; shadowColor: string },
    keyPrefix: string,
    index: number
  ) => {
    const isEven = index % 2 === 0;
    return (
      <div
        key={`${keyPrefix}-${index}`}
        className={`group relative bg-[#FFFDF5] border-[3px] border-black rounded-3xl p-4 shadow-[5px_5px_0px_#000] hover:shadow-[8px_8px_0px_#000] hover:-translate-y-2 hover:scale-105 transition-all duration-200 cursor-pointer flex items-center gap-3.5 shrink-0 select-none ${
          isEven ? "-rotate-1" : "rotate-1"
        }`}
        style={{ width: "270px" }}
      >
        {/* 3D Toy Cube Letter Block */}
        <div
          className={`w-14 h-14 rounded-2xl ${item.color} border-[2.5px] border-black flex items-center justify-center shrink-0 shadow-[3px_3px_0px_#000] group-hover:rotate-6 transition-transform relative overflow-hidden`}
        >
          {/* Subtle Top-Face Plastic/Wood Glare */}
          <div className="absolute inset-x-0 top-0 h-2.5 bg-white/35 rounded-t-xl" />
          <span className="font-display font-black text-2xl text-white drop-shadow-[0_2px_0_#000]">
            {item.letter}
          </span>
        </div>

        {/* Content Info */}
        <div className="flex flex-col text-left overflow-hidden">
          <span className="font-display font-black text-sm text-black truncate leading-tight group-hover:text-primary transition-colors">
            {item.name}
          </span>
          <span className="text-[10px] font-extrabold text-slate-600 uppercase tracking-wider mt-0.5">
            {item.tag}
          </span>
          {/* Mini OffLimits Sticker Stamp */}
          <span className="mt-1.5 inline-block text-[8px] font-black uppercase tracking-widest bg-yellow-200 text-yellow-950 border border-black rounded-md px-1.5 py-0.5 w-fit shadow-[1px_1px_0px_#000]">
            ★ VERIFIED SKILL
          </span>
        </div>
      </div>
    );
  };

  return (
    <section id="skills" className="relative z-10 py-16 px-4 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center gap-3 mb-12">
          <div className="inline-flex items-center gap-2 bg-secondary-yellow border-[2.5px] border-black rounded-full px-4 py-1.5 shadow-[4px_4px_0px_#000] -rotate-1 hover:rotate-0 transition-transform">
            <Blocks className="w-4 h-4 text-tertiary-red" />
            <span className="font-extrabold text-xs uppercase tracking-wider text-black">
              Looping Toy Factory
            </span>
          </div>

          <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-white drop-shadow-[0_4px_0_#000000]">
            Andy&apos;s Skill Toy Blocks
          </h2>

          <p className="max-w-2xl text-white/95 text-sm sm:text-base font-bold drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">
            3D wooden alphabet toy blocks in 3 continuous conveyor tracks: Right-to-Left, Left-to-Right, and Right-to-Left. Hover over any block to pause.
          </p>
        </div>

      </div>

      {/* 3 Continuous Looping Tracks Container */}
      <div className="flex flex-col gap-8 w-full">
        
        {/* ROW 1: Right to Left (Strategy & Crisis Leadership) */}
        <motion.div
          initial={{ opacity: 0, x: 48 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={VIEWPORT_CARD}
          transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
          className="flex flex-col gap-2"
        >
          <div className="max-w-7xl mx-auto w-full px-4 flex items-center gap-2">
            <span className="bg-red-500 text-white text-[11px] font-black uppercase px-3 py-1 rounded-xl border-2 border-black shadow-[3px_3px_0px_#000] flex items-center gap-1.5 rotate-[-1deg]">
              <Zap className="w-3.5 h-3.5 text-secondary-yellow fill-secondary-yellow" />
              Track 1: Strategy &amp; Crisis Leadership &rarr;
            </span>
            <span className="text-white/80 text-xs font-bold hidden sm:inline-block">
              (Looping Right to Left)
            </span>
          </div>

          <div className="marquee-container marquee-mask overflow-hidden py-2">
            <div className="marquee-track-left-fast">
              {[...strategy, ...strategy, ...strategy].map((item, idx) =>
                renderToyBlock(item, "strat", idx)
              )}
            </div>
          </div>
        </motion.div>

        {/* ROW 2: Left to Right (Corporate Execution & Editorial) */}
        <motion.div
          initial={{ opacity: 0, x: -48 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={VIEWPORT_CARD}
          transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
          className="flex flex-col gap-2"
        >
          <div className="max-w-7xl mx-auto w-full px-4 flex items-center gap-2 justify-end">
            <span className="text-white/80 text-xs font-bold hidden sm:inline-block">
              (Looping Left to Right)
            </span>
            <span className="bg-secondary-yellow text-black text-[11px] font-black uppercase px-3 py-1 rounded-xl border-2 border-black shadow-[3px_3px_0px_#000] flex items-center gap-1.5 rotate-[1deg]">
              <Star className="w-3.5 h-3.5 text-tertiary-red fill-tertiary-red" />
              &larr; Track 2: Corporate Execution &amp; Editorial
            </span>
          </div>

          <div className="marquee-container marquee-mask overflow-hidden py-2">
            <div className="marquee-track-right-medium">
              {[...execution, ...execution, ...execution].map((item, idx) =>
                renderToyBlock(item, "exec", idx)
              )}
            </div>
          </div>
        </motion.div>

        {/* ROW 3: Right to Left (Media Relations & Sentiment Intelligence) */}
        <motion.div
          initial={{ opacity: 0, x: 48 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={VIEWPORT_CARD}
          transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
          className="flex flex-col gap-2"
        >
          <div className="max-w-7xl mx-auto w-full px-4 flex items-center gap-2">
            <span className="bg-toy-lime text-black text-[11px] font-black uppercase px-3 py-1 rounded-xl border-2 border-black shadow-[3px_3px_0px_#000] flex items-center gap-1.5 rotate-[-1deg]">
              <Sparkles className="w-3.5 h-3.5 text-black" />
              Track 3: Media Relations &amp; Sentiment Intel &rarr;
            </span>
            <span className="text-white/80 text-xs font-bold hidden sm:inline-block">
              (Looping Right to Left)
            </span>
          </div>

          <div className="marquee-container marquee-mask overflow-hidden py-2">
            <div className="marquee-track-left-slow">
              {[...media, ...media, ...media].map((item, idx) =>
                renderToyBlock(item, "media", idx)
              )}
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
