"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Maximize2, Volume2, VolumeX, X, Film } from "lucide-react";
import { LYRIC_VIDEO_REELS, LyricVideoReel } from "@/config/lyricVideos";
import { useSiteTheme } from "./ThemeProvider";

gsap.registerPlugin(ScrollTrigger);

const IS_DEV = process.env.NODE_ENV === "development";

function ReelFallbackSimulation({ reel }: { reel: LyricVideoReel }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [beat, setBeat] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setBeat((prev) => (prev + 1) % 4);
    }, 1400);
    return () => window.clearInterval(id);
  }, []);

  // Canvas animation for bloom / weather / flythrough / globe
  useEffect(() => {
    if (reel.id === "pillar" || reel.id === "sketch") return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let t = 0;
    const w = (canvas.width = 720);
    const h = (canvas.height = 405);

    const particles = Array.from({ length: 28 }, (_, i) => ({
      x: ((i * 61) % w) + 10,
      y: ((i * 43) % h) - 20,
      vy: 0.9 + (i % 4) * 0.5,
      vx: ((i % 3) - 1) * 0.4,
      size: 5 + (i % 4) * 2.5,
      rot: i * 0.6,
      glyph: ["🌸", "✿", "🎵", "✨"][i % 4],
    }));

    const draw = () => {
      t += 0.022;
      ctx.fillStyle = "#08090d";
      ctx.fillRect(0, 0, w, h);

      if (reel.id === "bloom") {
        const ribbons = [
          { color: "rgba(244,63,94,0.30)", y: 205, amp: 44 },
          { color: "rgba(245,158,11,0.20)", y: 255, amp: 32 },
        ];
        ribbons.forEach((r, idx) => {
          ctx.beginPath();
          ctx.moveTo(0, h);
          for (let x = 0; x <= w; x += 16) {
            ctx.lineTo(
              x,
              r.y + Math.sin(x * 0.008 + t + idx) * r.amp
            );
          }
          ctx.lineTo(w, h);
          ctx.closePath();
          ctx.fillStyle = r.color;
          ctx.fill();
        });
      } else if (reel.id === "weather") {
        for (const p of particles) {
          p.y += p.vy;
          p.x += p.vx;
          p.rot += 0.018;
          if (p.y > h + 20) {
            p.y = -15;
            p.x = (p.x + 97) % w;
          }
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.font = `${Math.round(p.size * 1.9)}px sans-serif`;
          ctx.fillText(p.glyph, -6, 6);
          ctx.restore();
        }
      } else if (reel.id === "flythrough") {
        for (let i = 0; i < 6; i++) {
          const prog = ((t * 0.45 + i / 6) % 1);
          const radius = 30 + prog * 340;
          ctx.strokeStyle = `rgba(244,63,94,${(1 - prog) * 0.45})`;
          ctx.lineWidth = 1.5;
          ctx.strokeRect(
            w / 2 - radius,
            h / 2 - radius * 0.56,
            radius * 2,
            radius * 1.12
          );
        }
      } else if (reel.id === "globe") {
        ctx.strokeStyle = "rgba(244,63,94,0.38)";
        ctx.lineWidth = 1.2;
        for (let i = 0; i < 3; i++) {
          ctx.beginPath();
          ctx.ellipse(
            w / 2,
            h / 2,
            135,
            40 + i * 34,
            t * 0.25 + i * 0.5,
            0,
            Math.PI * 2
          );
          ctx.stroke();
        }
      }

      rafId = window.requestAnimationFrame(draw);
    };

    rafId = window.requestAnimationFrame(draw);
    return () => window.cancelAnimationFrame(rafId);
  }, [reel.id]);

  const lyrics = [
    "Every bassline shakes the room",
    "Midnight amber turns to gold",
    "Hold the rhythm, watch it bloom",
    "Sing the story left untold",
  ];
  const line = lyrics[beat];

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#08090d] text-white">
      {reel.id !== "pillar" && reel.id !== "sketch" && (
        <canvas
          ref={canvasRef}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        />
      )}

      {reel.id === "pillar" && (
        <div className="relative z-10 flex flex-col items-center gap-3 [transform:perspective(650px)_rotateX(14deg)]">
          <span className="rounded-lg border border-white/10 bg-white/[0.04] px-4 py-1.5 text-sm font-semibold text-zinc-500">
            {lyrics[(beat + 3) % 4]}
          </span>
          <span
            className="rounded-2xl border border-[#f43f5e]/55 bg-[#f43f5e]/20 px-6 py-3.5 text-center text-xl font-extrabold tracking-tight text-white shadow-[0_0_32px_rgba(244,63,94,0.4)] transition-transform duration-500 sm:text-3xl"
            style={{
              transform: `rotate(${beat % 2 === 0 ? "-2deg" : "2deg"})`,
            }}
          >
            {line}
          </span>
          <span className="rounded-lg border border-white/10 bg-white/[0.04] px-4 py-1.5 text-sm font-semibold text-zinc-500">
            {lyrics[(beat + 1) % 4]}
          </span>
        </div>
      )}

      {reel.id === "sketch" && (
        <div className="relative z-10 flex flex-col items-center gap-2 px-6 text-center">
          <p
            className="text-2xl font-black tracking-wide text-[#fbbf24] uppercase italic transition-transform duration-150 sm:text-4xl"
            style={{
              transform: `rotate(${beat % 2 === 0 ? "-1.5deg" : "1.5deg"})`,
              textShadow: "0 4px 20px rgba(245,158,11,0.35)",
            }}
          >
            {line}
          </p>
          <span className="font-mono-num text-[11px] text-zinc-400">
            12 FPS Hand-Drawn Boil
          </span>
        </div>
      )}

      {reel.id === "flythrough" && (
        <div className="relative z-10 flex flex-col items-center gap-1.5 px-6 text-center">
          <span className="text-xs font-semibold tracking-widest text-zinc-500 uppercase">
            {lyrics[(beat + 3) % 4]}
          </span>
          <p className="text-2xl font-black tracking-tight text-white drop-shadow-[0_0_24px_rgba(244,63,94,0.65)] sm:text-4xl">
            {line}
          </p>
        </div>
      )}

      {reel.id === "globe" && (
        <div className="relative z-10 px-6 text-center">
          <p className="font-editorial text-2xl font-medium text-white italic sm:text-4xl">
            “{line}”
          </p>
        </div>
      )}

      {reel.id === "bloom" && (
        <div className="relative z-10 px-6 text-center">
          <p className="text-2xl font-extrabold tracking-tight text-white drop-shadow-[0_0_26px_rgba(244,63,94,0.9)] sm:text-4xl">
            {line}
          </p>
        </div>
      )}

      {reel.id === "weather" && (
        <div className="relative z-10 rounded-2xl border border-white/15 bg-black/55 px-6 py-4 text-center backdrop-blur-md">
          <p className="font-editorial text-xl font-medium text-white italic sm:text-3xl">
            “{line}”
          </p>
        </div>
      )}

      {IS_DEV && (
        <span className="font-mono-num absolute bottom-3 left-3 z-20 rounded-full border border-white/10 bg-black/60 px-2.5 py-1 text-[10px] text-zinc-400">
          Drop clip: public/videos/lyrics/{reel.filename}
        </span>
      )}
    </div>
  );
}

