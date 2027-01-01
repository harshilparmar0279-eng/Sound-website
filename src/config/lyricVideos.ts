export interface LyricVideoReel {
  id: "pillar" | "sketch" | "flythrough" | "globe" | "bloom" | "weather";
  title: string;
  subtitle: string;
  filename: string;
  src: string;
  accentLabel: string;
}

export const LYRIC_VIDEO_REELS: LyricVideoReel[] = [
  {
    id: "pillar",
    title: "Pillar 3D",
    subtitle: "90° 4-direction centered corner tower",
    filename: "pillar.mp4",
    src: "/videos/lyrics/pillar.mp4",
    accentLabel: "3D Geometry",
  },
  {
    id: "sketch",
    title: "Sketch",
    subtitle: "Hand-drawn solid brush & 12 FPS boil",
    filename: "sketch.mp4",
    src: "/videos/lyrics/sketch.mp4",
    accentLabel: "12 FPS Boil",
  },
  {
    id: "flythrough",
    title: "Fly-Through",
    subtitle: "3D kinetic depth tunnel",
    filename: "flythrough.mp4",
    src: "/videos/lyrics/flythrough.mp4",
    accentLabel: "Z-Depth Rush",
  },
  {
    id: "globe",
    title: "Globe",
    subtitle: "3D orbital lyric sphere",
    filename: "globe.mp4",
    src: "/videos/lyrics/globe.mp4",
    accentLabel: "Orbital Axis",
  },
  {
    id: "bloom",
    title: "Bloom & Live Wallpaper",
    subtitle: "4K live wallpaper + radiant lyrics",
    filename: "bloom.mp4",
    src: "/videos/lyrics/bloom.mp4",
    accentLabel: "4K Ambient",
  },
  {
    id: "weather",
    title: "Desktop Effects",
    subtitle: "Cherry Blossom, Flowers & Emojis",
    filename: "weather.mp4",
    src: "/videos/lyrics/weather.mp4",
    accentLabel: "Persistent FX",
  },
];
