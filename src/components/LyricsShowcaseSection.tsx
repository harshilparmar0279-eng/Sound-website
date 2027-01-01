"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Sparkles } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

interface LyricStyleCard {
  id: string;
  name: string;
  tag: string;
  description: string;
  sampleLine: string;
}

const ROW_ONE_STYLES: LyricStyleCard[] = [
  {
    id: "pillar-3d",
    name: "Pillar 3D",
    tag: "3D Perspective",
    description: "Architectural depth columns rising behind your taskbar.",
    sampleLine: "ECHOES IN THE DARK",
  },
  {
    id: "sketch",
    name: "Sketch",
    tag: "Ink Wireframe",
    description: "Crisp hand-inked outlines pulsing in time with vocals.",
    sampleLine: "draw the soundwave",
  },
  {
    id: "globe",
    name: "Globe",
    tag: "Orbital Spin",
    description: "Curved spherical lyrics orbiting around album art.",
    sampleLine: "AROUND THE FREQUENCY",
  },
  {
    id: "fly-through",
    name: "Fly-Through",
    tag: "Z-Depth Rush",
    description: "Lines glide smoothly from the horizon toward the screen.",
    sampleLine: "MOVING AT 128 BPM",
  },
];

const ROW_TWO_STYLES: LyricStyleCard[] = [
  {
    id: "bloom",
    name: "Bloom",
    tag: "Crimson Glow",
    description: "Warm rose luminance blooming on each active syllable.",
    sampleLine: "feel the warmth rise",
  },
  {
    id: "lens",
    name: "Lens",
    tag: "Optical Focus",
    description: "Refractive glass magnification band locking the beat.",
    sampleLine: "CRYSTAL CLARITY",
  },
  {
    id: "big-words",
    name: "Big Words",
    tag: "Kinetic Type",
    description: "Bold statement typography built for widescreen monitors.",
    sampleLine: "LOUDER.",
  },
  {
    id: "plus-15",
    name: "+15 More Styles",
    tag: "Full 22-Style Engine",
    description: "Includes Typewriter, Ribbon, Cascade, Matrix & Dual-Lang.",
    sampleLine: "22 PRESETS READY",
  },
];

function StyleMiniPreview({
  styleId,
  sampleLine,
  isSelected,
}: {
  styleId: string;
  sampleLine: string;
  isSelected: boolean;
}) {
  switch (styleId) {
    case "pillar-3d":
      return (
        <div className="relative flex h-24 items-center justify-center overflow-hidden rounded-xl border border-white/[0.06] bg-[#07080a]">
          <div className="flex items-end gap-2 [transform:perspective(400px)_rotateX(22deg)]">
            <span className="rounded bg-white/5 px-2 py-1 text-[10px] font-bold text-zinc-500">
              ECHOES
            </span>
            <span className="rounded border border-[#f43f5e]/40 bg-[#f43f5e]/20 px-2.5 py-2 text-xs font-extrabold tracking-wide text-white shadow-[0_0_18px_rgba(244,63,94,0.4)]">
              IN THE
            </span>
            <span className="rounded bg-white/5 px-2 py-1 text-[10px] font-bold text-zinc-500">
              DARK
            </span>
          </div>
        </div>
      );

    case "sketch":
      return (
        <div className="relative flex h-24 items-center justify-center overflow-hidden rounded-xl border border-white/[0.06] bg-[#07080a]">
          <p
            className="text-lg font-black tracking-wider uppercase transition-transform duration-300"
            style={{
              WebkitTextStroke: isSelected
                ? "1.5px #f43f5e"
                : "1.2px rgba(255,255,255,0.7)",
              color: "transparent",
            }}
          >
            {sampleLine}
          </p>
        </div>
      );

    case "globe":
      return (
        <div className="relative flex h-24 items-center justify-center overflow-hidden rounded-xl border border-white/[0.06] bg-[#07080a]">
          <div className="relative flex h-16 w-16 items-center justify-center rounded-full border border-dashed border-[#f43f5e]/50">
            <div className="h-10 w-10 rounded-full border border-white/15 bg-gradient-to-br from-[#f43f5e]/30 to-transparent" />
            <span className="absolute -top-2 rounded bg-[#0e1015] px-1.5 text-[9px] font-bold tracking-widest text-white">
              ORBIT
            </span>
            <span className="absolute -bottom-2 rounded bg-[#0e1015] px-1.5 text-[9px] font-bold tracking-widest text-[#fda4af]">
              SYNC
            </span>
          </div>
        </div>
      );

    case "fly-through":
      return (
        <div className="relative flex h-24 flex-col items-center justify-center gap-0.5 overflow-hidden rounded-xl border border-white/[0.06] bg-[#07080a]">
          <span className="text-[9px] font-semibold tracking-widest text-zinc-600">
            128 BPM
          </span>
          <span className="text-xs font-bold tracking-wide text-zinc-400">
            MOVING AT
          </span>
          <span className="text-base font-black tracking-tight text-white drop-shadow-[0_0_14px_rgba(244,63,94,0.5)]">
            {sampleLine}
          </span>
        </div>
      );

    case "bloom":
      return (
        <div className="relative flex h-24 items-center justify-center overflow-hidden rounded-xl border border-white/[0.06] bg-[#07080a]">
          <div className="pointer-events-none absolute h-16 w-36 rounded-full bg-[#f43f5e]/30 blur-xl" />
          <p className="relative text-base font-bold tracking-tight text-white drop-shadow-[0_0_18px_rgba(244,63,94,0.95)]">
            {sampleLine}
          </p>
        </div>
      );

    case "lens":
      return (
        <div className="relative flex h-24 items-center justify-center overflow-hidden rounded-xl border border-white/[0.06] bg-[#07080a]">
          <span className="text-xs font-medium tracking-widest text-zinc-600">
            CRYSTAL CLARITY
          </span>
          <div className="absolute inset-x-8 flex h-10 items-center justify-center rounded-full border border-white/20 bg-white/[0.06] backdrop-blur-md">
            <span className="text-xs font-extrabold tracking-widest text-white">
              {sampleLine}
            </span>
          </div>
        </div>
      );

    case "big-words":
      return (
        <div className="relative flex h-24 items-center justify-center overflow-hidden rounded-xl border border-white/[0.06] bg-[#07080a]">
          <span className="text-3xl font-black tracking-tighter text-white">
            LOUD<span className="text-[#f43f5e]">ER.</span>
          </span>
        </div>
      );

    default:
      return (
        <div className="relative flex h-24 flex-wrap items-center justify-center gap-1.5 overflow-hidden rounded-xl border border-white/[0.06] bg-[#07080a] p-3">
          {["Typewriter", "Cascade", "Ribbon", "Dual", "Minimal"].map(
            (pill) => (
              <span
                key={pill}
                className="rounded-full border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[10px] font-medium text-zinc-300"
              >
                {pill}
              </span>
            )
          )}
        </div>
      );
  }
}