export function LyricVideosSection() {
  const { theme } = useSiteTheme();
  const isLight = theme === "light";

  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [activeReelIdx, setActiveReelIdx] = useState(0);
  const [muted, setMuted] = useState(true);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [missingVideos, setMissingVideos] = useState<Record<string, boolean>>(
    {}
  );

  const activeReel = LYRIC_VIDEO_REELS[activeReelIdx];
  const useFallback = Boolean(missingVideos[activeReel.id]);

  // Bidirectional GSAP scroll reveal
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        stageRef.current,
        { y: 48, scale: 0.96, opacity: 0.35 },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
            end: "top 35%",
            scrub: 1,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Auto-play HTML5 video when visible in viewport, pause when scrolled away
  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl || useFallback) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            void videoEl.play().catch(() => {});
          } else {
            videoEl.pause();
          }
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(videoEl);
    return () => observer.disconnect();
  }, [activeReel.id, useFallback]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && lightboxOpen) {
        setLightboxOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxOpen]);

  return (
    <section
      id="videos"
      ref={sectionRef}
      className={`relative border-t py-20 transition-colors duration-300 sm:py-28 ${
        isLight
          ? "border-[#111216]/10 bg-[#fbfaf7] text-[#111216]"
          : "border-white/[0.08] bg-[#090a0d] text-white"
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="font-mono-num inline-flex items-center gap-2 text-xs font-semibold tracking-widest text-[#f43f5e] uppercase">
              <Film className="h-3.5 w-3.5" />
              Lyrical Video Reels
            </span>
            <h2 className="font-editorial mt-3 text-4xl font-medium tracking-tight sm:text-5xl">
              Watch every style in motion.
            </h2>
          </div>

          <p
            className={`max-w-md text-sm leading-relaxed ${
              isLight ? "text-zinc-600" : "text-zinc-400"
            }`}
          >
            Select a lyric engine below to preview how it moves in real time
            over Windows.
          </p>
        </div>

        {/* Style Selector Pills */}
        <div className="mt-8 flex flex-wrap gap-2">
          {LYRIC_VIDEO_REELS.map((reel, idx) => {
            const active = idx === activeReelIdx;
            return (
              <button
                key={reel.id}
                type="button"
                onClick={() => setActiveReelIdx(idx)}
                className={`cursor-pointer rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
                  active
                    ? "border-[#f43f5e] bg-[#f43f5e] text-white shadow-[0_8px_24px_-4px_rgba(244,63,94,0.45)]"
                    : isLight
                    ? "border-[#111216]/12 bg-white text-zinc-700 hover:border-[#111216]/30"
                    : "border-white/10 bg-white/[0.04] text-zinc-300 hover:border-white/25 hover:text-white"
                }`}
              >
                {reel.title}
              </button>
            );
          })}
        </div>

        {/* 16:9 Self-Hosted Video / Fallback Stage */}
        <div ref={stageRef} className="mt-6 will-change-transform">
          <div className="glass-panel-elevated group relative aspect-video w-full overflow-hidden rounded-3xl">
            {!useFallback ? (
              <video
                ref={videoRef}
                key={activeReel.src}
                src={activeReel.src}
                muted={muted}
                loop
                playsInline
                preload="metadata"
                onError={() =>
                  setMissingVideos((prev) => ({
                    ...prev,
                    [activeReel.id]: true,
                  }))
                }
                className="h-full w-full object-cover"
              />
            ) : (
              <ReelFallbackSimulation reel={activeReel} />
            )}

            {/* Top-Left Style Badge */}
            <div className="pointer-events-none absolute top-4 left-4 z-20 flex items-center gap-2 rounded-full border border-white/15 bg-black/55 px-3.5 py-1.5 text-xs text-white backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-[#22c55e]" />
              <span className="font-semibold">{activeReel.title}</span>
              <span className="hidden text-zinc-400 sm:inline">
                · {activeReel.subtitle}
              </span>
            </div>

            {/* Top-Right Sound & Fullscreen Lightbox Controls */}
            <div className="absolute top-4 right-4 z-20 flex items-center gap-2">
              {!useFallback && (
                <button
                  type="button"
                  onClick={() => setMuted((m) => !m)}
                  aria-label={muted ? "Unmute video" : "Mute video"}
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-black/55 text-white backdrop-blur-md transition-colors hover:bg-black/80"
                >
                  {muted ? (
                    <VolumeX className="h-4 w-4" />
                  ) : (
                    <Volume2 className="h-4 w-4 text-[#22c55e]" />
                  )}
                </button>
              )}

              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label="Open fullscreen preview"
                className="flex h-9 cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-black/55 px-3.5 text-xs font-medium text-white backdrop-blur-md transition-colors hover:bg-black/80"
              >
                <Maximize2 className="h-3.5 w-3.5 text-[#f43f5e]" />
                <span className="hidden sm:inline">Fullscreen</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Click-to-Fullscreen Lightbox Modal */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Fullscreen reel: ${activeReel.title}`}
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-xl sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative aspect-video w-full max-w-5xl overflow-hidden rounded-3xl border border-white/15 bg-[#08090d] shadow-2xl"
          >
            {!useFallback ? (
              <video
                src={activeReel.src}
                muted={muted}
                autoPlay
                loop
                playsInline
                className="h-full w-full object-cover"
              />
            ) : (
              <ReelFallbackSimulation reel={activeReel} />
            )}

            <div className="absolute top-4 right-4 z-20 flex items-center gap-2">
              {!useFallback && (
                <button
                  type="button"
                  onClick={() => setMuted((m) => !m)}
                  aria-label={muted ? "Unmute" : "Mute"}
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-black/60 text-white hover:bg-black"
                >
                  {muted ? (
                    <VolumeX className="h-4 w-4" />
                  ) : (
                    <Volume2 className="h-4 w-4 text-[#22c55e]" />
                  )}
                </button>
              )}
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close fullscreen preview"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-black/60 text-white hover:bg-black"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
