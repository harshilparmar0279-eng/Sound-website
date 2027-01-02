"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/* =========================================================
   Box A: 4K Live Wallpapers (Animated Canvas Horizon Preview)
   ========================================================= */
function WallpapersBox() {
  const [source, setSource] = useState<"4K" | "HD" | "SAVED ON PC">("4K");
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let last = 0;
    let t = 0;
    let visible = true;
    const w = (canvas.width = 480);
    const h = (canvas.height = 160);

    const obs = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { threshold: 0.1 }
    );
    obs.observe(canvas);

    const draw = (now: number) => {
      rafId = window.requestAnimationFrame(draw);
      if (!visible || now - last < 1000 / 12) return;
      last = now;
      t += source === "4K" ? 0.09 : source === "HD" ? 0.06 : 0.035;

      ctx.fillStyle = "#111111";
      ctx.fillRect(0, 0, w, h);

      const bands = [
        { y: 62, amp: 14, freq: 0.018, color: "rgba(190, 227, 255, 0.35)" },
        { y: 92, amp: 12, freq: 0.022, color: "rgba(212, 255, 62, 0.45)" },
        { y: 120, amp: 10, freq: 0.025, color: "rgba(190, 227, 255, 0.85)" },
      ];

      bands.forEach((b, idx) => {
        ctx.beginPath();
        ctx.moveTo(0, h);
        for (let x = 0; x <= w; x += 12) {
          ctx.lineTo(x, b.y + Math.sin(x * b.freq + t + idx * 1.3) * b.amp);
        }
        ctx.lineTo(w, h);
        ctx.closePath();
        ctx.fillStyle = b.color;
        ctx.fill();
      });
    };

    rafId = window.requestAnimationFrame(draw);
    return () => {
      obs.disconnect();
      window.cancelAnimationFrame(rafId);
    };
  }, [source]);

  return (
    <div className="flex h-full flex-col justify-between p-6 sm:p-8 lg:p-10">
      <div>
        <h3 className="font-display text-2xl font-bold sm:text-3xl">
          4K LIVE WALLPAPERS
        </h3>
        <p className="mt-1.5 text-xs font-medium text-[var(--text-secondary)]">
          Dual-source stream with instant local library
        </p>
      </div>

      <div className="my-5 flex flex-wrap gap-2">
        {(["HD", "4K", "SAVED ON PC"] as const).map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setSource(s)}
            className={`micro-label swiss-border cursor-pointer border px-3 py-1.5 ${
              source === s
                ? "bg-[#111111] text-[#D4FF3E]"
                : "bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-raised)]"
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      <div className="swiss-border relative h-40 overflow-hidden border bg-[#111111]">
        <canvas
          ref={canvasRef}
          className="pointer-events-none absolute inset-0 h-full w-full"
        />
        <div className="relative z-10 flex h-full items-end justify-between p-4">
          <span className="border border-[#111111] bg-[#FFFFFF] px-2.5 py-1 font-mono-num text-[11px] font-bold text-[#111111]">
            {source === "4K"
              ? "3840×2160"
              : source === "HD"
              ? "1920×1080"
              : "LOCAL CACHE"}
          </span>
          <span className="border border-[#111111] bg-[#D4FF3E] px-2 py-0.5 font-mono-num text-[10px] font-bold text-[#111111]">
            LIVE STREAM
          </span>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   Box B: All 6 Desktop Weather Effects (App-Matched)
   ========================================================= */
const WEATHER_TYPES = [
  "Snow",
  "Rain",
  "Leaves",
  "Cherry Blossom",
  "Flowers",
  "Emojis",
] as const;
type WeatherType = (typeof WEATHER_TYPES)[number];

function WeatherBox() {
  const [weather, setWeather] = useState<WeatherType>("Rain");
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let visible = true;
    const w = (canvas.width = 480);
    const h = (canvas.height = 160);
    const pts = Array.from({ length: 28 }, (_, i) => ({
      x: (i * 43) % w,
      y: (i * 29) % h,
      vy: 0.8 + (i % 4) * 0.45,
      vx: ((i % 3) - 1) * 0.35,
      rot: i * 0.4,
      size: 3 + (i % 3) * 1.6,
      glyph: ["🎵", "✨", "🎧", "🔥"][i % 4],
      flower: ["✿", "❀", "❁"][i % 3],
    }));

    const obs = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { threshold: 0.1 }
    );
    obs.observe(canvas);

    const draw = () => {
      rafId = window.requestAnimationFrame(draw);
      if (!visible) return;

      ctx.fillStyle = "#111111";
      ctx.fillRect(0, 0, w, h);

      for (const p of pts) {
        p.y += weather === "Rain" ? p.vy * 3.2 : p.vy;
        p.x += weather === "Rain" ? -1.1 : p.vx;
        p.rot += 0.025;

        if (p.y > h + 12) {
          p.y = -8;
          p.x = (p.x + w) % w;
        }
        if (p.x < -12) p.x = w + 8;
        if (p.x > w + 12) p.x = -8;

        ctx.save();
        ctx.translate(p.x, p.y);

        if (weather === "Rain") {
          ctx.strokeStyle = "#BEE3FF";
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(-4, 12);
          ctx.stroke();
        } else if (weather === "Leaves") {
          ctx.rotate(p.rot);
          ctx.fillStyle = p.size > 4 ? "#D4FF3E" : "#f59e0b";
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size * 1.2, p.size * 0.65, 0, 0, Math.PI * 2);
          ctx.fill();
        } else if (weather === "Cherry Blossom") {
          ctx.rotate(p.rot);
          ctx.fillStyle = p.size > 4 ? "#FFB4C2" : "#FECDD3";
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size * 1.1, p.size * 0.6, 0, 0, Math.PI * 2);
          ctx.fill();
        } else if (weather === "Flowers") {
          ctx.rotate(p.rot * 0.5);
          ctx.fillStyle = "#FFB4C2";
          ctx.font = `${Math.round(p.size * 2.5)}px sans-serif`;
          ctx.fillText(p.flower, -5, 5);
        } else if (weather === "Emojis") {
          ctx.font = `${Math.round(p.size * 2.3)}px sans-serif`;
          ctx.fillText(p.glyph, -6, 6);
        } else {
          ctx.fillStyle = "#FFFFFF";
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.55, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      }
    };

    rafId = window.requestAnimationFrame(draw);
    return () => {
      obs.disconnect();
      window.cancelAnimationFrame(rafId);
    };
  }, [weather]);

  return (
    <div className="flex h-full flex-col justify-between">
      <div className="flex flex-1 flex-col justify-between p-6 sm:p-8 lg:p-10">
        <div>
          <h3 className="font-display text-2xl font-bold sm:text-3xl">
            WEATHER EFFECTS
          </h3>
          <p className="mt-1.5 text-xs font-medium text-[var(--text-secondary)]">
            Persistent canvas particles across all desktop backgrounds
          </p>
        </div>

        <div className="my-5 flex flex-wrap gap-1.5">
          {WEATHER_TYPES.map((w) => (
            <button
              key={w}
              type="button"
              onClick={() => setWeather(w)}
              className={`micro-label swiss-border cursor-pointer border px-2.5 py-1 text-[10px] ${
                weather === w
                  ? "bg-[#111111] text-[#D4FF3E]"
                  : "bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-raised)]"
              }`}
            >
              {w}
            </button>
          ))}
        </div>

        <canvas
          ref={canvasRef}
          className="swiss-border h-32 w-full border"
        />
      </div>

      <div className="swiss-border border-t bg-[#D4FF3E] px-6 py-3 text-[#111111] sm:px-8 lg:px-10">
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

  useEffect(() => {
    const ctx = gsap.context(() => {
      [row1Ref.current, row2Ref.current].forEach((row) => {
        if (!row) return;
        const boxes = row.querySelectorAll(".swiss-box");
        if (boxes.length === 0) return;

        gsap.fromTo(
          boxes,
          { y: 16, opacity: 0.78 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.05,
            ease: "none",
            scrollTrigger: {
              trigger: row,
              start: "top 92%",
              end: "top 68%",
              scrub: 1,
            },
          }
        );
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="features"
      className="w-full bg-[var(--bg-surface)] text-[var(--text-primary)]"
    >
      {/* Row 1: 4K Live Wallpapers (6) + Weather Effects (6) */}
      <div
        ref={row1Ref}
        className="swiss-border grid grid-cols-1 border-b lg:grid-cols-12"
      >
        <div className="swiss-box swiss-border border-b lg:col-span-6 lg:border-r lg:border-b-0">
          <WallpapersBox />
        </div>
        <div className="swiss-box lg:col-span-6">
          <WeatherBox />
        </div>
      </div>

      {/* Row 2: Full-Width Windows Customization Banner (#D4FF3E 10% Accent) */}
      <div id="specs" ref={row2Ref}>
        <div className="swiss-box swiss-border flex flex-col justify-between gap-6 border-b bg-[#D4FF3E] p-6 text-[#111111] sm:p-8 lg:flex-row lg:items-center lg:p-10">
          <div>
            <h3 className="font-display text-2xl font-bold sm:text-3xl">
              WINDOWS CUSTOMIZATION
            </h3>
            <p className="mt-1.5 text-xs font-medium text-[#111111] sm:text-sm">
              Built natively in Rust for zero taskbar or GPU lag
            </p>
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
                className="micro-label border border-[#111111] bg-[#FFFFFF] px-3 py-2 text-center text-[#111111]"
              >
                {pill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
