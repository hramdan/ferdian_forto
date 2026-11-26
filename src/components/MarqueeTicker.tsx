"use client";

import React from "react";
import { Sparkles, Star, Zap } from "lucide-react";

export default function MarqueeTicker() {
  const itemsTrack1 = [
    "Crisis Management",
    "Media Relations",
    "Corporate Protocol",
    "Press Release Writing",
    "Executive Ghostwriting",
    "Digital Campaign Strategy",
    "BOD Official Briefings",
    "Media Sentiment Intelligence",
  ];

  const itemsTrack2 = [
    "CSR & Sustainability Impact",
    "High-Speed Rail Comms",
    "Internal Corporate Culture",
    "Strategic Stakeholder Relations",
    "Multi-Platform Storytelling",
    "Issue Mitigation & Fact-Checking",
    "100+ Strategic Alliances",
    "Public Information Transparency",
  ];

  return (
    <div className="relative z-10 my-4 py-4 overflow-hidden border-y-[3px] border-toy-midnight bg-secondary-yellow marquee-container shadow-toy-lg">
      <div className="marquee-mask flex flex-col gap-2.5">
        
        {/* Track 1: Running Left */}
        <div className="marquee-track-left">
          {[...itemsTrack1, ...itemsTrack1].map((item, index) => (
            <div
              key={`track1-${index}`}
              className="inline-flex items-center gap-2 bg-white px-4 py-1.5 rounded-full border-2 border-toy-midnight shadow-toy-sm text-xs font-black text-toy-midnight whitespace-nowrap"
            >
              <Star className="w-3.5 h-3.5 text-tertiary-red fill-tertiary-red" />
              <span>{item}</span>
            </div>
          ))}
        </div>

        {/* Track 2: Running Right */}
        <div className="marquee-track-right">
          {[...itemsTrack2, ...itemsTrack2].map((item, index) => (
            <div
              key={`track2-${index}`}
              className="inline-flex items-center gap-2 bg-toy-denim text-white px-4 py-1.5 rounded-full border-2 border-toy-midnight shadow-toy-sm text-xs font-black whitespace-nowrap"
            >
              <Zap className="w-3.5 h-3.5 text-secondary-yellow fill-secondary-yellow" />
              <span>{item}</span>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
