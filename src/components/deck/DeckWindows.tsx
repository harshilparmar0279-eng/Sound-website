"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Activity,
  Disc3,
  Folder,
  Keyboard,
  LayoutGrid,
  Monitor,
  MousePointer2,
  Music,
  PanelBottom,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Volume2,
} from "lucide-react";

export interface DeckSlideMeta {
  num: string;
  title: string;
  caption: string;
}

export const DECK_SLIDES: DeckSlideMeta[] = [
  {
    num: "01",
    title: "Dynamic Island",
    caption: "Hover to peek. Click to expand playback & volume.",
  },
  {
    num: "02",
    title: "Synced Lyric Styles",
    caption: "Switch live styles and backdrops in real time.",
  },
  {
    num: "03",
    title: "Lock Screen & Cover",
    caption: "Click artwork to expand cover or full-screen lyrics.",
  },
  {
    num: "04",
    title: "4K Live Wallpapers",
    caption: "Real-time 4K motion behind your Windows desktop icons.",
  },
  {
    num: "05",
    title: "Desktop Weather",
    caption: "Lightweight 60 FPS ambient particles over your screen.",
  },
  {
    num: "06",
    title: "Studio EQ & Beat Glow",
    caption: "6-band tactile equalizer with reactive window rim light.",
  },
  {
    num: "07",
    title: "Windows Customization",
    caption: "Taskbar frost, custom cursors, telemetry & widgets.",
  },
  {
    num: "08",
    title: "Keycap Sound Sandbox",
    caption: "Type below to hear synthesized mechanical key clicks.",
  },
];

/* =========================================================
   01 / 08 — Dynamic Island
   ========================================================= */
export function DynamicIslandWindow() {
  const [hovered, setHovered] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [playing, setPlaying] = useState(true);
  const [volume, setVolume] = useState(72);
  const [trackIdx, setTrackIdx] = useState(0);

  const tracks = [
    { title: "Obsidian Horizon", artist: "Kairo Signals", progress: 64 },
    { title: "Crimson Reverie", artist: "Nora & Tape", progress: 38 },
    { title: "Glass Telemetry", artist: "Mono Harbour", progress: 81 },
  ];
  const track = tracks[trackIdx];

  return (
    <div className="flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-[#090a0e] p-6">
      <div className="flex flex-1 flex-col items-center justify-start pt-3">
        <div
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onClick={() => setExpanded((prev) => !prev)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setExpanded((prev) => !prev);
            }
          }}
          className={`cursor-pointer overflow-hidden border border-white/15 bg-[#12141a]/95 shadow-[0_20px_50px_rgba(0,0,0,0.85)] backdrop-blur-2xl transition-[width,border-radius,padding] duration-300 ease-out ${
            expanded
              ? "w-full max-w-[390px] rounded-3xl p-4"
              : hovered
              ? "w-[320px] rounded-full px-4 py-2.5"
              : "w-[204px] rounded-full px-3.5 py-2"
          }`}
        >
          <div className="flex items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-2.5">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#f43f5e] to-[#9f1239]">
                <Disc3
                  className={`h-4 w-4 text-white ${
                    playing ? "animate-spin [animation-duration:5s]" : ""
                  }`}
                />
              </div>
              <div className="min-w-0">
                <p className="truncate text-xs font-semibold text-white">
                  {expanded || hovered ? track.title : "Now Playing"}
                </p>
                {(expanded || hovered) && (
                  <p className="truncate text-[10px] text-zinc-400">
                    {track.artist}
                  </p>
                )}
              </div>
            </div>

            <div className="flex h-4 items-end gap-[2.5px] pr-1">
              {[55, 95, 70, 85].map((h, i) => (
                <span
                  key={i}
                  className="w-[2.5px] rounded-full bg-[#f43f5e]"
                  style={{ height: playing ? `${h}%` : "30%" }}
                />
              ))}
            </div>
          </div>

          {(hovered || expanded) && (
            <div className="mt-3">
              <div className="h-1 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-[#f43f5e]"
                  style={{ width: `${track.progress}%` }}
                />
              </div>
            </div>
          )}

          {expanded && (
            <div
              className="mt-4 flex items-center justify-between gap-4 border-t border-white/10 pt-3"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setTrackIdx(
                      (prev) => (prev - 1 + tracks.length) % tracks.length
                    )
                  }
                  aria-label="Previous track"
                  className="cursor-pointer rounded-full p-1.5 text-zinc-300 hover:bg-white/10 hover:text-white"
                >
                  <SkipBack className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setPlaying((p) => !p)}
                  aria-label={playing ? "Pause" : "Play"}
                  className="cursor-pointer rounded-full bg-[#f43f5e] p-2 text-white hover:bg-[#fb7185]"
                >
                  {playing ? (
                    <Pause className="h-3.5 w-3.5" />
                  ) : (
                    <Play className="h-3.5 w-3.5" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setTrackIdx((prev) => (prev + 1) % tracks.length)
                  }
                  aria-label="Next track"
                  className="cursor-pointer rounded-full p-1.5 text-zinc-300 hover:bg-white/10 hover:text-white"
                >
                  <SkipForward className="h-4 w-4" />
                </button>
              </div>

              <div className="flex flex-1 items-center gap-2">
                <Volume2 className="h-3.5 w-3.5 shrink-0 text-zinc-400" />
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={volume}
                  onChange={(e) => setVolume(Number(e.target.value))}
                  aria-label="Dynamic Island volume"
                  className="eq-slider h-1.5 w-full rounded-full bg-white/15"
                />
                <span className="font-mono-num w-8 text-right text-[11px] text-zinc-300">
                  {volume}%
                </span>
              </div>
            </div>
          )}
        </div>
      </div>

      <p className="text-center text-xs text-zinc-500">
        {expanded ? "Click the pill to collapse" : "Hover or click the pill"}
      </p>
    </div>
  );
}

