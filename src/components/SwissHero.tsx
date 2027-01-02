"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useDownloads } from "./DownloadProvider";
import { ScrollSplitText } from "./ScrollSplitText";
import { useSmoothScroll } from "./SmoothScrollProvider";

const LYRIC_MODES = [
  "Sketch",
  "Fly-Through",
  "Bloom",
  "Big Words",
  "Stars",
  "Code",
] as const;
type LyricMode = (typeof LYRIC_MODES)[number];

const LYRIC_VIDEO_MAP: Record<LyricMode, string> = {
  Sketch: "/videos/lyrics/sketch.mp4",
  "Fly-Through": "/videos/lyrics/flythrough.mp4",
  Bloom: "/videos/lyrics/bloom.mp4",
  "Big Words": "/videos/lyrics/big-words.mp4",
  Stars: "/videos/lyrics/stars.mp4",
  Code: "/videos/lyrics/code.mp4",
};

const LYRIC_DESCRIPTIONS: Record<LyricMode, string> = {
  Sketch: "Hand-drawn marker strokes with 12 FPS boil.",
  "Fly-Through": "3D kinetic depth tunnel synced to every beat.",
  Bloom: "Soft radiant light-bloom lyric glow.",
  "Big Words": "High-impact condensed punch typography.",
  Stars: "Drifting starfield canvas with crisp lyrics.",
  Code: "Syntax-highlighted terminal lyric view.",
};

const HERO_LINES = [
  "FEEL THE RHYTHM NOW",
  "NEON STATIC ON GLASS",
  "HOLD THE MELODY",
];

const BIG_WORDS = ["RHYTHM.", "STATIC.", "MELODY."];

