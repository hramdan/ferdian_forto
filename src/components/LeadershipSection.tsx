"use client";

import React, { useState, useEffect, useCallback } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { portfolioData, Leadership, LeadershipPhoto } from "@/data/portfolioData";
import { useAutoSlideshow } from "@/hooks/useAutoSlideshow";
import { VIEWPORT_CARD, SPRING_STICKER_SLAP } from "@/lib/scrollMotion";
import { playSlideSound } from "@/lib/soundFx";
import {
  StarburstBadge,
  DieCutSticker,
  BarcodeStamp,
} from "./BrutalistBadges";
import {
  HeartHandshake,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  X,
} from "lucide-react";

const EASE_CONTENT = [0.16, 1, 0.3, 1] as const;

const SPRING_MODAL = {
  type: "spring" as const,
  stiffness: 340,
  damping: 26,
  mass: 0.8,
};

const SLIDE_VARIANTS = {
  enter: (dir: number) => ({
    x: dir > 0 ? 32 : -32,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (dir: number) => ({
    x: dir > 0 ? -32 : 32,
    opacity: 0,
  }),
};

function LeadershipPhotoSlider({
  photos,
  title,
  intervalMs = 3800,
  isPausedGlobal = false,
  onOpenLightbox,
}: {
  photos: LeadershipPhoto[];
  title: string;
  intervalMs?: number;
  isPausedGlobal?: boolean;
  onOpenLightbox: (startIndex: number) => void;
}) {
  const { containerRef, index: safeIndex, direction, hasMultiple, step, hoverHandlers } =
    useAutoSlideshow({
      itemCount: photos.length,
      enabled: true,
      isPaused: isPausedGlobal,
      intervalMs,
    });

  const current = photos[safeIndex];

  const handleStep = (delta: number, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!hasMultiple) return;
    playSlideSound();
    step(delta);
  };

  if (!current) return null;

  return (
    <div ref={containerRef} {...hoverHandlers} className="mb-4">
      <div className="relative rounded-2xl border-2 border-black bg-slate-100 overflow-hidden shadow-[3px_3px_0px_#000] group">
        {/* Top Counter & Zoom Trigger Badge */}
        <div className="absolute top-2 left-2 right-2 z-20 flex items-center justify-between pointer-events-none">
          <span className="text-[10px] font-mono font-black bg-white/95 text-black border border-black px-2 py-0.5 rounded-md shadow-[1.5px_1.5px_0px_#000]">
            {safeIndex + 1} / {photos.length}
          </span>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onOpenLightbox(safeIndex);
            }}
            aria-label="Zoom photo"
            title="Zoom photo"
            className="pointer-events-auto inline-flex items-center gap-1 text-[10px] font-black uppercase bg-secondary-yellow hover:bg-amber-300 text-black border border-black px-2 py-0.5 rounded-md shadow-[1.5px_1.5px_0px_#000] cursor-pointer transition-transform hover:scale-105"
          >
            <ZoomIn className="w-3 h-3 stroke-[2.5]" />
            <span>Zoom</span>
          </button>
        </div>

        {/* Left Arrow (<) */}
        {hasMultiple && (
          <motion.button
            type="button"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            onClick={(e) => handleStep(-1, e)}
            aria-label="Previous photo"
            className="absolute left-2 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-white/95 hover:bg-secondary-yellow text-black border-2 border-black shadow-[2px_2px_0px_#000] flex items-center justify-center cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4 stroke-[3]" />
          </motion.button>
        )}

        {/* Right Arrow (>) */}
        {hasMultiple && (
          <motion.button
            type="button"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            onClick={(e) => handleStep(1, e)}
            aria-label="Next photo"
            className="absolute right-2 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-white/95 hover:bg-secondary-yellow text-black border-2 border-black shadow-[2px_2px_0px_#000] flex items-center justify-center cursor-pointer"
          >
            <ChevronRight className="w-4 h-4 stroke-[3]" />
          </motion.button>
        )}

        {/* Animated Slide Image (Click to open zoomed lightbox) */}
        <div
          onClick={() => onOpenLightbox(safeIndex)}
          className="w-full h-48 sm:h-52 cursor-zoom-in overflow-hidden bg-slate-900/5"
        >
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={current.url}
              custom={direction}
              variants={SLIDE_VARIANTS}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.2, ease: EASE_CONTENT }}
              className="w-full h-full"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={current.url}
                alt={current.caption || title}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

