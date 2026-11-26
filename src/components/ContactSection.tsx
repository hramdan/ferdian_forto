"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolioData";
import { Rocket, Send, Mail, CheckCircle, Phone, MapPin, MessageSquare, ExternalLink } from "lucide-react";
import { DieCutSticker } from "./BrutalistBadges";
import { VIEWPORT_CARD, SPRING_TOY_POP, EASE_OUT_EXPO } from "@/lib/scrollMotion";

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "Media Inquiry / Strategic Partnership",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="relative z-10 py-16 px-4">
      <div className="max-w-6xl mx-auto">
        
        {/* Main Pizza Planet Arcade Card */}
        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.94 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={VIEWPORT_CARD}
          transition={SPRING_TOY_POP}
          className="bg-[#FFFDF5] border-[3.5px] border-black rounded-3xl p-6 sm:p-10 shadow-[8px_8px_0px_#000] relative overflow-hidden"
        >
          
          {/* Top Arcade Header Ribbon */}
          <div className="bg-tertiary-red text-white py-2 px-4 rounded-2xl border-2 border-black shadow-[4px_4px_0px_#000] mb-8 flex flex-wrap items-center justify-between gap-2">
            <span className="font-display font-black text-sm tracking-wider flex items-center gap-1.5 uppercase">
              <Rocket className="w-4 h-4 text-secondary-yellow fill-secondary-yellow" />
              PIZZA PLANET COMM-LINK ARCADE &bull; DIRECT CONTACT
            </span>
            <span className="bg-secondary-yellow text-black text-xs font-black px-3 py-0.5 rounded-full border border-black">
              LOCATION: {portfolioData.profile.location.toUpperCase()}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Column: Direct Links & Persona */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              <div className="inline-flex items-center gap-2">
                <DieCutSticker text="FAST RESPONSE ⚡" bg="bg-amber-300" rotation="-rotate-2" />
                <span className="text-xs font-bold text-slate-600 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-tertiary-red" />
                  {portfolioData.profile.location}
                </span>
              </div>

              <h2 className="font-display font-black text-3xl sm:text-4xl text-black leading-tight">
                Let&apos;s Launch a <span className="text-primary underline decoration-secondary-yellow decoration-4">Strategic Story!</span>
              </h2>

              <p className="text-xs sm:text-sm text-black/80 font-medium leading-relaxed">
                Interested in media relations collaboration, crisis communications consulting, strategic corporate partnerships, or speaker/adjudicator invitations? Connect directly with Ferdian through official channels:
              </p>

              {/* Direct Contact Action Buttons */}
              <div className="flex flex-col gap-2.5 pt-2">
                
                {/* WhatsApp Button */}
                <a
                  href={portfolioData.profile.socials.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-toy flex items-center gap-3 p-3 rounded-2xl border-2 border-black bg-emerald-100 hover:bg-emerald-200 shadow-[3px_3px_0px_#000] text-xs font-bold text-black transition-all group"
                >
                  <div className="w-9 h-9 rounded-xl bg-emerald-500 border border-black flex items-center justify-center shrink-0 shadow-sm text-white group-hover:scale-110 transition-transform">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div className="flex flex-col text-left flex-1">
                    <span className="text-[10px] text-emerald-800 font-extrabold uppercase">Direct WhatsApp</span>
                    <span className="font-black text-emerald-950 text-sm">{portfolioData.profile.socials.whatsappRaw}</span>
                  </div>
                  <ExternalLink className="w-4 h-4 text-emerald-700 opacity-60 group-hover:opacity-100" />
                </a>

                {/* Email Button */}
                <a
                  href={`mailto:${portfolioData.profile.socials.email}`}
                  className="btn-toy flex items-center gap-3 p-3 rounded-2xl border-2 border-black bg-sky-100 hover:bg-sky-200 shadow-[3px_3px_0px_#000] text-xs font-bold text-black transition-all group"
                >
                  <div className="w-9 h-9 rounded-xl bg-primary border border-black flex items-center justify-center shrink-0 shadow-sm text-white group-hover:scale-110 transition-transform">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="flex flex-col text-left flex-1">
                    <span className="text-[10px] text-primary font-extrabold uppercase">Official Email</span>
                    <span className="font-black text-primary text-sm truncate max-w-[220px]">{portfolioData.profile.socials.email}</span>
                  </div>
                  <ExternalLink className="w-4 h-4 text-primary opacity-60 group-hover:opacity-100" />
                </a>

                {/* LinkedIn Button */}
                <a
                  href={portfolioData.profile.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-toy flex items-center gap-3 p-3 rounded-2xl border-2 border-black bg-amber-100 hover:bg-amber-200 shadow-[3px_3px_0px_#000] text-xs font-bold text-black transition-all group"
                >
                  <div className="w-9 h-9 rounded-xl bg-amber-500 border border-black flex items-center justify-center shrink-0 shadow-sm text-black group-hover:scale-110 transition-transform">
                    <svg className="w-4 h-4 fill-white" viewBox="0 0 24 24">
                      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.64 1.64 0 1 0 0-3.28 1.64 1.64 0 0 0 0 3.28m1.39 9.74v-8.37H5.07v8.37h2.78Z" />
                    </svg>
                  </div>
                  <div className="flex flex-col text-left flex-1">
                    <span className="text-[10px] text-amber-800 font-extrabold uppercase">LinkedIn Profile</span>
                    <span className="font-black text-amber-950 text-sm">Ferdian Trikusuma</span>
                  </div>
                  <ExternalLink className="w-4 h-4 text-amber-700 opacity-60 group-hover:opacity-100" />
                </a>

                {/* Instagram Button */}
                <a
                  href={portfolioData.profile.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-toy flex items-center gap-3 p-3 rounded-2xl border-2 border-black bg-rose-100 hover:bg-rose-200 shadow-[3px_3px_0px_#000] text-xs font-bold text-black transition-all group"
                >
                  <div className="w-9 h-9 rounded-xl bg-tertiary-red border border-black flex items-center justify-center shrink-0 shadow-sm text-white group-hover:scale-110 transition-transform">
                    <svg className="w-4 h-4 fill-white" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069Zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073Zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324Zm0 10.162a3.999 3.999 0 1 1 0-7.998 3.999 3.999 0 0 1 0 7.998Zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881Z" />
                    </svg>
                  </div>
                  <div className="flex flex-col text-left flex-1">
                    <span className="text-[10px] text-rose-800 font-extrabold uppercase">Instagram</span>
                    <span className="font-black text-rose-950 text-sm">@ferdiantrikusuma</span>
                  </div>
                  <ExternalLink className="w-4 h-4 text-rose-700 opacity-60 group-hover:opacity-100" />
                </a>

              </div>
            </div>

            {/* Right Column: Arcade Message Form */}
            <div className="lg:col-span-7 bg-white border-2 border-black rounded-3xl p-6 shadow-inner relative">
              {submitted ? (
                <div className="py-12 flex flex-col items-center text-center gap-3 animate-in fade-in zoom-in-95">
                  <div className="w-16 h-16 rounded-full bg-toy-lime border-2 border-black flex items-center justify-center shadow-[4px_4px_0px_#000]">
                    <CheckCircle className="w-8 h-8 text-black" />
                  </div>
                  <h3 className="font-display font-black text-2xl text-black">
                    Message Dispatched to Star Command! 🚀
                  </h3>
                  <p className="text-xs sm:text-sm text-black/80 max-w-sm font-medium">
                    Thank you for reaching out! Ferdian will respond to your dispatch within 24 hours via email or WhatsApp.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="btn-toy mt-4 px-5 py-2.5 bg-secondary-yellow text-black font-black text-xs rounded-full border-2 border-black shadow-[3px_3px_0px_#000]"
                  >
                    Send Another Dispatch
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  <div className="flex items-center justify-between pb-2 border-b-2 border-black/10">
                    <span className="text-xs font-black uppercase text-black tracking-wider flex items-center gap-1.5">
                      <MessageSquare className="w-4 h-4 text-primary" />
                      Instant Dispatch Form
                    </span>
                    <span className="text-[10px] font-bold text-slate-500 font-mono">ENCRYPTED &bull; COMM-SYS</span>
                  </div>

                  <div>
                    <label className="block text-xs font-extrabold text-black uppercase mb-1">
                      Your Name / Organization
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Talent Acquisition / Corporate Comms Team"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border-2 border-black bg-[#FFFDF5] text-xs font-bold text-black focus:outline-none focus:ring-4 focus:ring-secondary-yellow shadow-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-extrabold text-black uppercase mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="partner@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border-2 border-black bg-[#FFFDF5] text-xs font-bold text-black focus:outline-none focus:ring-4 focus:ring-secondary-yellow shadow-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-extrabold text-black uppercase mb-1">
                      Inquiry Category
                    </label>
                    <select
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border-2 border-black bg-[#FFFDF5] text-xs font-bold text-black focus:outline-none focus:ring-4 focus:ring-secondary-yellow shadow-sm"
                    >
                      <option>Media Inquiry &amp; Press Relations</option>
                      <option>Corporate PR &amp; Comms Opportunities</option>
                      <option>Crisis Communication Strategy</option>
                      <option>Keynote Speaker / Competition Jury</option>
                      <option>CSR &amp; Community Partnership</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-extrabold text-black uppercase mb-1">
                      Message / Project Details
                    </label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Describe your collaboration goals, event timeline, or project scope..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border-2 border-black bg-[#FFFDF5] text-xs font-bold text-black focus:outline-none focus:ring-4 focus:ring-secondary-yellow shadow-sm resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn-toy w-full mt-2 py-3 rounded-2xl bg-tertiary-red hover:bg-red-700 text-white font-display font-black text-sm border-2 border-black shadow-[4px_4px_0px_#000] flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>Launch Communication Rocket! 🚀</span>
                  </button>
                </form>
              )}
            </div>

          </div>

        </motion.div>

      </div>
    </section>
  );
}
