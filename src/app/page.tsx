import { DownloadProvider } from "@/components/DownloadProvider";
import { Preloader } from "@/components/Preloader";
import { SwissTicker } from "@/components/SwissTicker";
import { SwissNavbar } from "@/components/SwissNavbar";
import { SwissHero } from "@/components/SwissHero";
import { SwissBentoGrid } from "@/components/SwissBentoGrid";
import { SwissVideoShowcase } from "@/components/SwissVideoShowcase";
import { SwissDownloadFooter } from "@/components/SwissDownloadFooter";

export default function HomePage() {
  return (
    <DownloadProvider>
      <Preloader />
      <div className="min-h-screen bg-[#FFFFFF] text-[#111111]">
        <SwissTicker position="top" />
        <SwissNavbar />
        <main>
          <SwissHero />
          <SwissBentoGrid />
          <SwissVideoShowcase />
        </main>
        <SwissDownloadFooter />
      </div>
    </DownloadProvider>
  );
}
