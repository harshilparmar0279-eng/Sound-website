"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  CloudRain,
  Flower2,
  Leaf,
  MonitorPlay,
  Palette,
  Smile,
  Snowflake,
  Sparkles,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

type WeatherType =
  | "snow"
  | "rain"
  | "leaves"
  | "cherry"
  | "flowers"
  | "emojis";

type ThemeType = "black" | "white" | "glass" | "album";

const WEATHER_OPTIONS: {
  id: WeatherType;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: "snow", label: "Snow", icon: Snowflake },
  { id: "rain", label: "Rain", icon: CloudRain },
  { id: "leaves", label: "Leaves", icon: Leaf },
  { id: "cherry", label: "Cherry Blossom", icon: Sparkles },
  { id: "flowers", label: "Flowers", icon: Flower2 },
  { id: "emojis", label: "Emojis", icon: Smile },
];

const THEME_OPTIONS: { id: ThemeType; label: string; swatch: string }[] = [
  { id: "black", label: "Black", swatch: "bg-[#090a0d] border-zinc-700" },
  { id: "white", label: "White", swatch: "bg-zinc-100 border-white" },
  {
    id: "glass",
    label: "Glass",
    swatch: "bg-white/20 backdrop-blur border-white/40",
  },
  {
    id: "album",
    label: "Album",
    swatch: "bg-gradient-to-br from-[#f43f5e] to-[#f59e0b] border-[#fda4af]",
  },
];

// Deterministic particle coordinates to avoid hydration mismatch
const PARTICLES = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  left: `${((i * 19 + 7) % 92) + 4}%`,
  delay: `${(i * 0.43) % 4}s`,
  duration: `${3.2 + (i % 4) * 0.75}s`,
  size: 10 + (i % 4) * 3,
}));

