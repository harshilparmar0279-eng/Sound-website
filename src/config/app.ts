export const appConfig = {
  name: "Music Companion",
  tagline: "Turn Your Windows Desktop Into a Living Music Stage.",
  techStack: "Tauri v2 + Rust",
  downloadUrl:
    process.env.NEXT_PUBLIC_DOWNLOAD_URL?.trim() ||
    "https://github.com/your-org/music-companion-releases/releases/latest/download/MusicCompanion-Setup.msi",
  version: process.env.NEXT_PUBLIC_APP_VERSION?.trim() || "v1.0.0",
  fileSize: process.env.NEXT_PUBLIC_FILE_SIZE?.trim() || "~8 MB · Windows 10/11",
  githubReleasesApi: process.env.NEXT_PUBLIC_GITHUB_RELEASES_API?.trim() || "",
  systemRequirements: "Windows 10 / 11 · 64-bit",
} as const;

export function isPlaceholderDownloadUrl(url: string): boolean {
  return (
    !url ||
    url.includes("your-org/music-companion-releases") ||
    url === "#"
  );
}
