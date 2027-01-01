"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/* =========================================================
   Box A: 22 Synced Lyric Styles Interactive Preview
   ========================================================= */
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

function LyricStylesBox() {
  const [mode, setMode] = useState<LyricMode>("Pillar 3D");
  const [bg, setBg] = useState<LyricBg>("Black");
  const [beat, setBeat] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => setBeat((p) => (p + 1) % 3), 1500);
    return () => window.clearInterval(id);
  }, []);

  const lines = [
    "FEEL THE RHYTHM NOW",
    "NEON STATIC ON GLASS",
    "HOLD THE MELODY",
  ];
  const line = lines[beat];

  const stageBg =
    bg === "White"
      ? "bg-[#FFFFFF] text-[#111111]"
      : bg === "Live"
      ? "bg-[#111111] text-[#D4FF3E]"
      : "bg-[#111111] text-[#FFFFFF]";

  return (
    <div className="flex h-full flex-col justify-between p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="font-display text-2xl font-bold text-[#111111] sm:text-3xl">
            22 SYNCED LYRIC STYLES
          </h3>
          <p className="mt-1 text-xs font-medium text-[#666666]">
            Zero-drift SMTC sync with 3D shaders &amp; kinetic type.
          </p>
        </div>

        <div className="flex border border-[#111111]">
          {(["Black", "White", "Live"] as LyricBg[]).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setBg(t)}
              className={`micro-label cursor-pointer px-2.5 py-1 transition-colors ${
                bg === t
                  ? "bg-[#111111] text-[#D4FF3E]"
                  : "bg-[#FFFFFF] text-[#111111] hover:bg-[#F4F4F2]"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Mode Switcher */}
      <div className="my-4 flex flex-wrap gap-1.5">
        {LYRIC_MODES.map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => setMode(m)}
            className={`micro-label cursor-pointer border border-[#111111] px-2.5 py-1 transition-colors ${
              mode === m
                ? "bg-[#D4FF3E] text-[#111111]"
                : "bg-[#FFFFFF] text-[#111111] hover:bg-[#F4F4F2]"
            }`}
          >
            {m}
          </button>
        ))}
      </div>

      {/* Live Preview Stage */}
      <div
        className={`flex h-36 items-center justify-center border border-[#111111] p-4 text-center transition-colors ${stageBg}`}
      >
        {mode === "Terminal" ? (
          <span className="font-mono-num text-xs font-bold text-[#D4FF3E] sm:text-sm">
            &gt; {line.toLowerCase()}_
          </span>
        ) : mode === "Sketch" ? (
          <span className="font-display text-2xl font-bold italic sm:text-3xl">
            {line}
          </span>
        ) : (
          <span className="font-display text-2xl font-bold sm:text-4xl">
            {line}
          </span>
        )}
      </div>
    </div>
  );
}

/* =========================================================
   Box B: 4K Live Wallpapers
   ========================================================= */
function WallpapersBox() {
  const [source, setSource] = useState<"4K" | "HD" | "SAVED ON PC">("4K");

  return (
    <div className="flex h-full flex-col justify-between p-5 sm:p-6">
      <div>
        <h3 className="font-display text-2xl font-bold text-[#111111] sm:text-3xl">
          4K LIVE WALLPAPERS
        </h3>
        <p className="mt-1 text-xs font-medium text-[#666666]">
          Dual-source stream with instant local library.
        </p>
      </div>

      <div className="my-4 flex flex-wrap gap-1.5">
        {(["HD", "4K", "SAVED ON PC"] as const).map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setSource(s)}
            className={`micro-label cursor-pointer border border-[#111111] px-2.5 py-1 ${
              source === s
                ? "bg-[#111111] text-[#D4FF3E]"
                : "bg-[#FFFFFF] text-[#111111] hover:bg-[#F4F4F2]"
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      <div className="flex h-36 items-end justify-between border border-[#111111] bg-[#BEE3FF] p-4">
        <span className="bg-[#111111] px-2.5 py-1 font-mono-num text-[11px] font-bold text-[#D4FF3E]">
          {source === "4K"
            ? "3840×2160"
            : source === "HD"
            ? "1920×1080"
            : "LOCAL CACHE"}
        </span>
        <span className="micro-label text-[#111111]">ACTIVE</span>
      </div>
    </div>
  );
}

/* =========================================================
   Box C: Weather Effects (Acid-Lime Footer Highlight)
   ========================================================= */
const WEATHER_TYPES = [
  "Snow",
  "Rain",
  "Leaves",
  "Cherry Blossom",
  "Emojis",
] as const;
type WeatherType = (typeof WEATHER_TYPES)[number];

function WeatherBox() {
  const [weather, setWeather] = useState<WeatherType>("Snow");
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    const w = (canvas.width = 420);
    const h = (canvas.height = 120);
    const pts = Array.from({ length: 24 }, (_, i) => ({
      x: (i * 41) % w,
      y: (i * 23) % h,
      vy: 0.7 + (i % 4) * 0.4,
      size: 2.5 + (i % 3) * 1.2,
    }));

    const draw = () => {
      ctx.fillStyle = "#111111";
      ctx.fillRect(0, 0, w, h);

      for (const p of pts) {
        p.y += weather === "Rain" ? p.vy * 2.8 : p.vy;
        if (p.y > h + 8) p.y = -6;

        if (weather === "Rain") {
          ctx.strokeStyle = "#BEE3FF";
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x - 2, p.y + 8);
          ctx.stroke();
        } else if (weather === "Emojis") {
          ctx.font = "11px sans-serif";
          ctx.fillText("🎵", p.x, p.y);
        } else {
          ctx.fillStyle =
            weather === "Leaves"
              ? "#D4FF3E"
              : weather === "Cherry Blossom"
              ? "#FFB4C2"
              : "#FFFFFF";
          ctx.fillRect(p.x, p.y, p.size, p.size);
        }
      }

      rafId = window.requestAnimationFrame(draw);
    };

    rafId = window.requestAnimationFrame(draw);
    return () => window.cancelAnimationFrame(rafId);
  }, [weather]);

  return (
    <div className="flex h-full flex-col justify-between">
      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <h3 className="font-display text-2xl font-bold text-[#111111] sm:text-3xl">
            WEATHER EFFECTS
          </h3>
          <p className="mt-1 text-xs font-medium text-[#666666]">
            Persistent canvas particles over your desktop.
          </p>
        </div>

        <div className="my-4 flex flex-wrap gap-1.5">
          {WEATHER_TYPES.map((w) => (
            <button
              key={w}
              type="button"
              onClick={() => setWeather(w)}
              className={`micro-label cursor-pointer border border-[#111111] px-2.5 py-1 text-[10px] ${
                weather === w
                  ? "bg-[#111111] text-[#FFFFFF]"
                  : "bg-[#FFFFFF] text-[#111111]"
              }`}
            >
              {w}
            </button>
          ))}
        </div>

        <canvas
          ref={canvasRef}
          className="h-28 w-full border border-[#111111]"
        />
      </div>

      <div className="border-t border-[#111111] bg-[#D4FF3E] px-5 py-3">
        <span className="micro-label text-[#111111]">
          OVERLAY · {weather.toUpperCase()}
        </span>
      </div>
    </div>
  );
}

/* =========================================================
   Box D: Keycap Sounds Sandbox
   ========================================================= */
function KeycapBox() {
  const [text, setText] = useState("");
  const [wpm, setWpm] = useState(0);
  const startRef = useRef<number | null>(null);
  const ctxRef = useRef<AudioContext | null>(null);

  const playClick = () => {
    try {
      const AC =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!AC) return;
      if (!ctxRef.current) ctxRef.current = new AC();
      const ctx = ctxRef.current;
      if (ctx.state === "suspended") void ctx.resume();

      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(190, now);
      osc.frequency.exponentialRampToValueAtTime(55, now + 0.04);
      gain.gain.setValueAtTime(0.22, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.05);
    } catch {
      // Ignore audio policy restrictions
    }
  };

  return (
    <div className="flex h-full flex-col justify-between p-5 sm:p-6">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="font-display text-2xl font-bold text-[#111111] sm:text-3xl">
            KEYCAP SOUNDS
          </h3>
          <p className="mt-1 text-xs font-medium text-[#666666]">
            Mechanical Web Audio typing clicks.
          </p>
        </div>
        <span className="border border-[#111111] bg-[#D4FF3E] px-2.5 py-1 font-mono-num text-xs font-bold text-[#111111]">
          {wpm} WPM
        </span>
      </div>

      <textarea
        value={text}
        onKeyDown={playClick}
        onChange={(e) => {
          const val = e.target.value;
          setText(val);
          if (!val.trim()) {
            startRef.current = null;
            setWpm(0);
            return;
          }
          if (!startRef.current) startRef.current = Date.now();
          const mins = Math.max((Date.now() - startRef.current) / 60000, 0.04);
          setWpm(Math.min(Math.round(val.trim().length / 5 / mins), 240));
        }}
        rows={4}
        placeholder="Click & type to hear mechanical clicks..."
        className="mt-4 w-full flex-1 resize-none border border-[#111111] bg-[#F4F4F2] p-3.5 font-mono-num text-xs text-[#111111] placeholder-[#666666] outline-none focus:bg-[#FFFFFF]"
      />
    </div>
  );
}

/* =========================================================
   Main Asymmetric Swiss Bento Grid (Without Dynamic Island / Pro Studio EQ)
   ========================================================= */
export function SwissBentoGrid() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const boxes = sectionRef.current?.querySelectorAll(".swiss-box");
      if (!boxes || boxes.length === 0) return;

      gsap.fromTo(
        boxes,
        { y: 28, opacity: 0.35 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.06,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
            end: "center 50%",
            scrub: 1,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="features"
      ref={sectionRef}
      className="w-full bg-[#FFFFFF] text-[#111111]"
    >
      {/* Row 1: span-7 + span-5 */}
      <div className="grid grid-cols-1 border-b border-[#111111] lg:grid-cols-12">
        <div className="swiss-box border-b border-[#111111] lg:col-span-7 lg:border-r lg:border-b-0">
          <LyricStylesBox />
        </div>
        <div className="swiss-box lg:col-span-5">
          <WallpapersBox />
        </div>
      </div>

      {/* Row 2: span-6 + span-6 */}
      <div className="grid grid-cols-1 border-b border-[#111111] lg:grid-cols-12">
        <div className="swiss-box border-b border-[#111111] lg:col-span-6 lg:border-r lg:border-b-0">
          <WeatherBox />
        </div>
        <div className="swiss-box lg:col-span-6">
          <KeycapBox />
        </div>
      </div>

      {/* Row 3: Full-Width Acid-Lime Highlight #D4FF3E */}
      <div
        id="specs"
        className="swiss-box flex flex-col justify-between border-b border-[#111111] bg-[#D4FF3E] p-5 sm:p-8 lg:flex-row lg:items-center"
      >
        <div>
          <h3 className="font-display text-3xl font-bold text-[#111111] sm:text-4xl">
            WINDOWS CUSTOMIZATION
          </h3>
          <p className="mt-1 text-xs font-medium text-[#111111]/80 sm:text-sm">
            Built natively in Rust for zero taskbar or GPU lag.
          </p>
        </div>

        <div className="mt-5 flex flex-wrap gap-2 lg:mt-0 lg:justify-end">
          {[
            "TASKBAR LOOK",
            "CUSTOM CURSORS",
            "LOCK SCREEN",
            "16 WIDGETS",
            "~8 MB NATIVE RUST",
            "AUTO / 30 / 60 / 120 FPS",
            "ALBUM / BLACK / WHITE / GLASS",
          ].map((pill) => (
            <span
              key={pill}
              className="micro-label border border-[#111111] bg-[#FFFFFF] px-3 py-1.5 text-[#111111]"
            >
              {pill}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
