"use client";

import React, { useEffect, useState } from "react";
import { useDownloads } from "./DownloadProvider";

const LYRIC_MODES = [
  "Pillar 3D",
  "Sketch",
  "Globe",
  "Fly-Through",
  "Terminal",
  "Stars",
] as const;
type LyricMode = (typeof LYRIC_MODES)[number];
type LyricBg = "Black" | "White" | "Live";

const HERO_LINES = [
  "FEEL THE RHYTHM NOW",
  "NEON STATIC ON GLASS",
  "HOLD THE MELODY",
];

export function SwissHero() {
  const { triggerDownload } = useDownloads();
  const [mode, setMode] = useState<LyricMode>("Fly-Through");
  const [bg, setBg] = useState<LyricBg>("Black");
  const [beat, setBeat] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setBeat((prev) => (prev + 1) % HERO_LINES.length);
    }, 1800);
    return () => window.clearInterval(id);
  }, []);

  const line = HERO_LINES[beat];

  const stageBg =
    bg === "White"
      ? "bg-[#FFFFFF] text-[#111111]"
      : bg === "Live"
      ? "bg-[#111111] text-[#D4FF3E]"
      : "bg-[#111111] text-[#FFFFFF]";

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

      {/* Replaced Big Screen Section with Provided 22 Synced Lyric Styles Showcase */}
      <div className="swiss-border border-b bg-[var(--bg-stage)] p-6 sm:p-8 lg:p-10">
        <div className="swiss-border mx-auto max-w-5xl border bg-[var(--bg-surface)] p-6 sm:p-8 lg:p-10">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h2 className="font-display text-3xl font-bold sm:text-4xl">
                22 SYNCED LYRIC STYLES
              </h2>
              <p className="mt-1.5 text-xs font-medium text-[var(--text-secondary)] sm:text-sm">
                Zero-drift SMTC sync with 3D shaders &amp; kinetic type
              </p>
            </div>

            <div className="swiss-border flex border">
              {(["Black", "White", "Live"] as LyricBg[]).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setBg(t)}
                  className={`micro-label cursor-pointer px-3 py-1.5 transition-colors ${
                    bg === t
                      ? "bg-[#111111] text-[#D4FF3E]"
                      : "bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-raised)]"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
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
          <div
            className={`swiss-border flex h-44 items-center justify-center border p-6 text-center transition-colors sm:h-52 ${stageBg}`}
          >
            {mode === "Terminal" ? (
              <span className="font-mono-num text-sm font-bold text-[#D4FF3E] sm:text-lg">
                &gt; {line.toLowerCase()}_
              </span>
            ) : mode === "Sketch" ? (
              <span className="font-display text-3xl font-bold italic sm:text-5xl">
                {line}
              </span>
            ) : mode === "Stars" ? (
              <span className="font-display text-3xl font-bold tracking-wide sm:text-5xl">
                ★ {line} ★
              </span>
            ) : (
              <span className="font-display text-3xl font-bold sm:text-5xl">
                {line}
              </span>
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
