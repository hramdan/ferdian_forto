"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Pause, Volume2, VolumeX, Minus, Maximize2 } from "lucide-react";

function formatTime(seconds: number): string {
  if (!isFinite(seconds) || seconds < 0) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

function RedStarSvg({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        d="M12 2.2l2.92 6.08 6.68.92-4.86 4.68 1.19 6.64L12 17.34l-5.93 3.18 1.19-6.64L2.4 9.2l6.68-.92L12 2.2z"
        fill="#E52521"
        stroke="#7F1D1D"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function YellowPatternStarSvg({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <path
        d="M20 3.5l4.9 10.1 11.1 1.5-8.1 7.8 2 11L20 28.6 10.1 33.9l2-11-8.1-7.8 11.1-1.5L20 3.5z"
        fill="#FACC15"
      />
    </svg>
  );
}

export default function WoodyAudioPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const hasInteractedUnlockRef = useRef(false);
  const wasPlayingBeforeExternalPauseRef = useRef(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  // Start minimized so initial viewport stays clean and unobstructed
  const [isMinimized, setIsMinimized] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.65;

    const handleTimeUpdate = () => setCurrentTime(audio.currentTime);
    const handleLoadedMetadata = () => setDuration(audio.duration || 0);
    const handlePlay = () => {
      hasInteractedUnlockRef.current = true;
      setIsPlaying(true);
    };
    const handlePause = () => setIsPlaying(false);

    audio.addEventListener("timeupdate", handleTimeUpdate);
    audio.addEventListener("loadedmetadata", handleLoadedMetadata);
    audio.addEventListener("play", handlePlay);
    audio.addEventListener("pause", handlePause);

    if (audio.readyState >= 1) {
      setDuration(audio.duration || 0);
    }

    const cleanupUnlockListeners = () => {
      window.removeEventListener("pointerdown", tryStartOnGesture);
      window.removeEventListener("touchstart", tryStartOnGesture);
      window.removeEventListener("wheel", tryStartOnGesture);
      window.removeEventListener("scroll", tryStartOnGesture);
      window.removeEventListener("keydown", tryStartOnGesture);
    };

    const tryStartOnGesture = () => {
      if (hasInteractedUnlockRef.current || !audioRef.current) return;
      const playPromise = audioRef.current.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            hasInteractedUnlockRef.current = true;
            cleanupUnlockListeners();
          })
          .catch(() => {
            // Browser blocked on non-activation event (e.g. passive scroll); keep listeners for next click/wheel/tap
          });
      }
    };

    // Attempt immediate autoplay first
    const initialPlay = audio.play();
    if (initialPlay !== undefined) {
      initialPlay
        .then(() => {
          hasInteractedUnlockRef.current = true;
        })
        .catch(() => {
          // Wait for first user gesture (scroll, wheel, click, tap, or key)
          window.addEventListener("pointerdown", tryStartOnGesture, { passive: true });
          window.addEventListener("touchstart", tryStartOnGesture, { passive: true });
          window.addEventListener("wheel", tryStartOnGesture, { passive: true });
          window.addEventListener("scroll", tryStartOnGesture, { passive: true });
          window.addEventListener("keydown", tryStartOnGesture, { passive: true });
        });
    }

    const handlePauseBg = () => {
      if (!audio.paused) {
        wasPlayingBeforeExternalPauseRef.current = true;
        audio.pause();
      }
    };

    const handleResumeBg = () => {
      if (wasPlayingBeforeExternalPauseRef.current) {
        wasPlayingBeforeExternalPauseRef.current = false;
        audio.play().catch(() => {});
      }
    };

    window.addEventListener("woody-pause-bg", handlePauseBg);
    window.addEventListener("woody-resume-bg", handleResumeBg);

    return () => {
      audio.removeEventListener("timeupdate", handleTimeUpdate);
      audio.removeEventListener("loadedmetadata", handleLoadedMetadata);
      audio.removeEventListener("play", handlePlay);
      audio.removeEventListener("pause", handlePause);
      window.removeEventListener("woody-pause-bg", handlePauseBg);
      window.removeEventListener("woody-resume-bg", handleResumeBg);
      cleanupUnlockListeners();
    };
  }, []);

  const togglePlay = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    const audio = audioRef.current;
    if (!audio) return;

    hasInteractedUnlockRef.current = true;
    if (audio.paused) {
      audio.play().catch(() => {});
    } else {
      audio.pause();
    }
  };

  const toggleMute = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    const audio = audioRef.current;
    if (!audio) return;
    hasInteractedUnlockRef.current = true;
    audio.muted = !audio.muted;
    setIsMuted(audio.muted);
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
    const audio = audioRef.current;
    if (!audio || !duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    audio.currentTime = ratio * duration;
    setCurrentTime(audio.currentTime);
  };

  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <>
      <audio
        ref={audioRef}
        src="/audio/youve-got-a-friend-in-me.mp3"
        loop
        preload="auto"
      />

      {/* Bottom-Right Woody Mini Player Widget */}
      <div className="fixed bottom-4 right-4 z-40 select-none transform-gpu">
        <AnimatePresence mode="wait">
          {isMinimized ? (
            /* Minimized Compact Woody Pill (Default Initial State) */
            <motion.div
              key="woody-player-mini"
              initial={{ opacity: 0, scale: 0.85, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.85, y: 12 }}
              transition={{ type: "spring", stiffness: 360, damping: 26 }}
              onClick={() => setIsMinimized(false)}
              title="Expand Woody Player"
              className="flex items-center gap-2 bg-[#2563EB] hover:bg-[#1d4ed8] border-[2.5px] border-black rounded-full p-1.5 pr-3 shadow-[4px_4px_0px_#000] cursor-pointer transition-colors group"
            >
              <motion.button
                type="button"
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
                onClick={togglePlay}
                aria-label={isPlaying ? "Pause music" : "Play music"}
                title={isPlaying ? "Pause" : "Play"}
                className="w-9 h-9 rounded-full bg-[#FACC15] border-2 border-black shadow-[2px_2px_0px_#000] flex items-center justify-center cursor-pointer relative shrink-0"
              >
                <RedStarSvg
                  className={`w-6 h-6 transition-transform ${
                    isPlaying && !isMuted ? "animate-[spin_6s_linear_infinite]" : ""
                  }`}
                />
              </motion.button>

              <div className="flex items-center gap-2">
                <div className="flex flex-col leading-tight">
                  <span className="font-display font-black text-[11px] text-[#FACC15] tracking-wide uppercase">
                    WOODY
                  </span>
                  <div className="flex items-end gap-[2px] h-3">
                    {[0.4, 0.9, 0.6, 1].map((h, i) => (
                      <motion.span
                        key={i}
                        animate={
                          isPlaying && !isMuted
                            ? { scaleY: [0.3, h, 0.4, 0.85, 0.3] }
                            : { scaleY: 0.25 }
                        }
                        transition={{
                          repeat: Infinity,
                          duration: 0.7 + i * 0.12,
                          ease: "easeInOut",
                        }}
                        className="w-1 h-full bg-white rounded-full origin-bottom"
                      />
                    ))}
                  </div>
                </div>
                <Maximize2 className="w-3.5 h-3.5 text-white/90 group-hover:scale-110 transition-transform" />
              </div>
            </motion.div>
          ) : (
            /* Expanded Woody Toy Box Player (Matching Reference Image) */
            <motion.div
              key="woody-player-full"
              initial={{ opacity: 0, scale: 0.88, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.88, y: 18 }}
              transition={{ type: "spring", stiffness: 320, damping: 25 }}
              onClick={() => setIsMinimized(true)}
              title="Click frame to minimize"
              className="w-[218px] sm:w-[232px] bg-[#2563EB] border-[3px] border-black rounded-2xl p-2.5 shadow-[6px_6px_0px_#000] relative overflow-hidden cursor-pointer"
            >
              {/* Decorative Yellow Star Pattern on Lower Blue Shell */}
              <div className="absolute inset-x-0 bottom-0 h-14 overflow-hidden pointer-events-none">
                <YellowPatternStarSvg className="absolute -bottom-3 -left-2 w-10 h-10 -rotate-12 opacity-95" />
                <YellowPatternStarSvg className="absolute bottom-2 left-10 w-7 h-7 rotate-12 opacity-90" />
                <YellowPatternStarSvg className="absolute -bottom-4 left-20 w-10 h-10 rotate-6 opacity-95" />
                <YellowPatternStarSvg className="absolute bottom-3 right-12 w-8 h-8 -rotate-12 opacity-90" />
                <YellowPatternStarSvg className="absolute -bottom-2 -right-2 w-11 h-11 rotate-12 opacity-95" />
              </div>

              {/* Yellow Inner Bezel */}
              <div className="bg-[#FACC15] border-[2.5px] border-black rounded-xl p-2 relative z-10 shadow-[inset_0_2px_0_rgba(255,255,255,0.45)]">
                {/* Deep Glossy Red Recessed Screen */}
                <div className="bg-gradient-to-b from-[#DC2626] via-[#B91C1C] to-[#881337] border-2 border-black rounded-lg p-2.5 relative overflow-hidden shadow-[inset_0_4px_10px_rgba(0,0,0,0.45)]">
                  {/* Top Specular Gloss Reflection matching molded plastic TV */}
                  <div className="absolute top-1 left-1.5 right-1.5 h-5 bg-gradient-to-b from-white/30 to-transparent rounded-t-md pointer-events-none" />

                  {/* Equalizer + Status Bar */}
                  <div className="flex items-center justify-between mb-2 relative z-10">
                    <div className="flex items-end gap-1 h-5">
                      {[0.5, 0.95, 0.65, 1, 0.7, 0.85, 0.45].map((h, idx) => (
                        <motion.span
                          key={idx}
                          animate={
                            isPlaying && !isMuted
                              ? { scaleY: [0.25, h, 0.35, 0.9, 0.25] }
                              : { scaleY: 0.25 }
                          }
                          transition={{
                            repeat: Infinity,
                            duration: 0.65 + idx * 0.09,
                            ease: "easeInOut",
                          }}
                          className="w-1.5 h-full bg-[#FACC15] rounded-full origin-bottom shadow-[0_1px_0_rgba(0,0,0,0.5)]"
                        />
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={togglePlay}
                      className="text-[9px] font-mono font-black text-white/95 bg-black/35 hover:bg-black/55 px-1.5 py-0.5 rounded border border-white/20 cursor-pointer transition-colors"
                    >
                      {isMuted ? "MUTED" : isPlaying ? "PLAYING" : "PAUSED"}
                    </button>
                  </div>

                  {/* Track Title & Artist */}
                  <div className="relative z-10 mb-2">
                    <div className="font-display font-black text-[11px] text-white leading-tight truncate drop-shadow-[0_1px_0_rgba(0,0,0,0.7)]">
                      You&apos;ve Got a Friend in Me
                    </div>
                    <div className="text-[9px] font-bold text-amber-200/95 truncate">
                      Randy Newman
                    </div>
                  </div>

                  {/* Seekable Progress Bar & Timestamp */}
                  <div className="relative z-10">
                    <div
                      onClick={handleSeek}
                      className="w-full h-2 bg-black/45 rounded-full border border-black/80 overflow-hidden cursor-pointer mb-1"
                      title="Seek track"
                    >
                      <div
                        className="h-full bg-[#FACC15] transition-all duration-150"
                        style={{ width: `${progressPercent}%` }}
                      />
                    </div>
                    <div className="flex items-center justify-between text-[9px] font-mono font-bold text-white/85">
                      <span>{formatTime(currentTime)}</span>
                      <span>{formatTime(duration)}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Controls Row (WOODY Nameplate + 2 Dots + Star Button) */}
              <div className="mt-2.5 flex items-center justify-between gap-1.5 px-0.5 relative z-10">
                {/* Left: WOODY Nameplate */}
                <div className="bg-[#FACC15] border-2 border-black rounded-lg px-2.5 py-0.5 shadow-[2px_2px_0px_#000]">
                  <span className="font-display font-black text-xs sm:text-sm tracking-wider text-[#DC2626] uppercase leading-none block">
                    WOODY
                  </span>
                </div>

                {/* Center: Red Dot (Mute) & Yellow Dot (Minimize) */}
                <div className="flex items-center gap-1.5">
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.15 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={toggleMute}
                    aria-label={isMuted ? "Unmute music" : "Mute music"}
                    title={isMuted ? "Unmute" : "Mute"}
                    className={`w-5 h-5 rounded-full border-2 border-black shadow-[1.5px_1.5px_0px_#000] flex items-center justify-center cursor-pointer transition-colors ${
                      isMuted ? "bg-slate-600 text-white" : "bg-[#EF4444] text-white"
                    }`}
                  >
                    {isMuted ? (
                      <VolumeX className="w-2.5 h-2.5 stroke-[3]" />
                    ) : (
                      <Volume2 className="w-2.5 h-2.5 stroke-[3]" />
                    )}
                  </motion.button>

                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.15 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={(e) => {
                      e.stopPropagation();
                      setIsMinimized(true);
                    }}
                    aria-label="Minimize player"
                    title="Minimize"
                    className="w-5 h-5 rounded-full bg-[#FACC15] border-2 border-black shadow-[1.5px_1.5px_0px_#000] flex items-center justify-center text-black cursor-pointer"
                  >
                    <Minus className="w-2.5 h-2.5 stroke-[3.5]" />
                  </motion.button>
                </div>

                {/* Right: Big Yellow Circle Star Button (Play / Pause) */}
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.92 }}
                  onClick={togglePlay}
                  aria-label={isPlaying ? "Pause music" : "Play music"}
                  title={isPlaying ? "Pause" : "Play"}
                  className="w-10 h-10 rounded-full bg-[#FACC15] border-[2.5px] border-black shadow-[2.5px_2.5px_0px_#000] flex items-center justify-center cursor-pointer relative group"
                >
                  <RedStarSvg className="w-6 h-6 transition-opacity group-hover:opacity-20" />
                  <span className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity text-black">
                    {isPlaying ? (
                      <Pause className="w-4 h-4 fill-black" />
                    ) : (
                      <Play className="w-4 h-4 fill-black ml-0.5" />
                    )}
                  </span>
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
