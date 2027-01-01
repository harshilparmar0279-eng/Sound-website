"use client";

import React from "react";
import { Download } from "lucide-react";
import { useDownloads } from "./DownloadProvider";

interface DownloadButtonProps {
  variant?: "primary" | "compact";
  label?: string;
  className?: string;
}

export function DownloadButton({
  variant = "primary",
  label = "Download Free for Windows",
  className = "",
}: DownloadButtonProps) {
  const { triggerDownload, isDownloading } = useDownloads();

  if (variant === "compact") {
    return (
      <button
        type="button"
        onClick={triggerDownload}
        className={`group relative inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#f43f5e] px-4 py-2 text-xs font-semibold text-white shadow-[0_0_24px_rgba(244,63,94,0.35)] transition-[transform,background-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:bg-[#fb7185] hover:shadow-[0_0_32px_rgba(244,63,94,0.55)] active:translate-y-0 ${className}`}
      >
        <Download
          className={`h-3.5 w-3.5 transition-transform duration-200 ${
            isDownloading ? "translate-y-0.5" : "group-hover:translate-y-0.5"
          }`}
        />
        <span>{label}</span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={triggerDownload}
      className={`group relative inline-flex cursor-pointer items-center justify-center gap-3 overflow-hidden rounded-full bg-[#f43f5e] px-8 py-4 text-base font-semibold text-white shadow-[0_12px_40px_-8px_rgba(244,63,94,0.6)] transition-[transform,background-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:bg-[#fb7185] hover:shadow-[0_18px_50px_-8px_rgba(244,63,94,0.75)] active:translate-y-0 ${className}`}
    >
      <span className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/15 to-transparent opacity-60" />
      <Download
        className={`relative h-5 w-5 transition-transform duration-200 ${
          isDownloading ? "translate-y-0.5" : "group-hover:translate-y-0.5"
        }`}
      />
      <span className="relative">{label}</span>
    </button>
  );
}
