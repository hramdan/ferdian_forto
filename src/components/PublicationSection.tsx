"use client";

import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { portfolioData, PublicationAttachment } from "@/data/portfolioData";
import { VIEWPORT_CARD, EASE_OUT_EXPO } from "@/lib/scrollMotion";
import { playModalChime } from "@/lib/soundFx";
import {
  StarburstBadge,
  DieCutSticker,
  BarcodeStamp,
} from "./BrutalistBadges";
import {
  BookOpen,
  FileText,
  Play,
  Eye,
  X,
  Maximize2,
} from "lucide-react";

const SPRING_MODAL = {
  type: "spring" as const,
  stiffness: 340,
  damping: 26,
  mass: 0.8,
};

export default function PublicationSection() {
  const publications = portfolioData.publications;
  const [isMounted, setIsMounted] = useState(false);
  const [activeAttachment, setActiveAttachment] = useState<PublicationAttachment | null>(null);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const handleOpen = (att: PublicationAttachment) => {
    playModalChime();
    if (att.type === "video") {
      window.dispatchEvent(new CustomEvent("woody-pause-bg"));
    }
    setActiveAttachment(att);
  };

  const handleClose = () => {
    if (activeAttachment?.type === "video") {
      window.dispatchEvent(new CustomEvent("woody-resume-bg"));
    }
    setActiveAttachment(null);
  };

  useEffect(() => {
    if (!activeAttachment) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeAttachment]);

  const bgColors = ["#FED130", "#4AA3E0", "#E52521", "#84CC16"];
  const textColors = ["#000000", "#FFFFFF", "#FFFFFF", "#000000"];
  const stickerBgs = ["bg-sky-200", "bg-amber-200", "bg-rose-200", "bg-emerald-200"];

  return (
    <section id="publications" className="relative z-10 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center gap-3 mb-14">
          <div className="inline-flex items-center gap-2 bg-primary-fixed border-[2.5px] border-black rounded-full px-4 py-1.5 shadow-[4px_4px_0px_#000] -rotate-1 hover:rotate-0 transition-transform">
            <BookOpen className="w-4 h-4 text-primary" />
            <span className="font-extrabold text-xs uppercase tracking-wider text-black">
              Thought Leadership, Research &amp; CSR
            </span>
          </div>

          <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-white drop-shadow-[0_4px_0_#000000]">
            Research &amp; CSR Publications
          </h2>

          <p className="max-w-2xl text-white/95 text-sm sm:text-base font-bold drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">
            Academic research papers, Creating Shared Value (CSV) corporate frameworks, Gen Z e-WOM reputation studies, and gamified historical learning media.
          </p>
        </div>

        {/* Publication Cards Grid (2x2 layout) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {publications.map((pub, idx) => {
            const attachments = pub.attachments || [];
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 32, scale: 0.94 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={VIEWPORT_CARD}
                transition={{ duration: 0.45, delay: (idx % 2) * 0.1, ease: EASE_OUT_EXPO }}
                className="bg-[#FFFDF5] border-[3px] border-black rounded-3xl p-6 sm:p-7 shadow-[6px_6px_0px_#000] hover:shadow-[9px_9px_0px_#000] hover:-translate-y-1 transition-all relative flex flex-col justify-between transform-gpu"
              >
                {/* Starburst Corner Badge */}
                <div className="absolute -top-7 -right-4 z-20">
                  <StarburstBadge
                    text={pub.starburstText}
                    subtext={pub.starburstSubtext}
                    bg={bgColors[idx % bgColors.length]}
                    textColor={textColors[idx % textColors.length]}
                    rotation={idx % 2 === 0 ? "rotate-6" : "-rotate-6"}
                    size="sm"
                  />
                </div>

                {/* Die-Cut Category Sticker Top Left */}
                <div className="absolute -top-3.5 -left-3 z-20">
                  <DieCutSticker
                    text={pub.category}
                    bg={stickerBgs[idx % stickerBgs.length]}
                    rotation={idx % 2 === 0 ? "-rotate-2" : "rotate-2"}
                    hasTape={true}
                  />
                </div>

                <div className="pt-6">
                  <div className="flex items-center justify-end mb-2">
                    <span className="text-xs font-bold text-slate-500 font-mono">
                      {pub.year}
                    </span>
                  </div>

                  <h3 className="font-display font-black text-xl text-black mb-1.5 leading-snug">
                    {pub.title}
                  </h3>
                  <h4 className="text-xs font-extrabold text-primary mb-3">
                    {pub.publisher}
                  </h4>

                  <p className="text-xs sm:text-sm text-black/85 font-medium leading-relaxed mb-4">
                    {pub.description}
                  </p>

                  {/* Direct Clickable Attachments (Video Gameplay &/or PDF Viewer) */}
                  {attachments.length > 0 && (
                    <div
                      className={`grid grid-cols-1 gap-3 mb-5 ${
                        attachments.length > 1 ? "sm:grid-cols-2" : ""
                      }`}
                    >
                      {attachments.map((att) => (
                        <motion.div
                          key={att.id}
                          whileHover={{ scale: 1.025, y: -2 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => handleOpen(att)}
                          className="bg-white border-2 border-black rounded-2xl p-2.5 shadow-[3px_3px_0px_#000] hover:shadow-[5px_5px_0px_#000] transition-shadow cursor-pointer flex flex-col justify-between group"
                        >
                          <div>
                            <div className="flex items-center justify-between gap-2 mb-2">
                              <span
                                className={`text-[9px] font-black uppercase px-2 py-0.5 rounded border border-black shadow-[1px_1px_0px_#000] ${
                                  att.type === "video"
                                    ? "bg-sky-200 text-sky-950"
                                    : "bg-rose-200 text-rose-950"
                                }`}
                              >
                                {att.type === "video" ? "GAMEPLAY VIDEO" : "PDF DOCUMENT"}
                              </span>
                              <Maximize2 className="w-3.5 h-3.5 text-slate-500 group-hover:text-black transition-colors" />
                            </div>

                            {att.type === "video" ? (
                              <div className="w-full h-28 mb-2 rounded-xl border-2 border-black overflow-hidden bg-slate-900 relative">
                                {att.posterUrl && (
                                  /* eslint-disable-next-line @next/next/no-img-element */
                                  <img
                                    src={att.posterUrl}
                                    alt={att.title}
                                    className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-300"
                                  />
                                )}
                                <div className="absolute inset-0 bg-black/25 group-hover:bg-black/15 transition-colors flex items-center justify-center">
                                  <div className="w-11 h-11 rounded-full bg-secondary-yellow border-2 border-black shadow-[2.5px_2.5px_0px_#000] flex items-center justify-center group-hover:scale-110 transition-transform">
                                    <Play className="w-5 h-5 fill-black text-black ml-0.5" />
                                  </div>
                                </div>
                              </div>
                            ) : (
                              <div className="w-full h-28 mb-2 rounded-xl border-2 border-black/20 bg-gradient-to-br from-rose-50 via-white to-amber-50 flex flex-col items-center justify-center gap-1.5 group-hover:bg-rose-100/70 transition-colors">
                                <div className="w-10 h-10 rounded-xl bg-rose-200 border-2 border-black shadow-[2px_2px_0px_#000] flex items-center justify-center">
                                  <FileText className="w-5 h-5 text-rose-700" />
                                </div>
                                <span className="text-[10px] font-mono font-bold text-rose-900">
                                  PDF Viewer Ready
                                </span>
                              </div>
                            )}

                            <h5 className="font-display font-black text-xs text-black leading-snug line-clamp-1 mb-0.5">
                              {att.title}
                            </h5>
                            <p className="text-[10px] font-semibold text-slate-600 line-clamp-1">
                              {att.tag}
                            </p>
                          </div>

                          <div className="mt-2.5 pt-2 border-t border-black/10 flex items-center justify-between text-primary group-hover:text-tertiary-red transition-colors">
                            <span className="text-[10px] font-black uppercase tracking-wider">
                              {att.type === "video" ? "Play & Zoom Video" : "Open PDF"}
                            </span>
                            {att.type === "video" ? (
                              <Play className="w-3.5 h-3.5 fill-current" />
                            ) : (
                              <Eye className="w-3.5 h-3.5" />
                            )}
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="pt-4 border-t-2 border-black/15 flex items-center justify-between">
                  <span className="text-[10px] font-black uppercase text-primary">
                    ACADEMIC &amp; CSR REPOSITORY
                  </span>
                  <BarcodeStamp code={pub.barcode} label="EDITORIAL ARCHIVE" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* ================= PORTAL VIDEO & VIEW-ONLY PDF MODAL (Z-200) ================= */}
      {isMounted &&
        createPortal(
          <AnimatePresence>
            {activeAttachment && (
              <motion.div
                key="pub-modal-overlay"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                role="dialog"
                aria-modal="true"
                className="fixed inset-0 z-[200] flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-sm"
                onClick={handleClose}
              >
                <motion.div
                  key="pub-modal-card"
                  initial={{ opacity: 0, scale: 0.92, y: 18 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94, y: 12 }}
                  transition={SPRING_MODAL}
                  onClick={(e) => e.stopPropagation()}
                  className="relative max-w-4xl w-full bg-[#FFFDF5] border-[3.5px] border-black rounded-3xl p-4 sm:p-6 shadow-[12px_12px_0px_#000] flex flex-col max-h-[90vh] overflow-hidden"
                >
                  {/* Modal Header */}
                  <div className="flex items-start justify-between gap-3 pb-3 border-b-2 border-black/15">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span
                          className={`text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full border border-black shadow-[1.5px_1.5px_0px_#000] ${
                            activeAttachment.type === "video"
                              ? "bg-sky-200 text-sky-950"
                              : "bg-rose-200 text-rose-950"
                          }`}
                        >
                          {activeAttachment.type === "video"
                            ? "Gameplay Video Player"
                            : "PDF Document Viewer"}
                        </span>
                        <span className="text-xs font-mono font-bold text-slate-500 truncate">
                          {activeAttachment.tag}
                        </span>
                      </div>
                      <h3 className="font-display font-black text-lg sm:text-2xl text-black leading-tight truncate">
                        {activeAttachment.title}
                      </h3>
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.08, rotate: 90 }}
                      whileTap={{ scale: 0.92 }}
                      type="button"
                      onClick={handleClose}
                      aria-label="Close viewer"
                      className="w-10 h-10 rounded-2xl bg-[#E52521] hover:bg-[#c81e1a] text-white border-2 border-black flex items-center justify-center shadow-[3px_3px_0px_#000] cursor-pointer shrink-0"
                    >
                      <X className="w-5 h-5 stroke-[3]" />
                    </motion.button>
                  </div>

                  {/* Modal Body: Video Player or View-Only PDF */}
                  <div className="flex-1 my-4 overflow-hidden flex items-center justify-center">
                    {activeAttachment.type === "video" ? (
                      <div className="w-full rounded-2xl border-[2.5px] border-black bg-black overflow-hidden shadow-[4px_4px_0px_#000]">
                        <video
                          src={activeAttachment.url}
                          poster={activeAttachment.posterUrl}
                          controls
                          autoPlay
                          playsInline
                          controlsList="nodownload"
                          onPlay={() =>
                            window.dispatchEvent(new CustomEvent("woody-pause-bg"))
                          }
                          className="w-full max-h-[60vh] mx-auto bg-black"
                        />
                      </div>
                    ) : (
                      <div className="w-full h-[62vh] rounded-2xl border-2 border-black bg-white overflow-hidden shadow-inner">
                        <iframe
                          src={`${activeAttachment.url}#toolbar=0&navpanes=0`}
                          className="w-full h-full border-none"
                          title={activeAttachment.title}
                        />
                      </div>
                    )}
                  </div>

                  {/* Footer (No Download Button) */}
                  <div className="pt-3 border-t-2 border-black/15 flex flex-wrap items-center justify-between gap-3 text-xs font-bold text-slate-600">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse border border-black" />
                      <span className="text-[11px] font-mono">
                        {activeAttachment.type === "video"
                          ? "Interactive Gameplay Preview"
                          : "Official Academic Archive • View-Only Mode"}
                      </span>
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.04, y: -1 }}
                      whileTap={{ scale: 0.96, y: 1 }}
                      type="button"
                      onClick={handleClose}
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
