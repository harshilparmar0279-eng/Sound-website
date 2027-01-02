"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollSplitText } from "./ScrollSplitText";

/* =========================================================
   Box A: 4K Live Wallpapers (100% Video-Backed, Zero-Lag)
   ========================================================= */
function WallpapersBox() {
  const [source, setSource] = useState<"4K" | "SAVED ON PC">("4K");
  const containerRef = useRef<HTMLDivElement>(null);
  const liveVideoRef = useRef<HTMLVideoElement>(null);
  const savedVideoRef = useRef<HTMLVideoElement>(null);
  const isVisibleRef = useRef(false);
  const subRef = useRef<HTMLDivElement>(null);

  // Smooth zero-lag playback: only play the active video when scrolled into view
  useEffect(() => {
    const syncPlayback = () => {
      const liveV = liveVideoRef.current;
      const savedV = savedVideoRef.current;
      if (!isVisibleRef.current) {
        liveV?.pause();
        savedV?.pause();
        return;
      }
      if (source === "4K") {
        savedV?.pause();
        void liveV?.play().catch(() => {});
      } else {
        liveV?.pause();
        void savedV?.play().catch(() => {});
      }
    };

    const el = containerRef.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      ([entry]) => {
        isVisibleRef.current = entry.isIntersecting;
        syncPlayback();
      },
      { threshold: 0.15 }
    );

    obs.observe(el);
    syncPlayback();
    return () => obs.disconnect();
  }, [source]);

  return (
    <div className="swiss-box-inner grid grid-cols-1 lg:grid-cols-12">
      {/* Left Column: Title, Controls & Specs */}
      <div className="swiss-border flex flex-col justify-between gap-6 border-b p-6 sm:p-8 lg:col-span-4 lg:border-r lg:border-b-0 lg:p-10">
        <div>
          <ScrollSplitText
            as="h3"
            mode="scroll"
            lines={["4K LIVE", "WALLPAPERS"]}
            subRef={subRef}
            className="font-display text-3xl font-bold sm:text-4xl"
          />
          <div ref={subRef}>
            <p className="mt-2 text-xs font-medium leading-relaxed text-[var(--text-secondary)] sm:text-sm">
              4K live stream with instant local library and automatic game pause.
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {(["4K", "SAVED ON PC"] as const).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSource(s)}
                  className={`swiss-stagger-btn micro-label swiss-border cursor-pointer border px-3 py-1.5 transition-colors will-change-transform ${
                    source === s
                      ? "bg-[#111111] text-[#D4FF3E]"
                      : "bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-raised)]"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Middle Scroll-Animated Wallpaper Details & Specs */}
        <div className="flex flex-col gap-3">
          <div className="swiss-stagger-btn swiss-border border bg-[var(--bg-raised)] p-4 will-change-transform">
            <span className="micro-label text-[var(--text-secondary)]">
              SOURCE · {source}
            </span>
            <p className="mt-1.5 text-xs font-medium leading-relaxed text-[var(--text-primary)] sm:text-sm">
              {source === "4K"
                ? "Dual-source 4K stream rendered behind desktop icons with zero taskbar clutter."
                : "Instant offline playback from your saved local PC wallpaper library."}
            </p>
          </div>

          <div className="swiss-stagger-btn swiss-border flex items-center justify-between border px-3.5 py-2.5 will-change-transform">
            <span className="micro-label text-[var(--text-secondary)]">
              GAME MODE
            </span>
            <span className="font-mono-num text-[11px] font-bold">
              AUTO-PAUSE
            </span>
          </div>
          <div className="swiss-stagger-btn swiss-border flex items-center justify-between border px-3.5 py-2.5 will-change-transform">
            <span className="micro-label text-[var(--text-secondary)]">
              BACKGROUND
            </span>
            <span className="font-mono-num text-[11px] font-bold">
              BLACK · WHITE · LIVE
            </span>
          </div>
          <div className="swiss-stagger-btn swiss-border flex items-center justify-between border px-3.5 py-2.5 will-change-transform">
            <span className="micro-label text-[var(--text-secondary)]">
              ENGINE
            </span>
            <span className="font-mono-num text-[11px] font-bold">
              ~8 MB NATIVE RUST
            </span>
          </div>
        </div>

        <div className="swiss-border flex flex-wrap gap-2 border-t pt-4">
          <span className="border border-[#111111] bg-[#FFFFFF] px-2.5 py-1 font-mono-num text-[11px] font-bold text-[#111111]">
            {source === "4K" ? "3840×2160" : "LOCAL CACHE"}
          </span>
          <span className="border border-[#111111] bg-[#D4FF3E] px-2.5 py-1 font-mono-num text-[11px] font-bold text-[#111111]">
            {source === "4K" ? "LIVE STREAM" : "SAVED LIBRARY"}
          </span>
        </div>
      </div>

      {/* Right Column: Full-Width Video Stage (Zero Side Gaps) */}
      <div className="flex items-center justify-center bg-[var(--bg-stage)] p-6 sm:p-8 lg:col-span-8 lg:p-10">
        <div
          ref={containerRef}
          className={`swiss-video-frame swiss-border relative w-full overflow-hidden border bg-[#111111] will-change-transform ${
            source === "4K" ? "aspect-[1280/678]" : "aspect-[1644/642]"
          }`}
          style={{ contain: "layout paint" }}
        >
          <video
            ref={liveVideoRef}
            src="/videos/wallpapers/live.mp4"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            disablePictureInPicture
            className={`pointer-events-none absolute inset-0 h-full w-full object-cover transition-opacity duration-300 will-change-[transform,opacity] ${
              source === "4K" ? "opacity-100" : "opacity-0"
            }`}
            style={{ transform: "translateZ(0)" }}
          />
          <video
            ref={savedVideoRef}
            src="/videos/wallpapers/saved.mp4"
            muted
            loop
            playsInline
            preload="metadata"
            disablePictureInPicture
            className={`pointer-events-none absolute inset-0 h-full w-full object-cover transition-opacity duration-300 will-change-[transform,opacity] ${
              source === "SAVED ON PC" ? "opacity-100" : "opacity-0"
            }`}
            style={{ transform: "translateZ(0)" }}
          />
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   Box B: 5 Desktop Weather Effects (100% Video-Backed)
   ========================================================= */
const WEATHER_TYPES = [
  "Snow",
  "Rain",
  "Leaves",
  "Cherry Blossom",
  "Emojis",
] as const;
type WeatherType = (typeof WEATHER_TYPES)[number];

const WEATHER_VIDEO_MAP: Record<WeatherType, string> = {
  Snow: "/videos/weather/snow.mp4",
  Rain: "/videos/weather/rain.mp4",
  Leaves: "/videos/weather/leaves.mp4",
  "Cherry Blossom": "/videos/weather/cherry-blossom.mp4",
  Emojis: "/videos/weather/emoji.mp4",
};

function WeatherBox() {
  const [weather, setWeather] = useState<WeatherType>("Rain");
  const videoSrc = WEATHER_VIDEO_MAP[weather];
  const videoRef = useRef<HTMLVideoElement>(null);
  const subRef = useRef<HTMLDivElement>(null);

  // Smooth zero-lag playback: GPU layer + pause automatically when scrolled offscreen
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;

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

  return (
    <div className="swiss-box-inner flex h-full flex-col justify-between">
      <div className="flex flex-1 flex-col justify-between gap-6 p-6 sm:p-8 lg:p-10">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <ScrollSplitText
              as="h3"
              mode="scroll"
              lines={["WEATHER EFFECTS"]}
              subRef={subRef}
              className="font-display text-3xl font-bold sm:text-4xl"
            />
            <div ref={subRef}>
              <p className="mt-1.5 text-xs font-medium text-[var(--text-secondary)] sm:text-sm">
                Persistent effects across all desktop backgrounds
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {WEATHER_TYPES.map((w) => (
              <button
                key={w}
                type="button"
                onClick={() => setWeather(w)}
                className={`swiss-stagger-btn micro-label swiss-border cursor-pointer border px-3 py-1.5 text-[10px] will-change-transform ${
                  weather === w
                    ? "bg-[#111111] text-[#D4FF3E]"
                    : "bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-raised)]"
                }`}
              >
                {w}
              </button>
            ))}
          </div>
        </div>

        <div
          className="swiss-video-frame swiss-border relative aspect-[1560/168] w-full overflow-hidden border bg-[#111111] will-change-transform"
          style={{ contain: "layout paint" }}
        >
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
            className="h-full w-full object-contain will-change-transform"
            style={{ transform: "translateZ(0)" }}
          />
        </div>
      </div>

      <div className="swiss-lime-footer swiss-border origin-left border-t bg-[#D4FF3E] px-6 py-3 text-[#111111] will-change-transform sm:px-8 lg:px-10">
        <span className="micro-label">
          OVERLAY · {weather.toUpperCase()}
        </span>
      </div>
    </div>
  );
}

/* =========================================================
   Main Swiss Bento Grid (Wallpapers + All Weather + Customization)
   ========================================================= */
export function SwissBentoGrid() {
  const row1Ref = useRef<HTMLDivElement>(null);
  const row2Ref = useRef<HTMLDivElement>(null);
  const customSubRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    mm.add(
      {
        motion: "(prefers-reduced-motion: no-preference)",
        reduced: "(prefers-reduced-motion: reduce)",
      },
      (context) => {
        const { reduced } = context.conditions as {
          motion: boolean;
          reduced: boolean;
        };

        const rows = [row1Ref.current, row2Ref.current].filter(
          Boolean
        ) as HTMLDivElement[];

        if (reduced) {
          rows.forEach((row) => {
            gsap.set(row.querySelectorAll(".swiss-box-inner"), {
              opacity: 1,
              y: 0,
              scale: 1,
              clipPath: "inset(0% 0% 0% 0%)",
            });
            gsap.set(
              row.querySelectorAll(".swiss-stagger-btn, .swiss-video-frame"),
              { opacity: 1, y: 0, scale: 1, clipPath: "inset(0% 0% 0% 0%)" }
            );
            gsap.set(row.querySelectorAll(".swiss-lime-footer"), {
              scaleX: 1,
            });
          });
          return;
        }

        rows.forEach((row, rowIdx) => {
          const isBottomRow = rowIdx === rows.length - 1;
          const endPoint = isBottomRow ? "+=160" : "top 62%";

          if (!isBottomRow) {
            const inners = row.querySelectorAll<HTMLElement>(".swiss-box-inner");
            if (inners.length > 0) {
              gsap.fromTo(
                inners,
                {
                  opacity: 0,
                  y: 36,
                  scale: 0.97,
                  clipPath: "inset(10% 0% 0% 0%)",
                },
                {
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  clipPath: "inset(0% 0% 0% 0%)",
                  stagger: 0.08,
                  ease: "none",
                  scrollTrigger: {
                    trigger: row,
                    start: "top 94%",
                    end: endPoint,
                    scrub: 0.8,
                    fastScrollEnd: false,
                  },
                }
              );
            }
          }

          const btns = row.querySelectorAll<HTMLElement>(".swiss-stagger-btn");
          if (btns.length > 0) {
            gsap.fromTo(
              btns,
              { opacity: 0, y: 16, scale: 0.94 },
              {
                opacity: 1,
                y: 0,
                scale: 1,
                stagger: 0.04,
                ease: "none",
                scrollTrigger: {
                  trigger: row,
                  start: "top 94%",
                  end: endPoint,
                  scrub: 0.75,
                  fastScrollEnd: false,
                },
              }
            );
          }

          const videoFrames =
            row.querySelectorAll<HTMLElement>(".swiss-video-frame");
          videoFrames.forEach((vf) => {
            gsap.fromTo(
              vf,
              { opacity: 0, scale: 0.94, clipPath: "inset(8% 0% 8% 0%)" },
              {
                opacity: 1,
                scale: 1,
                clipPath: "inset(0% 0% 0% 0%)",
                ease: "none",
                scrollTrigger: {
                  trigger: vf,
                  start: "top 94%",
                  end: "top 62%",
                  scrub: 0.8,
                  fastScrollEnd: false,
                },
              }
            );
          });

          const limeFooters =
            row.querySelectorAll<HTMLElement>(".swiss-lime-footer");
          if (limeFooters.length > 0) {
            gsap.fromTo(
              limeFooters,
              { scaleX: 0 },
              {
                scaleX: 1,
                ease: "none",
                scrollTrigger: {
                  trigger: row,
                  start: "top 86%",
                  end: "top 58%",
                  scrub: 0.8,
                  fastScrollEnd: false,
                },
              }
            );
          }
        });
      }
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      id="features"
      className="w-full scroll-mt-16 bg-[var(--bg-surface)] text-[var(--text-primary)]"
    >
      {/* Row 1: 4K Live Wallpapers (Full-Width) + Weather Effects Stacked Below */}
      <div ref={row1Ref} className="swiss-border flex flex-col border-b">
        <div className="swiss-box swiss-border border-b">
          <WallpapersBox />
        </div>
        <div className="swiss-box">
          <WeatherBox />
        </div>
      </div>

      {/* Row 2: Full-Width Windows Customization Banner (#D4FF3E 10% Accent) */}
      <div id="specs" ref={row2Ref} className="scroll-mt-16">
        <div className="swiss-box swiss-border border-b bg-[#D4FF3E] text-[#111111]">
          <div className="swiss-box-inner flex flex-col justify-between gap-6 p-6 sm:p-8 lg:flex-row lg:items-center lg:p-10">
            <div>
              <ScrollSplitText
                as="h3"
                mode="scroll"
                end="+=160"
                lines={["WINDOWS CUSTOMIZATION"]}
                subRef={customSubRef}
                className="font-display text-2xl font-bold sm:text-3xl"
              />
              <div ref={customSubRef}>
                <p className="mt-1.5 text-xs font-medium text-[#111111] sm:text-sm">
                  Built natively in Rust for zero taskbar or GPU lag
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {[
                "TASKBAR LOOK",
                "CUSTOM CURSORS",
                "LOCK SCREEN",
                "16 WIDGETS",
                "~8 MB NATIVE RUST",
                "AUTO / 30 / 60 / 120 FPS",
              ].map((pill) => (
                <span
                  key={pill}
                  className="swiss-stagger-btn micro-label border border-[#111111] bg-[#FFFFFF] px-3 py-2 text-center text-[#111111] will-change-transform"
                >
                  {pill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
