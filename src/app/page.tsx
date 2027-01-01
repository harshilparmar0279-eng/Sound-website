import { ThemeProvider } from "@/components/ThemeProvider";
import { DownloadProvider } from "@/components/DownloadProvider";
import { Preloader } from "@/components/Preloader";
import { Navbar } from "@/components/Navbar";
import { MinimalHero } from "@/components/MinimalHero";
import { LyricVideosSection } from "@/components/LyricVideosSection";
import { ScrollDeckSection } from "@/components/ScrollDeckSection";
import { GoodToKnowSection } from "@/components/GoodToKnowSection";
import { EditorialDownloadFooter } from "@/components/EditorialDownloadFooter";

export default function HomePage() {
  return (
    <ThemeProvider>
      <DownloadProvider>
        <Preloader />
        <div className="relative min-h-screen">
          <Navbar />
          <main>
            <MinimalHero />
            <LyricVideosSection />
            <ScrollDeckSection />
            <GoodToKnowSection />
            <EditorialDownloadFooter />
          </main>
        </div>
      </DownloadProvider>
    </ThemeProvider>
  );
}
