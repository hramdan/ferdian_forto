"use client";

import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { portfolioData, Experience, ExperienceAttachment } from "@/data/portfolioData";
import { useAutoSlideshow } from "@/hooks/useAutoSlideshow";
import { VIEWPORT_CARD, SPRING_TOY_POP } from "@/lib/scrollMotion";
import { playSlideSound, playModalChime } from "@/lib/soundFx";
import {
  StarburstBadge,
  BarcodeStamp,
  NutritionFactsStamp,
  CompanyLogoSticker,
} from "./BrutalistBadges";
import {
  Briefcase,
  CheckCircle2,
  Calendar,
  FolderOpen,
  FileText,
  X,
  Eye,
  ChevronRight,
  ChevronLeft,
  Clock,
  Image as ImageIcon,
} from "lucide-react";

// 60 FPS Spring Physics Constants
const SPRING_LAYOUT = {
  type: "spring" as const,
  stiffness: 280,
  damping: 28,
  mass: 0.9,
};

const SPRING_MODAL = {
  type: "spring" as const,
  stiffness: 340,
  damping: 26,
  mass: 0.8,
};

const EASE_CONTENT = [0.16, 1, 0.3, 1] as const;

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

/**
 * Interactive carousel card for a single evidence category ("photo" or "document").
 * Supports prev/next arrow navigation and click-to-open modal inspection.
 */
function EvidenceCarouselCard({
  items,
  kind,
  isModalOpen = false,
  onOpenAttachment,
}: {
  items: ExperienceAttachment[];
  kind: "photo" | "document";
  isModalOpen?: boolean;
  onOpenAttachment: (att: ExperienceAttachment) => void;
}) {
  const isPhoto = kind === "photo";
  const { containerRef, index: safeIndex, direction, hasMultiple, step, hoverHandlers } =
    useAutoSlideshow({
      itemCount: items.length,
      enabled: isPhoto,
      isPaused: isModalOpen,
      intervalMs: 3800,
    });

  const current = items[safeIndex];

  const handleStep = (delta: number, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!hasMultiple) return;
    playSlideSound();
    step(delta);
  };

  if (!current) return null;

  return (
    <div
      ref={containerRef}
      {...hoverHandlers}
      className="bg-white border-2 border-black rounded-2xl p-3.5 shadow-[4px_4px_0px_#000] flex flex-col justify-between"
    >
      {/* Category Header + Slide Counter */}
      <div className="flex items-center justify-between gap-2 mb-3">
        <span
          className={`inline-flex items-center gap-1.5 text-[10px] font-black uppercase px-2.5 py-1 rounded-lg border-2 border-black shadow-[1.5px_1.5px_0px_#000] ${
            isPhoto ? "bg-sky-200 text-sky-950" : "bg-rose-200 text-rose-950"
          }`}
        >
          {isPhoto ? (
            <ImageIcon className="w-3.5 h-3.5 stroke-[2.5]" />
          ) : (
            <FileText className="w-3.5 h-3.5 stroke-[2.5]" />
          )}
          <span>{isPhoto ? "Photo" : "Document"}</span>
        </span>

        <div className="flex items-center gap-2">
          {current.date && (
            <span className="text-[10px] font-mono font-bold text-slate-500">
              {current.date}
            </span>
          )}
          <span className="text-[10px] font-mono font-black bg-amber-100 border border-black px-2 py-0.5 rounded-md">
            {safeIndex + 1} / {items.length}
          </span>
        </div>
      </div>

      {/* Main Carousel Stage with < > Navigation Arrows */}
      <div className="relative group">
        {/* Left Arrow (<) */}
        {hasMultiple && (
          <motion.button
            type="button"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            onClick={(e) => handleStep(-1, e)}
            aria-label={`Previous ${kind}`}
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
            aria-label={`Next ${kind}`}
            className="absolute right-2 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-white/95 hover:bg-secondary-yellow text-black border-2 border-black shadow-[2px_2px_0px_#000] flex items-center justify-center cursor-pointer"
          >
            <ChevronRight className="w-4 h-4 stroke-[3]" />
          </motion.button>
        )}

        {/* Animated Slide Content */}
        <div
          onClick={() => onOpenAttachment(current)}
          className="overflow-hidden rounded-xl border-2 border-black cursor-pointer bg-slate-50"
        >
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={current.id}
              custom={direction}
              variants={SLIDE_VARIANTS}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.2, ease: EASE_CONTENT }}
            >
              {isPhoto ? (
                <div className="w-full h-44 sm:h-48 relative bg-slate-100">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={current.url}
                    alt={current.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </div>
              ) : (
                <div className="w-full h-44 sm:h-48 bg-gradient-to-br from-rose-50 via-white to-amber-50 flex flex-col items-center justify-center px-12 text-center gap-2.5">
                  <div className="w-12 h-12 rounded-2xl bg-rose-200 border-2 border-black shadow-[2.5px_2.5px_0px_#000] flex items-center justify-center">
                    <FileText className="w-6 h-6 text-rose-700" />
                  </div>
                  <div className="font-display font-black text-xs sm:text-sm text-black leading-snug line-clamp-2">
                    {current.title}
                  </div>
                  <span className="text-[10px] font-mono font-bold text-rose-800 bg-rose-100 border border-rose-300 px-2 py-0.5 rounded-full">
                    PDF Viewer Ready
                  </span>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Caption & Action Footer */}
      <div
        onClick={() => onOpenAttachment(current)}
        className="mt-3 flex items-center justify-between gap-3 cursor-pointer group/meta"
      >
        <div className="min-w-0">
          <h5 className="font-display font-black text-xs sm:text-sm text-black leading-snug truncate">
            {current.title}
          </h5>
          <p className="text-[11px] font-semibold text-slate-600 truncate">
            {current.tag}
          </p>
        </div>

        <div className="inline-flex items-center gap-1.5 shrink-0 bg-amber-100 group-hover/meta:bg-secondary-yellow text-black border-2 border-black rounded-lg px-2.5 py-1 text-[10px] font-black uppercase shadow-[1.5px_1.5px_0px_#000] transition-colors">
          <Eye className="w-3.5 h-3.5" />
          <span>{isPhoto ? "View" : "Open"}</span>
        </div>
      </div>
    </div>
  );
}

