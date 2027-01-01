"use client";

import React, { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { LYRIC_VIDEO_REELS } from "@/config/lyricVideos";

const SHOWCASE_REELS = LYRIC_VIDEO_REELS.slice(0, 5);

export function SwissVideoShowcase() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [muted, setMuted] = useState(true);
  const [missingMap, setMissingMap] = useState<Record<string, boolean>>({});
  const [beat, setBeat] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);

  const activeReel = SHOWCASE_REELS[activeIdx];
  const isFallback = Boolean(missingMap[activeReel.id]);

  useEffect(() => {
    const id = window.setInterval(() => setBeat((b) => (b + 1) % 3), 1400);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const v = videoRef.current;
    if (!v || isFallback) return;

    const markMissing = () => {
      setMissingMap((prev) => ({ ...prev, [activeReel.id]: true }));
    };

    v.addEventListener("error", markMissing);

    const obs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            void v.play().catch((err: unknown) => {
              if (
                err instanceof DOMException &&
                err.name === "NotSupportedError"
              ) {
                markMissing();
              }
            });
          } else {
            v.pause();
          }
        }
      },
      { threshold: 0.35 }
    );

    obs.observe(v);
    return () => {
      obs.disconnect();
      v.removeEventListener("error", markMissing);
    };
  }, [activeReel.id, isFallback]);

  const sampleLines = [
    "FEEL EVERY LYRIC",
    "12 FPS HAND-DRAWN BOIL",
    "4K LIVE WALLPAPER STAGE",
  ];

  return (
    <section
      id="videos"
      className="grid w-full grid-cols-1 border-b border-[#111111] bg-[#FFFFFF] text-[#111111] lg:grid-cols-12"
    >
      {/* Left Column: Numbered Style Selector List */}
      <div className="flex flex-col justify-between border-b border-[#111111] lg:col-span-4 lg:border-r lg:border-b-0">
        <div className="border-b border-[#111111] p-5 sm:p-6">
          <span className="micro-label bg-[#D4FF3E] px-2 py-0.5 text-[#111111]">
            SELF-HOSTED REELS
          </span>
          <h2 className="font-display mt-3 text-3xl font-bold sm:text-4xl">
            LYRIC VIDEOS
          </h2>
        </div>

        <div className="flex flex-1 flex-col divide-y divide-[#111111]">
          {SHOWCASE_REELS.map((reel, idx) => {
            const active = idx === activeIdx;
            return (
              <button
                key={reel.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`flex cursor-pointer items-center justify-between px-5 py-4 text-left transition-colors ${
                  active
                    ? "bg-[#111111] text-[#D4FF3E]"
                    : "bg-[#FFFFFF] text-[#111111] hover:bg-[#F4F4F2]"
                }`}
              >
                <span className="font-mono-num text-xs font-bold tracking-wider uppercase">
                  {String(idx + 1).padStart(2, "0")} {reel.title}
                </span>
                <span className="font-mono-num text-xs">→</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Right Column: 16:9 Self-Hosted Video / Fallback */}
      <div className="bg-[#F4F4F2] p-4 sm:p-6 lg:col-span-8">
        <div className="relative aspect-video w-full overflow-hidden border border-[#111111] bg-[#111111] text-[#FFFFFF]">
          {!isFallback ? (
            <video
              ref={videoRef}
              key={activeReel.src}
              src={activeReel.src}
              muted={muted}
              loop
              playsInline
              preload="metadata"
              onError={() =>
                setMissingMap((prev) => ({ ...prev, [activeReel.id]: true }))
              }
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
              <span className="micro-label border border-[#D4FF3E] bg-[#D4FF3E] px-2.5 py-1 text-[#111111]">
                {activeReel.title}
              </span>
              <p className="font-display mt-4 text-3xl font-bold text-[#FFFFFF] sm:text-5xl">
                {sampleLines[beat]}
              </p>
              <span className="mt-3 font-mono-num text-[11px] text-zinc-400">
                {activeReel.subtitle}
              </span>
            </div>
          )}

          {!isFallback && (
            <button
              type="button"
              onClick={() => setMuted((m) => !m)}
              aria-label={muted ? "Unmute video" : "Mute video"}
              className="absolute right-3 bottom-3 flex h-9 w-9 cursor-pointer items-center justify-center border border-white/25 bg-[#111111] text-[#FFFFFF] hover:bg-[#D4FF3E] hover:text-[#111111]"
            >
              {muted ? (
                <VolumeX className="h-4 w-4" />
              ) : (
                <Volume2 className="h-4 w-4" />
              )}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
