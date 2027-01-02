"use client";

import React, { useEffect, useState } from "react";
import { useDownloads } from "./DownloadProvider";

const LYRIC_MODES = [
  "Sketch",
  "Fly-Through",
  "Bloom",
  "Big Words",
  "Stars",
  "Code",
] as const;
type LyricMode = (typeof LYRIC_MODES)[number];

const HERO_LINES = [
  "FEEL THE RHYTHM NOW",
  "NEON STATIC ON GLASS",
  "HOLD THE MELODY",
];

const BIG_WORDS = ["RHYTHM.", "STATIC.", "MELODY."];

export function SwissHero() {
  const { triggerDownload } = useDownloads();
  const [mode, setMode] = useState<LyricMode>("Fly-Through");
  const [beat, setBeat] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setBeat((prev) => (prev + 1) % HERO_LINES.length);
    }, 1800);
    return () => window.clearInterval(id);
  }, []);

  const line = HERO_LINES[beat];
  const prevLine = HERO_LINES[(beat + HERO_LINES.length - 1) % HERO_LINES.length];

  return (
    <section
      id="top"
      className="w-full bg-[var(--bg-page)] text-[var(--text-primary)]"
    >
      {/* Top 7fr / 5fr Split Hero Row */}
      <div className="swiss-border grid grid-cols-1 border-b lg:grid-cols-12">
        <div className="swiss-border border-b p-6 sm:p-8 lg:col-span-7 lg:border-r lg:border-b-0 lg:p-10">
          <h1 className="font-display text-5xl font-bold sm:text-7xl lg:text-[5.5rem]">
            FEEL EVERY LYRIC
            <br />
            LIVE ON DESKTOP
          </h1>
        </div>

        <div className="flex flex-col justify-between gap-6 bg-[var(--bg-surface)] p-6 sm:p-8 lg:col-span-5 lg:p-10">
          <p className="max-w-lg text-sm font-medium leading-relaxed text-[var(--text-secondary)] sm:text-base">
            22 synced lyric styles and 4K live wallpapers for Windows 10 and 11
          </p>

          <div className="flex flex-col items-start gap-3">
            <button
              type="button"
              onClick={triggerDownload}
              className="swiss-border w-full cursor-pointer border bg-[var(--cta-bg)] px-6 py-4 text-center text-xs font-bold tracking-[0.08em] text-[var(--cta-text)] uppercase transition-colors duration-150 hover:bg-[#D4FF3E] hover:text-[#111111] sm:w-auto"
            >
              DOWNLOAD FOR WINDOWS
            </button>
          </div>
        </div>
      </div>

      {/* 22 Synced Lyric Styles Showcase */}
      <div className="swiss-border border-b bg-[var(--bg-stage)] p-6 sm:p-8 lg:p-10">
        <div className="swiss-border mx-auto max-w-5xl border bg-[var(--bg-surface)] p-6 sm:p-8 lg:p-10">
          <div>
            <h2 className="font-display text-3xl font-bold sm:text-4xl">
              22 SYNCED LYRIC STYLES
            </h2>
            <p className="mt-1.5 text-xs font-medium text-[var(--text-secondary)] sm:text-sm">
              Zero-drift SMTC sync with 3D shaders &amp; kinetic type
            </p>
          </div>

          {/* 6 Mode Switcher Pills */}
          <div className="my-5 flex flex-wrap gap-2">
            {LYRIC_MODES.map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMode(m)}
                className={`micro-label swiss-border cursor-pointer border px-3 py-1.5 transition-colors ${
                  mode === m
                    ? "bg-[#D4FF3E] text-[#111111]"
                    : "bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-raised)]"
                }`}
              >
                {m}
              </button>
            ))}
          </div>

          {/* Live Lyric Display Stage */}
          <div className="swiss-border relative flex h-44 items-center justify-center overflow-hidden border bg-[#111111] p-6 text-center text-[#FFFFFF] sm:h-52">
            {mode === "Sketch" && (
              <span className="font-display text-3xl font-bold text-[#D4FF3E] italic sm:text-5xl">
                {line}
              </span>
            )}

            {mode === "Fly-Through" && (
              <div className="flex flex-col items-center gap-2">
                <span className="font-mono-num text-xs text-zinc-400">
                  {prevLine}
                </span>
                <span className="font-display text-3xl font-bold text-[#FFFFFF] sm:text-5xl">
                  {line}
                </span>
              </div>
            )}

            {mode === "Bloom" && (
              <div className="relative flex items-center justify-center">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute h-20 w-64 rounded-full bg-[#D4FF3E]/25 blur-2xl"
                />
                <span className="relative font-display text-3xl font-bold text-[#FFFFFF] drop-shadow-[0_0_18px_rgba(212,255,62,0.55)] sm:text-5xl">
                  {line}
                </span>
              </div>
            )}

            {mode === "Big Words" && (
              <span className="font-display text-5xl font-bold tracking-tight text-[#D4FF3E] sm:text-7xl">
                {BIG_WORDS[beat]}
              </span>
            )}

            {mode === "Stars" && (
              <span className="font-display text-3xl font-bold tracking-wide text-[#FFFFFF] sm:text-5xl">
                ★ {line} ★
              </span>
            )}

            {mode === "Code" && (
              <code className="font-mono-num text-sm font-bold sm:text-lg">
                <span className="text-[#BEE3FF]">sing</span>
                <span className="text-zinc-400">(</span>
                <span className="text-[#D4FF3E]">
                  &quot;{line.toLowerCase()}&quot;
                </span>
                <span className="text-zinc-400">);</span>
              </code>
            )}
          </div>
        </div>
      </div>

      {/* Thin Acid-Lime Divider Strip */}
      <div className="swiss-border flex items-center justify-between border-b bg-[#D4FF3E] px-6 py-2.5 text-[#111111] sm:px-8 lg:px-10">
        <span className="micro-label">SCROLL DOWN</span>
        <span className="font-mono-num text-sm font-bold">↓</span>
      </div>
    </section>
  );
}