/**
 * Expanded focused evidence view for an experience card:
 * Adaptive Photo / Document Carousels without redundant summary text.
 */
function ExpandedExperienceBody({
  exp,
  isModalOpen,
  onOpenAttachment,
}: {
  exp: Experience;
  isModalOpen: boolean;
  onOpenAttachment: (att: ExperienceAttachment) => void;
}) {
  const photos = (exp.evidence || []).filter((a) => a.type === "image");
  const pdfs = (exp.evidence || []).filter((a) => a.type === "pdf");
  const hasPhotos = photos.length > 0;
  const hasPdfs = pdfs.length > 0;
  const hasAny = hasPhotos || hasPdfs;

  const summaryParts: string[] = [];
  if (hasPhotos) summaryParts.push(`${photos.length} ${photos.length === 1 ? "Photo" : "Photos"}`);
  if (hasPdfs) summaryParts.push(`${pdfs.length} ${pdfs.length === 1 ? "Document" : "Documents"}`);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: EASE_CONTENT }}
      className="my-3"
    >
      {/* Official Evidence Dossier (Photo < > & Document < >) */}
      <div className="bg-[#FFFBEB] border-[2.5px] border-black rounded-2xl p-4 sm:p-5 shadow-[4px_4px_0px_#000]">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b-2 border-black/15 mb-4">
          <div className="inline-flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-secondary-yellow border-2 border-black flex items-center justify-center shadow-[1.5px_1.5px_0px_#000]">
              <FolderOpen className="w-4 h-4 text-black" />
            </div>
            <div>
              <div className="font-display font-black text-base text-black leading-none">
                Official Evidence Dossier
              </div>
              <div className="text-[10px] font-bold text-slate-500 font-mono mt-0.5">
                Verified Attachments &amp; Project Assets
              </div>
            </div>
          </div>

          <span className="text-[10px] font-black uppercase text-amber-950 bg-amber-200 border-2 border-black rounded-lg px-2.5 py-1 shadow-[1.5px_1.5px_0px_#000]">
            {hasAny ? summaryParts.join(" • ") : "In Verification"}
          </span>
        </div>

        {hasAny ? (
          <div
            className={`grid grid-cols-1 gap-4 ${
              hasPhotos && hasPdfs ? "md:grid-cols-2" : ""
            }`}
          >
            {hasPhotos && (
              <EvidenceCarouselCard
                key={`photo-${exp.company}`}
                items={photos}
                kind="photo"
                isModalOpen={isModalOpen}
                onOpenAttachment={onOpenAttachment}
              />
            )}
            {hasPdfs && (
              <EvidenceCarouselCard
                key={`doc-${exp.company}`}
                items={pdfs}
                kind="document"
                isModalOpen={isModalOpen}
                onOpenAttachment={onOpenAttachment}
              />
            )}
          </div>
        ) : (
          <div className="bg-amber-100/70 border-2 border-dashed border-amber-500 rounded-xl p-5 text-center my-1">
            <Clock className="w-7 h-7 text-amber-700 mx-auto mb-2" />
            <h5 className="font-display font-black text-sm text-amber-950 mb-1">
              Document Verification In Progress
            </h5>
            <p className="text-xs font-semibold text-amber-900/80 max-w-md mx-auto leading-relaxed">
              Official media releases and portfolio evidence for this tenure are being processed for institutional verification dispatch.
            </p>
          </div>
        )}

        <div className="mt-3 pt-2 border-t border-black/10 flex items-center justify-between text-[10px] text-slate-500 font-mono">
          <span>Toy Story Verified Dossier</span>
          <span>View-Only Mode</span>
        </div>
      </div>
    </motion.div>
  );
}

