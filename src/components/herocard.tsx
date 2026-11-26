'use client';

import React, { useEffect, useRef, useState, useCallback } from 'react';
import confetti from 'canvas-confetti';
import { playToyPopSound } from '@/lib/soundFx';
import './herocard.css';

export interface HeroCardProps {
  imageSrc?: string;
  imageAlt?: string;
  name?: string;
  role?: string;
  onPop?: () => void;
  // Compatibility props with prior iterations
  nameplateMain?: string;
  nameplateTop?: string;
  onTryMeClick?: () => void;
  seriesLine1?: string;
  seriesLine2?: string;
  seriesNumber?: string;
  ageBadge?: string;
  className?: string;
}

const SPARKLES = [
  { tx: '-110px', ty: '-85px', delay: '0ms', color: '#fed130' },
  { tx: '110px', ty: '-80px', delay: '30ms', color: '#84cc16' },
  { tx: '-125px', ty: '15px', delay: '60ms', color: '#ffffff' },
  { tx: '125px', ty: '20px', delay: '40ms', color: '#38bdf8' },
  { tx: '-85px', ty: '95px', delay: '70ms', color: '#e11d24' },
  { tx: '95px', ty: '90px', delay: '50ms', color: '#fed130' },
  { tx: '0px', ty: '-130px', delay: '20ms', color: '#ffffff' },
  { tx: '-45px', ty: '-110px', delay: '80ms', color: '#a855f7' },
];

