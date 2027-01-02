import type { Metadata } from "next";
import Script from "next/script";
import { Inter, JetBrains_Mono, Oswald } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const oswald = Oswald({
  subsets: ["latin"],
  weight: ["700"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kinetics — Free Windows 10/11 Desktop App",
  description:
    "Kinetics brings 22 synced lyric styles, 4K live wallpapers, desktop weather effects & Pro Studio EQ to Windows 10/11. ~8 MB native Rust. 100% free.",
  openGraph: {
    title: "Kinetics — Free Windows 10/11 Desktop App",
    description:
      "Kinetics brings 22 synced lyric styles, 4K live wallpapers, desktop weather effects & Pro Studio EQ to Windows 10/11. ~8 MB native Rust. 100% free.",
    siteName: "Kinetics",
    type: "website",
  },
};

const gaId = process.env.NEXT_PUBLIC_GA_ID?.trim();

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${oswald.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-[#FFFFFF] text-[#111111] antialiased selection:bg-[#D4FF3E] selection:text-[#111111]">
        {children}
        <Analytics />

        {gaId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${gaId}');
              `}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
