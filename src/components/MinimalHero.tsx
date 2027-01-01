"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Disc3, Download } from "lucide-react";
import { useDownloads } from "./DownloadProvider";
import { DownloadButton } from "./DownloadButton";
import { OdometerCount } from "./OdometerCount";

gsap.registerPlugin(ScrollTrigger);

type StageStyle = "Pillar" | "Sketch" | "Minimal";

const STAGE_LYRICS = [
  "Midnight static fades to gold",
  "Every bassline shakes the glass",
  "Hold the rhythm, stay in tune",
];

export function MinimalHero() {
  const { count, justIncremented, triggerDownload } = useDownloads();
  const sectionRef = useRef<HTMLElement>(null);
  const desktopStageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [lyricStyle, setLyricStyle] = useState<StageStyle>("Pillar");
  const [lyricIdx, setLyricIdx] = useState(0);

  // Cycle sample synced lyric line
  useEffect(() => {
    const id = window.setInterval(() => {
      setLyricIdx((prev) => (prev + 1) % STAGE_LYRICS.length);
    }, 2400);
    return () => window.clearInterval(id);
  }, []);

  // Subtle deep obsidian + ember live wallpaper drift inside the desktop frame
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let t = 0;
    const w = (canvas.width = 640);
    const h = (canvas.height = 360);

    const draw = () => {
      t += 0.012;
      ctx.fillStyle = "#07080a";
      ctx.fillRect(0, 0, w, h);

      // Slow obsidian & warm crimson/amber ambient light drift
      const g1 = ctx.createRadialGradient(
        w * (0.3 + Math.sin(t) * 0.08),
        h * (0.35 + Math.cos(t * 0.8) * 0.06),
        10,
        w * 0.35,
        h * 0.4,
        280
      );
      g1.addColorStop(0, "rgba(244, 63, 94, 0.22)");
      g1.addColorStop(1, "rgba(7, 8, 10, 0)");
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, w, h);

      const g2 = ctx.createRadialGradient(
        w * (0.72 + Math.cos(t * 0.9) * 0.07),
        h * (0.68 + Math.sin(t * 0.7) * 0.06),
        10,
        w * 0.72,
        h * 0.68,
        240
      );
      g2.addColorStop(0, "rgba(245, 158, 11, 0.14)");
      g2.addColorStop(1, "rgba(7, 8, 10, 0)");
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, w, h);

      rafId = window.requestAnimationFrame(draw);
    };

    rafId = window.requestAnimationFrame(draw);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  // GSAP ScrollTrigger scrub:1 smooth bidirectional handoff into #videos & #deck
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        desktopStageRef.current,
        { y: 0, scale: 1, opacity: 1 },
        {
          y: -36,
          scale: 0.96,
          opacity: 0.45,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "45% top",
            end: "bottom top",
            scrub: 1,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const currentLine = STAGE_LYRICS[lyricIdx];

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative flex min-h-screen flex-col justify-between bg-[#07080a] text-[#f8fafc]"
    >
      {/* Minimal Top Navbar */}
      <header className="mx-auto flex h-20 w-full max-w-6xl items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          className="flex items-center gap-2.5 text-sm font-semibold tracking-tight whitespace-nowrap text-[#f8fafc]"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/10 bg-[#0c0e13]">
            <span className="flex items-end gap-[2px]">
              <span className="h-2 w-[2px] rounded-full bg-[#f43f5e]" />
              <span className="h-3.5 w-[2px] rounded-full bg-white" />
              <span className="h-2.5 w-[2px] rounded-full bg-[#f43f5e]" />
            </span>
          </span>
          <span>Music Companion</span>
        </a>

        <nav className="hidden items-center gap-8 sm:flex">
          <a
            href="#specs"
            className="text-sm font-medium text-[#8b8f99] transition-colors hover:text-[#f8fafc]"
          >
            Lyrics
          </a>
          <a
            href="#videos"
            className="text-sm font-medium text-[#8b8f99] transition-colors hover:text-[#f8fafc]"
          >
            Videos
          </a>
          <a
            href="#deck"
            className="text-sm font-medium text-[#8b8f99] transition-colors hover:text-[#f8fafc]"
          >
            Features
          </a>
        </nav>

        <button
          type="button"
          onClick={triggerDownload}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-4 py-2 text-xs font-semibold text-[#f8fafc] transition-colors hover:border-[#f43f5e]/50 hover:bg-[#f43f5e]"
        >
          <Download className="h-3.5 w-3.5" />
          <span>Download</span>
        </button>
      </header>

      {/* Centered Hero Header + Living Windows Desktop Stage */}
      <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center px-4 pt-6 pb-16 sm:px-6 sm:pt-10 sm:pb-24">
        {/* Subtle Status Pill */}
        <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.09] bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-[#8b8f99]">
          <span className="relative flex h-2 w-2">
            <span className="emerald-pulse-ring absolute inset-0 rounded-full bg-[#22c55e]" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#22c55e]" />
          </span>
          <span>Windows 10 &amp; 11 · Free · ~8 MB</span>
        </div>

        {/* Short Punchy Editorial Headline */}
        <h1 className="font-editorial mt-6 text-center text-4xl font-medium tracking-[-0.04em] text-[#f8fafc] sm:text-6xl lg:text-[4.5rem] lg:leading-[1.04]">
          Your desktop,{" "}
          <span className="font-normal text-[#f43f5e] italic">
            alive with music.
          </span>
        </h1>

        {/* Single-Line Subtitle */}
        <p className="mt-4 max-w-xl text-center text-sm text-[#8b8f99] sm:text-base">
          Synced 3D lyrics, live wallpapers, and studio audio—right on Windows.
        </p>

        {/* Primary CTA Row + Live Download Counter */}
        <div className="mt-8 flex flex-col items-center gap-3.5 sm:flex-row sm:gap-5">
          <DownloadButton variant="primary" />

          <div className="flex items-center gap-2 text-xs text-[#8b8f99] sm:text-sm">
            <span className="h-2 w-2 rounded-full bg-[#22c55e]" />
            <OdometerCount value={count} className="font-medium text-[#f8fafc]" />
            <span>+ downloads</span>
            {justIncremented && (
              <span className="font-mono-num font-bold text-[#22c55e]">+1</span>
            )}
          </div>
        </div>

        {/* Living Windows Desktop Stage (16:9, max-w-920px) */}
        <div
          ref={desktopStageRef}
          className="mt-12 w-full max-w-[920px] will-change-transform sm:mt-14"
        >
          <div className="relative aspect-video w-full overflow-hidden rounded-[20px] border border-white/[0.1] bg-[#0c0e13] shadow-[0_32px_90px_-20px_rgba(0,0,0,0.9),inset_0_0_32px_rgba(244,63,94,0.18)]">
            {/* Ambient Live Wallpaper Canvas */}
            <canvas
              ref={canvasRef}
              className="pointer-events-none absolute inset-0 h-full w-full object-cover"
            />

            {/* Top-Center Mini Dynamic Island Pill */}
            <div className="relative z-20 flex justify-center pt-4 sm:pt-5">
              <div className="flex items-center gap-3 rounded-full border border-white/15 bg-[#07080a]/85 px-3.5 py-1.5 backdrop-blur-md">
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-[#f43f5e] to-[#9f1239]">
                  <Disc3 className="h-3.5 w-3.5 animate-spin text-white [animation-duration:6s]" />
                </div>
                <span className="text-[11px] font-medium text-[#f8fafc] sm:text-xs">
                  Obsidian Horizon
                </span>
                <div className="flex h-3 items-end gap-[2px]" aria-hidden="true">
                  <span className="preloader-bar h-2 w-[2px] rounded-full bg-[#f43f5e]" />
                  <span className="preloader-bar preloader-bar-2 h-3 w-[2px] rounded-full bg-[#f43f5e]" />
                  <span className="preloader-bar preloader-bar-3 h-1.5 w-[2px] rounded-full bg-[#f43f5e]" />
                  <span className="preloader-bar h-2.5 w-[2px] rounded-full bg-[#f43f5e]" />
                </div>
              </div>
            </div>

            {/* Center Live Synced Lyrics Preview */}
            <div className="relative z-10 flex h-[calc(100%-108px)] flex-col items-center justify-center px-6 text-center">
              {lyricStyle === "Pillar" && (
                <div className="flex flex-col items-center gap-2 [transform:perspective(500px)_rotateX(12deg)]">
                  <span className="text-xs font-medium text-white/35 sm:text-sm">
                    {STAGE_LYRICS[(lyricIdx + 2) % STAGE_LYRICS.length]}
                  </span>
                  <span className="rounded-xl border border-[#f43f5e]/45 bg-[#f43f5e]/15 px-5 py-2.5 text-lg font-bold tracking-tight text-white shadow-[0_0_28px_rgba(244,63,94,0.35)] sm:text-3xl">
                    {currentLine}
                  </span>
                </div>
              )}

              {lyricStyle === "Sketch" && (
                <p
                  className="text-xl font-black tracking-wide text-[#fbbf24] uppercase italic sm:text-4xl"
                  style={{
                    textShadow: "0 4px 20px rgba(245,158,11,0.35)",
                  }}
                >
                  {currentLine}
                </p>
              )}

              {lyricStyle === "Minimal" && (
                <p className="font-editorial text-2xl font-normal tracking-[-0.02em] text-[#f8fafc] italic sm:text-4xl">
                  “{currentLine}”
                </p>
              )}
            </div>

            {/* Bottom-Left Clickable Style Pills + Windows Translucent Taskbar */}
            <div className="absolute inset-x-0 bottom-0 z-20 flex items-center justify-between border-t border-white/[0.08] bg-[#07080a]/65 px-4 py-2.5 backdrop-blur-xl sm:px-5">
              <div className="flex items-center gap-1.5">
                {(["Pillar", "Sketch", "Minimal"] as StageStyle[]).map(
                  (style) => (
                    <button
                      key={style}
                      type="button"
                      onClick={() => setLyricStyle(style)}
                      className={`cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors ${
                        lyricStyle === style
                          ? "bg-[#f43f5e] text-white"
                          : "bg-white/[0.06] text-[#8b8f99] hover:text-white"
                      }`}
                    >
                      {style}
                    </button>
                  )
                )}
              </div>

              {/* Minimal Windows Taskbar Icons */}
              <div className="hidden items-center gap-2 sm:flex">
                <span className="h-3.5 w-3.5 rounded-[3px] bg-[#f43f5e]" />
                <span className="h-3.5 w-3.5 rounded-[3px] bg-white/15" />
                <span className="h-3.5 w-3.5 rounded-[3px] bg-white/15" />
                <span className="h-3.5 w-3.5 rounded-[3px] bg-white/15" />
              </div>

              <span className="font-mono-num text-[11px] text-[#8b8f99]">
                09:41
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
