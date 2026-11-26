"use client";

import React, { useState, useEffect, useCallback } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { portfolioData, AwardItem, AwardAttachment } from "@/data/portfolioData";
import { VIEWPORT_CARD, SPRING_TOY_POP, EASE_OUT_EXPO } from "@/lib/scrollMotion";
import { playSheriffChime } from "@/lib/soundFx";
import {
  StarburstBadge,
  DieCutSticker,
  BarcodeStamp,
} from "./BrutalistBadges";
import {
  Trophy,
  Star,
  Award,
  Mic,
  Gavel,
  Coins,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  FileText,
  Image as ImageIcon,
  X,
} from "lucide-react";

const SPRING_MODAL = {
  type: "spring" as const,
  stiffness: 340,
  damping: 26,
  mass: 0.8,
};

/**
 * Interactive photo viewer pane with prev/next arrows and zoom controls.
 */
function AwardPhotoPanel({
  photos,
  title,
  heightClass = "h-[48vh] sm:h-[54vh]",
}: {
  photos: AwardAttachment[];
  title: string;
  heightClass?: string;
}) {
  const [index, setIndex] = useState(0);
  const [zoom, setZoom] = useState(1);

  const safeIndex = index < photos.length ? index : 0;
  const current = photos[safeIndex];
  const hasMultiple = photos.length > 1;

  const handleStep = (delta: number) => {
    if (!hasMultiple) return;
    setZoom(1);
    setIndex((prev) => (prev + delta + photos.length) % photos.length);
  };

  if (!current) return null;

  return (
    <div className="bg-white border-2 border-black rounded-2xl p-3.5 shadow-[4px_4px_0px_#000] flex flex-col justify-between">
      {/* Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase px-2.5 py-1 rounded-lg border-2 border-black shadow-[1.5px_1.5px_0px_#000] bg-sky-200 text-sky-950">
            <ImageIcon className="w-3.5 h-3.5 stroke-[2.5]" />
            <span>Photo</span>
          </span>
          <span className="text-[10px] font-mono font-black bg-amber-100 border border-black px-2 py-0.5 rounded-md">
            {safeIndex + 1} / {photos.length}
          </span>
        </div>

        {/* Zoom Controls */}
        <div className="inline-flex items-center gap-1 bg-amber-100 border-2 border-black rounded-xl p-0.5 shadow-[1.5px_1.5px_0px_#000]">
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(1, Number((z - 0.5).toFixed(2))))}
            disabled={zoom <= 1}
            aria-label="Zoom out"
            className="w-6 h-6 rounded-lg bg-white hover:bg-secondary-yellow disabled:opacity-40 border border-black flex items-center justify-center cursor-pointer disabled:cursor-not-allowed"
          >
            <ZoomOut className="w-3 h-3 stroke-[2.5]" />
          </button>
          <span className="text-[10px] font-mono font-black px-1 min-w-[34px] text-center">
            {Math.round(zoom * 100)}%
          </span>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(2.5, Number((z + 0.5).toFixed(2))))}
            disabled={zoom >= 2.5}
            aria-label="Zoom in"
            className="w-6 h-6 rounded-lg bg-white hover:bg-secondary-yellow disabled:opacity-40 border border-black flex items-center justify-center cursor-pointer disabled:cursor-not-allowed"
          >
            <ZoomIn className="w-3 h-3 stroke-[2.5]" />
          </button>
          {zoom > 1 && (
            <button
              type="button"
              onClick={() => setZoom(1)}
              aria-label="Reset zoom"
              className="w-6 h-6 rounded-lg bg-white hover:bg-secondary-yellow border border-black flex items-center justify-center cursor-pointer"
            >
              <RotateCcw className="w-3 h-3 stroke-[2.5]" />
            </button>
          )}
        </div>
      </div>

      {/* Image Stage */}
      <div
        className={`relative w-full ${heightClass} rounded-xl border-2 border-black bg-slate-900/10 overflow-hidden flex items-center justify-center`}
      >
        {hasMultiple && (
          <>
            <button
              type="button"
              onClick={() => handleStep(-1)}
              aria-label="Previous photo"
              className="absolute left-2 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-white/95 hover:bg-secondary-yellow text-black border-2 border-black shadow-[2px_2px_0px_#000] flex items-center justify-center cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4 stroke-[3]" />
            </button>
            <button
              type="button"
              onClick={() => handleStep(1)}
              aria-label="Next photo"
              className="absolute right-2 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-white/95 hover:bg-secondary-yellow text-black border-2 border-black shadow-[2px_2px_0px_#000] flex items-center justify-center cursor-pointer"
            >
              <ChevronRight className="w-4 h-4 stroke-[3]" />
            </button>
          </>
        )}

        <div className="w-full h-full overflow-auto flex items-center justify-center p-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={current.url}
            alt={current.title || title}
            onClick={() => setZoom((z) => (z > 1 ? 1 : 1.75))}
            style={{
              transform: `scale(${zoom})`,
              transformOrigin: "center center",
            }}
            className={`max-h-full max-w-full object-contain rounded-lg transition-transform duration-200 ${
              zoom > 1 ? "cursor-zoom-out" : "cursor-zoom-in"
            }`}
          />
        </div>
      </div>

      <p className="mt-2.5 text-xs font-bold text-black truncate" title={current.title}>
        {current.title}
      </p>
    </div>
  );
}