export default function LeadershipSection() {
  const leadership = portfolioData.leadership;
  const [isMounted, setIsMounted] = useState(false);
  const [lightbox, setLightbox] = useState<{
    item: Leadership;
    photos: LeadershipPhoto[];
    index: number;
  } | null>(null);
  const [zoom, setZoom] = useState(1);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const closeLightbox = useCallback(() => {
    setLightbox(null);
    setZoom(1);
  }, []);

  const stepLightbox = useCallback((delta: number) => {
    setLightbox((prev) => {
      if (!prev || prev.photos.length <= 1) return prev;
      playSlideSound();
      setZoom(1);
      return {
        ...prev,
        index: (prev.index + delta + prev.photos.length) % prev.photos.length,
      };
    });
  }, []);

  useEffect(() => {
    if (!lightbox) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowLeft") stepLightbox(-1);
      else if (e.key === "ArrowRight") stepLightbox(1);
      else if (e.key === "+" || e.key === "=") setZoom((z) => Math.min(2.5, Number((z + 0.5).toFixed(2))));
      else if (e.key === "-") setZoom((z) => Math.max(1, Number((z - 0.5).toFixed(2))));
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [lightbox, closeLightbox, stepLightbox]);

  const bgColors = ["#FED130", "#84CC16", "#E52521"];
  const textColors = ["#000000", "#000000", "#FFFFFF"];
  const stickerBgs = ["bg-amber-200", "bg-emerald-200", "bg-rose-200"];

  return (
    <section id="community" className="relative z-10 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center gap-3 mb-14">
          <div className="inline-flex items-center gap-2 bg-toy-lime border-[2.5px] border-black rounded-full px-4 py-1.5 shadow-[4px_4px_0px_#000] -rotate-1 hover:rotate-0 transition-transform">
            <HeartHandshake className="w-4 h-4 text-black" />
            <span className="font-extrabold text-xs uppercase tracking-wider text-black">
              Grassroots, Youth &amp; Leadership
            </span>
          </div>

          <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-white drop-shadow-[0_4px_0_#000000]">
            Empowering Communities
          </h2>

          <p className="max-w-2xl text-white/95 text-sm sm:text-base font-bold drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">
            Grassroots youth mobilization, collegiate business incubation, Narasi TV regional partnerships, and high-impact corporate sponsorship campaigns.
          </p>
        </div>

        {/* Leadership Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {leadership.map((item, idx) => {
            const photos = item.photos || [];
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 28, rotate: idx % 2 === 0 ? -2.5 : 2.5, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
                viewport={VIEWPORT_CARD}
                transition={{ ...SPRING_STICKER_SLAP, delay: idx * 0.08 }}
                className="bg-[#FFFDF5] border-[3px] border-black rounded-3xl p-6 sm:p-7 shadow-[6px_6px_0px_#000] hover:shadow-[9px_9px_0px_#000] hover:-translate-y-1 transition-all relative flex flex-col justify-between transform-gpu"
              >
                {/* Starburst Corner Badge */}
                <div className="absolute -top-7 -right-4 z-20">
                  <StarburstBadge
                    text={item.starburstText}
                    subtext={item.starburstSubtext}
                    bg={bgColors[idx % bgColors.length]}
                    textColor={textColors[idx % textColors.length]}
                    rotation={idx % 2 === 0 ? "-rotate-6" : "rotate-6"}
                    size="sm"
                  />
                </div>

                {/* Die-Cut Sticker Top Left */}
                <div className="absolute -top-3.5 -left-3 z-20">
                  <DieCutSticker
                    text={item.impactBadge}
                    bg={stickerBgs[idx % stickerBgs.length]}
                    rotation={idx % 2 === 0 ? "rotate-2" : "-rotate-2"}
                    hasTape={true}
                  />
                </div>

                <div>
                  {/* Option 3A: Header (Period, Role, Organization) */}
                  <div className="pt-6">
                    <div className="flex items-center justify-end mb-2">
                      <span className="text-xs font-bold text-slate-500 font-mono">
                        {item.period}
                      </span>
                    </div>

                    <h3 className="font-display font-black text-xl sm:text-2xl text-black mb-1 leading-snug">
                      {item.role}
                    </h3>
                    <h4 className="text-sm font-extrabold text-primary mb-3">
                      {item.organization}
                    </h4>
                  </div>

                  {/* Photo Slider (Auto-slideshow + Manual < > + Click to Zoom) */}
                  {photos.length > 0 && (
                    <LeadershipPhotoSlider
                      photos={photos}
                      title={item.role}
                      intervalMs={3600 + idx * 650}
                      isPausedGlobal={Boolean(lightbox)}
                      onOpenLightbox={(startIndex) => {
                        setZoom(1);
                        setLightbox({ item, photos, index: startIndex });
                      }}
                    />
                  )}

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-black/85 font-medium leading-relaxed mb-4">
                    {item.description}
                  </p>
                </div>

                <div className="pt-4 border-t-2 border-black/15 flex items-center justify-between">
                  <span className="text-[10px] font-black uppercase text-slate-600">
                    ADVOCACY TRACK
                  </span>
                  <BarcodeStamp code={item.barcode} label="VERIFIED IMPACT" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* ================= PORTAL PHOTO LIGHTBOX WITH ZOOM & SLIDE ================= */}
      {isMounted &&
        createPortal(
          <AnimatePresence>
            {lightbox && (
              <motion.div
                key="community-lightbox-overlay"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                role="dialog"
                aria-modal="true"
                className="fixed inset-0 z-[200] flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-sm"
                onClick={closeLightbox}
              >
                <motion.div
                  key="community-lightbox-card"
                  initial={{ opacity: 0, scale: 0.92, y: 18 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94, y: 12 }}
                  transition={SPRING_MODAL}
                  onClick={(e) => e.stopPropagation()}
                  className="relative max-w-4xl w-full bg-[#FFFDF5] border-[3.5px] border-black rounded-3xl p-4 sm:p-6 shadow-[12px_12px_0px_#000] flex flex-col max-h-[90vh] overflow-hidden"
                >
                  {/* Header */}
                  <div className="flex items-start justify-between gap-3 pb-3 border-b-2 border-black/15">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className="text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full bg-toy-lime text-black border border-black shadow-[1.5px_1.5px_0px_#000]">
                          Community Gallery
                        </span>
                        <span className="text-xs font-mono font-bold text-slate-600">
                          {lightbox.index + 1} / {lightbox.photos.length}
                        </span>
                      </div>
                      <h3 className="font-display font-black text-lg sm:text-2xl text-black leading-tight truncate">
                        {lightbox.item.role}
                      </h3>
                      <p className="text-xs font-bold text-primary truncate">
                        {lightbox.item.organization}
                      </p>
                    </div>

                    {/* Zoom Controls + Close Button */}
                    <div className="flex items-center gap-1.5 shrink-0">
                      <div className="inline-flex items-center gap-1 bg-amber-100 border-2 border-black rounded-xl p-1 shadow-[2px_2px_0px_#000]">
                        <button
                          type="button"
                          onClick={() => setZoom((z) => Math.max(1, Number((z - 0.5).toFixed(2))))}
                          disabled={zoom <= 1}
                          aria-label="Zoom out"
                          title="Zoom out (-)"
                          className="w-7 h-7 rounded-lg bg-white hover:bg-secondary-yellow disabled:opacity-40 border border-black flex items-center justify-center cursor-pointer disabled:cursor-not-allowed"
                        >
                          <ZoomOut className="w-3.5 h-3.5 stroke-[2.5]" />
                        </button>
                        <span className="text-[10px] font-mono font-black px-1.5 min-w-[38px] text-center">
                          {Math.round(zoom * 100)}%
                        </span>
                        <button
                          type="button"
                          onClick={() => setZoom((z) => Math.min(2.5, Number((z + 0.5).toFixed(2))))}
                          disabled={zoom >= 2.5}
                          aria-label="Zoom in"
                          title="Zoom in (+)"
                          className="w-7 h-7 rounded-lg bg-white hover:bg-secondary-yellow disabled:opacity-40 border border-black flex items-center justify-center cursor-pointer disabled:cursor-not-allowed"
                        >
                          <ZoomIn className="w-3.5 h-3.5 stroke-[2.5]" />
                        </button>
                        {zoom > 1 && (
                          <button
                            type="button"
                            onClick={() => setZoom(1)}
                            aria-label="Reset zoom"
                            title="Reset zoom"
                            className="w-7 h-7 rounded-lg bg-white hover:bg-secondary-yellow border border-black flex items-center justify-center cursor-pointer"
                          >
                            <RotateCcw className="w-3.5 h-3.5 stroke-[2.5]" />
                          </button>
                        )}
                      </div>

                      <motion.button
                        whileHover={{ scale: 1.08, rotate: 90 }}
                        whileTap={{ scale: 0.92 }}
                        type="button"
                        onClick={closeLightbox}
                        aria-label="Close gallery"
                        className="w-10 h-10 rounded-2xl bg-[#E52521] hover:bg-[#c81e1a] text-white border-2 border-black flex items-center justify-center shadow-[3px_3px_0px_#000] cursor-pointer"
                      >
                        <X className="w-5 h-5 stroke-[3]" />
                      </motion.button>
                    </div>
                  </div>

                  {/* Image Stage with Zoom & Prev/Next Arrows */}
                  <div className="relative flex-1 my-3 rounded-2xl border-2 border-black bg-slate-900/10 overflow-hidden flex items-center justify-center min-h-[300px] max-h-[62vh]">
                    {lightbox.photos.length > 1 && (
                      <>
                        <motion.button
                          type="button"
                          whileHover={{ scale: 1.08 }}
                          whileTap={{ scale: 0.92 }}
                          onClick={() => stepLightbox(-1)}
                          aria-label="Previous photo"
                          className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/95 hover:bg-secondary-yellow text-black border-2 border-black shadow-[3px_3px_0px_#000] flex items-center justify-center cursor-pointer"
                        >
                          <ChevronLeft className="w-5 h-5 stroke-[3]" />
                        </motion.button>
                        <motion.button
                          type="button"
                          whileHover={{ scale: 1.08 }}
                          whileTap={{ scale: 0.92 }}
                          onClick={() => stepLightbox(1)}
                          aria-label="Next photo"
                          className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/95 hover:bg-secondary-yellow text-black border-2 border-black shadow-[3px_3px_0px_#000] flex items-center justify-center cursor-pointer"
                        >
                          <ChevronRight className="w-5 h-5 stroke-[3]" />
                        </motion.button>
                      </>
                    )}

                    <div className="w-full h-full max-h-[62vh] overflow-auto flex items-center justify-center p-3">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={lightbox.photos[lightbox.index].url}
                        alt={lightbox.photos[lightbox.index].caption || lightbox.item.role}
                        onClick={() => setZoom((z) => (z > 1 ? 1 : 1.75))}
                        style={{
                          transform: `scale(${zoom})`,
                          transformOrigin: "center center",
                        }}
                        className={`max-h-[55vh] max-w-full object-contain rounded-xl border border-black/20 shadow-md transition-transform duration-200 ${
                          zoom > 1 ? "cursor-zoom-out" : "cursor-zoom-in"
                        }`}
                      />
                    </div>
                  </div>

                  {/* Footer */}
                  <div className="pt-2 border-t-2 border-black/15 flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-slate-600">
                    <span className="text-[11px] font-mono">
                      {lightbox.photos[lightbox.index].caption || "Click photo or + / - to zoom"}
                    </span>
                    <button
                      type="button"
                      onClick={closeLightbox}
                      className="bg-black hover:bg-slate-800 text-white font-black text-xs uppercase px-4 py-2 rounded-xl border-2 border-black shadow-[2px_2px_0px_#000] cursor-pointer"
                    >
                      Close
                    </button>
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