export function LyricsShowcaseSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const rowOneRef = useRef<HTMLDivElement>(null);
  const rowTwoRef = useRef<HTMLDivElement>(null);
  const [selectedId, setSelectedId] = useState<string>("pillar-3d");

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        rowOneRef.current,
        { x: 48 },
        {
          x: -72,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        }
      );

      gsap.fromTo(
        rowTwoRef.current,
        { x: -72 },
        {
          x: 48,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const renderCard = (card: LyricStyleCard) => {
    const isSelected = selectedId === card.id;
    return (
      <button
        key={card.id}
        type="button"
        onClick={() => setSelectedId(card.id)}
        className={`glass-panel group flex w-[270px] shrink-0 cursor-pointer flex-col rounded-2xl p-4 text-left transition-[transform,border-color,background-color] duration-200 hover:-translate-y-1 sm:w-[300px] ${
          isSelected
            ? "border-[#f43f5e]/50 bg-[#f43f5e]/[0.07]"
            : "hover:border-white/20"
        }`}
      >
        <StyleMiniPreview
          styleId={card.id}
          sampleLine={card.sampleLine}
          isSelected={isSelected}
        />

        <div className="mt-4 flex items-center justify-between gap-2">
          <h3 className="text-base font-bold text-white">{card.name}</h3>
          <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[10px] font-medium text-zinc-300">
            {card.tag}
          </span>
        </div>

        <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
          {card.description}
        </p>
      </button>
    );
  };

  return (
    <section
      id="lyrics"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-white/[0.06] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#f43f5e]/30 bg-[#f43f5e]/10 px-3 py-1 text-xs font-semibold text-[#fda4af]">
              <Sparkles className="h-3.5 w-3.5" />
              22 Synced Lyric Styles
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              Lyrics That Move Like Stage Lighting.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-zinc-400">
              Automatically synced to Spotify, Apple Music, YouTube Music, and
              local media via Windows Media Session. Switch between 22 live
              shaders and typography modes with zero frame drops.
            </p>
          </div>

          <div className="glass-panel inline-flex items-center gap-3 self-start rounded-2xl px-4 py-3 text-xs text-zinc-300 md:self-auto">
            <span className="h-2 w-2 rounded-full bg-[#22c55e]" />
            <span>
              Selected style:{" "}
              <strong className="text-white">
                {
                  [...ROW_ONE_STYLES, ...ROW_TWO_STYLES].find(
                    (s) => s.id === selectedId
                  )?.name
                }
              </strong>
            </span>
          </div>
        </div>
      </div>

      {/* Opposing Horizontal Scroll-Scrubbed Parallax Rows */}
      <div className="mt-12 space-y-5">
        <div
          ref={rowOneRef}
          className="flex justify-center gap-4 px-4 will-change-transform sm:gap-5"
        >
          {ROW_ONE_STYLES.map(renderCard)}
        </div>

        <div
          ref={rowTwoRef}
          className="flex justify-center gap-4 px-4 will-change-transform sm:gap-5"
        >
          {ROW_TWO_STYLES.map(renderCard)}
        </div>
      </div>
    </section>
  );
}