export default function ExperienceSection() {
  const experiences = portfolioData.experiences;
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const [activeAttachment, setActiveAttachment] = useState<ExperienceAttachment | null>(null);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (!activeAttachment) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveAttachment(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeAttachment]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const hash = window.location.hash;
    if (hash.startsWith("#exp-")) {
      const idx = Number(hash.replace("#exp-", ""));
      if (!isNaN(idx)) setExpandedIndex(idx);
    }
    const params = new URLSearchParams(window.location.search);
    const expParam = params.get("exp");
    if (expParam !== null && !isNaN(Number(expParam))) {
      setExpandedIndex(Number(expParam));
    }
    const attParam = params.get("att");
    if (attParam) {
      for (const e of experiences) {
        const found = e.evidence?.find((a) => a.id === attParam);
        if (found) {
          setActiveAttachment(found);
          break;
        }
      }
    }
  }, [experiences]);

  const starburstStyles = [
    { bg: "#FED130", text: "TELKOM", sub: "GROUP", rot: "rotate-6", serving: "BOD Protocol Unit" },
    { bg: "#84CC16", text: "+60%", sub: "SURGE", rot: "-rotate-6", serving: "120 Cities Distribution" },
    { bg: "#E52521", text: "350", sub: "KM/H WHOOSH", rot: "rotate-12", serving: "High-Speed Transit Hub" },
    { bg: "#4AA3E0", text: "100+", sub: "CAMPUS NEWS", rot: "-rotate-6", serving: "Official UB PR Delegations" },
    { bg: "#84CC16", text: "1,050+", sub: "APPLICANTS", rot: "rotate-6", serving: "Kemendikbud BIM Mentoring" },
  ];

  const handleToggleExpand = (idx: number) => {
    playSlideSound();
    setExpandedIndex((prev) => (prev === idx ? null : idx));
  };

  const handleOpenAttachment = (att: ExperienceAttachment) => {
    playModalChime();
    setActiveAttachment(att);
  };

  // 2-Column Pairs for asymmetric transition
  const pairs: [number, number | null][] = [
    [0, 1],
    [2, 3],
    [4, null],
  ];

  const renderCard = (
    idx: number,
    side: "left" | "right",
    isExpanded: boolean,
    isSiblingExpanded: boolean,
    isSolo: boolean
  ) => {
    const exp = experiences[idx];
    const config = starburstStyles[idx % starburstStyles.length];
    const isLeft = side === "left";

    if (isSiblingExpanded) {
      return (
        <motion.div
          layout="position"
          key={`collapsed-${side}-${idx}`}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ layout: SPRING_LAYOUT, duration: 0.35 }}
          onClick={() => handleToggleExpand(idx)}
          className={`hidden md:flex md:w-[14%] lg:w-[12%] ${
            isLeft ? "bg-sky-100 hover:bg-sky-200" : "bg-amber-100 hover:bg-amber-200"
          } border-[3px] border-black rounded-3xl p-4 shadow-[5px_5px_0px_#000] hover:shadow-[7px_7px_0px_#000] cursor-pointer flex-col items-center justify-between text-center select-none group relative will-change-transform transform-gpu`}
          title={`Click to expand ${exp.company}`}
        >
          <div
            className={`w-10 h-10 rounded-xl ${
              isLeft ? "bg-sky-300" : "bg-amber-300"
            } border-2 border-black flex items-center justify-center font-black text-xs shadow-[2px_2px_0px_#000]`}
          >
            0{idx + 1}
          </div>

          <div className="my-auto [writing-mode:vertical-rl] font-display font-black text-xs lg:text-sm tracking-wider text-black uppercase rotate-180 line-clamp-1 py-4">
            {exp.company}
          </div>

          <div className="flex flex-col items-center gap-1 group-hover:scale-110 transition-transform">
            <span
              className={`text-[9px] font-black uppercase px-2 py-0.5 rounded border border-black shadow-[1.5px_1.5px_0px_#000] ${
                isLeft ? "text-sky-900 bg-sky-300" : "text-amber-900 bg-amber-300"
              }`}
            >
              EXPAND
            </span>
            {isLeft ? (
              <ChevronRight className="w-5 h-5 text-black stroke-[3]" />
            ) : (
              <ChevronLeft className="w-5 h-5 text-black stroke-[3]" />
            )}
          </div>
        </motion.div>
      );
    }

    return (
      <motion.div
        layout
        key={`card-${side}-${idx}`}
        initial={{ opacity: 0, x: isLeft ? -32 : 32 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={VIEWPORT_CARD}
        transition={{
          layout: SPRING_LAYOUT,
          opacity: { duration: 0.35 },
          x: SPRING_TOY_POP,
        }}
        onClick={!isExpanded ? () => handleToggleExpand(idx) : undefined}
        className={`bg-[#FFFDF5] border-[3px] border-black rounded-3xl p-6 sm:p-7 shadow-[6px_6px_0px_#000] hover:shadow-[9px_9px_0px_#000] relative flex flex-col justify-between will-change-transform transform-gpu ${
          !isExpanded ? "cursor-pointer hover:-translate-y-1 transition-transform" : ""
        } ${
          isExpanded
            ? "w-full md:w-[86%] lg:w-[88%] shadow-[10px_10px_0px_#000] ring-4 ring-secondary-yellow/60"
            : isSolo
            ? "w-full md:max-w-2xl mx-auto"
            : "w-full md:w-1/2 flex-1"
        }`}
      >
        {/* Top-Right Starburst Badge */}
        <motion.div
          whileHover={{ scale: 1.06, rotate: isLeft ? 2 : -2 }}
          whileTap={{ scale: 0.94 }}
          onClick={(e) => {
            e.stopPropagation();
            handleToggleExpand(idx);
          }}
          className="absolute -top-7 -right-5 z-20 cursor-pointer"
          title={isExpanded ? "Click to close" : "Click to open evidence dossier"}
        >
          <StarburstBadge
            text={exp.starburstText}
            subtext={exp.starburstSubtext}
            bg={config.bg}
            textColor={config.bg === "#E52521" ? "#FFFFFF" : "#000000"}
            rotation={config.rot}
            size="md"
          />
        </motion.div>

        {/* Top-Left Company Logo Sticker with Tape */}
        <div className="absolute -top-4 -left-3 z-20">
          <CompanyLogoSticker
            logoUrl={exp.logoUrl}
            secondaryLogoUrl={exp.secondaryLogoUrl}
            companyName={exp.company}
            rotation={isLeft ? "-rotate-2" : "rotate-2"}
          />
        </div>

        <div className="pt-4">
          {/* Period & Close Button Row */}
          <div className="flex items-center justify-between gap-2 mb-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-slate-600 flex items-center gap-1 font-mono">
                <Calendar className="w-3.5 h-3.5" />
                {exp.period}
              </span>
              <span className="text-[10px] font-black bg-white px-2.5 py-0.5 rounded-full border-2 border-black shadow-[2px_2px_0px_#000]">
                {exp.tag}
              </span>
            </div>

            {isExpanded && (
              <motion.button
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleToggleExpand(idx);
                }}
                className="inline-flex items-center gap-1.5 bg-[#E52521] hover:bg-[#c81e1a] text-white border-2 border-black rounded-full px-3 py-1 text-xs font-black shadow-[2.5px_2.5px_0px_#000] cursor-pointer shrink-0"
              >
                <X className="w-3.5 h-3.5 stroke-[3]" />
                <span>Close Evidence</span>
              </motion.button>
            )}
          </div>

          <h3 className="font-display font-black text-2xl sm:text-3xl text-black mb-1">
            {exp.company}
          </h3>
          <h4 className="text-sm font-extrabold text-primary mb-4">
            {exp.role}
          </h4>

          {/* Unexpanded View: Highlights visible upfront without "View Files" button */}
          {!isExpanded ? (
            <ul className="flex flex-col gap-2.5 mb-4">
              {exp.highlights.map((item, hIdx) => (
                <li
                  key={hIdx}
                  className="flex items-start gap-2.5 text-xs sm:text-sm text-black/90 font-semibold leading-relaxed"
                >
                  <CheckCircle2 className="w-4 h-4 text-toy-lime shrink-0 mt-0.5 stroke-[3]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          ) : (
            <ExpandedExperienceBody
              exp={exp}
              isModalOpen={Boolean(activeAttachment)}
              onOpenAttachment={handleOpenAttachment}
            />
          )}
        </div>

        {/* Bottom Panel: Nutrition Facts & Barcode Stamp */}
        <div className="pt-4 border-t-2 border-black/15 flex flex-wrap items-end justify-between gap-3 mt-4">
          <NutritionFactsStamp
            title="PORTFOLIO NUTRITION"
            serving={config.serving}
            stats={
              isLeft
                ? [
                    { label: "Impact Rating", value: "100% Verified" },
                    { label: "Protocol Standard", value: "Executive BOD" },
                    { label: "PR Reach", value: "National" },
                  ]
                : [
                    { label: "Execution Standard", value: "Strict Protocol" },
                    { label: "Communication Flow", value: "Proactive & Verified" },
                    { label: "Stakeholder Impact", value: "Maximized" },
                  ]
            }
            className="max-w-[210px]"
          />

          <div className="flex flex-col items-end gap-1.5 ml-auto">
            <BarcodeStamp
              code={exp.barcode}
              label="VERIFIED DISPATCH"
              className="scale-95 origin-bottom-right"
            />
          </div>
        </div>
      </motion.div>
    );
  };

  return (
    <section id="experience" className="relative z-10 py-16 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center gap-3 mb-14">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, ease: EASE_CONTENT }}
            className="inline-flex items-center gap-2 bg-secondary-yellow border-[2.5px] border-black rounded-full px-4 py-1.5 shadow-[4px_4px_0px_#000] -rotate-1 hover:rotate-0 transition-transform cursor-default"
          >
            <Briefcase className="w-4 h-4 text-tertiary-red" />
            <span className="font-extrabold text-xs uppercase tracking-wider text-black">
              Verified Career Track
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.08, ease: EASE_CONTENT }}
            className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-white drop-shadow-[0_4px_0_#000000]"
          >
            Work Experience &amp; Impact
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.14, ease: EASE_CONTENT }}
            className="max-w-2xl text-white/95 text-sm sm:text-base font-bold drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]"
          >
            2+ years of verified corporate communications, executive Board of Directors (BOD) protocol, strategic partnership alliances, and media journalism.
          </motion.p>
        </div>

        {/* Pairs Container */}
        <div className="flex flex-col gap-10">
          {pairs.map(([leftIdx, rightIdx], pairIndex) => {
            const isLeftExpanded = expandedIndex === leftIdx;
            const isRightExpanded = rightIdx !== null && expandedIndex === rightIdx;

            return (
              <div
                key={pairIndex}
                className="flex flex-col md:flex-row gap-6 md:gap-8 items-stretch relative transform-gpu"
              >
                {renderCard(leftIdx, "left", isLeftExpanded, isRightExpanded, rightIdx === null)}
                {rightIdx !== null &&
                  renderCard(rightIdx, "right", isRightExpanded, isLeftExpanded, false)}
              </div>
            );
          })}
        </div>
      </div>

      {/* ================= IN-MODAL PDF & PHOTO VIEWER (PORTAL TO BODY + Z-200) ================= */}
      {isMounted &&
        createPortal(
          <AnimatePresence>
            {activeAttachment && (
              <motion.div
                key="attachment-modal-overlay"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                role="dialog"
                aria-modal="true"
                className="fixed inset-0 z-[200] flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-sm"
                onClick={() => setActiveAttachment(null)}
              >
                <motion.div
                  key="attachment-modal-card"
                  initial={{ opacity: 0, scale: 0.92, y: 18 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94, y: 12 }}
                  transition={SPRING_MODAL}
                  onClick={(e) => e.stopPropagation()}
                  className="relative max-w-4xl w-full bg-[#FFFDF5] border-[3.5px] border-black rounded-3xl p-5 sm:p-6 shadow-[12px_12px_0px_#000] flex flex-col max-h-[90vh] overflow-hidden will-change-transform"
                >
                  {/* Modal Header */}
                  <div className="flex items-start justify-between gap-3 pb-4 border-b-2 border-black/15">
                    <div>
                      <div className="flex items-center gap-2 mb-1.5">
                        <span
                          className={`text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full border border-black shadow-[1.5px_1.5px_0px_#000] ${
                            activeAttachment.type === "pdf"
                              ? "bg-rose-200 text-rose-950"
                              : "bg-sky-200 text-sky-950"
                          }`}
                        >
                          {activeAttachment.type === "pdf" ? "PDF Document Viewer" : "Photo Evidence Lightbox"}
                        </span>
                        <span className="text-xs font-mono font-bold text-slate-500">
                          {activeAttachment.tag}
                        </span>
                      </div>
                      <h3 className="font-display font-black text-xl sm:text-2xl text-black leading-tight">
                        {activeAttachment.title}
                      </h3>
                    </div>

                    {/* Close Button */}
                    <motion.button
                      whileHover={{ scale: 1.08, rotate: 90 }}
                      whileTap={{ scale: 0.92 }}
                      type="button"
                      onClick={() => setActiveAttachment(null)}
                      aria-label="Close viewer"
                      className="w-10 h-10 rounded-2xl bg-[#E52521] hover:bg-[#c81e1a] text-white border-2 border-black flex items-center justify-center shadow-[3px_3px_0px_#000] cursor-pointer shrink-0"
                    >
                      <X className="w-5 h-5 stroke-[3]" />
                    </motion.button>
                  </div>

                  {/* Modal Body: PDF or Image Viewer */}
                  <div className="flex-1 my-4 overflow-hidden flex flex-col items-center justify-center">
                    {activeAttachment.type === "pdf" ? (
                      <div className="w-full h-[60vh] rounded-2xl border-2 border-black bg-white overflow-hidden shadow-inner relative">
                        <iframe
                          src={`${activeAttachment.url}#toolbar=0&navpanes=0`}
                          className="w-full h-full border-none"
                          title={activeAttachment.title}
                        />
                      </div>
                    ) : (
                      <div className="w-full max-h-[60vh] overflow-auto flex flex-col items-center justify-center p-2 rounded-2xl border-2 border-black bg-slate-900/5">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={activeAttachment.url}
                          alt={activeAttachment.title}
                          className="max-h-[48vh] max-w-full object-contain rounded-xl border border-black/20 shadow-md"
                        />
                        {activeAttachment.caption && (
                          <p className="mt-3 text-xs sm:text-sm text-black/90 font-semibold text-center max-w-2xl bg-white/90 border border-black/15 p-3 rounded-xl shadow-[2px_2px_0px_#000]">
                            {activeAttachment.caption}
                          </p>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Modal Footer (No Download Button as requested) */}
                  <div className="pt-3 border-t-2 border-black/15 flex flex-wrap items-center justify-between gap-3 text-xs font-bold text-slate-600">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse border border-black" />
                      <span className="text-[11px] font-mono">
                        Official Corporate Archive • In-Browser View Only Mode
                      </span>
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.04, y: -1 }}
                      whileTap={{ scale: 0.96, y: 1 }}
                      type="button"
                      onClick={() => setActiveAttachment(null)}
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
