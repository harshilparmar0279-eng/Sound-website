"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useSmoothScroll } from "./SmoothScrollProvider";

const TICKER_TEXT =
  "KINETICS • 22 SYNCED LYRIC STYLES • 4K LIVE WALLPAPERS • 100% FREE WINDOWS APP • ~8 MB NATIVE RUST • ZERO ADS • ";

export function SwissTicker({
  position = "top",
}: {
  position?: "top" | "bottom";
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const { getVelocity } = useSmoothScroll();

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const track = trackRef.current;
    if (!track) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Base horizontal marquee offset driven by GSAP ticker + Lenis scroll velocity
      let xPercent = 0;
      const baseSpeed = 0.035; // gentle leftward drift

      const onTick = () => {
        const vel = getVelocity();
        // Scrolling down (vel > 0) speeds up leftward; scrolling up (vel < 0) reverses direction
        const velocityBoost = gsap.utils.clamp(-0.35, 0.35, vel * 0.012);
        xPercent -= baseSpeed + velocityBoost;

        if (xPercent <= -50) xPercent += 50;
        if (xPercent > 0) xPercent -= 50;

        gsap.set(track, { xPercent });
      };

      gsap.ticker.add(onTick);
      return () => {
        gsap.ticker.remove(onTick);
      };
    });

    return () => mm.revert();
  }, [getVelocity]);

  return (
    <div
      className={`swiss-border w-full overflow-hidden bg-[#D4FF3E] text-[#111111] ${
        position === "top" ? "border-b" : "border-t border-b"
      }`}
    >
      <div
        ref={trackRef}
        className="flex w-max py-2 font-mono-num text-[11px] font-bold tracking-[0.08em] uppercase will-change-transform"
      >
        <span className="whitespace-nowrap pr-2">
          {TICKER_TEXT}
          {TICKER_TEXT}
          {TICKER_TEXT}
        </span>
        <span className="whitespace-nowrap pr-2" aria-hidden="true">
          {TICKER_TEXT}
          {TICKER_TEXT}
          {TICKER_TEXT}
        </span>
      </div>
    </div>
  );
}
