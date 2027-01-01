"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Disc3 } from "lucide-react";
import { useDownloads } from "./DownloadProvider";
import { OdometerCount } from "./OdometerCount";

gsap.registerPlugin(ScrollTrigger);

type StageMode = "PILLAR" | "SKETCH" | "GLOBE";

const HERO_LINES = [
  "MIDNIGHT STATIC FADES TO GOLD",
  "EVERY BASSLINE SHAKES THE GLASS",
  "HOLD THE RHYTHM, STAY IN TUNE",
];

export function SwissHero() {
  const { count, justIncremented, triggerDownload } = useDownloads();
  const stageRef = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<StageMode>("PILLAR");
  const [lineIdx, setLineIdx] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setLineIdx((prev) => (prev + 1) % HERO_LINES.length);
    }, 2200);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        stageRef.current,
        { y: 0, scale: 1 },
        {
          y: -18,
          scale: 0.985,
          ease: "none",
          scrollTrigger: {
            trigger: stageRef.current,
            start: "top 30%",
            end: "bottom top",
            scrub: 1,
          },
        }
      );
    }, stageRef);

    return () => ctx.revert();
  }, []);

  const activeLine = HERO_LINES[lineIdx];

  return (
    <section id="top" className="w-full bg-[#FFFFFF] text-[#111111]">
      {/* Top 7fr / 5fr Split Hero Row */}
      <div className="grid grid-cols-1 border-b border-[#111111] lg:grid-cols-12">
        {/* Left: Giant Condensed Headline */}
        <div className="border-b border-[#111111] p-6 sm:p-10 lg:col-span-7 lg:border-r lg:border-b-0 lg:p-12">
          <h1 className="font-display text-5xl font-bold text-[#111111] sm:text-7xl lg:text-[5.5rem]">
            FEEL EVERY LYRIC.
            <br />
            LIVE ON DESKTOP.
          </h1>
        </div>

        {/* Right: Minimal 1-Line Descriptor + Solid CTA + Live Counter */}
        <div className="flex flex-col justify-between gap-6 bg-[#FFFFFF] p-6 sm:p-10 lg:col-span-5 lg:p-12">
          <p className="max-w-md text-sm font-medium leading-relaxed text-[#666666] sm:text-base">
            22 synced lyric styles, 4K live wallpapers &amp; studio EQ for
            Windows 10/11.
          </p>

          <div className="flex flex-col items-start gap-3">
            <button
              type="button"
              onClick={triggerDownload}
              className="w-full cursor-pointer border border-[#111111] bg-[#111111] px-6 py-4 text-center text-xs font-bold tracking-[0.08em] text-[#FFFFFF] uppercase transition-colors duration-150 hover:bg-[#D4FF3E] hover:text-[#111111] sm:w-auto"
            >
              DOWNLOAD FOR WINDOWS
            </button>

            <div className="inline-flex items-center gap-2 border border-[#111111] bg-[#F4F4F2] px-3 py-1.5 font-mono-num text-xs font-bold text-[#111111]">
              <span className="h-2 w-2 bg-[#22c55e]" />
              <OdometerCount value={count} />
              <span>+ DOWNLOADS</span>
              {justIncremented && (
                <span className="bg-[#D4FF3E] px-1 text-[10px]">+1</span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Hero Visual Banner Box (16:9 Living Windows Desktop Stage over #BEE3FF Sky Backdrop) */}
      <div className="border-b border-[#111111] bg-[#BEE3FF] p-4 sm:p-8 lg:p-10">
        <div
          ref={stageRef}
          className="mx-auto aspect-video w-full max-w-5xl border border-[#111111] bg-[#111111] text-[#FFFFFF] will-change-transform"
          style={{
            boxShadow: "inset 0 0 0 2px rgba(212, 255, 62, 0.35)",
          }}
        >
          <div className="relative flex h-full w-full flex-col justify-between p-4 sm:p-6">
            {/* Top-Center Mini Dynamic Island Pill */}
            <div className="flex justify-center">
              <div className="flex items-center gap-3 border border-white/25 bg-[#111111] px-3.5 py-1.5">
                <Disc3 className="h-4 w-4 animate-spin text-[#D4FF3E] [animation-duration:6s]" />
                <span className="font-mono-num text-[11px] font-medium text-white">
                  OBSIDIAN HORIZON
                </span>
                <span className="h-2 w-2 bg-[#22c55e]" />
              </div>
            </div>

            {/* Center Real-Time Synced Lyrics Preview */}
            <div className="flex flex-1 flex-col items-center justify-center px-4 text-center">
              {mode === "PILLAR" && (
                <div className="flex flex-col items-center gap-2">
                  <span className="font-mono-num text-[11px] text-zinc-400 sm:text-xs">
                    {HERO_LINES[(lineIdx + 2) % HERO_LINES.length]}
                  </span>
                  <span className="border border-[#D4FF3E] bg-[#D4FF3E] px-4 py-2 font-display text-2xl font-bold text-[#111111] sm:text-5xl">
                    {activeLine}
                  </span>
                </div>
              )}

              {mode === "SKETCH" && (
                <p
                  className="font-display text-3xl font-bold tracking-tight text-[#D4FF3E] italic sm:text-6xl"
                  style={{ WebkitTextStroke: "1px #111111" }}
                >
                  {activeLine}
                </p>
              )}

              {mode === "GLOBE" && (
                <div className="border border-dashed border-[#D4FF3E] px-6 py-4">
                  <p className="font-display text-2xl font-bold text-white sm:text-5xl">
                    {activeLine}
                  </p>
                </div>
              )}
            </div>

            {/* Bottom Windows Taskbar + Style Switcher */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/20 pt-3">
              <div className="flex items-center gap-1.5">
                {(["PILLAR", "SKETCH", "GLOBE"] as StageMode[]).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setMode(m)}
                    className={`micro-label cursor-pointer border px-2.5 py-1 transition-colors ${
                      mode === m
                        ? "border-[#D4FF3E] bg-[#D4FF3E] text-[#111111]"
                        : "border-white/25 bg-transparent text-white hover:border-[#D4FF3E]"
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>

              <div className="hidden items-center gap-2 sm:flex">
                <span className="h-3.5 w-3.5 bg-[#D4FF3E]" />
                <span className="h-3.5 w-3.5 border border-white/30 bg-white/10" />
                <span className="h-3.5 w-3.5 border border-white/30 bg-white/10" />
                <span className="h-3.5 w-3.5 border border-white/30 bg-white/10" />
              </div>

              <span className="hidden font-mono-num text-[11px] text-zinc-400 sm:inline">
                WINDOWS DESKTOP STAGE
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Thin Acid-Lime Divider Strip */}
      <div className="flex items-center justify-between border-b border-[#111111] bg-[#D4FF3E] px-4 py-2 text-[#111111] sm:px-6">
        <span className="micro-label">SCROLL DOWN</span>
        <span className="font-mono-num text-sm font-bold">↓</span>
      </div>
    </section>
  );
}