/**
 * Interactive view-only PDF viewer pane with prev/next switching for multi-PDF awards.
 */
function AwardPdfPanel({
  pdfs,
  heightClass = "h-[48vh] sm:h-[54vh]",
}: {
  pdfs: AwardAttachment[];
  heightClass?: string;
}) {
  const [index, setIndex] = useState(0);

  const safeIndex = index < pdfs.length ? index : 0;
  const current = pdfs[safeIndex];
  const hasMultiple = pdfs.length > 1;

  if (!current) return null;

  return (
    <div className="bg-white border-2 border-black rounded-2xl p-3.5 shadow-[4px_4px_0px_#000] flex flex-col justify-between">
      {/* Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase px-2.5 py-1 rounded-lg border-2 border-black shadow-[1.5px_1.5px_0px_#000] bg-rose-200 text-rose-950">
            <FileText className="w-3.5 h-3.5 stroke-[2.5]" />
            <span>Document PDF</span>
          </span>
          <span className="text-[10px] font-mono font-black bg-amber-100 border border-black px-2 py-0.5 rounded-md">
            {safeIndex + 1} / {pdfs.length}
          </span>
        </div>

        {hasMultiple && (
          <div className="inline-flex items-center gap-1">
            <button
              type="button"
              onClick={() => setIndex((prev) => (prev - 1 + pdfs.length) % pdfs.length)}
              aria-label="Previous PDF"
              className="w-7 h-7 rounded-lg bg-white hover:bg-secondary-yellow border-2 border-black shadow-[1.5px_1.5px_0px_#000] flex items-center justify-center cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4 stroke-[2.5]" />
            </button>
            <button
              type="button"
              onClick={() => setIndex((prev) => (prev + 1) % pdfs.length)}
              aria-label="Next PDF"
              className="w-7 h-7 rounded-lg bg-white hover:bg-secondary-yellow border-2 border-black shadow-[1.5px_1.5px_0px_#000] flex items-center justify-center cursor-pointer"
            >
              <ChevronRight className="w-4 h-4 stroke-[2.5]" />
            </button>
          </div>
        )}
      </div>

      {/* View-Only PDF Frame */}
      <div className={`w-full ${heightClass} rounded-xl border-2 border-black bg-white overflow-hidden shadow-inner`}>
        <iframe
          key={current.id}
          src={`${current.url}#toolbar=0&navpanes=0`}
          className="w-full h-full border-none"
          title={current.title}
        />
      </div>

      <p className="mt-2.5 text-xs font-bold text-black truncate" title={current.title}>
        {current.title}
      </p>
    </div>
  );
}

