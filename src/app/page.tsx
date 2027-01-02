import { ThemeProvider } from "@/components/ThemeProvider";
import { DownloadProvider } from "@/components/DownloadProvider";
import { Preloader } from "@/components/Preloader";
import { SwissTicker } from "@/components/SwissTicker";
import { SwissNavbar } from "@/components/SwissNavbar";
import { SwissHero } from "@/components/SwissHero";
import { SwissBentoGrid } from "@/components/SwissBentoGrid";
import { SwissDownloadFooter } from "@/components/SwissDownloadFooter";

export default function HomePage() {
  return (
    <ThemeProvider>
      <DownloadProvider>
        <Preloader />
        <div className="min-h-screen bg-[var(--bg-page)] text-[var(--text-primary)]">
          <SwissTicker position="top" />
          <SwissNavbar />
          <main>
            <SwissHero />
            <SwissBentoGrid />
          </main>
          <SwissDownloadFooter />
        </div>
      </DownloadProvider>
    </ThemeProvider>
  );
}
