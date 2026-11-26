"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Star, Rocket, Menu, X, Sparkles } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { label: "About Me", href: "#about" },
    { label: "Experience", href: "#experience" },
    { label: "Community", href: "#community" },
    { label: "Publications", href: "#publications" },
    { label: "Certifications", href: "#certifications" },
    { label: "Awards", href: "#awards" },
    { label: "Skills", href: "#skills" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header className="sticky top-0 z-50 px-4 pt-3 pb-2 transition-all">
      <div className="max-w-7xl mx-auto">
        {/* Main Navbar Card */}
        <div className="bg-white/95 backdrop-blur-md border-[2.5px] border-toy-midnight rounded-2xl shadow-toy-lg px-4 py-2.5 flex items-center justify-between">
          {/* Logo / Badge */}
          <Link href="#about" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-xl bg-secondary-yellow border-2 border-toy-midnight flex items-center justify-center shadow-toy group-hover:rotate-6 transition-transform">
              <Star className="w-5 h-5 text-tertiary-red fill-tertiary-red" />
            </div>
            <div className="flex flex-col leading-tight">
              <span className="font-display font-extrabold text-sm sm:text-base tracking-tight text-toy-midnight flex items-center gap-1">
                FERDIAN&apos;S <span className="text-primary font-black">TOYBOX</span>
              </span>
              <span className="text-[10px] font-bold tracking-wider text-toy-midnight/70 uppercase">
                Andy&apos;s Room PR Edition
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="px-3 py-1.5 text-xs font-bold text-toy-midnight hover:text-primary hover:bg-primary-fixed/60 rounded-lg transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right Action Button & Mobile Toggle */}
          <div className="flex items-center gap-2">
            <Link
              href="#contact"
              className="btn-toy hidden sm:inline-flex items-center gap-1.5 bg-tertiary-red hover:bg-tertiary text-white text-xs font-extrabold px-4 py-2 rounded-full border-2 border-toy-midnight shadow-toy"
            >
              <Rocket className="w-4 h-4" />
              <span>Reach Out!</span>
            </Link>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden w-9 h-9 rounded-xl bg-primary-fixed border-2 border-toy-midnight flex items-center justify-center text-toy-midnight shadow-toy-sm"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Floating Clouds Guide Ribbon */}
        <div className="mt-1.5 hidden md:flex items-center justify-center">
          <div className="bg-secondary-yellow/90 backdrop-blur-sm border-2 border-toy-midnight rounded-full px-4 py-0.5 shadow-toy-sm text-[11px] font-bold text-toy-midnight flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-tertiary-red fill-tertiary-red" />
            <span>Andy&apos;s Cloud Room Active: Tap clouds to POP puffs! Drag two clouds together to fuse a SUPER-CLOUD ⭐</span>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {isOpen && (
          <div className="lg:hidden mt-2 bg-white border-2 border-toy-midnight rounded-2xl shadow-toy-lg p-3 flex flex-col gap-1 animate-in fade-in slide-in-from-top-2">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="px-3 py-2 text-sm font-bold text-toy-midnight hover:bg-primary-fixed rounded-xl transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="mt-2 text-center bg-tertiary-red text-white py-2 rounded-xl border-2 border-toy-midnight shadow-toy font-extrabold text-sm flex items-center justify-center gap-1.5"
            >
              <Rocket className="w-4 h-4" />
              <span>Reach Out!</span>
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
