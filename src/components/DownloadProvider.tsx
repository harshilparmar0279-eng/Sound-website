"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { CheckCircle2, X, ExternalLink } from "lucide-react";
import { appConfig, isPlaceholderDownloadUrl } from "@/config/app";

type CounterSource = "upstash" | "github" | "local";

interface DownloadContextValue {
  count: number;
  source: CounterSource;
  isLoaded: boolean;
  isDownloading: boolean;
  justIncremented: boolean;
  hasDownloaded: boolean;
  toastOpen: boolean;
  closeToast: () => void;
  triggerDownload: () => void;
}

const DownloadContext = createContext<DownloadContextValue | null>(null);

const THROTTLE_STORAGE_KEY = "mc_dl_last_at";
const THROTTLE_MS = 5000;

export function DownloadProvider({ children }: { children: React.ReactNode }) {
  const [count, setCount] = useState<number>(1420);
  const [source, setSource] = useState<CounterSource>("local");
  const [isLoaded, setIsLoaded] = useState<boolean>(false);
  const [isDownloading, setIsDownloading] = useState<boolean>(false);
  const [justIncremented, setJustIncremented] = useState<boolean>(false);
  const [hasDownloaded, setHasDownloaded] = useState<boolean>(false);
  const [toastOpen, setToastOpen] = useState<boolean>(false);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/downloads", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { count?: number; source?: CounterSource } | null) => {
        if (!active || !data) return;
        if (typeof data.count === "number") {
          setCount(data.count);
        }
        if (data.source) {
          setSource(data.source);
        }
        setIsLoaded(true);
      })
      .catch(() => {
        if (active) setIsLoaded(true);
      });

    return () => {
      active = false;
    };
  }, []);

  const closeToast = useCallback(() => {
    setToastOpen(false);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
      toastTimerRef.current = null;
    }
  }, []);

  const startInstallerDownload = useCallback(() => {
    const url = appConfig.downloadUrl;
    if (isPlaceholderDownloadUrl(url)) {
      return;
    }
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.setAttribute("download", "");
    anchor.rel = "noopener noreferrer";
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
  }, []);

  const triggerDownload = useCallback(() => {
    const now = Date.now();
    let throttled = false;
    try {
      const lastStr = window.localStorage.getItem(THROTTLE_STORAGE_KEY);
      if (lastStr && now - Number(lastStr) < THROTTLE_MS) {
        throttled = true;
      } else {
        window.localStorage.setItem(THROTTLE_STORAGE_KEY, String(now));
      }
    } catch {
      // Ignore storage access failures in strict privacy contexts
    }

    setIsDownloading(true);
    setHasDownloaded(true);
    setToastOpen(true);

    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastOpen(false);
    }, 12000);

    if (!throttled) {
      setCount((prev) => prev + 1);
      setJustIncremented(true);
      window.setTimeout(() => setJustIncremented(false), 1800);

      fetch("/api/downloads", {
        method: "POST",
        keepalive: true,
        headers: { "Content-Type": "application/json" },
      })
        .then((res) => (res.ok ? res.json() : null))
        .then((data: { count?: number; source?: CounterSource } | null) => {
          if (data && typeof data.count === "number") {
            setCount(data.count);
          }
          if (data?.source) {
            setSource(data.source);
          }
        })
        .catch(() => {
          // Optimistic UI count remains smooth
        })
        .finally(() => {
          window.setTimeout(() => setIsDownloading(false), 500);
        });
    } else {
      window.setTimeout(() => setIsDownloading(false), 400);
    }

    startInstallerDownload();
  }, [startInstallerDownload]);

  const isPlaceholder = isPlaceholderDownloadUrl(appConfig.downloadUrl);

  return (
    <DownloadContext.Provider
      value={{
        count,
        source,
        isLoaded,
        isDownloading,
        justIncremented,
        hasDownloaded,
        toastOpen,
        closeToast,
        triggerDownload,
      }}
    >
      {children}

      {/* Post-click SmartScreen Toast / Drawer */}
      <div
        role="status"
        aria-live="polite"
        className={`fixed right-4 bottom-4 left-4 z-50 mx-auto max-w-md transition-[transform,opacity] duration-300 ease-out sm:left-auto ${
          toastOpen
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none translate-y-6 opacity-0"
        }`}
      >
        <div className="glass-panel-elevated relative overflow-hidden rounded-2xl p-4 shadow-2xl shadow-black/70">
          <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#22c55e] via-[#f43f5e] to-[#f43f5e]/40" />

          <div className="flex items-start gap-3">
            <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#22c55e]/30 bg-[#22c55e]/15 text-[#22c55e]">
              <CheckCircle2 className="h-5 w-5" />
            </div>

            <div className="min-w-0 flex-1 pr-6">
              <p className="text-sm font-semibold text-white">
                Download started!
              </p>
              <p className="mt-1 text-xs leading-relaxed text-zinc-300">
                If Windows SmartScreen appears, click{" "}
                <span className="rounded bg-white/10 px-1.5 py-0.5 font-medium text-white">
                  More info
                </span>{" "}
                →{" "}
                <span className="rounded bg-[#f43f5e]/20 px-1.5 py-0.5 font-medium text-[#fda4af]">
                  Run anyway
                </span>
                .
              </p>

              <div className="mt-2.5 flex flex-wrap items-center gap-3 text-[11px] text-zinc-400">
                {!isPlaceholder && (
                  <a
                    href={appConfig.downloadUrl}
                    download
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-[#fda4af] hover:text-white"
                  >
                    Direct link <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={closeToast}
              aria-label="Dismiss notification"
              className="absolute top-3 right-3 rounded-lg p-1 text-zinc-400 transition-colors hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </DownloadContext.Provider>
  );
}

export function useDownloads() {
  const ctx = useContext(DownloadContext);
  if (!ctx) {
    throw new Error("useDownloads must be used inside DownloadProvider");
  }
  return ctx;
}
