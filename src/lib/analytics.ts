export type DownloadSource = "hero" | "navbar" | "footer";

interface GtagWindow extends Window {
  gtag?: (...args: unknown[]) => void;
}

export function trackDownload(source: string): void {
  if (typeof window === "undefined") return;
  const win = window as GtagWindow;
  if (typeof win.gtag === "function") {
    win.gtag("event", "app_download", {
      event_category: "engagement",
      event_label: source,
      transport_type: "beacon",
    });
  }
}
