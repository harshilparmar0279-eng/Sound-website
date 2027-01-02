"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface SmoothScrollContextValue {
  preloaderDone: boolean;
  markPreloaderDone: () => void;
  scrollTo: (target: string | number | HTMLElement, offset?: number) => void;
  getVelocity: () => number;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  preloaderDone: false,
  markPreloaderDone: () => {},
  scrollTo: () => {},
  getVelocity: () => 0,
});

export function SmoothScrollProvider({
  children,
  defaultPreloaderDone = false,
}: {
  children: React.ReactNode;
  defaultPreloaderDone?: boolean;
}) {
  const [preloaderDone, setPreloaderDone] = useState(defaultPreloaderDone);
  const lenisRef = useRef<Lenis | null>(null);
  const velocityRef = useRef(0);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      return;
    }

    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    const onLenisScroll = (e: Lenis) => {
      velocityRef.current = e.velocity;
      ScrollTrigger.update();
    };

    lenis.on("scroll", onLenisScroll);

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    if (document.fonts?.ready) {
      void document.fonts.ready.then(() => {
        ScrollTrigger.refresh();
      });
    }

    const refreshTimer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 150);

    const onResize = () => {
      ScrollTrigger.refresh();
    };
    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      window.clearTimeout(refreshTimer);
      window.removeEventListener("resize", onResize);
      gsap.ticker.remove(onTick);
      lenis.off("scroll", onLenisScroll);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const markPreloaderDone = useCallback(() => {
    setPreloaderDone(true);
    window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
  }, []);

  const scrollTo = useCallback(
    (target: string | number | HTMLElement, offset = 0) => {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(target, { offset });
        return;
      }
      if (typeof target === "number") {
        window.scrollTo({ top: target + offset, behavior: "smooth" });
      } else if (typeof target === "string") {
        const el = document.querySelector(target);
        el?.scrollIntoView({ behavior: "smooth" });
      } else {
        target.scrollIntoView({ behavior: "smooth" });
      }
    },
    []
  );

  const getVelocity = useCallback(() => velocityRef.current, []);

  return (
    <SmoothScrollContext.Provider
      value={{ preloaderDone, markPreloaderDone, scrollTo, getVelocity }}
    >
      {children}
    </SmoothScrollContext.Provider>
  );
}

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}
