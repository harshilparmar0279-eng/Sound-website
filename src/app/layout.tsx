import type { Metadata } from "next";
import { Inter, Newsreader, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Music Companion — Living Music Stage for Windows 10/11",
  description:
    "100% free, ~8 MB native Rust Windows desktop app with 22 synced lyric styles, 4K live wallpapers, desktop weather effects, and a Pro Studio Equalizer.",
  keywords: [
    "Music Companion",
    "Windows desktop lyrics",
    "4K live wallpaper",
    "Windows equalizer",
    "Tauri Rust desktop app",
    "free Windows music app",
  ],
  openGraph: {
    title: "Music Companion — Every Song, Alive on Your Desktop",
    description:
      "Free ~8 MB native Rust companion for Windows 10/11 with 22 synced lyric styles, 4K live wallpapers, weather effects, and Pro Studio EQ.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      className={`${inter.variable} ${newsreader.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen antialiased selection:bg-[#f43f5e]/30">
        {children}
      </body>
    </html>
  );
}
