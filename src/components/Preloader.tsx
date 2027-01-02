"use client";

import React, { useEffect, useState } from "react";
import { useSmoothScroll } from "./SmoothScrollProvider";

const LYRIC_LINES = [
  "FEEL THE RHYTHM",
  "WATCH EVERY WORD",
  "ALIVE ON DESKTOP",
];

export function Preloader() {
  const { markPreloaderDone } = useSmoothScroll();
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
      const t1 = window.setTimeout(() => {
        setExiting(true);
        markPreloaderDone();
      }, 80);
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
    const duration = 1550;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        window.setTimeout(() => {
          setExiting(true);
          document.body.style.overflow = prevOverflow;
          markPreloaderDone();
          window.setTimeout(() => {
            setMounted(false);
          }, 520);
        }, 160);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(rafId);
      document.body.style.overflow = prevOverflow;
    };
  }, [markPreloaderDone]);

  if (!mounted) return null;

  const activeLine =
    progress <= 35
      ? LYRIC_LINES[0]
      : progress <= 70
      ? LYRIC_LINES[1]
      : LYRIC_LINES[2];

  return (
    <div
      aria-label="Loading Kinetics"
      className="swiss-border fixed inset-0 z-[9999] flex flex-col items-center justify-center border-b bg-[var(--bg-page)] px-6 text-[var(--text-primary)] will-change-[transform,opacity]"
      style={{
        opacity: exiting ? 0 : 1,
        transform: exiting
          ? "translate3d(0, -100%, 0)"
          : "translate3d(0, 0, 0)",
        transition:
          "transform 520ms cubic-bezier(0.22, 1, 0.36, 1), opacity 380ms ease",
      }}
    >
      <div className="flex flex-col items-center justify-center gap-4 text-center">
        <span className="micro-label tracking-[0.14em] text-[var(--text-secondary)]">
          KINETICS
        </span>
        <span className="micro-label border border-[#111111] bg-[#D4FF3E] px-2.5 py-1 text-[#111111]">
          {activeLine}
        </span>

        <div
          className="font-mono-num font-bold tracking-tight"
          style={{ fontSize: "clamp(32px, 5vw, 56px)", lineHeight: 1 }}
        >
          {progress}%
        </div>

        {/* Crisp 4px #D4FF3E Acid-Lime Progress Bar */}
        <div className="swiss-border h-[4px] w-[200px] border bg-[var(--bg-raised)]">
          <div
            className="h-full w-full origin-left bg-[#D4FF3E] will-change-transform"
            style={{ transform: `scaleX(${progress / 100})` }}
          />
        </div>
      </div>
    </div>
  );
}
