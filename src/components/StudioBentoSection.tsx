"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Activity,
  Cpu,
  MousePointer2,
  PanelBottom,
  Sliders,
  Sparkles,
  Volume2,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const BANDS = ["60 Hz", "170 Hz", "350 Hz", "1 kHz", "3.5 kHz", "10 kHz"];

const EQ_PRESETS: Record<string, number[]> = {
  "Studio Warm": [4, 2, -1, 1, 3, 4],
  "Bass Boost": [7, 5, 2, 0, 1, 2],
  "Vocal Air": [-2, -1, 1, 5, 6, 4],
  "Late Night": [3, 1, 0, 2, -2, -3],
  Flat: [0, 0, 0, 0, 0, 0],
};

function buildCurvePath(values: number[], width: number, height: number): string {
  const paddingX = 24;
  const usableW = width - paddingX * 2;
  const midY = height / 2;
  const scaleY = (height * 0.36) / 9;

  const points = values.map((val, idx) => ({
    x: paddingX + (usableW / (values.length - 1)) * idx,
    y: midY - val * scaleY,
  }));

  if (points.length === 0) return "";
  let d = `M ${points[0].x} ${points[0].y}`;
  for (let i = 0; i < points.length - 1; i++) {
    const curr = points[i];
    const next = points[i + 1];
    const ctrlX = (curr.x + next.x) / 2;
    d += ` C ${ctrlX} ${curr.y}, ${ctrlX} ${next.y}, ${next.x} ${next.y}`;
  }
  return d;
}

const BENTO_FEATURES = [
  {
    id: "beat-glow",
    title: "Beat Glow",
    badge: "Reactive Aura",
    description:
      "Edge-lit ambient bass glow around your display frame that breathes in real time with sub-bass transients.",
    icon: Sparkles,
    stat: "0.2ms latency",
  },
  {
    id: "custom-cursors",
    title: "Custom Cursors",
    badge: "Windows Pointer",
    description:
      "Precision vector cursor packs with subtle beat rings and crisp high-DPI scaling on 144Hz+ monitors.",
    icon: MousePointer2,
    stat: "HiDPI Crisp",
  },
  {
    id: "taskbar-look",
    title: "Taskbar Look",
    badge: "Win 10 / 11",
    description:
      "Switch between translucent frost, floating capsule, or clean auto-hide Windows taskbar styling in one click.",
    icon: PanelBottom,
    stat: "Zero Explorer lag",
  },
  {
    id: "system-info",
    title: "System Info",
    badge: "Live Telemetry",
    description:
      "Minimalist desktop widget showing live CPU, GPU temperature, RAM load, and active audio sample rate.",
    icon: Activity,
    stat: "48kHz / 24-bit",
  },
  {
    id: "low-end-gpu",
    title: "Low-End GPU Optimization",
    badge: "~8 MB Native Rust",
    description:
      "Built on Tauri v2 + Rust instead of heavy Electron. Uses minimal VRAM and auto-suspends shaders when gaming.",
    icon: Cpu,
    stat: "< 0.5% CPU idle",
  },
];

