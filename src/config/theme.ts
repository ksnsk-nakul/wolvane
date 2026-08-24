export const THEME_CONFIG = {
  // Brand & Accent Accent Colors (Horizon Palette)
  colors: {
    primary: "#8B5CF6", // Horizon Purple / Violet
    secondary: "#06B6D4", // Horizon Cyan
    accent: "#EC4899", // Horizon Pink
  },
  // Horizon Glassmorphism Parameters
  glass: {
    light: {
      bg: "rgba(255, 255, 255, 0.45)",
      border: "rgba(255, 255, 255, 0.6)",
      glow: "rgba(139, 92, 246, 0.15)",
    },
    dark: {
      bg: "rgba(15, 23, 42, 0.55)",
      border: "rgba(255, 255, 255, 0.12)",
      glow: "rgba(139, 92, 246, 0.25)",
    },
    blur: "backdrop-blur-md md:backdrop-blur-lg",
  },
} as const;