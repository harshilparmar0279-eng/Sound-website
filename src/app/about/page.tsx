import type { Metadata } from "next";
import { ThemeProvider } from "@/components/ThemeProvider";
import { DownloadProvider } from "@/components/DownloadProvider";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { SwissTicker } from "@/components/SwissTicker";
import { SwissNavbar } from "@/components/SwissNavbar";
import { AboutPageContent } from "@/components/AboutPageContent";

export const metadata: Metadata = {
  title: "About Us — Kinetics",
  description:
    "Learn about Kinetics, the free Windows 10/11 music companion app created by Harshil Parmar, or send feedback directly to our Gmail.",
};

export default function AboutPage() {
  return (
    <ThemeProvider>
      <DownloadProvider>
        <SmoothScrollProvider defaultPreloaderDone>
          <div className="min-h-screen bg-[var(--bg-page)] text-[var(--text-primary)]">
            <SwissTicker position="top" />
            <SwissNavbar />
            <AboutPageContent />
            <SwissTicker position="bottom" />
          </div>
        </SmoothScrollProvider>
      </DownloadProvider>
    </ThemeProvider>
  );
}