/* =========================================================
   02 / 08 — Synced Lyric Styles (Live Switcher)
   ========================================================= */
const LYRIC_MODES = [
  "Pillar 3D",
  "Sketch",
  "Globe",
  "Fly-Through",
  "Stars",
  "Lens",
  "Terminal",
] as const;
type LyricMode = (typeof LYRIC_MODES)[number];
type BackdropTone = "album" | "black" | "white";

export function LyricSwitcherWindow() {
  const [mode, setMode] = useState<LyricMode>("Pillar 3D");
  const [tone, setTone] = useState<BackdropTone>("album");
  const [beatTick, setBeatTick] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setBeatTick((prev) => (prev + 1) % 4);
    }, 1500);
    return () => window.clearInterval(id);
  }, []);

  const toneClasses: Record<BackdropTone, string> = {
    album:
      "bg-[radial-gradient(circle_at_30%_30%,rgba(244,63,94,0.28),transparent_55%),radial-gradient(circle_at_75%_75%,rgba(245,158,11,0.16),transparent_48%),#140b0e] text-white",
    black: "bg-[#07080a] text-white",
    white: "bg-[#f5f3ee] text-zinc-900",
  };

  const sampleLyrics = [
    "Every bassline shakes the glass",
    "Midnight static turns to gold",
    "Hold the rhythm, let it pass",
    "Sing the words we never told",
  ];

  const activeLine = sampleLyrics[beatTick];

  return (
    <div className="flex h-full flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {LYRIC_MODES.map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMode(m)}
              className={`cursor-pointer rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                mode === m
                  ? "border-[#f43f5e] bg-[#f43f5e] text-white"
                  : "border-white/10 bg-white/[0.04] text-zinc-300 hover:border-white/25 hover:text-white"
              }`}
            >
              {m}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1 rounded-full border border-white/10 bg-black/30 p-1">
          {(["album", "black", "white"] as BackdropTone[]).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTone(t)}
              className={`cursor-pointer rounded-full px-2.5 py-0.5 text-[10px] font-semibold capitalize transition-colors ${
                tone === t
                  ? "bg-white text-zinc-900"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              {t === "album" ? "Album" : t}
            </button>
          ))}
        </div>
      </div>

      <div
        className={`relative flex flex-1 flex-col items-center justify-center overflow-hidden rounded-2xl border border-white/10 p-6 transition-colors duration-300 ${toneClasses[tone]}`}
      >
        {mode === "Stars" && (
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            {[
              "top-6 left-10",
              "top-12 right-16",
              "bottom-10 left-20",
              "bottom-14 right-12",
              "top-24 left-1/3",
              "bottom-20 right-1/3",
            ].map((pos, idx) => (
              <span
                key={idx}
                className={`absolute h-1.5 w-1.5 rounded-full ${pos} ${
                  tone === "white" ? "bg-zinc-900/40" : "bg-white/80"
                } ${beatTick % 2 === idx % 2 ? "scale-125" : "opacity-45"}`}
                style={{ transition: "transform 0.4s ease, opacity 0.4s ease" }}
              />
            ))}
          </div>
        )}

        {mode === "Pillar 3D" && (
          <div className="flex items-end gap-3 [transform:perspective(500px)_rotateX(16deg)]">
            <span className="rounded-lg border border-current/15 bg-current/5 px-3 py-1.5 text-xs font-bold opacity-50">
              {sampleLyrics[(beatTick + 3) % 4].split(" ").slice(0, 2).join(" ")}
            </span>
            <span className="rounded-xl border border-[#f43f5e]/50 bg-[#f43f5e]/20 px-4 py-3 text-lg font-extrabold tracking-tight shadow-[0_0_25px_rgba(244,63,94,0.35)] sm:text-xl">
              {activeLine}
            </span>
          </div>
        )}

        {mode === "Sketch" && (
          <p
            className="text-center text-2xl font-black tracking-wide uppercase italic sm:text-3xl"
            style={{
              WebkitTextStroke:
                tone === "white" ? "1.6px #e11d48" : "1.6px #fbbf24",
              color: "transparent",
            }}
          >
            {activeLine}
          </p>
        )}

        {mode === "Globe" && (
          <div className="relative flex h-28 w-28 items-center justify-center rounded-full border border-dashed border-[#f43f5e]/60">
            <div className="h-18 w-18 rounded-full border border-current/20" />
            <p className="absolute w-64 text-center text-base font-extrabold tracking-tight">
              {activeLine}
            </p>
          </div>
        )}

        {mode === "Fly-Through" && (
          <div className="flex flex-col items-center gap-1 text-center">
            <span className="text-[11px] font-semibold tracking-widest uppercase opacity-40">
              {sampleLyrics[(beatTick + 3) % 4]}
            </span>
            <span className="text-xl font-black tracking-tight sm:text-2xl">
              {activeLine}
            </span>
          </div>
        )}

        {mode === "Stars" && (
          <p className="relative text-center text-xl font-semibold tracking-wide sm:text-2xl">
            {activeLine}
          </p>
        )}

        {mode === "Lens" && (
          <div className="flex items-center justify-center rounded-full border border-current/20 bg-current/5 px-6 py-3 backdrop-blur-md">
            <p className="text-center text-lg font-extrabold tracking-tight sm:text-xl">
              {activeLine}
            </p>
          </div>
        )}

        {mode === "Terminal" && (
          <div className="font-mono-num w-full max-w-md rounded-xl border border-[#22c55e]/30 bg-black/80 p-4 text-xs text-[#22c55e]">
            <p className="text-zinc-500">$ lyrics --sync</p>
            <p className="mt-1.5 font-semibold">
              &gt; {activeLine}
              <span className="ml-1 inline-block h-3.5 w-1.5 animate-pulse bg-[#22c55e] align-middle" />
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

/* =========================================================
   03 / 08 — Lock Screen & Full-Size Cover
   ========================================================= */
export function LockScreenCoverWindow() {
  const [stage, setStage] = useState<"compact" | "cover" | "lyrics">("compact");

  const cycleStage = () => {
    setStage((prev) =>
      prev === "compact" ? "cover" : prev === "cover" ? "lyrics" : "compact"
    );
  };

  return (
    <div
      onClick={cycleStage}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          cycleStage();
        }
      }}
      className="relative flex h-full cursor-pointer flex-col items-center justify-between overflow-hidden rounded-2xl border border-white/10 bg-[radial-gradient(circle_at_50%_35%,rgba(244,63,94,0.26),transparent_60%),#090a0e] p-6 text-center"
    >
      <div>
        <p className="font-mono-num text-4xl font-light tracking-tight text-white">
          09:41
        </p>
        <p className="mt-1 text-xs text-zinc-400">Friday, January 1</p>
      </div>

      {stage === "compact" && (
        <div className="flex w-full max-w-sm items-center gap-3.5 rounded-2xl border border-white/15 bg-white/[0.08] p-3.5 text-left backdrop-blur-xl transition-transform duration-300 hover:scale-[1.02]">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#f43f5e] via-[#be123c] to-[#f59e0b] shadow-lg shadow-[#f43f5e]/30">
            <Disc3 className="h-7 w-7 text-white" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-bold text-white">
              Amber Afterglow
            </p>
            <p className="truncate text-xs text-zinc-300">
              Kairo Signals
            </p>
            <div className="mt-2 h-1 w-full rounded-full bg-white/15">
              <div className="h-full w-2/3 rounded-full bg-[#f43f5e]" />
            </div>
          </div>
        </div>
      )}

      {stage === "cover" && (
        <div className="flex h-36 w-36 items-center justify-center rounded-2xl bg-gradient-to-br from-[#f43f5e] via-[#e11d48] to-[#f59e0b] shadow-[0_0_50px_rgba(244,63,94,0.45)]">
          <Disc3 className="h-16 w-16 animate-spin text-white [animation-duration:10s]" />
        </div>
      )}

      {stage === "lyrics" && (
        <div className="max-w-md space-y-1.5">
          <p className="font-editorial text-2xl font-medium text-white italic sm:text-3xl">
            “Every chord holds the night still.”
          </p>
        </div>
      )}

      <span className="text-[11px] text-zinc-500">
        {stage === "compact"
          ? "Click artwork to expand cover"
          : stage === "cover"
          ? "Click again for lyrics"
          : "Click to return"}
      </span>
    </div>
  );
}

/* =========================================================
   04 / 08 — 4K Live Wallpapers (Realistic Windows Desktop Screen)
   ========================================================= */
type WallpaperPreset = "4K Live" | "HD" | "Dark" | "Light";

export function LiveWallpaperWindow() {
  const [preset, setPreset] = useState<WallpaperPreset>("4K Live");
  const canvasRef = useRef<HTMLCanvasElement>(null);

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
      t += preset === "4K Live" ? 0.018 : preset === "HD" ? 0.012 : 0.008;

      if (preset === "Light") {
        ctx.fillStyle = "#f5f2eb";
        ctx.fillRect(0, 0, w, h);
      } else {
        ctx.fillStyle = "#07080c";
        ctx.fillRect(0, 0, w, h);
      }

      // Smooth flowing aurora / live wallpaper ribbons
      const ribbons =
        preset === "Light"
          ? [
              { color: "rgba(244,63,94,0.22)", amp: 34, freq: 0.008, y: 150 },
              { color: "rgba(245,158,11,0.18)", amp: 28, freq: 0.01, y: 205 },
            ]
          : [
              { color: "rgba(244,63,94,0.34)", amp: 38, freq: 0.008, y: 145 },
              { color: "rgba(245,158,11,0.22)", amp: 30, freq: 0.01, y: 195 },
              { color: "rgba(34,197,94,0.14)", amp: 24, freq: 0.012, y: 240 },
            ];

      ribbons.forEach((r, idx) => {
        ctx.beginPath();
        ctx.moveTo(0, h);
        for (let x = 0; x <= w; x += 12) {
          const yOffset =
            Math.sin(x * r.freq + t + idx * 1.4) * r.amp +
            Math.cos(x * 0.005 - t * 0.7) * 18;
          ctx.lineTo(x, r.y + yOffset);
        }
        ctx.lineTo(w, h);
        ctx.closePath();
        ctx.fillStyle = r.color;
        ctx.fill();
      });

      rafId = window.requestAnimationFrame(draw);
    };

    rafId = window.requestAnimationFrame(draw);
    return () => window.cancelAnimationFrame(rafId);
  }, [preset]);

  const isLightWall = preset === "Light";

  return (
    <div className="flex h-full flex-col gap-3">
      {/* Switcher Bar */}
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-medium text-zinc-400">
          Windows Desktop Preview
        </span>
        <div className="flex flex-wrap gap-1.5">
          {(["4K Live", "HD", "Dark", "Light"] as WallpaperPreset[]).map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setPreset(p)}
              className={`cursor-pointer rounded-full border px-3 py-1 font-mono-num text-[11px] font-semibold transition-colors ${
                preset === p
                  ? "border-[#f43f5e] bg-[#f43f5e] text-white"
                  : "border-white/10 bg-white/[0.04] text-zinc-300 hover:border-white/25 hover:text-white"
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* Realistic Windows Monitor Screen */}
      <div className="relative flex flex-1 flex-col justify-between overflow-hidden rounded-2xl border border-white/15 shadow-inner">
        {/* Animated 4K Wallpaper Canvas */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 h-full w-full object-cover"
        />

        {/* Desktop Layer: Left Icons + Center Floating Lyric Widget */}
        <div className="relative z-10 flex flex-1 items-start justify-between p-4">
          {/* Windows Desktop Icons */}
          <div className="grid grid-cols-1 gap-3">
            {[
              { icon: Monitor, label: "This PC" },
              { icon: Folder, label: "Music" },
              { icon: Music, label: "Playlists" },
            ].map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex w-14 flex-col items-center gap-1 text-center"
              >
                <div
                  className={`flex h-9 w-9 items-center justify-center rounded-xl border backdrop-blur-md ${
                    isLightWall
                      ? "border-black/10 bg-white/75 text-zinc-800"
                      : "border-white/15 bg-black/35 text-white"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                </div>
                <span
                  className={`text-[10px] font-medium drop-shadow-xs ${
                    isLightWall ? "text-zinc-900" : "text-white"
                  }`}
                >
                  {label}
                </span>
              </div>
            ))}
          </div>

          {/* Floating Desktop Music Widget */}
          <div
            className={`my-auto mr-2 max-w-[230px] rounded-2xl border p-3.5 backdrop-blur-xl ${
              isLightWall
                ? "border-black/10 bg-white/80 text-zinc-900"
                : "border-white/15 bg-black/45 text-white"
            }`}
          >
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#22c55e]" />
              <span className="font-mono-num text-[10px] font-semibold opacity-75">
                {preset} · 60 FPS
              </span>
            </div>
            <p className="font-editorial mt-1.5 text-base font-medium italic">
              “Midnight lights on glass”
            </p>
          </div>
        </div>

        {/* Windows 11 Style Bottom Taskbar */}
        <div
          className={`relative z-10 flex h-10 items-center justify-between border-t px-4 backdrop-blur-xl ${
            isLightWall
              ? "border-black/10 bg-white/75 text-zinc-900"
              : "border-white/12 bg-black/55 text-white"
          }`}
        >
          <span className="font-mono-num text-[10px] opacity-60">22°C</span>
          <div className="flex items-center gap-2">
            <span className="h-4 w-4 rounded-sm bg-[#f43f5e]" />
            <span className="h-4 w-4 rounded-sm bg-current opacity-20" />
            <span className="h-4 w-4 rounded-sm bg-current opacity-20" />
            <span className="h-4 w-4 rounded-sm bg-current opacity-20" />
          </div>
          <span className="font-mono-num text-[10px] opacity-80">09:41</span>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   05 / 08 — Desktop Weather Effects
   ========================================================= */
type WeatherKind =
  | "Snow"
  | "Rain"
  | "Leaves"
  | "Cherry Blossom"
  | "Flowers"
  | "Emojis";

const WEATHER_LIST: WeatherKind[] = [
  "Snow",
  "Rain",
  "Leaves",
  "Cherry Blossom",
  "Flowers",
  "Emojis",
];

export function WeatherCanvasWindow() {
  const [weather, setWeather] = useState<WeatherKind>("Cherry Blossom");
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    const width = (canvas.width = canvas.offsetWidth || 520);
    const height = (canvas.height = canvas.offsetHeight || 220);

    const items = Array.from({ length: 34 }, (_, i) => ({
      x: ((i * 53) % width) + 5,
      y: ((i * 37) % height) - 20,
      speedY: 0.7 + (i % 5) * 0.45,
      speedX: weather === "Rain" ? -1.4 : ((i % 3) - 1) * 0.45,
      size: 3 + (i % 4) * 2,
      rot: (i * 0.5) % Math.PI,
      glyph: ["🎵", "✨", "🎧", "🔥"][i % 4],
    }));

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      for (const p of items) {
        p.y += weather === "Rain" ? p.speedY * 3.2 : p.speedY;
        p.x += p.speedX;
        p.rot += 0.02;

        if (p.y > height + 16) {
          p.y = -12;
          p.x = (p.x + width) % width;
        }
        if (p.x < -16) p.x = width + 8;
        if (p.x > width + 16) p.x = -8;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);

        if (weather === "Snow") {
          ctx.fillStyle = "rgba(255,255,255,0.85)";
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.42, 0, Math.PI * 2);
          ctx.fill();
        } else if (weather === "Rain") {
          ctx.rotate(-p.rot);
          ctx.strokeStyle = "rgba(125,211,252,0.72)";
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(-4, 14);
          ctx.stroke();
        } else if (weather === "Leaves") {
          ctx.fillStyle = p.size > 6 ? "#f59e0b" : "#f97316";
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size * 0.8, p.size * 0.42, 0, 0, Math.PI * 2);
          ctx.fill();
        } else if (weather === "Cherry Blossom") {
          ctx.fillStyle = p.size > 6 ? "#fda4af" : "#fecdd3";
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size * 0.72, p.size * 0.45, 0, 0, Math.PI * 2);
          ctx.fill();
        } else if (weather === "Flowers") {
          ctx.fillStyle = "#fda4af";
          ctx.font = `${Math.round(p.size * 1.7)}px sans-serif`;
          ctx.fillText("✿", -4, 4);
        } else {
          ctx.rotate(-p.rot);
          ctx.font = `${Math.round(p.size * 1.6)}px sans-serif`;
          ctx.fillText(p.glyph, -6, 6);
        }

        ctx.restore();
      }

      rafId = window.requestAnimationFrame(draw);
    };

    rafId = window.requestAnimationFrame(draw);
    return () => window.cancelAnimationFrame(rafId);
  }, [weather]);

  return (
    <div className="flex h-full flex-col gap-3">
      <div className="flex flex-wrap gap-1.5">
        {WEATHER_LIST.map((w) => (
          <button
            key={w}
            type="button"
            onClick={() => setWeather(w)}
            className={`cursor-pointer rounded-full border px-3 py-1 text-[11px] font-medium transition-colors ${
              weather === w
                ? "border-[#f43f5e] bg-[#f43f5e] text-white"
                : "border-white/10 bg-white/[0.04] text-zinc-300 hover:border-white/25 hover:text-white"
            }`}
          >
            {w}
          </button>
        ))}
      </div>

      <div className="relative flex flex-1 items-end overflow-hidden rounded-2xl border border-white/10 bg-[radial-gradient(circle_at_30%_30%,rgba(244,63,94,0.18),transparent_55%),#080a0f] p-4">
        <canvas
          ref={canvasRef}
          className="pointer-events-none absolute inset-0 h-full w-full"
        />
        <div className="relative z-10 flex w-full items-center justify-between rounded-xl border border-white/10 bg-black/55 px-3.5 py-2.5 backdrop-blur-md">
          <span className="text-xs font-semibold text-white">
            Weather Overlay · {weather}
          </span>
          <span className="font-mono-num text-[11px] text-[#22c55e]">
            60 FPS
          </span>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   06 / 08 — Pro Studio Equalizer & Beat Glow
   ========================================================= */
const EQ_BANDS = ["60", "170", "350", "1K", "3.5K", "10K"];
const EQ_PRESETS: Record<string, number[]> = {
  Flat: [0, 0, 0, 0, 0, 0],
  "Bass Boost": [7, 5, 2, 0, 1, 2],
  Vocal: [-2, -1, 1, 5, 6, 4],
  Club: [6, 3, -1, 2, 4, 5],
};
type GlowMode = "Rim" | "Edges" | "Corners" | "Sides";

export function StudioEqBeatGlowWindow() {
  const [preset, setPreset] = useState("Bass Boost");
  const [bands, setBands] = useState<number[]>(EQ_PRESETS["Bass Boost"]);
  const [glow, setGlow] = useState<GlowMode>("Rim");

  const svgPath = useMemo(() => {
    const w = 360;
    const h = 76;
    const padX = 16;
    const usable = w - padX * 2;
    const midY = h / 2;
    const scaleY = (h * 0.36) / 9;
    const pts = bands.map((v, i) => ({
      x: padX + (usable / (bands.length - 1)) * i,
      y: midY - v * scaleY,
    }));
    let d = `M ${pts[0].x} ${pts[0].y}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const cx = (pts[i].x + pts[i + 1].x) / 2;
      d += ` C ${cx} ${pts[i].y}, ${cx} ${pts[i + 1].y}, ${pts[i + 1].x} ${pts[i + 1].y}`;
    }
    return d;
  }, [bands]);

  const glowStyle: Record<GlowMode, string> = {
    Rim: "shadow-[inset_0_0_28px_rgba(244,63,94,0.35)] border-[#f43f5e]/55",
    Edges:
      "shadow-[inset_0_16px_26px_-12px_rgba(244,63,94,0.5),inset_0_-16px_26px_-12px_rgba(244,63,94,0.5)] border-white/15",
    Corners:
      "shadow-[inset_18px_18px_32px_-18px_rgba(244,63,94,0.65),inset_-18px_-18px_32px_-18px_rgba(245,158,11,0.5)] border-white/15",
    Sides:
      "shadow-[inset_18px_0_26px_-12px_rgba(244,63,94,0.55),inset_-18px_0_26px_-12px_rgba(244,63,94,0.55)] border-white/15",
  };

  return (
    <div
      className={`flex h-full flex-col justify-between rounded-2xl border bg-[#08090d] p-4 transition-shadow duration-300 ${glowStyle[glow]}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1">
          {Object.keys(EQ_PRESETS).map((name) => (
            <button
              key={name}
              type="button"
              onClick={() => {
                setPreset(name);
                setBands([...EQ_PRESETS[name]]);
              }}
              className={`cursor-pointer rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${
                preset === name
                  ? "border-[#f43f5e] bg-[#f43f5e] text-white"
                  : "border-white/10 bg-white/[0.04] text-zinc-400 hover:text-white"
              }`}
            >
              {name}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1">
          {(["Rim", "Edges", "Corners", "Sides"] as GlowMode[]).map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => setGlow(g)}
              className={`cursor-pointer rounded-md px-2 py-0.5 text-[10px] font-semibold ${
                glow === g
                  ? "bg-white text-zinc-900"
                  : "bg-white/5 text-zinc-400 hover:text-white"
              }`}
            >
              {g}
            </button>
          ))}
        </div>
      </div>

      <div className="my-2 rounded-xl border border-white/[0.06] bg-black/50 px-2 py-1">
        <svg viewBox="0 0 360 76" className="h-16 w-full" preserveAspectRatio="none">
          <line
            x1="16"
            y1="38"
            x2="344"
            y2="38"
            stroke="rgba(255,255,255,0.08)"
            strokeDasharray="4 4"
          />
          <path
            d={svgPath}
            fill="none"
            stroke="#f43f5e"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      </div>

      <div className="grid grid-cols-6 gap-1.5">
        {EQ_BANDS.map((label, idx) => (
          <div
            key={label}
            className="flex flex-col items-center rounded-lg border border-white/[0.06] bg-white/[0.02] px-1 py-2"
          >
            <span className="font-mono-num text-[10px] text-[#fda4af]">
              {bands[idx] > 0 ? `+${bands[idx]}` : bands[idx]}
            </span>
            <input
              type="range"
              min={-9}
              max={9}
              step={1}
              value={bands[idx]}
              onChange={(e) => {
                const v = Number(e.target.value);
                setPreset("Custom");
                setBands((prev) => prev.map((b, i) => (i === idx ? v : b)));
              }}
              aria-label={`${label}Hz band`}
              className="eq-slider my-2 h-1.5 w-full rounded-full bg-white/15"
            />
            <span className="font-mono-num text-[9px] text-zinc-400">
              {label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================================================
   07 / 08 — Windows Customization Suite
   ========================================================= */
export function CustomizationSuiteWindow() {
  const [taskbarLook, setTaskbarLook] = useState<"Frost" | "Capsule" | "Clear">(
    "Frost"
  );
  const [cursorPack, setCursorPack] = useState<"Crimson Ring" | "Minimal Dot">(
    "Crimson Ring"
  );
  const [widgetsEnabled, setWidgetsEnabled] = useState({
    telemetry: true,
    clock: true,
    miniPlayer: true,
  });

  return (
    <div className="grid h-full grid-cols-2 gap-3">
      <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#0b0d12] p-3.5">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-white">
          <PanelBottom className="h-3.5 w-3.5 text-[#f43f5e]" />
          Taskbar Look
        </span>
        <div className="my-2 flex gap-1.5">
          {(["Frost", "Capsule", "Clear"] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTaskbarLook(t)}
              className={`cursor-pointer rounded-md px-2 py-1 text-[10px] font-medium ${
                taskbarLook === t
                  ? "bg-[#f43f5e] text-white"
                  : "bg-white/5 text-zinc-400 hover:text-white"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
        <div
          className={`flex h-7 items-center justify-center border px-3 text-[10px] text-zinc-300 ${
            taskbarLook === "Capsule"
              ? "mx-3 rounded-full border-white/20 bg-white/10 backdrop-blur-md"
              : taskbarLook === "Clear"
              ? "rounded-lg border-transparent bg-transparent"
              : "rounded-lg border-white/15 bg-white/[0.08] backdrop-blur-md"
          }`}
        >
          {taskbarLook}
        </div>
      </div>

      <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#0b0d12] p-3.5">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-white">
          <MousePointer2 className="h-3.5 w-3.5 text-[#f43f5e]" />
          Custom Cursors
        </span>
        <div className="flex gap-1.5">
          {(["Crimson Ring", "Minimal Dot"] as const).map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCursorPack(c)}
              className={`cursor-pointer rounded-md px-2 py-1 text-[10px] font-medium ${
                cursorPack === c
                  ? "bg-white text-zinc-900"
                  : "bg-white/5 text-zinc-400 hover:text-white"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        <p className="text-[11px] text-zinc-400">{cursorPack}</p>
      </div>

      <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#0b0d12] p-3.5">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-white">
          <Activity className="h-3.5 w-3.5 text-[#22c55e]" />
          System Info
        </span>
        <div className="font-mono-num space-y-1 text-[11px] text-zinc-300">
          <div className="flex justify-between">
            <span>CPU</span>
            <span className="text-[#22c55e]">0.4%</span>
          </div>
          <div className="flex justify-between">
            <span>RAM</span>
            <span>18 MB</span>
          </div>
          <div className="flex justify-between">
            <span>Audio</span>
            <span className="text-[#fda4af]">48 kHz</span>
          </div>
        </div>
      </div>

      <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#0b0d12] p-3.5">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-white">
          <LayoutGrid className="h-3.5 w-3.5 text-[#f43f5e]" />
          Widgets
        </span>
        <div className="flex flex-wrap gap-1.5">
          {(
            [
              ["telemetry", "Telemetry"],
              ["clock", "Clock"],
              ["miniPlayer", "Player"],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() =>
                setWidgetsEnabled((prev) => ({
                  ...prev,
                  [key]: !prev[key],
                }))
              }
              className={`cursor-pointer rounded-md border px-2 py-1 text-[10px] font-medium ${
                widgetsEnabled[key]
                  ? "border-[#22c55e]/50 bg-[#22c55e]/15 text-[#22c55e]"
                  : "border-white/10 bg-white/5 text-zinc-500"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        <span className="text-[10px] text-zinc-400">Snap-grid active</span>
      </div>
    </div>
  );
}

/* =========================================================
   08 / 08 — Interactive Keycap Sound Sandbox
   ========================================================= */
type KeycapProfile = "Thock" | "Crisp" | "Soft";

export function KeycapSandboxWindow() {
  const [profile, setProfile] = useState<KeycapProfile>("Thock");
  const [text, setText] = useState("");
  const [wpm, setWpm] = useState(0);
  const [lastKeyFlash, setLastKeyFlash] = useState(false);
  const startTimeRef = useRef<number | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);

  const playKeyClick = (selectedProfile: KeycapProfile) => {
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return;

      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtx();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === "suspended") {
        void ctx.resume();
      }

      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const oscGain = ctx.createGain();
      osc.type = selectedProfile === "Soft" ? "sine" : "triangle";

      const baseFreq =
        selectedProfile === "Thock"
          ? 165
          : selectedProfile === "Crisp"
          ? 420
          : 220;
      osc.frequency.setValueAtTime(baseFreq, now);
      osc.frequency.exponentialRampToValueAtTime(55, now + 0.045);

      oscGain.gain.setValueAtTime(
        selectedProfile === "Soft" ? 0.12 : 0.24,
        now
      );
      oscGain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);

      osc.connect(oscGain);
      oscGain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.055);

      const bufferSize = Math.floor(ctx.sampleRate * 0.025);
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.3));
      }

      const noise = ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.value =
        selectedProfile === "Crisp"
          ? 2900
          : selectedProfile === "Thock"
          ? 1100
          : 850;
      filter.Q.value = 1.6;

      const noiseGain = ctx.createGain();
      noiseGain.gain.setValueAtTime(
        selectedProfile === "Crisp" ? 0.3 : 0.18,
        now
      );
      noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.025);

      noise.connect(filter);
      filter.connect(noiseGain);
      noiseGain.connect(ctx.destination);
      noise.start(now);
    } catch {
      // Ignore audio errors
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const val = e.target.value;
    setText(val);

    if (!val.trim()) {
      startTimeRef.current = null;
      setWpm(0);
      return;
    }

    if (!startTimeRef.current) {
      startTimeRef.current = Date.now();
    }

    const elapsedMinutes = Math.max(
      (Date.now() - startTimeRef.current) / 60000,
      0.04
    );
    const words = val.trim().length / 5;
    setWpm(Math.min(Math.round(words / elapsedMinutes), 240));
  };

  return (
    <div className="flex h-full flex-col justify-between gap-3 rounded-2xl border border-white/10 bg-[#08090d] p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Keyboard
            className={`h-4 w-4 transition-transform duration-100 ${
              lastKeyFlash ? "scale-125 text-[#f43f5e]" : "text-zinc-400"
            }`}
          />
          <span className="font-mono-num text-xs font-semibold text-white">
            {wpm} words a minute
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          {(["Thock", "Crisp", "Soft"] as KeycapProfile[]).map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => {
                setProfile(p);
                playKeyClick(p);
              }}
              className={`cursor-pointer rounded-full border px-2.5 py-0.5 text-[11px] font-medium transition-colors ${
                profile === p
                  ? "border-[#f43f5e] bg-[#f43f5e] text-white"
                  : "border-white/10 bg-white/[0.04] text-zinc-400 hover:text-white"
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      <textarea
        value={text}
        onChange={handleInputChange}
        onKeyDown={() => {
          playKeyClick(profile);
          setLastKeyFlash(true);
          window.setTimeout(() => setLastKeyFlash(false), 90);
        }}
        placeholder="Type here to hear mechanical keycaps..."
        rows={4}
        className="w-full flex-1 resize-none rounded-xl border border-white/10 bg-black/50 p-3.5 text-sm leading-relaxed text-white placeholder-zinc-500 outline-none focus:border-[#f43f5e]/60"
      />

      <div className="flex items-center justify-between text-[11px] text-zinc-500">
        <span>Synthesized live in browser</span>
        <button
          type="button"
          onClick={() => {
            setText("");
            setWpm(0);
            startTimeRef.current = null;
          }}
          className="cursor-pointer hover:text-white"
        >
          Reset
        </button>
      </div>
    </div>
  );
}
