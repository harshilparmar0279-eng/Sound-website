"use client";

import React, { useEffect, useState } from "react";

const LYRIC_PHRASES = [
  "Feel the rhythm",
  "Watch every word",
  "Alive on your desktop",
];

export function Preloader() {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);
  const [mounted, setMounted] = useState(true);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    if (prefersReduced) {
      setProgress(100);
      const t1 = window.setTimeout(() => setExiting(true), 80);
      const t2 = window.setTimeout(() => {
        document.body.style.overflow = prevOverflow;
        setMounted(false);
      }, 360);
      return () => {
        window.clearTimeout(t1);
        window.clearTimeout(t2);
        document.body.style.overflow = prevOverflow;
      };
    }

    let rafId = 0;
    const duration = 1750; // ~1.75s snappy eased tick
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      // Smooth easeOutCubic
      const eased = 1 - Math.pow(1 - t, 3);
      const pct = Math.round(eased * 100);
      setProgress(pct);

      if (t < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        window.setTimeout(() => {
          setExiting(true);
          window.setTimeout(() => {
            document.body.style.overflow = prevOverflow;
            setMounted(false);
          }, 560);
        }, 180);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  if (!mounted) return null;

  const activeLyric =
    progress <= 35
      ? LYRIC_PHRASES[0]
      : progress <= 70
      ? LYRIC_PHRASES[1]
      : LYRIC_PHRASES[2];

  return (
    <div
      aria-label="Loading Music Companion"
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#07080a] px-6 text-[#f8fafc] will-change-[transform,opacity]"
      style={{
        opacity: exiting ? 0 : 1,
        transform: exiting
          ? "translate3d(0, -24px, 0)"
          : "translate3d(0, 0, 0)",
        transition:
          "opacity 550ms cubic-bezier(0.22, 1, 0.36, 1), transform 550ms cubic-bezier(0.22, 1, 0.36, 1)",
      }}
    >
      <div className="flex flex-col items-center justify-center gap-[18px]">
        {/* Synced Lyric Line + 3-bar Audio Wave */}
        <div className="flex items-center gap-3">
          <div className="flex h-3.5 items-end gap-[2.5px]" aria-hidden="true">
            <span className="preloader-bar h-2 w-[2.5px] rounded-full bg-[#f43f5e]" />
            <span className="preloader-bar preloader-bar-2 h-3.5 w-[2.5px] rounded-full bg-[#f43f5e]" />
            <span className="preloader-bar preloader-bar-3 h-2.5 w-[2.5px] rounded-full bg-[#f43f5e]" />
          </div>
          <p className="font-editorial text-xl font-normal tracking-[-0.02em] text-[#f8fafc] italic sm:text-2xl">
            {activeLyric}
          </p>
        </div>

        {/* 0% -> 100% Progress Counter */}
        <div
          className="font-mono-num font-medium text-[#f8fafc]"
          style={{ fontSize: "clamp(28px, 4vw, 44px)", lineHeight: 1 }}
        >
          {progress}%
        </div>

        {/* Hairline 180px x 2px Progress Bar */}
        <div className="h-[2px] w-[180px] overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full w-full origin-left bg-gradient-to-r from-[#f43f5e] to-white will-change-transform"
            style={{
              transform: `scaleX(${progress / 100})`,
            }}
          />
        </div>
      </div>
    </div>
  );
}