export function SwissHero() {
  const { triggerDownload } = useDownloads();
  const { scrollTo } = useSmoothScroll();
  const [mode, setMode] = useState<LyricMode>("Sketch");
  const [beat, setBeat] = useState(0);

  const heroSubRef = useRef<HTMLDivElement>(null);
  const topSplitRef = useRef<HTMLDivElement>(null);
  const stageSectionRef = useRef<HTMLDivElement>(null);
  const lyricSubRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const desktopPinTriggerRef = useRef<ScrollTrigger | null>(null);
  const chapterProgressRef = useRef(0);
  const isDesktopPinnedRef = useRef(false);

  const videoSrc = LYRIC_VIDEO_MAP[mode];

  useEffect(() => {
    const id = window.setInterval(() => {
      setBeat((prev) => (prev + 1) % HERO_LINES.length);
    }, 1800);
    return () => window.clearInterval(id);
  }, []);

  // Bidirectional Hero parallax + Desktop pinned scroll-synchronized Lyric Video Stage
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    mm.add(
      {
        desktop: "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        mobile: "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
        reduced: "(prefers-reduced-motion: reduce)",
      },
      (context) => {
        const { desktop, mobile, reduced } = context.conditions as {
          desktop: boolean;
          mobile: boolean;
          reduced: boolean;
        };

        if (reduced) {
          isDesktopPinnedRef.current = false;
          if (frameRef.current) {
            gsap.set(frameRef.current, {
              scale: 1,
              clipPath: "inset(0% 0% 0% 0%)",
            });
          }
          return;
        }

        // Subtle Hero top-row parallax & fade on scroll down (reverses on scroll up)
        if (topSplitRef.current) {
          gsap.fromTo(
            topSplitRef.current,
            { scale: 1, y: 0, opacity: 1 },
            {
              scale: 0.96,
              y: -24,
              opacity: 0.25,
              ease: "none",
              scrollTrigger: {
                trigger: topSplitRef.current,
                start: "top top",
                end: "bottom top",
                scrub: 0.8,
              },
            }
          );
        }

        // Staggered bidirectional scroll scrub for lyric mode buttons & spec rows
        if (stageSectionRef.current) {
          const modeBtns =
            stageSectionRef.current.querySelectorAll<HTMLElement>(
              ".lyric-mode-btn"
            );
          if (modeBtns.length > 0) {
            gsap.fromTo(
              modeBtns,
              { opacity: 0, y: 20, scale: 0.92 },
              {
                opacity: 1,
                y: 0,
                scale: 1,
                stagger: 0.05,
                ease: "none",
                scrollTrigger: {
                  trigger: stageSectionRef.current,
                  start: "top 92%",
                  end: "top 58%",
                  scrub: 0.8,
                  fastScrollEnd: false,
                },
              }
            );
          }

          const detailRows =
            stageSectionRef.current.querySelectorAll<HTMLElement>(
              ".lyric-detail-row"
            );
          if (detailRows.length > 0) {
            gsap.fromTo(
              detailRows,
              { opacity: 0, y: 18, scale: 0.96 },
              {
                opacity: 1,
                y: 0,
                scale: 1,
                stagger: 0.06,
                ease: "none",
                scrollTrigger: {
                  trigger: stageSectionRef.current,
                  start: "top 86%",
                  end: "top 52%",
                  scrub: 0.8,
                  fastScrollEnd: false,
                },
              }
            );
          }
        }

        // Bidirectional video unmask, opacity & scale on enter (reverses on scroll up)
        if (frameRef.current) {
          gsap.fromTo(
            frameRef.current,
            { opacity: 0, scale: 0.88, clipPath: "inset(10% 6% 10% 6%)" },
            {
              opacity: 1,
              scale: 1,
              clipPath: "inset(0% 0% 0% 0%)",
              ease: "none",
              scrollTrigger: {
                trigger: stageSectionRef.current,
                start: "top 90%",
                end: "top 40%",
                scrub: 0.9,
                fastScrollEnd: false,
              },
            }
          );
        }

        if (desktop && stageSectionRef.current) {
          isDesktopPinnedRef.current = true;
          const st = ScrollTrigger.create({
            trigger: stageSectionRef.current,
            start: "top 8%",
            end: "+=1200",
            pin: true,
            scrub: 1,
            onUpdate: (self) => {
              const p = self.progress;
              const total = LYRIC_MODES.length;
              const scaled = Math.min(total - 0.0001, Math.max(0, p * total));
              const idx = Math.floor(scaled);
              chapterProgressRef.current = scaled - idx;
              const targetMode = LYRIC_MODES[idx];
              setMode((prev) => (prev === targetMode ? prev : targetMode));
            },
          });
          desktopPinTriggerRef.current = st;

          // Damped rAF lerp loop for stutter-free video.currentTime scrubbing on desktop
          let rafId = 0;
          const syncVideoFrame = () => {
            const v = videoRef.current;
            if (
              v &&
              isDesktopPinnedRef.current &&
              v.readyState >= 2 &&
              Number.isFinite(v.duration) &&
              v.duration > 0
            ) {
              if (!v.paused) v.pause();
              const targetTime = chapterProgressRef.current * v.duration;
              const diff = targetTime - v.currentTime;
              if (Math.abs(diff) > 0.025) {
                v.currentTime += diff * 0.22;
              }
            }
            rafId = window.requestAnimationFrame(syncVideoFrame);
          };
          rafId = window.requestAnimationFrame(syncVideoFrame);

          return () => {
            isDesktopPinnedRef.current = false;
            desktopPinTriggerRef.current = null;
            window.cancelAnimationFrame(rafId);
          };
        }

        if (mobile) {
          isDesktopPinnedRef.current = false;
        }
      }
    );

    return () => mm.revert();
  }, []);

  // Mobile / reduced-motion autoplay-in-view (onEnter play, onLeave pause)
  useEffect(() => {
    const v = videoRef.current;
    if (!v || !videoSrc || isDesktopPinnedRef.current) return;

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          void v.play().catch(() => {});
        } else {
          v.pause();
        }
      },
      { threshold: 0.15 }
    );

    obs.observe(v);
    return () => obs.disconnect();
  }, [videoSrc]);

  const handleSelectMode = (selected: LyricMode, idx: number) => {
    const st = desktopPinTriggerRef.current;
    if (st && isDesktopPinnedRef.current) {
      const targetScroll =
        st.start + ((idx + 0.15) / LYRIC_MODES.length) * (st.end - st.start);
      scrollTo(targetScroll);
    } else {
      setMode(selected);
    }
  };

  const line = HERO_LINES[beat];

  return (
    <section
      id="top"
      className="w-full bg-[var(--bg-page)] text-[var(--text-primary)]"
    >
      {/* Top 7fr / 5fr Split Hero Row */}
      <div
        ref={topSplitRef}
        className="swiss-border grid grid-cols-1 border-b will-change-transform lg:grid-cols-12"
      >
        <div className="swiss-border border-b p-6 sm:p-8 lg:col-span-7 lg:border-r lg:border-b-0 lg:p-10">
          <ScrollSplitText
            as="h1"
            mode="hero"
            lines={["FEEL EVERY LYRIC", "LIVE ON DESKTOP"]}
            subRef={heroSubRef}
            className="font-display text-5xl font-bold sm:text-7xl lg:text-[5.5rem]"
          />
        </div>

        <div
          ref={heroSubRef}
          className="flex flex-col justify-between gap-6 bg-[var(--bg-surface)] p-6 sm:p-8 lg:col-span-5 lg:p-10"
        >
          <p className="max-w-lg text-sm font-medium leading-relaxed text-[var(--text-secondary)] sm:text-base">
            22 synced lyric styles and 4K live wallpapers for Windows 10 and 11
          </p>

          <div className="flex w-full flex-col items-stretch gap-3">
            <button
              type="button"
              onClick={() => triggerDownload("hero")}
              className="w-full cursor-pointer border-2 border-[#111111] bg-[#D4FF3E] px-10 py-5 text-center text-sm font-extrabold tracking-[0.1em] text-[#111111] uppercase shadow-[6px_6px_0px_#111111] transition-[transform,background-color,color] duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#111111] hover:text-[#D4FF3E] sm:text-base"
            >
              DOWNLOAD FOR WINDOWS
            </button>
          </div>
        </div>
      </div>

      {/* 22 Synced Lyric Styles Showcase (Full-Width Swiss Split — Zero Side Gaps) */}
      <div
        id="videos"
        ref={stageSectionRef}
        className="swiss-border border-b bg-[var(--bg-stage)]"
      >
        <div className="grid grid-cols-1 bg-[var(--bg-surface)] lg:grid-cols-12">
          {/* Left Column: Title, Copy, Mode Pills & Active Chapter Indicator */}
          <div className="swiss-border flex flex-col justify-between gap-6 border-b p-6 sm:p-8 lg:col-span-4 lg:border-r lg:border-b-0 lg:p-10">
            <div>
              <ScrollSplitText
                as="h2"
                mode="scroll"
                lines={["22 SYNCED", "LYRIC STYLES"]}
                subRef={lyricSubRef}
                className="font-display text-3xl font-bold sm:text-5xl"
              />
              <div ref={lyricSubRef}>
                <p className="mt-3 text-xs font-medium leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                  Zero-drift SMTC sync with 3D shaders &amp; kinetic type. Scroll
                  or pick any style to preview.
                </p>

                {/* 6 Mode Switcher Pills */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {LYRIC_MODES.map((m, idx) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => handleSelectMode(m, idx)}
                      className={`lyric-mode-btn micro-label swiss-border cursor-pointer border px-3 py-1.5 transition-colors will-change-transform ${
                        mode === m
                          ? "bg-[#D4FF3E] text-[#111111]"
                          : "bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-raised)]"
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Middle Scroll-Animated Style Details & Specs */}
            <div className="flex flex-col gap-3">
              <div className="lyric-detail-row swiss-border border bg-[var(--bg-raised)] p-4 will-change-transform">
                <span className="micro-label text-[var(--text-secondary)]">
                  STYLE PREVIEW · {mode.toUpperCase()}
                </span>
                <p className="mt-1.5 text-xs font-medium leading-relaxed text-[var(--text-primary)] sm:text-sm">
                  {LYRIC_DESCRIPTIONS[mode]}
                </p>
              </div>

              <div className="lyric-detail-row swiss-border flex items-center justify-between border px-3.5 py-2.5 will-change-transform">
                <span className="micro-label text-[var(--text-secondary)]">
                  SMTC SYNC
                </span>
                <span className="font-mono-num text-[11px] font-bold">
                  SPOTIFY · YOUTUBE
                </span>
              </div>
              <div className="lyric-detail-row swiss-border flex items-center justify-between border px-3.5 py-2.5 will-change-transform">
                <span className="micro-label text-[var(--text-secondary)]">
                  BACKGROUNDS
                </span>
                <span className="font-mono-num text-[11px] font-bold">
                  LIVE · COVER · AURA
                </span>
              </div>
              <div className="lyric-detail-row swiss-border flex items-center justify-between border px-3.5 py-2.5 will-change-transform">
                <span className="micro-label text-[var(--text-secondary)]">
                  FRAME PACING
                </span>
                <span className="font-mono-num text-[11px] font-bold">
                  AUTO / 30 / 60 / 120 FPS
                </span>
              </div>
            </div>

            <div className="swiss-border flex items-center justify-between border-t pt-4">
              <span className="font-mono-num text-[11px] font-bold tracking-[0.08em] text-[var(--text-secondary)] uppercase">
                ACTIVE STYLE
              </span>
              <span className="border border-[#111111] bg-[#D4FF3E] px-2.5 py-1 font-mono-num text-[11px] font-bold text-[#111111] uppercase">
                {String(LYRIC_MODES.indexOf(mode) + 1).padStart(2, "0")} /{" "}
                {String(LYRIC_MODES.length).padStart(2, "0")} · {mode}
              </span>
            </div>
          </div>

          {/* Right Column: Full-Column 16:9 Live Lyric Display Stage */}
          <div className="flex items-center justify-center bg-[var(--bg-stage)] p-6 sm:p-8 lg:col-span-8 lg:p-10">
            <div
              ref={frameRef}
              className="swiss-border relative flex aspect-video w-full items-center justify-center overflow-hidden border bg-[#111111] text-center text-[#FFFFFF] will-change-transform"
            >
            {videoSrc ? (
              <video
                ref={videoRef}
                key={videoSrc}
                src={videoSrc}
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                disablePictureInPicture
                className="h-full w-full object-cover will-change-transform"
                style={{ transform: "translateZ(0)" }}
              />
            ) : mode === "Sketch" ? (
              <span className="font-display px-6 text-3xl font-bold text-[#D4FF3E] italic sm:text-5xl">
                {line}
              </span>
            ) : mode === "Bloom" ? (
              <div className="relative flex items-center justify-center px-6">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute h-20 w-64 rounded-full bg-[#D4FF3E]/25 blur-2xl"
                />
                <span className="relative font-display text-3xl font-bold text-[#FFFFFF] drop-shadow-[0_0_18px_rgba(212,255,62,0.55)] sm:text-5xl">
                  {line}
                </span>
              </div>
            ) : mode === "Big Words" ? (
              <span className="font-display px-6 text-5xl font-bold tracking-tight text-[#D4FF3E] sm:text-7xl">
                {BIG_WORDS[beat]}
              </span>
            ) : mode === "Stars" ? (
              <span className="font-display px-6 text-3xl font-bold tracking-wide text-[#FFFFFF] sm:text-5xl">
                ★ {line} ★
              </span>
            ) : (
              <code className="px-6 font-mono-num text-sm font-bold sm:text-lg">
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
      </div>

      {/* Thin Acid-Lime Divider Strip */}
      <div className="swiss-border flex items-center justify-between border-b bg-[#D4FF3E] px-6 py-2.5 text-[#111111] sm:px-8 lg:px-10">
        <span className="micro-label">SCROLL DOWN</span>
        <span className="font-mono-num text-sm font-bold">↓</span>
      </div>
    </section>
  );
}