export default function HeroCard({
  imageSrc = '/images/ferdian-hero.png',
  imageAlt = 'Ferdian Trikusuma Action Figure',
  name = 'FERDIAN TRIKUSUMA',
  role = 'LAUNCH READY • PR & CORP COMMS',
  onPop,
  nameplateMain,
  nameplateTop,
  onTryMeClick,
  seriesLine1 = 'HERO',
  seriesLine2 = 'SERIES',
  seriesNumber = '01',
  ageBadge = '3+',
  className = '',
}: HeroCardProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const popTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const animFrameRef = useRef<number | null>(null);

  const [isPopped, setIsPopped] = useState(false);
  const [burstKey, setBurstKey] = useState(0);

  // Smooth mouse tilt tracking state
  const targetRef = useRef({ tx: 0, ty: 0, gx: 30, gy: 24 });
  const currentRef = useRef({ cx: 0, cy: 0, cgx: 30, cgy: 24 });

  const finalName = nameplateMain || name;
  const finalRole = nameplateTop || role;

  const handlePop = useCallback((e?: React.MouseEvent) => {
    e?.stopPropagation();
    setIsPopped(true);
    setBurstKey((k) => k + 1);

    // Audio effect
    playToyPopSound();

    // Confetti burst from card coordinates
    try {
      let originX = 0.72;
      let originY = 0.45;
      if (cardRef.current) {
        const rect = cardRef.current.getBoundingClientRect();
        originX = (rect.left + rect.width / 2) / window.innerWidth;
        originY = (rect.top + rect.height * 0.42) / window.innerHeight;
      }
      confetti({
        particleCount: 38,
        spread: 72,
        origin: { x: originX, y: originY },
        colors: ['#FED130', '#E11D24', '#84CC16', '#38BDF8', '#FFFFFF', '#A855F7'],
        shapes: ['star', 'circle'],
        ticks: 220,
        gravity: 0.9,
        scalar: 1.15,
      });
    } catch {
      // Confetti fallback
    }

    onPop?.();
    onTryMeClick?.();

    if (popTimerRef.current) clearTimeout(popTimerRef.current);
    popTimerRef.current = setTimeout(() => {
      setIsPopped(false);
    }, 900);
  }, [onPop, onTryMeClick]);

  useEffect(() => {
    const stage = stageRef.current;
    const card = cardRef.current;
    if (!stage || !card) return;

    let isLoopRunning = false;

    const startLoop = () => {
      if (!isLoopRunning) {
        isLoopRunning = true;
        loop();
      }
    };

    const onPointerMove = (e: MouseEvent | TouchEvent) => {
      const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
      const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;

      const rect = card.getBoundingClientRect();
      const x = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
      const y = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height));

      targetRef.current.ty = (x - 0.5) * 28;
      targetRef.current.tx = (0.5 - y) * 28;
      targetRef.current.gx = x * 100;
      targetRef.current.gy = y * 100;

      startLoop();
    };

    const onPointerLeave = () => {
      targetRef.current.tx = 0;
      targetRef.current.ty = 0;
      targetRef.current.gx = 30;
      targetRef.current.gy = 24;

      startLoop();
    };

    stage.addEventListener('mousemove', onPointerMove);
    stage.addEventListener('mouseleave', onPointerLeave);
    stage.addEventListener('touchmove', onPointerMove, { passive: true });
    stage.addEventListener('touchend', onPointerLeave);

    const loop = () => {
      const cur = currentRef.current;
      const tar = targetRef.current;

      const dTx = tar.tx - cur.cx;
      const dTy = tar.ty - cur.cy;
      const dGx = tar.gx - cur.cgx;
      const dGy = tar.gy - cur.cgy;

      cur.cx += dTx * 0.14;
      cur.cy += dTy * 0.14;
      cur.cgx += dGx * 0.14;
      cur.cgy += dGy * 0.14;

      card.style.setProperty('--rx', `${cur.cx.toFixed(2)}deg`);
      card.style.setProperty('--ry', `${cur.cy.toFixed(2)}deg`);
      card.style.setProperty('--gx', `${cur.cgx.toFixed(1)}%`);
      card.style.setProperty('--gy', `${cur.cgy.toFixed(1)}%`);

      // Sleep loop when delta is settled, freeing 100% idle CPU
      if (Math.abs(dTx) < 0.04 && Math.abs(dTy) < 0.04 && Math.abs(dGx) < 0.08 && Math.abs(dGy) < 0.08) {
        cur.cx = tar.tx;
        cur.cy = tar.ty;
        cur.cgx = tar.gx;
        cur.cgy = tar.gy;
        card.style.setProperty('--rx', `${cur.cx.toFixed(2)}deg`);
        card.style.setProperty('--ry', `${cur.cy.toFixed(2)}deg`);
        card.style.setProperty('--gx', `${cur.cgx.toFixed(1)}%`);
        card.style.setProperty('--gy', `${cur.cgy.toFixed(1)}%`);
        isLoopRunning = false;
        animFrameRef.current = null;
        return;
      }

      animFrameRef.current = requestAnimationFrame(loop);
    };

    // Initial settle
    startLoop();

    return () => {
      stage.removeEventListener('mousemove', onPointerMove);
      stage.removeEventListener('mouseleave', onPointerLeave);
      stage.removeEventListener('touchmove', onPointerMove);
      stage.removeEventListener('touchend', onPointerLeave);
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
      if (popTimerRef.current) clearTimeout(popTimerRef.current);
    };
  }, []);

  return (
    <div
      ref={stageRef}
      className={`toy-hero-stage ${className}`}
    >
      <div
        ref={cardRef}
        className={`toy-hero-card ${isPopped ? 'pop' : ''}`}
        onClick={handlePop}
        title="Click to pop-out Ferdian!"
      >
        {/* Backing 3D Cardboard Layer */}
        <div className="toy-hero-back">
          <svg viewBox="0 0 360 556" width="100%" height="100%" aria-hidden="true">
            <path
              fill="#1e293b"
              fillRule="evenodd"
              d="M 18 0 H 342 A 18 18 0 0 1 360 18 V 550 A 6 6 0 0 1 354 556 H 6 A 6 6 0 0 1 0 550 V 18 A 18 18 0 0 1 18 0 Z M 134 26 H 164 V 18 A 16 14 0 0 1 196 18 V 26 H 226 A 8 8 0 0 1 226 42 H 134 A 8 8 0 0 1 134 26 Z"
            />
          </svg>
        </div>

        {/* Main Front Cardboard Gradient with Euro-Slot Hanger Cutout */}
        <div className="toy-hero-main">
          <svg viewBox="0 0 360 556" width="100%" height="100%" aria-hidden="true">
            <defs>
              <linearGradient id="thGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#2952b3" />
                <stop offset="19%" stopColor="#3565cc" />
                <stop offset="24%" stopColor="#a8ccf2" />
                <stop offset="82%" stopColor="#d8ebfd" />
                <stop offset="100%" stopColor="#88b4e6" />
              </linearGradient>
              <clipPath id="thClip">
                <path
                  clipRule="evenodd"
                  d="M 18 0 H 342 A 18 18 0 0 1 360 18 V 550 A 6 6 0 0 1 354 556 H 6 A 6 6 0 0 1 0 550 V 18 A 18 18 0 0 1 18 0 Z M 134 26 H 164 V 18 A 16 14 0 0 1 196 18 V 26 H 226 A 8 8 0 0 1 226 42 H 134 A 8 8 0 0 1 134 26 Z"
                />
              </clipPath>
            </defs>
            <g clipPath="url(#thClip)">
              <rect width="360" height="556" fill="url(#thGrad)" />
            </g>
          </svg>
        </div>

        {/* Brand Logo Lockup */}
        <div className="toy-hero-logo">
          <div className="toy-hero-logo-t">{seriesLine1}</div>
          <div className="toy-hero-logo-b">{seriesLine2}</div>
          <div className="toy-hero-logo-n">{seriesNumber}</div>
        </div>

        {/* Age Rating Badge */}
        <div className="toy-hero-age">{ageBadge}</div>

        {/* TRY-ME! Interactive Button */}
        <button
          type="button"
          className="toy-hero-try"
          onClick={handlePop}
          aria-label="Click to pop-out action figure"
        >
          <div style={{ font: "700 13px 'Fredoka',sans-serif", lineHeight: 1.1 }}>
            TRY-ME!
          </div>
          <div
            style={{
              font: "800 8px 'Inter',sans-serif",
              textTransform: 'uppercase',
              letterSpacing: '0.04em',
              marginTop: '2px',
            }}
          >
            CLICK TO POP-OUT!
          </div>
        </button>

        {/* Dynamic Pointing Red Arrow */}
        <div className="toy-hero-arrow" aria-hidden="true">
          <svg viewBox="0 0 64 64" width="100%" height="100%">
            <polygon
              points="48,8 58,18 35,41 44,50 11,54 15,21 24,30"
              fill="#e02424"
              stroke="#fff"
              strokeWidth="4"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* Hero Figure Cutout (Ferdian in Black Suit, neatly bounded inside) */}
        <div className="toy-hero-figure">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={imageSrc}
            alt={imageAlt}
            draggable={false}
          />
        </div>

        {/* Real 3D Precision Molded Blister Clamshell */}
        <div className="toy-hero-blister-3d" aria-hidden="true">
          {/* Base Heat-Sealed Flange on Cardboard at Z=2px */}
          <div className="toy-hero-blister-flange" />

          {/* 3D Depth Slices with matching rounded curves (No sharp fins, no overlaps) */}
          <div className="toy-hero-blister-depth-1" />
          <div className="toy-hero-blister-depth-2" />

          {/* 3D Front Face at Z=48px */}
          <div className="toy-hero-blister-front" />
        </div>

        {/* 3D Burst Sparkles on Pop */}
        {isPopped && (
          <div className="toy-hero-burst" key={burstKey} aria-hidden="true">
            {SPARKLES.map((s, idx) => (
              <svg
                key={idx}
                viewBox="0 0 24 24"
                className="toy-hero-sparkle"
                style={
                  {
                    '--tx': s.tx,
                    '--ty': s.ty,
                    animationDelay: s.delay,
                  } as React.CSSProperties
                }
              >
                <path
                  d="M12 1 L14.8 9.2 L23 12 L14.8 14.8 L12 23 L9.2 14.8 L1 12 L9.2 9.2 Z"
                  fill={s.color}
                />
              </svg>
            ))}
          </div>
        )}

        {/* 3D Toy Packaging Bottom Tray */}
        <div className="toy-hero-tray">
          <div className="toy-hero-floor" />
          <div className="toy-hero-wl" />
          <div className="toy-hero-wr" />
          <div className="toy-hero-lip">
            {/* Thumbnail portrait */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={imageSrc}
              alt="Preview"
              style={{
                width: '52px',
                height: '66px',
                objectFit: 'cover',
                objectPosition: 'top center',
                marginTop: '-12px',
                borderRadius: '8px',
                border: '2px solid rgba(255, 255, 255, 0.85)',
                boxShadow: '0 4px 8px rgba(0,0,0,0.3)',
                background: '#1e3a8a',
              }}
              draggable={false}
            />

            {/* Nameplate with verified credentials */}
            <div className="toy-hero-plate">
              <div
                style={{
                  font: "800 7.5px 'Inter',sans-serif",
                  color: '#bfdbfe',
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                {finalRole}
              </div>
              <div
                style={{
                  font: "700 13px 'Fredoka',sans-serif",
                  color: '#fff',
                  textTransform: 'uppercase',
                  marginTop: '2px',
                  letterSpacing: '0.04em',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                {finalName}
              </div>
            </div>

            {/* Right cluster: PRO badge & Neo-Brutalist barcode */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '4px' }}>
              <div
                style={{
                  width: '26px',
                  height: '26px',
                  borderRadius: '50%',
                  background: '#e11d24',
                  border: '1.5px solid #fff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  font: "700 7.5px 'Fredoka',sans-serif",
                  color: '#fff',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.3)',
                }}
              >
                PRO
              </div>
              <div className="toy-hero-barcode" aria-hidden="true">
                <div />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