export function StudioBentoSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const [activePreset, setActivePreset] = useState<string>("Studio Warm");
  const [bands, setBands] = useState<number[]>(EQ_PRESETS["Studio Warm"]);
  const [winVolume, setWinVolume] = useState<number>(74);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cardElements = cardsRef.current?.querySelectorAll(".bento-card");
      if (!cardElements || cardElements.length === 0) return;

      gsap.fromTo(
        cardElements,
        {
          y: 56,
          rotateX: 6,
          opacity: 0.35,
        },
        {
          y: 0,
          rotateX: 0,
          opacity: 1,
          stagger: 0.08,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 82%",
            end: "center 52%",
            scrub: 1,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const svgWidth = 480;
  const svgHeight = 120;

  const linePath = useMemo(
    () => buildCurvePath(bands, svgWidth, svgHeight),
    [bands]
  );

  const areaPath = useMemo(() => {
    if (!linePath) return "";
    return `${linePath} L ${svgWidth - 24} ${svgHeight} L 24 ${svgHeight} Z`;
  }, [linePath]);

  const handlePreset = (name: string) => {
    setActivePreset(name);
    setBands([...EQ_PRESETS[name]]);
  };

  const handleBandChange = (index: number, val: number) => {
    setActivePreset("Custom");
    setBands((prev) => prev.map((b, i) => (i === index ? val : b)));
  };

  return (
    <section
      id="audio"
      ref={sectionRef}
      className="relative border-t border-white/[0.06] py-20 sm:py-28"
    >
      <div id="customize" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#f43f5e]/30 bg-[#f43f5e]/10 px-3 py-1 text-xs font-semibold text-[#fda4af]">
            <Sliders className="h-3.5 w-3.5" />
            Pro Studio Audio &amp; Windows Customization
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Studio Equalizer Meets Native Rust Control.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-zinc-400">
            Shape your sound with a 6-band visual EQ curve synced to Windows
            master volume, and personalize every pixel of your desktop without
            bloating memory.
          </p>
        </div>

        {/* Bento Grid */}
        <div
          ref={cardsRef}
          className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12"
          style={{ perspective: "1200px" }}
        >
          {/* Large Featured Card: 6-Band Pro Studio Equalizer */}
          <div className="bento-card glass-panel-elevated rounded-3xl p-6 will-change-transform md:col-span-2 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#22c55e]" />
                  <span className="text-xs font-semibold tracking-wider text-zinc-400 uppercase">
                    Pro Studio Equalizer
                  </span>
                </div>
                <h3 className="mt-1 text-xl font-bold text-white">
                  6-Band Visual EQ Curve
                </h3>
              </div>

              {/* Windows Volume Sync Pill */}
              <div className="glass-panel flex items-center gap-3 rounded-xl px-3 py-2">
                <Volume2 className="h-4 w-4 text-[#f43f5e]" />
                <span className="text-xs text-zinc-300">Win Vol</span>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={winVolume}
                  onChange={(e) => setWinVolume(Number(e.target.value))}
                  aria-label="Windows volume sync"
                  className="eq-slider h-1.5 w-20 rounded-full bg-white/15"
                />
                <span className="font-mono-num w-8 text-right text-xs font-semibold text-white">
                  {winVolume}%
                </span>
              </div>
            </div>

            {/* Presets */}
            <div className="mt-4 flex flex-wrap gap-2">
              {Object.keys(EQ_PRESETS).map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => handlePreset(preset)}
                  className={`cursor-pointer rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                    activePreset === preset
                      ? "border-[#f43f5e]/60 bg-[#f43f5e]/20 text-white"
                      : "border-white/10 bg-white/[0.03] text-zinc-400 hover:border-white/20 hover:text-white"
                  }`}
                >
                  {preset}
                </button>
              ))}
            </div>

            {/* Live SVG Frequency Curve */}
            <div className="mt-5 overflow-hidden rounded-2xl border border-white/[0.07] bg-[#07080a] p-3">
              <svg
                viewBox={`0 0 ${svgWidth} ${svgHeight}`}
                className="h-28 w-full"
                preserveAspectRatio="none"
              >
                <defs>
                  <linearGradient id="eqRoseFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#f43f5e" stopOpacity="0.35" />
                    <stop offset="100%" stopColor="#f43f5e" stopOpacity="0.0" />
                  </linearGradient>
                </defs>
                {/* 0 dB center guide */}
                <line
                  x1="24"
                  y1={svgHeight / 2}
                  x2={svgWidth - 24}
                  y2={svgHeight / 2}
                  stroke="rgba(255,255,255,0.08)"
                  strokeDasharray="4 4"
                />
                <path d={areaPath} fill="url(#eqRoseFill)" />
                <path
                  d={linePath}
                  fill="none"
                  stroke="#f43f5e"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            {/* 6 Studio Faders */}
            <div className="mt-5 grid grid-cols-3 gap-2.5 sm:grid-cols-6 sm:gap-3">
              {BANDS.map((freq, idx) => (
                <div
                  key={freq}
                  className="flex flex-col items-center rounded-xl border border-white/[0.06] bg-white/[0.02] px-2.5 py-3 sm:px-1.5"
                >
                  <span className="font-mono-num whitespace-nowrap text-[11px] font-semibold text-[#fda4af]">
                    {bands[idx] > 0 ? `+${bands[idx]}` : bands[idx]} dB
                  </span>
                  <input
                    type="range"
                    min={-9}
                    max={9}
                    step={1}
                    value={bands[idx]}
                    onChange={(e) =>
                      handleBandChange(idx, Number(e.target.value))
                    }
                    aria-label={`${freq} equalizer band`}
                    className="eq-slider my-3 h-1.5 w-full rounded-full bg-white/15"
                  />
                  <span className="font-mono-num whitespace-nowrap text-[10px] text-zinc-400">
                    {freq}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right/Bottom Bento Feature Cards */}
          {BENTO_FEATURES.map((feature, idx) => {
            const Icon = feature.icon;
            const spanClass =
              idx === 0
                ? "lg:col-span-5"
                : idx === 1
                ? "lg:col-span-4"
                : idx === 2
                ? "lg:col-span-4"
                : idx === 3
                ? "lg:col-span-4"
                : "md:col-span-2 lg:col-span-12";

            const isWideBanner = idx === 4;

            return (
              <div
                key={feature.id}
                className={`bento-card glass-panel group flex flex-col justify-between rounded-3xl p-6 will-change-transform transition-[border-color,background-color] duration-200 hover:border-white/20 hover:bg-white/[0.05] ${spanClass}`}
              >
                <div
                  className={
                    isWideBanner
                      ? "flex flex-col justify-between gap-6 lg:flex-row lg:items-center"
                      : ""
                  }
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#f43f5e]/30 bg-[#f43f5e]/10 text-[#f43f5e]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium text-zinc-300">
                        {feature.badge}
                      </span>
                    </div>

                    <h3 className="mt-5 text-lg font-bold text-white">
                      {feature.title}
                    </h3>
                    <p
                      className={`mt-2 text-sm leading-relaxed text-zinc-400 ${
                        isWideBanner ? "max-w-2xl" : ""
                      }`}
                    >
                      {feature.description}
                    </p>
                  </div>

                  <div
                    className={`flex items-center gap-2 ${
                      isWideBanner
                        ? "shrink-0 rounded-2xl border border-[#22c55e]/25 bg-[#22c55e]/10 px-4 py-3"
                        : "mt-6 border-t border-white/[0.06] pt-4"
                    }`}
                  >
                    <span className="h-2 w-2 rounded-full bg-[#22c55e]" />
                    <span className="font-mono-num text-xs font-semibold text-white">
                      {feature.stat}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
