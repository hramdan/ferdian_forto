"use client";

import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { portfolioData, Certification } from "@/data/portfolioData";
import { VIEWPORT_CARD, SPRING_STAMP_DROP } from "@/lib/scrollMotion";
import { playModalChime } from "@/lib/soundFx";
import {
  StarburstBadge,
  DieCutSticker,
  BarcodeStamp,
} from "./BrutalistBadges";
import {
  Star,
  ShieldCheck,
  Sparkles,
  Award,
  FileText,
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

export default function CertificationSection() {
  const certifications = portfolioData.certifications;
  const [isMounted, setIsMounted] = useState(false);
  const [activeCert, setActiveCert] = useState<Certification | null>(null);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (!activeCert) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveCert(null);
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeCert]);

  const handleOpenCert = (cert: Certification) => {
    if (!cert.pdfUrl) return;
    playModalChime();
    setActiveCert(cert);
  };

  const bgColors = ["#FED130", "#84CC16", "#4AA3E0"];
  const textColors = ["#000000", "#000000", "#FFFFFF"];
  const stickerBgs = ["bg-amber-200", "bg-emerald-200", "bg-sky-200"];

  return (
    <section id="certifications" className="relative z-10 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center gap-3 mb-14">
          <div className="inline-flex items-center gap-2 bg-secondary-yellow border-[2.5px] border-black rounded-full px-4 py-1.5 shadow-[4px_4px_0px_#000] rotate-1 hover:rotate-0 transition-transform">
            <Star className="w-4 h-4 text-tertiary-red fill-tertiary-red" />
            <span className="font-extrabold text-xs uppercase tracking-wider text-black">
              Verified Professional Credentials
            </span>
          </div>

          <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-white drop-shadow-[0_4px_0_#000000]">
            Certifications &amp; Sheriff Medals
          </h2>

          <p className="max-w-2xl text-white/95 text-sm sm:text-base font-bold drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">
            Official national competency licenses adorned with OffLimits cereal starburst badges, die-cut stickers, and verified barcode seals.
          </p>
        </div>

        {/* Certifications Grid (3 cards) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {certifications.map((cert, idx) => {
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: -24, scale: 1.05 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={VIEWPORT_CARD}
                transition={{ ...SPRING_STAMP_DROP, delay: idx * 0.09 }}
                onClick={() => handleOpenCert(cert)}
                className={`bg-[#FFFDF5] border-[3px] border-black rounded-3xl p-6 sm:p-7 shadow-[6px_6px_0px_#000] hover:shadow-[9px_9px_0px_#000] hover:-translate-y-1.5 transition-all relative flex flex-col justify-between group transform-gpu ${
                  cert.pdfUrl ? "cursor-pointer" : ""
                }`}
              >
                {/* Starburst Corner Badge */}
                <div className="absolute -top-7 -right-4 z-20">
                  <StarburstBadge
                    text={cert.starburstText}
                    subtext={cert.starburstSubtext}
                    bg={bgColors[idx % bgColors.length]}
                    textColor={textColors[idx % textColors.length]}
                    rotation={idx % 2 === 0 ? "-rotate-6" : "rotate-6"}
                    size="sm"
                  />
                </div>

                {/* Top Die-Cut Sticker */}
                <div className="absolute -top-3.5 -left-3 z-20">
                  <DieCutSticker
                    text={cert.type}
                    bg={stickerBgs[idx % stickerBgs.length]}
                    rotation={idx % 2 === 0 ? "rotate-2" : "-rotate-2"}
                    hasTape={true}
                  />
                </div>

                <div className="pt-6">
                  {/* Icon Header */}
                  <div className="w-12 h-12 rounded-2xl bg-secondary-yellow border-2 border-black flex items-center justify-center shadow-[3px_3px_0px_#000] mb-4 group-hover:rotate-12 transition-transform">
                    {idx === 0 ? (
                      <ShieldCheck className="w-6 h-6 text-black" />
                    ) : idx === 1 ? (
                      <Award className="w-6 h-6 text-emerald-800" />
                    ) : (
                      <Sparkles className="w-6 h-6 text-primary" />
                    )}
                  </div>

                  <h3 className="font-display font-black text-xl text-black mb-1 leading-snug">
                    {cert.title}
                  </h3>

                  <h4 className="text-xs font-extrabold text-primary mb-3">
                    {cert.issuer}
                  </h4>

                  <p className="text-xs sm:text-sm text-black/85 font-medium leading-relaxed mb-4">
                    {cert.description}
                  </p>

                  {/* Clickable Certificate PDF Preview Card */}
                  {cert.pdfUrl && (
                    <div className="bg-white border-2 border-black rounded-2xl p-3 shadow-[3px_3px_0px_#000] group-hover:shadow-[5px_5px_0px_#000] transition-shadow mb-4">
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="text-[9px] font-black uppercase px-2 py-0.5 rounded border border-black shadow-[1px_1px_0px_#000] bg-rose-200 text-rose-950">
                          OFFICIAL CERTIFICATE PDF
                        </span>
                        <Maximize2 className="w-3.5 h-3.5 text-slate-500 group-hover:text-black transition-colors" />
                      </div>

                      <div className="w-full h-20 rounded-xl border border-black/20 bg-gradient-to-br from-rose-50 via-white to-amber-50 flex items-center justify-center gap-2.5 group-hover:bg-rose-100/70 transition-colors">
                        <div className="w-9 h-9 rounded-xl bg-rose-200 border-2 border-black shadow-[2px_2px_0px_#000] flex items-center justify-center">
                          <FileText className="w-4 h-4 text-rose-700" />
                        </div>
                        <span className="text-[11px] font-mono font-black text-rose-950">
                          View Certificate
                        </span>
                      </div>

                      <div className="mt-2.5 pt-2 border-t border-black/10 flex items-center justify-between text-primary group-hover:text-tertiary-red transition-colors">
                        <span className="text-[10px] font-black uppercase tracking-wider">
                          Open PDF (View Only)
                        </span>
                        <Eye className="w-3.5 h-3.5" />
                      </div>
                    </div>
                  )}
                </div>

                <div className="pt-4 border-t-2 border-black/15 flex items-center justify-between mt-auto">
                  <span className="text-xs font-bold text-slate-600 font-mono">
                    Year: {cert.date}
                  </span>
                  <BarcodeStamp
                    code={cert.credentialId || "BNSP-PR-2024"}
                    label="LICENSED"
                    className="scale-90 origin-right"
                  />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* ================= PORTAL VIEW-ONLY CERTIFICATE PDF VIEWER (Z-200) ================= */}
      {isMounted &&
        createPortal(
          <AnimatePresence>
            {activeCert?.pdfUrl && (
              <motion.div
                key="cert-modal-overlay"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                role="dialog"
                aria-modal="true"
                className="fixed inset-0 z-[200] flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-sm"
                onClick={() => setActiveCert(null)}
              >
                <motion.div
                  key="cert-modal-card"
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
                        <span className="text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full bg-rose-200 text-rose-950 border border-black shadow-[1.5px_1.5px_0px_#000]">
                          Certificate PDF Viewer
                        </span>
                        <span className="text-xs font-mono font-bold text-slate-500 truncate">
                          {activeCert.issuer}
                        </span>
                      </div>
                      <h3 className="font-display font-black text-lg sm:text-2xl text-black leading-tight truncate">
                        {activeCert.title}
                      </h3>
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.08, rotate: 90 }}
                      whileTap={{ scale: 0.92 }}
                      type="button"
                      onClick={() => setActiveCert(null)}
                      aria-label="Close certificate viewer"
                      className="w-10 h-10 rounded-2xl bg-[#E52521] hover:bg-[#c81e1a] text-white border-2 border-black flex items-center justify-center shadow-[3px_3px_0px_#000] cursor-pointer shrink-0"
                    >
                      <X className="w-5 h-5 stroke-[3]" />
                    </motion.button>
                  </div>

                  {/* PDF Body */}
                  <div className="flex-1 my-4 overflow-hidden">
                    <div className="w-full h-[62vh] rounded-2xl border-2 border-black bg-white overflow-hidden shadow-inner">
                      <iframe
                        src={`${activeCert.pdfUrl}#toolbar=0&navpanes=0`}
                        className="w-full h-full border-none"
                        title={activeCert.title}
                      />
                    </div>
                  </div>

                  {/* Footer (View-Only, No Download) */}
                  <div className="pt-3 border-t-2 border-black/15 flex flex-wrap items-center justify-between gap-3 text-xs font-bold text-slate-600">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse border border-black" />
                      <span className="text-[11px] font-mono">
                        Verified Credential • In-Browser View Only Mode
                      </span>
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.04, y: -1 }}
                      whileTap={{ scale: 0.96, y: 1 }}
                      type="button"
                      onClick={() => setActiveCert(null)}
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
