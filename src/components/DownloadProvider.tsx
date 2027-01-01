"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { Check, ExternalLink, X } from "lucide-react";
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
      // Ignore storage errors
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
        .catch(() => {})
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

      {/* Sharp Swiss Post-Click SmartScreen Toast */}
      <div
        role="status"
        aria-live="polite"
        className={`fixed right-4 bottom-4 left-4 z-50 mx-auto max-w-md transition-[transform,opacity] duration-300 ease-out sm:left-auto ${
          toastOpen
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none translate-y-6 opacity-0"
        }`}
      >
        <div className="relative border border-[#111111] bg-[#111111] p-4 text-[#FFFFFF]">
          <div className="flex items-start gap-3">
            <div className="flex h-7 w-7 shrink-0 items-center justify-center bg-[#D4FF3E] text-[#111111]">
              <Check className="h-4 w-4 stroke-[3]" />
            </div>

            <div className="min-w-0 flex-1 pr-6">
              <p className="micro-label text-[#D4FF3E]">DOWNLOAD STARTED</p>
              <p className="mt-1 text-xs leading-relaxed text-zinc-200">
                If Windows SmartScreen appears, click{" "}
                <strong className="text-white">More info → Run anyway</strong>.
              </p>

              {!isPlaceholder && (
                <a
                  href={appConfig.downloadUrl}
                  download
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1 font-mono-num text-[11px] font-medium text-[#D4FF3E] underline"
                >
                  Direct link <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </div>

            <button
              type="button"
              onClick={closeToast}
              aria-label="Dismiss notification"
              className="absolute top-3 right-3 cursor-pointer p-1 text-zinc-400 hover:text-white"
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
