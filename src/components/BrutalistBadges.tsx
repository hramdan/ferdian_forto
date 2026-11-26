"use client";

import React from "react";
import { Star, Sparkles, Check, Zap } from "lucide-react";

interface StarburstProps {
  text: string;
  subtext?: string;
  bg?: string; // hex or tailwind bg class
  textColor?: string;
  rotation?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function StarburstBadge({
  text,
  subtext,
  bg = "#FED130",
  textColor = "#000000",
  rotation = "-rotate-3",
  size = "md",
  className = "",
}: StarburstProps) {
  // SVG 16-point Starburst path
  const dimensions = size === "sm" ? 72 : size === "lg" ? 104 : 88;
  const fontSize = size === "sm" ? "9px" : size === "lg" ? "12px" : "10px";

  return (
    <div
      className={`relative inline-flex items-center justify-center select-none ${rotation} hover:rotate-0 hover:scale-110 transition-transform duration-150 z-20 ${className}`}
      style={{ width: dimensions, height: dimensions }}
    >
      {/* Hard Brutalist Black Drop Shadow */}
      <svg
        viewBox="0 0 100 100"
        className="absolute inset-0 w-full h-full translate-x-1 translate-y-1"
      >
        <path
          d="M50 0 L59 18 L78 9 L77 30 L97 32 L86 49 L100 62 L81 70 L86 91 L67 85 L59 100 L45 88 L31 98 L30 78 L10 80 L19 62 L0 52 L17 41 L10 20 L30 24 L37 8 Z"
          fill="#000000"
        />
      </svg>

      {/* Main Starburst Surface */}
      <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full">
        <path
          d="M50 0 L59 18 L78 9 L77 30 L97 32 L86 49 L100 62 L81 70 L86 91 L67 85 L59 100 L45 88 L31 98 L30 78 L10 80 L19 62 L0 52 L17 41 L10 20 L30 24 L37 8 Z"
          fill={bg}
          stroke="#000000"
          strokeWidth="3.5"
          strokeLinejoin="miter"
        />
      </svg>

      {/* Starburst Center Text */}
      <div
        className="relative z-10 text-center font-display font-black leading-tight flex flex-col items-center justify-center px-2"
        style={{ color: textColor }}
      >
        <span style={{ fontSize }} className="uppercase tracking-tight drop-shadow-sm font-black">
          {text}
        </span>
        {subtext && (
          <span className="text-[8px] font-extrabold uppercase tracking-widest opacity-90 mt-0.5">
            {subtext}
          </span>
        )}
      </div>
    </div>
  );
}

interface DieCutStickerProps {
  text: string;
  subtext?: string;
  icon?: React.ReactNode;
  bg?: string; // e.g. bg-white, bg-amber-300, etc.
  textColor?: string;
  rotation?: string;
  hasTape?: boolean;
  className?: string;
}

export function DieCutSticker({
  text,
  subtext,
  icon,
  bg = "bg-white",
  textColor = "text-black",
  rotation = "rotate-2",
  hasTape = false,
  className = "",
}: DieCutStickerProps) {
  return (
    <div
      className={`relative inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border-[2.5px] border-black shadow-[4px_4px_0px_#000] select-none ${bg} ${textColor} ${rotation} hover:rotate-0 hover:scale-105 transition-all duration-150 z-20 ${className}`}
    >
      {/* Scotch Tape Accent on Corner */}
      {hasTape && (
        <div className="absolute -top-2.5 left-4 w-7 h-3.5 bg-amber-100/80 backdrop-blur-sm border-x border-amber-300/80 shadow-sm rotate-6 pointer-events-none" />
      )}

      {icon}

      <div className="flex flex-col leading-none">
        <span className="font-display font-black text-xs uppercase tracking-tight">
          {text}
        </span>
        {subtext && (
          <span className="text-[8px] font-extrabold uppercase tracking-wider text-black/70 mt-0.5">
            {subtext}
          </span>
        )}
      </div>
    </div>
  );
}

export function CompanyLogoSticker({
  logoUrl,
  secondaryLogoUrl,
  companyName,
  rotation = "-rotate-2",
  className = "",
}: {
  logoUrl?: string;
  secondaryLogoUrl?: string;
  companyName: string;
  rotation?: string;
  className?: string;
}) {
  const isSquareLogo = logoUrl?.includes("humas-ub");

  return (
    <div
      className={`relative inline-flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-white border-[2.5px] border-black shadow-[4px_4px_0px_#000] select-none ${rotation} hover:rotate-0 hover:scale-105 transition-all duration-150 z-20 ${className}`}
      title={companyName}
    >
      {/* Scotch Tape Accent on Corner */}
      <div className="absolute -top-2.5 left-4 w-7 h-3.5 bg-amber-100/90 backdrop-blur-sm border-x border-amber-300/80 shadow-sm rotate-6 pointer-events-none" />

      {logoUrl ? (
        <div className="flex items-center gap-2 h-8 sm:h-9 px-0.5">
          {/* Main Logo */}
          <div className={`h-8 sm:h-9 flex items-center justify-center ${isSquareLogo ? "w-8 sm:w-9" : "max-w-[130px] sm:max-w-[150px]"}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={logoUrl}
              alt={companyName}
              className={`object-contain drop-shadow-sm ${
                isSquareLogo
                  ? "h-8 sm:h-9 w-8 sm:w-9"
                  : "max-h-7 sm:max-h-8 max-w-[125px] sm:max-w-[145px]"
              }`}
            />
          </div>

          {/* Secondary Logo (e.g. KCIC + Whoosh combination) */}
          {secondaryLogoUrl && (
            <>
              <span className="text-black/30 font-black text-xs select-none">•</span>
              <div className="h-8 sm:h-9 max-w-[80px] sm:max-w-[90px] flex items-center justify-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={secondaryLogoUrl}
                  alt="Partner Logo"
                  className="max-h-6 sm:max-h-7 max-w-[75px] sm:max-w-[85px] object-contain drop-shadow-sm"
                />
              </div>
            </>
          )}
        </div>
      ) : (
        <span className="font-display font-black text-xs uppercase tracking-tight text-black">
          {companyName}
        </span>
      )}
    </div>
  );
}

interface BarcodeStampProps {
  code: string;
  label?: string;
  className?: string;
}

export function BarcodeStamp({
  code,
  label = "AUTHENTIC PR",
  className = "",
}: BarcodeStampProps) {
  return (
    <div
      className={`inline-flex flex-col items-center bg-white border-2 border-black rounded-lg px-2.5 py-1 shadow-[3px_3px_0px_#000] select-none ${className}`}
    >
      <span className="text-[8px] font-black tracking-widest text-black uppercase mb-0.5">
        {label}
      </span>
      {/* SVG Barcode Stripes */}
      <svg width="68" height="18" viewBox="0 0 68 18" className="fill-black">
        <rect x="0" y="0" width="3" height="18" />
        <rect x="5" y="0" width="1.5" height="18" />
        <rect x="8" y="0" width="4" height="18" />
        <rect x="14" y="0" width="2" height="18" />
        <rect x="18" y="0" width="1" height="18" />
        <rect x="21" y="0" width="5" height="18" />
        <rect x="28" y="0" width="2.5" height="18" />
        <rect x="33" y="0" width="1.5" height="18" />
        <rect x="36" y="0" width="4" height="18" />
        <rect x="42" y="0" width="2" height="18" />
        <rect x="46" y="0" width="1" height="18" />
        <rect x="49" y="0" width="3.5" height="18" />
        <rect x="54" y="0" width="1" height="18" />
        <rect x="57" y="0" width="3" height="18" />
        <rect x="62" y="0" width="2" height="18" />
        <rect x="65" y="0" width="3" height="18" />
      </svg>
      <span className="text-[7.5px] font-mono font-bold tracking-wider text-black mt-0.5">
        {code}
      </span>
    </div>
  );
}

interface NutritionFactsProps {
  title?: string;
  serving?: string;
  stats: { label: string; value: string; percent?: string }[];
  className?: string;
}

export function NutritionFactsStamp({
  title = "PR NUTRITION",
  serving = "Serving Size: 1 Campaign",
  stats,
  className = "",
}: NutritionFactsProps) {
  return (
    <div
      className={`bg-white border-2 border-black rounded-xl p-2 shadow-[3px_3px_0px_#000] text-black font-sans text-left select-none text-[9px] ${className}`}
    >
      <div className="font-display font-black text-xs uppercase border-b-2 border-black pb-0.5 leading-none">
        {title}
      </div>
      <div className="text-[8px] font-semibold text-slate-700 py-0.5 border-b border-black">
        {serving}
      </div>
      <div className="flex flex-col gap-0.5 pt-1">
        {stats.map((s, idx) => (
          <div key={idx} className="flex justify-between font-bold leading-tight">
            <span>{s.label}</span>
            <span className="font-black text-black">{s.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