export default function AwardsSection() {
  const awards = portfolioData.awards;
  const [clickedId, setClickedId] = useState<number | null>(null);
  const [isMounted, setIsMounted] = useState(false);
  const [activeAward, setActiveAward] = useState<AwardItem | null>(null);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const closeModal = useCallback(() => {
    setActiveAward(null);
  }, []);

  useEffect(() => {
    if (!activeAward) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeAward, closeModal]);

  const handleCardClick = (
    idx: number,
    awardItem?: AwardItem,
    isHero: boolean = false
  ) => {
    setClickedId(idx);
    playSheriffChime();

    if (isHero) {
      try {
        confetti({
          particleCount: 32,
          spread: 60,
          origin: { y: 0.6 },
          colors: ["#FED130", "#84CC16", "#E52521", "#4AA3E0", "#FFFFFF"],
          shapes: ["star", "circle"],
        });
      } catch {}
    }

    if (awardItem?.attachments && awardItem.attachments.length > 0) {
      setActiveAward(awardItem);
    }

    setTimeout(() => {
      setClickedId(null);
    }, 600);
  };

  // 7 Awards mapping:
  const mawapresUB = awards[1];
  const lldiktiVII = awards[0];
  const champs25 = awards[3];
  const funding75M = awards[4];
  const oliviaTop5 = awards[2];
  const judge10 = awards[5];
  const speaker15 = awards[6];

  const activePhotos = (activeAward?.attachments || []).filter((a) => a.type === "image");
  const activePdfs = (activeAward?.attachments || []).filter((a) => a.type === "pdf");
  const hasBothTypes = activePhotos.length > 0 && activePdfs.length > 0;

  return (
    <section id="awards" className="relative z-10 py-16 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center gap-3 mb-14">
          <div className="inline-flex items-center gap-2 bg-secondary-yellow border-[2.5px] border-black rounded-full px-4 py-1.5 shadow-[4px_4px_0px_#000] rotate-1 hover:rotate-0 transition-transform">
            <Trophy className="w-4 h-4 text-tertiary-red" />
            <span className="font-extrabold text-xs uppercase tracking-wider text-black">
              Hall of Fame &amp; Accolades
            </span>
          </div>

          <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-white drop-shadow-[0_4px_0_#000000]">
            Honors &amp; Sheriff Medals
          </h2>

          <p className="max-w-2xl text-white/95 text-sm sm:text-base font-bold drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">
            Outstanding Student (Mawapres) track record at Universitas Brawijaya, national and international business innovation championships, national jury appointments, and keynote speaking engagements.
          </p>
        </div>

        {/* ==================== BENTO CARD GRID (7 ASYMMETRIC CARDS) ==================== */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-6">
          {/* ================= ROW 1 ================= */}
          {/* Card 1: HERO SPOTLIGHT (Col-span 2) - 1st Winner Mawapres UB */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 24 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={VIEWPORT_CARD}
            transition={SPRING_TOY_POP}
            onClick={() => handleCardClick(1, mawapresUB, true)}
            className={`col-span-1 md:col-span-2 lg:col-span-2 bg-gradient-to-br from-[#FFFBEB] via-[#FFFDF5] to-[#FEF3C7] border-[3.5px] border-black rounded-3xl p-7 sm:p-8 shadow-[7px_7px_0px_#000] hover:shadow-[11px_11px_0px_#000] hover:-translate-y-1.5 transition-all duration-200 relative flex flex-col justify-between group cursor-pointer ${
              clickedId === 1 ? "scale-[0.99] ring-4 ring-secondary-yellow" : ""
            }`}
          >
            <div className="absolute inset-0 rounded-3xl overflow-hidden pointer-events-none">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 pointer-events-none" />
            </div>

            {/* Corner Starburst Badge (Click opens certificate/photo viewer) */}
            <div
              onClick={(e) => {
                e.stopPropagation();
                handleCardClick(1, mawapresUB, true);
              }}
              className="absolute -top-6 -right-4 z-20 cursor-pointer"
              title="Click badge to view certificate & photos"
            >
              <StarburstBadge
                text="1ST WINNER"
                subtext="MAWAPRES UB"
                bg="#84CC16"
                textColor="#000000"
                rotation="rotate-6"
                size="md"
              />
            </div>

            {/* Die-Cut Category Sticker */}
            <div className="absolute -top-3.5 -left-3 z-20">
              <DieCutSticker
                text={mawapresUB?.category || "University Mawapres"}
                bg="bg-amber-300"
                rotation="-rotate-2"
                hasTape={true}
              />
            </div>

            <div className="pt-4">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-14 h-14 rounded-2xl bg-amber-200 border-[2.5px] border-black flex items-center justify-center shadow-[3.5px_3.5px_0px_#000] group-hover:rotate-12 transition-transform shrink-0">
                  <Trophy className="w-8 h-8 text-amber-900 fill-secondary-yellow" />
                </div>

                <div className="flex flex-col">
                  <div className="inline-flex items-center gap-1.5 bg-amber-400 border border-black rounded-full px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider text-black w-fit shadow-[1.5px_1.5px_0px_#000]">
                    <Sparkles className="w-3 h-3 text-tertiary-red" />
                    <span>Flagship University Honor</span>
                  </div>
                  <span className="text-xs font-bold text-slate-600 font-mono mt-1">
                    {mawapresUB?.year} • {mawapresUB?.organization}
                  </span>
                </div>
              </div>

              <h3 className="font-display font-black text-2xl sm:text-3xl text-black mb-3 leading-snug">
                {mawapresUB?.title}
              </h3>

              <p className="text-sm sm:text-base text-black/90 font-semibold leading-relaxed max-w-2xl bg-white/70 border border-black/10 rounded-2xl p-4 shadow-[2px_2px_0px_#000]">
                {mawapresUB?.highlight}
              </p>
            </div>

            <div className="pt-5 border-t-2 border-black/15 flex flex-wrap items-center justify-between gap-3 mt-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[10px] font-black uppercase text-amber-950 bg-amber-200 px-2.5 py-1 rounded-lg border border-black shadow-[1.5px_1.5px_0px_#000]">
                  RANK #1 VOCATIONAL
                </span>
                <span className="text-[10px] font-black uppercase text-primary bg-sky-100 px-2.5 py-1 rounded-lg border border-black shadow-[1.5px_1.5px_0px_#000]">
                  Click Badge: Photos &amp; PDF
                </span>
              </div>
              <BarcodeStamp code="AWARD-01-MAWAPRES-UB" label="SUPREME HONOR" />
            </div>
          </motion.div>

          {/* Card 2: Top 10 LLDikti VII (Col-span 1) */}
          <motion.div
            initial={{ opacity: 0, x: 28, y: 18 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={VIEWPORT_CARD}
            transition={{ duration: 0.45, delay: 0.08, ease: EASE_OUT_EXPO }}
            onClick={() => handleCardClick(0, lldiktiVII)}
            className={`col-span-1 bg-[#FFFDF5] border-[3px] border-black rounded-3xl p-6 shadow-[6px_6px_0px_#000] hover:shadow-[10px_10px_0px_#000] hover:-translate-y-1.5 transition-all duration-200 relative flex flex-col justify-between group cursor-pointer ${
              clickedId === 0 ? "scale-[0.99] ring-4 ring-secondary-yellow" : ""
            }`}
          >
            <div className="absolute inset-0 rounded-3xl overflow-hidden pointer-events-none">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 pointer-events-none" />
            </div>

            <div
              onClick={(e) => {
                e.stopPropagation();
                handleCardClick(0, lldiktiVII);
              }}
              className="absolute -top-6 -right-3 z-20 cursor-pointer"
              title="Click badge to view photo & delegation letter"
            >
              <StarburstBadge
                text="TOP 10"
                subtext="LLDIKTI VII"
                bg="#FED130"
                textColor="#000000"
                rotation="-rotate-6"
                size="sm"
              />
            </div>

            <div className="absolute -top-3.5 -left-3 z-20">
              <DieCutSticker
                text={lldiktiVII?.category || "Regional Mawapres"}
                bg="bg-sky-200"
                rotation="rotate-2"
                hasTape={true}
              />
            </div>

            <div className="pt-4">
              <div className="w-12 h-12 rounded-2xl bg-sky-100 border-2 border-black flex items-center justify-center shadow-[3px_3px_0px_#000] mb-4 group-hover:rotate-12 transition-transform">
                <Award className="w-6 h-6 text-primary" />
              </div>

              <span className="text-xs font-bold text-slate-500 font-mono block mb-1">
                {lldiktiVII?.year}
              </span>

              <h3 className="font-display font-black text-xl text-black mb-2 leading-snug">
                {lldiktiVII?.title}
              </h3>

              <h4 className="text-xs font-extrabold text-primary mb-3">
                {lldiktiVII?.organization}
              </h4>

              <p className="text-xs sm:text-sm text-black/85 font-semibold leading-relaxed">
                {lldiktiVII?.highlight}
              </p>
            </div>

            <div className="pt-4 border-t-2 border-black/15 flex items-center justify-between mt-4 gap-2">
              <span className="text-[10px] font-black uppercase text-sky-950 bg-sky-200 px-2 py-0.5 rounded-md border border-sky-400">
                PHOTO &amp; PDF
              </span>
              <BarcodeStamp code="AWARD-02-LLDIKTI-VII" label="ACCOLADE SEAL" />
            </div>
          </motion.div>

          {/* ================= ROW 2 ================= */}
          {/* Card 3: 25+ Business Plan Awards (Stat Bento Card - Col-span 1) */}
          <motion.div
            initial={{ opacity: 0, x: -28, y: 18 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={VIEWPORT_CARD}
            transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
            onClick={() => handleCardClick(3, champs25)}
            className={`col-span-1 bg-[#FFFDF5] border-[3px] border-black rounded-3xl p-6 shadow-[6px_6px_0px_#000] hover:shadow-[10px_10px_0px_#000] hover:-translate-y-1.5 transition-all duration-200 relative flex flex-col justify-between group cursor-pointer ${
              clickedId === 3 ? "scale-[0.99] ring-4 ring-secondary-yellow" : ""
            }`}
          >
            <div className="absolute inset-0 rounded-3xl overflow-hidden pointer-events-none">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 pointer-events-none" />
            </div>

            <div
              onClick={(e) => {
                e.stopPropagation();
                handleCardClick(3, champs25);
              }}
              className="absolute -top-6 -right-3 z-20 cursor-pointer"
              title="Click badge to view competition certificates & photos"
            >
              <StarburstBadge
                text="25+"
                subtext="CHAMPIONS"
                bg="#4AA3E0"
                textColor="#FFFFFF"
                rotation="rotate-6"
                size="sm"
              />
            </div>

            <div className="absolute -top-3.5 -left-3 z-20">
              <DieCutSticker
                text={champs25?.category || "Innovation & Business"}
                bg="bg-amber-200"
                rotation="-rotate-2"
                hasTape={true}
              />
            </div>

            <div className="pt-4">
              <div className="flex items-baseline gap-2 mb-2">
                <span className="font-display font-black text-5xl sm:text-6xl text-amber-500 drop-shadow-[2px_2px_0px_#000]">
                  25+
                </span>
                <span className="text-xs font-black uppercase tracking-wider text-black">
                  Trophies Won
                </span>
              </div>

              <span className="text-xs font-bold text-slate-500 font-mono block mb-1">
                {champs25?.year}
              </span>

              <h3 className="font-display font-black text-lg text-black mb-2 leading-snug">
                {champs25?.title}
              </h3>

              <p className="text-xs sm:text-sm text-black/85 font-semibold leading-relaxed">
                {champs25?.highlight}
              </p>
            </div>

            <div className="pt-4 border-t-2 border-black/15 flex items-center justify-between mt-4 gap-2">
              <span className="text-[10px] font-black uppercase text-amber-900 bg-amber-100 px-2 py-0.5 rounded-md border border-amber-300">
                PHOTOS &amp; PDFs
              </span>
              <BarcodeStamp code="AWARD-03-CHAMPS-25" label="TROPHY VAULT" />
            </div>
          </motion.div>

          {/* Card 4: IDR 75+ Million Funding (Wide Bento Card - Col-span 2) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 24 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={VIEWPORT_CARD}
            transition={{ ...SPRING_TOY_POP, delay: 0.08 }}
            onClick={() => handleCardClick(4, funding75M)}
            className={`col-span-1 md:col-span-2 lg:col-span-2 bg-gradient-to-br from-[#F0FDF4] via-[#DCFCE7] to-[#BBF7D0] border-[3px] border-black rounded-3xl p-7 shadow-[6px_6px_0px_#000] hover:shadow-[10px_10px_0px_#000] hover:-translate-y-1.5 transition-all duration-200 relative flex flex-col justify-between group cursor-pointer ${
              clickedId === 4 ? "scale-[0.99] ring-4 ring-secondary-yellow" : ""
            }`}
          >
            <div className="absolute inset-0 rounded-3xl overflow-hidden pointer-events-none">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 pointer-events-none" />
            </div>

            <div className="absolute -top-6 -right-4 z-20">
              <StarburstBadge
                text="75M+"
                subtext="FUND RAISED"
                bg="#84CC16"
                textColor="#000000"
                rotation="-rotate-6"
                size="sm"
              />
            </div>

            <div className="absolute -top-3.5 -left-3 z-20">
              <DieCutSticker
                text={funding75M?.category || "Grants & Funding"}
                bg="bg-emerald-300"
                rotation="rotate-2"
                hasTape={true}
              />
            </div>

            <div className="pt-4">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-3">
                <div className="flex items-baseline gap-3">
                  <span className="font-display font-black text-4xl sm:text-5xl text-emerald-800 drop-shadow-[2px_2px_0px_#000]">
                    IDR 75M+
                  </span>
                  <span className="text-xs font-black uppercase tracking-wider text-emerald-950 bg-emerald-200/80 px-2 py-0.5 rounded-md border border-emerald-400">
                    Enterprise Capital
                  </span>
                </div>

                <div className="w-12 h-12 rounded-2xl bg-emerald-200 border-2 border-black flex items-center justify-center shadow-[3px_3px_0px_#000] group-hover:rotate-12 transition-transform">
                  <Coins className="w-6 h-6 text-emerald-950" />
                </div>
              </div>

              <span className="text-xs font-bold text-emerald-900 font-mono block mb-1">
                {funding75M?.year} • {funding75M?.organization}
              </span>

              <h3 className="font-display font-black text-xl text-black mb-2 leading-snug">
                {funding75M?.title}
              </h3>

              <p className="text-xs sm:text-sm text-emerald-950/90 font-semibold leading-relaxed max-w-2xl bg-white/70 border border-emerald-700/20 rounded-2xl p-3.5 shadow-[1.5px_1.5px_0px_#000]">
                {funding75M?.highlight}
              </p>
            </div>

            <div className="pt-4 border-t-2 border-black/15 flex flex-wrap items-center justify-between gap-3 mt-4">
              <div className="flex flex-wrap gap-1.5">
                {["Venture Grants", "Competition Prizes", "Enterprise Funding"].map((pill, pIdx) => (
                  <span
                    key={pIdx}
                    className="text-[10px] font-bold bg-white text-emerald-900 px-2 py-0.5 rounded-md border border-black shadow-[1.5px_1.5px_0px_#000]"
                  >
                    {pill}
                  </span>
                ))}
              </div>
              <BarcodeStamp code="AWARD-04-FUND-75M" label="VENTURE CAPITAL" />
            </div>
          </motion.div>

          {/* ================= ROW 3 (3 BALANCED STANDARD CARDS) ================= */}
          {/* Card 5: Top 5 OLIVIA (Col-span 1) */}
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={VIEWPORT_CARD}
            transition={{ duration: 0.45, delay: 0, ease: EASE_OUT_EXPO }}
            onClick={() => handleCardClick(2, oliviaTop5)}
            className={`col-span-1 bg-[#FFFDF5] border-[3px] border-black rounded-3xl p-6 shadow-[6px_6px_0px_#000] hover:shadow-[10px_10px_0px_#000] hover:-translate-y-1.5 transition-all duration-200 relative flex flex-col justify-between group cursor-pointer ${
              clickedId === 2 ? "scale-[0.99] ring-4 ring-secondary-yellow" : ""
            }`}
          >
            <div className="absolute inset-0 rounded-3xl overflow-hidden pointer-events-none">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 pointer-events-none" />
            </div>

            <div
              onClick={(e) => {
                e.stopPropagation();
                handleCardClick(2, oliviaTop5);
              }}
              className="absolute -top-6 -right-3 z-20 cursor-pointer"
              title="Click badge to view OLIVIA 2024 certificate PDF"
            >
              <StarburstBadge
                text="TOP 5"
                subtext="OLIVIA NAT."
                bg="#E52521"
                textColor="#FFFFFF"
                rotation="-rotate-6"
                size="sm"
              />
            </div>

            <div className="absolute -top-3.5 -left-3 z-20">
              <DieCutSticker
                text={oliviaTop5?.category || "National Competition"}
                bg="bg-rose-200"
                rotation="rotate-2"
                hasTape={true}
              />
            </div>

            <div className="pt-4">
              <div className="w-12 h-12 rounded-2xl bg-rose-100 border-2 border-black flex items-center justify-center shadow-[3px_3px_0px_#000] mb-4 group-hover:rotate-12 transition-transform">
                <Star className="w-6 h-6 text-tertiary-red fill-tertiary-red" />
              </div>

              <span className="text-xs font-bold text-slate-500 font-mono block mb-1">
                {oliviaTop5?.year}
              </span>

              <h3 className="font-display font-black text-xl text-black mb-2 leading-snug">
                {oliviaTop5?.title}
              </h3>

              <h4 className="text-xs font-extrabold text-primary mb-3">
                {oliviaTop5?.organization}
              </h4>

              <p className="text-xs sm:text-sm text-black/85 font-semibold leading-relaxed">
                {oliviaTop5?.highlight}
              </p>
            </div>

            <div className="pt-4 border-t-2 border-black/15 flex items-center justify-between mt-4 gap-2">
              <span className="text-[10px] font-black uppercase text-rose-950 bg-rose-200 px-2 py-0.5 rounded-md border border-rose-400">
                CERTIFICATE PDF
              </span>
              <BarcodeStamp code="AWARD-05-OLIVIA-NAT" label="NATIONAL MEDAL" />
            </div>
          </motion.div>

          {/* Card 6: Judge in 10+ Competitions (Col-span 1) */}
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={VIEWPORT_CARD}
            transition={{ duration: 0.45, delay: 0.1, ease: EASE_OUT_EXPO }}
            onClick={() => handleCardClick(5, judge10)}
            className={`col-span-1 bg-[#FFFDF5] border-[3px] border-black rounded-3xl p-6 shadow-[6px_6px_0px_#000] hover:shadow-[10px_10px_0px_#000] hover:-translate-y-1.5 transition-all duration-200 relative flex flex-col justify-between group cursor-pointer ${
              clickedId === 5 ? "scale-[0.99] ring-4 ring-secondary-yellow" : ""
            }`}
          >
            <div className="absolute inset-0 rounded-3xl overflow-hidden pointer-events-none">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 pointer-events-none" />
            </div>

            <div
              onClick={(e) => {
                e.stopPropagation();
                handleCardClick(5, judge10);
              }}
              className="absolute -top-6 -right-3 z-20 cursor-pointer"
              title="Click badge to view jury certificates (PDF)"
            >
              <StarburstBadge
                text="JURY"
                subtext="10+ EVENTS"
                bg="#FED130"
                textColor="#000000"
                rotation="rotate-6"
                size="sm"
              />
            </div>

            <div className="absolute -top-3.5 -left-3 z-20">
              <DieCutSticker
                text={judge10?.category || "Jury & Adjudication"}
                bg="bg-amber-200"
                rotation="-rotate-2"
                hasTape={true}
              />
            </div>

            <div className="pt-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-100 border-2 border-black flex items-center justify-center shadow-[3px_3px_0px_#000] mb-4 group-hover:rotate-12 transition-transform">
                <Gavel className="w-6 h-6 text-amber-900" />
              </div>

              <span className="text-xs font-bold text-slate-500 font-mono block mb-1">
                {judge10?.year}
              </span>

              <h3 className="font-display font-black text-xl text-black mb-2 leading-snug">
                {judge10?.title}
              </h3>

              <h4 className="text-xs font-extrabold text-primary mb-3">
                {judge10?.organization}
              </h4>

              <p className="text-xs sm:text-sm text-black/85 font-semibold leading-relaxed">
                {judge10?.highlight}
              </p>
            </div>

            <div className="pt-4 border-t-2 border-black/15 flex items-center justify-between mt-4 gap-2">
              <span className="text-[10px] font-black uppercase text-amber-950 bg-amber-200 px-2 py-0.5 rounded-md border border-amber-400">
                JURY PDFs
              </span>
              <BarcodeStamp code="AWARD-06-JURY-10" label="ADJUDICATOR" />
            </div>
          </motion.div>

          {/* Card 7: Speaker at 15+ Seminars (Col-span 1) */}
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={VIEWPORT_CARD}
            transition={{ duration: 0.45, delay: 0.2, ease: EASE_OUT_EXPO }}
            onClick={() => handleCardClick(6, speaker15)}
            className={`col-span-1 bg-[#FFFDF5] border-[3px] border-black rounded-3xl p-6 shadow-[6px_6px_0px_#000] hover:shadow-[10px_10px_0px_#000] hover:-translate-y-1.5 transition-all duration-200 relative flex flex-col justify-between group cursor-pointer ${
              clickedId === 6 ? "scale-[0.99] ring-4 ring-secondary-yellow" : ""
            }`}
          >
            <div className="absolute inset-0 rounded-3xl overflow-hidden pointer-events-none">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 pointer-events-none" />
            </div>

            <div className="absolute -top-6 -right-3 z-20">
              <StarburstBadge
                text="SPEAKER"
                subtext="15+ FORUMS"
                bg="#E52521"
                textColor="#FFFFFF"
                rotation="-rotate-6"
                size="sm"
              />
            </div>

            <div className="absolute -top-3.5 -left-3 z-20">
              <DieCutSticker
                text={speaker15?.category || "Public Speaking"}
                bg="bg-sky-200"
                rotation="rotate-2"
                hasTape={true}
              />
            </div>

            <div className="pt-4">
              <div className="w-12 h-12 rounded-2xl bg-rose-100 border-2 border-black flex items-center justify-center shadow-[3px_3px_0px_#000] mb-4 group-hover:rotate-12 transition-transform">
                <Mic className="w-6 h-6 text-tertiary-red" />
              </div>

              <span className="text-xs font-bold text-slate-500 font-mono block mb-1">
                {speaker15?.year}
              </span>

              <h3 className="font-display font-black text-xl text-black mb-2 leading-snug">
                {speaker15?.title}
              </h3>

              <h4 className="text-xs font-extrabold text-primary mb-3">
                {speaker15?.organization}
              </h4>

              <p className="text-xs sm:text-sm text-black/85 font-semibold leading-relaxed">
                {speaker15?.highlight}
              </p>
            </div>

            <div className="pt-4 border-t-2 border-black/15 flex items-center justify-between mt-4">
              <span className="text-[10px] font-black uppercase text-rose-950 bg-rose-200 px-2 py-0.5 rounded-md border border-rose-400">
                KEYNOTE SPEAKER
              </span>
              <BarcodeStamp code="AWARD-07-SPEAKER-15" label="STAGE PRESENCE" />
            </div>
          </motion.div>
        </div>
      </div>

      {/* ================= PORTAL HONOR EVIDENCE MODAL (ADAPTIVE PHOTO & VIEW-ONLY PDF) ================= */}
      {isMounted &&
        createPortal(
          <AnimatePresence>
            {activeAward && (
              <motion.div
                key="award-modal-overlay"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                role="dialog"
                aria-modal="true"
                className="fixed inset-0 z-[200] flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-sm"
                onClick={closeModal}
              >
                <motion.div
                  key="award-modal-card"
                  initial={{ opacity: 0, scale: 0.92, y: 18 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94, y: 12 }}
                  transition={SPRING_MODAL}
                  onClick={(e) => e.stopPropagation()}
                  className={`relative ${
                    hasBothTypes ? "max-w-6xl" : "max-w-4xl"
                  } w-full bg-[#FFFDF5] border-[3.5px] border-black rounded-3xl p-4 sm:p-6 shadow-[12px_12px_0px_#000] flex flex-col max-h-[90vh] overflow-hidden`}
                >
                  {/* Modal Header */}
                  <div className="flex items-start justify-between gap-3 pb-3 border-b-2 border-black/15">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className="text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full bg-secondary-yellow text-black border border-black shadow-[1.5px_1.5px_0px_#000]">
                          {activeAward.category}
                        </span>
                        <span className="text-xs font-mono font-bold text-slate-500 truncate">
                          {activeAward.organization} • {activeAward.year}
                        </span>
                      </div>
                      <h3 className="font-display font-black text-lg sm:text-2xl text-black leading-tight truncate">
                        {activeAward.title}
                      </h3>
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.08, rotate: 90 }}
                      whileTap={{ scale: 0.92 }}
                      type="button"
                      onClick={closeModal}
                      aria-label="Close award viewer"
                      className="w-10 h-10 rounded-2xl bg-[#E52521] hover:bg-[#c81e1a] text-white border-2 border-black flex items-center justify-center shadow-[3px_3px_0px_#000] cursor-pointer shrink-0"
                    >
                      <X className="w-5 h-5 stroke-[3]" />
                    </motion.button>
                  </div>

                  {/* Adaptive Body: Divided (Photos + PDFs) OR Single Full-Width */}
                  <div className="flex-1 my-4 overflow-y-auto">
                    <div
                      className={`grid grid-cols-1 gap-4 ${
                        hasBothTypes ? "lg:grid-cols-2" : ""
                      }`}
                    >
                      {activePhotos.length > 0 && (
                        <AwardPhotoPanel
                          key={`photo-${activeAward.title}`}
                          photos={activePhotos}
                          title={activeAward.title}
                          heightClass={hasBothTypes ? "h-[44vh] lg:h-[52vh]" : "h-[56vh]"}
                        />
                      )}
                      {activePdfs.length > 0 && (
                        <AwardPdfPanel
                          key={`pdf-${activeAward.title}`}
                          pdfs={activePdfs}
                          heightClass={hasBothTypes ? "h-[44vh] lg:h-[52vh]" : "h-[58vh]"}
                        />
                      )}
                    </div>
                  </div>

                  {/* Footer */}
                  <div className="pt-3 border-t-2 border-black/15 flex flex-wrap items-center justify-between gap-3 text-xs font-bold text-slate-600">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse border border-black" />
                      <span className="text-[11px] font-mono">
                        Official Honor Archive • View-Only Mode
                      </span>
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.04, y: -1 }}
                      whileTap={{ scale: 0.96, y: 1 }}
                      type="button"
                      onClick={closeModal}
                      className="bg-black hover:bg-slate-800 text-white font-black text-xs uppercase px-4 py-2 rounded-xl border-2 border-black shadow-[2px_2px_0px_#000] cursor-pointer"
                    >
                      Close Viewer
                    </motion.button>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
}