export function WallpaperWeatherSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const controlsRef = useRef<HTMLDivElement>(null);
  const [weather, setWeather] = useState<WeatherType>("cherry");
  const [theme, setTheme] = useState<ThemeType>("glass");

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        previewRef.current,
        { y: 70, scale: 0.94, rotateX: 8, opacity: 0.45 },
        {
          y: 0,
          scale: 1,
          rotateX: 0,
          opacity: 1,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
            end: "center 55%",
            scrub: 1,
          },
        }
      );

      gsap.fromTo(
        controlsRef.current,
        { y: 50, opacity: 0.4 },
        {
          y: 0,
          opacity: 1,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
            end: "center 55%",
            scrub: 1,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const themeClasses: Record<
    ThemeType,
    {
      backdrop: string;
      hud: string;
      title: string;
      sub: string;
      lyric: string;
    }
  > = {
    black: {
      backdrop:
        "bg-[radial-gradient(circle_at_70%_25%,rgba(244,63,94,0.18),transparent_48%),linear-gradient(160deg,#050608_0%,#0b0d12_100%)]",
      hud: "bg-[#090a0d]/95 border-white/10",
      title: "text-white",
      sub: "text-zinc-400",
      lyric: "text-white",
    },
    white: {
      backdrop:
        "bg-[radial-gradient(circle_at_30%_30%,rgba(244,63,94,0.14),transparent_50%),linear-gradient(160deg,#e4e7ec_0%,#cfd6df_100%)]",
      hud: "bg-white/90 border-zinc-300/80 shadow-xl",
      title: "text-zinc-900",
      sub: "text-zinc-600",
      lyric: "text-zinc-900",
    },
    glass: {
      backdrop:
        "bg-[radial-gradient(circle_at_25%_30%,rgba(244,63,94,0.24),transparent_48%),radial-gradient(circle_at_80%_75%,rgba(245,158,11,0.14),transparent_42%),linear-gradient(145deg,#090b10_0%,#12151d_100%)]",
      hud: "bg-white/[0.08] border-white/20 backdrop-blur-xl",
      title: "text-white",
      sub: "text-zinc-300",
      lyric: "text-white",
    },
    album: {
      backdrop:
        "bg-[radial-gradient(circle_at_50%_40%,rgba(244,63,94,0.34),transparent_55%),radial-gradient(circle_at_85%_20%,rgba(245,158,11,0.24),transparent_48%),linear-gradient(155deg,#19090d_0%,#0c090b_100%)]",
      hud: "bg-[#1f0d13]/80 border-[#f43f5e]/30 backdrop-blur-xl",
      title: "text-rose-50",
      sub: "text-rose-200/80",
      lyric: "text-rose-50",
    },
  };

  const activeTheme = themeClasses[theme];

  return (
    <section
      id="wallpapers"
      ref={sectionRef}
      className="relative border-t border-white/[0.06] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Controls & Copy */}
          <div ref={controlsRef} className="will-change-transform lg:col-span-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-semibold text-zinc-200">
              <MonitorPlay className="h-3.5 w-3.5 text-[#f43f5e]" />
              4K Dual-Source Engine &amp; Weather
            </span>

            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
              4K Live Wallpapers &amp; Persistent Desktop Atmosphere.
            </h2>

            <p className="mt-4 text-base leading-relaxed text-zinc-400">
              Stream crisp dual-source 4K/HD live wallpapers directly behind
              your icons, layered with GPU-light ambient weather particles and
              adaptive UI themes that stay out of your way.
            </p>

            {/* Interactive Weather Switcher */}
            <div className="mt-7">
              <div className="mb-2.5 flex items-center justify-between text-xs font-semibold tracking-wider text-zinc-400 uppercase">
                <span>Weather Overlay</span>
                <span className="font-mono-num text-[#22c55e]">ACTIVE</span>
              </div>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {WEATHER_OPTIONS.map((opt) => {
                  const Icon = opt.icon;
                  const active = weather === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setWeather(opt.id)}
                      className={`inline-flex cursor-pointer items-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-medium transition-[border-color,background-color,color] duration-150 ${
                        active
                          ? "border-[#f43f5e]/60 bg-[#f43f5e]/15 text-white"
                          : "border-white/[0.08] bg-white/[0.03] text-zinc-400 hover:border-white/20 hover:text-white"
                      }`}
                    >
                      <Icon
                        className={`h-3.5 w-3.5 ${
                          active ? "text-[#f43f5e]" : "text-zinc-400"
                        }`}
                      />
                      <span className="truncate">{opt.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Interactive Theme Switcher */}
            <div className="mt-6">
              <div className="mb-2.5 flex items-center gap-2 text-xs font-semibold tracking-wider text-zinc-400 uppercase">
                <Palette className="h-3.5 w-3.5 text-[#f43f5e]" />
                <span>Theme Preview</span>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {THEME_OPTIONS.map((opt) => {
                  const active = theme === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setTheme(opt.id)}
                      className={`flex cursor-pointer flex-col items-center gap-1.5 rounded-xl border px-2 py-2.5 text-xs font-medium transition-[border-color,background-color] duration-150 ${
                        active
                          ? "border-[#f43f5e]/60 bg-white/[0.08] text-white"
                          : "border-white/[0.08] bg-white/[0.02] text-zinc-400 hover:border-white/20 hover:text-white"
                      }`}
                    >
                      <span
                        className={`h-4 w-4 rounded-full border ${opt.swatch}`}
                      />
                      <span>{opt.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Desktop Preview */}
          <div
            ref={previewRef}
            className="will-change-transform lg:col-span-7"
            style={{ perspective: "1200px" }}
          >
            <div className="glass-panel-elevated rounded-3xl border border-white/10 p-3 shadow-2xl shadow-black/70 sm:p-4">
              <div
                className={`relative h-[330px] overflow-hidden rounded-2xl border border-white/10 transition-[background] duration-500 sm:h-[400px] ${activeTheme.backdrop}`}
              >
                {/* Live Weather Particle Layer */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 overflow-hidden"
                >
                  {PARTICLES.map((p) => {
                    if (weather === "rain") {
                      return (
                        <span
                          key={p.id}
                          className="absolute top-0 h-5 w-[1.5px] rounded-full bg-sky-300/70"
                          style={{
                            left: p.left,
                            animation: `fallRain ${p.duration} linear ${p.delay} infinite`,
                          }}
                        />
                      );
                    }

                    if (weather === "snow") {
                      return (
                        <span
                          key={p.id}
                          className="absolute top-0 rounded-full bg-white/85 shadow-[0_0_8px_rgba(255,255,255,0.6)]"
                          style={{
                            left: p.left,
                            width: `${Math.max(4, p.size - 6)}px`,
                            height: `${Math.max(4, p.size - 6)}px`,
                            animation: `fallParticle ${p.duration} linear ${p.delay} infinite`,
                          }}
                        />
                      );
                    }

                    if (weather === "leaves") {
                      const leafColors = ["#f59e0b", "#f97316", "#f43f5e"];
                      return (
                        <span
                          key={p.id}
                          className="absolute top-0 rounded-tl-full rounded-br-full"
                          style={{
                            left: p.left,
                            width: `${p.size}px`,
                            height: `${p.size * 0.65}px`,
                            backgroundColor: leafColors[p.id % leafColors.length],
                            animation: `fallParticle ${p.duration} linear ${p.delay} infinite`,
                          }}
                        />
                      );
                    }

                    if (weather === "cherry") {
                      const petalColors = ["#fecdd3", "#fda4af", "#fb7185"];
                      return (
                        <span
                          key={p.id}
                          className="absolute top-0 rounded-tr-full rounded-bl-full"
                          style={{
                            left: p.left,
                            width: `${p.size - 2}px`,
                            height: `${p.size - 4}px`,
                            backgroundColor:
                              petalColors[p.id % petalColors.length],
                            animation: `fallParticle ${p.duration} linear ${p.delay} infinite`,
                          }}
                        />
                      );
                    }

                    if (weather === "flowers") {
                      const flowerGlyphs = ["✿", "❀", "❁"];
                      return (
                        <span
                          key={p.id}
                          className="absolute top-0 text-sm text-[#fda4af]"
                          style={{
                            left: p.left,
                            animation: `fallParticle ${p.duration} linear ${p.delay} infinite`,
                          }}
                        >
                          {flowerGlyphs[p.id % flowerGlyphs.length]}
                        </span>
                      );
                    }

                    const emojiGlyphs = ["🎵", "✨", "🎧", "🔥"];
                    return (
                      <span
                        key={p.id}
                        className="absolute top-0 text-sm"
                        style={{
                          left: p.left,
                          animation: `fallParticle ${p.duration} linear ${p.delay} infinite`,
                        }}
                      >
                        {emojiGlyphs[p.id % emojiGlyphs.length]}
                      </span>
                    );
                  })}
                </div>

                {/* Top Wallpaper Badge */}
                <div className="relative z-10 flex items-center justify-between p-4">
                  <span
                    className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[11px] font-medium ${activeTheme.hud} ${activeTheme.title}`}
                  >
                    <span className="h-2 w-2 rounded-full bg-[#22c55e]" />
                    4K Dual-Source Stream ·{" "}
                    {WEATHER_OPTIONS.find((w) => w.id === weather)?.label}
                  </span>

                  <span
                    className={`font-mono-num rounded-full border px-2.5 py-1 text-[11px] font-semibold uppercase ${activeTheme.hud} ${activeTheme.title}`}
                  >
                    {theme} mode
                  </span>
                </div>

                {/* Center Synced Lyric Preview */}
                <div className="relative z-10 mt-10 px-6 text-center sm:mt-14">
                  <p
                    className={`text-2xl font-extrabold tracking-tight sm:text-4xl ${activeTheme.lyric}`}
                  >
                    “Midnight glow across the glass”
                  </p>
                  <p className={`mt-2 text-xs font-medium ${activeTheme.sub}`}>
                    Dual-Source 4K Engine · Auto-pauses in fullscreen games
                  </p>
                </div>

                {/* Bottom Simulated Windows Taskbar + Theme Card */}
                <div className="absolute inset-x-4 bottom-4 z-10">
                  <div
                    className={`flex items-center justify-between rounded-2xl border px-4 py-3 transition-colors duration-300 ${activeTheme.hud}`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-[#f43f5e] to-[#be123c]" />
                      <div>
                        <p className={`text-xs font-bold ${activeTheme.title}`}>
                          Crimson Skyline (4K)
                        </p>
                        <p className={`text-[11px] ${activeTheme.sub}`}>
                          Theme: {theme.toUpperCase()} · Hardware Accelerated
                        </p>
                      </div>
                    </div>

                    <div className="hidden items-center gap-1.5 sm:flex">
                      <span className="h-2 w-2 rounded-full bg-[#22c55e]" />
                      <span
                        className={`font-mono-num text-[11px] ${activeTheme.sub}`}
                      >
                        3840×2160
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
