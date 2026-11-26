"use client";

import { useEffect, useRef, useState } from "react";

interface UseAutoSlideshowOptions {
  itemCount: number;
  enabled?: boolean;
  isPaused?: boolean;
  intervalMs?: number;
}

/**
 * Drives an automated photo slideshow that pauses on hover, when externally paused
 * (e.g. an open modal), or while scrolled out of the viewport.
 */
export function useAutoSlideshow({
  itemCount,
  enabled = true,
  isPaused = false,
  intervalMs = 3800,
}: UseAutoSlideshowOptions) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isHovered, setIsHovered] = useState(false);
  const [isInView, setIsInView] = useState(true);

  const hasMultiple = itemCount > 1;
  const safeIndex = index < itemCount ? index : 0;

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]) setIsInView(entries[0].isIntersecting);
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!enabled || !hasMultiple || isPaused || isHovered || !isInView) return;

    const timer = window.setInterval(() => {
      setDirection(1);
      setIndex((prev) => (prev + 1) % itemCount);
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [enabled, hasMultiple, isPaused, isHovered, isInView, itemCount, intervalMs]);

  const step = (delta: number) => {
    if (!hasMultiple) return;
    setDirection(delta);
    setIndex((prev) => (prev + delta + itemCount) % itemCount);
  };

  return {
    containerRef,
    index: safeIndex,
    direction,
    hasMultiple,
    step,
    hoverHandlers: {
      onMouseEnter: () => setIsHovered(true),
      onMouseLeave: () => setIsHovered(false),
    },
  };
}
