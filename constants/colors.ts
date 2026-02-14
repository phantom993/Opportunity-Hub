const Colors = {
  light: {
    text: "#0A1628",
    textSecondary: "#5A6B80",
    background: "#F5F7FA",
    surface: "#FFFFFF",
    surfaceSecondary: "#EEF1F5",
    tint: "#0D9488",
    tintLight: "#CCFBF1",
    accent: "#F97316",
    accentLight: "#FFF7ED",
    border: "#E2E8F0",
    tabIconDefault: "#94A3B8",
    tabIconSelected: "#0D9488",
    danger: "#EF4444",
    success: "#10B981",
    cardShadow: "rgba(15, 23, 42, 0.06)",
    internship: "#8B5CF6",
    fulltime: "#0D9488",
    parttime: "#3B82F6",
    hackathon: "#F97316",
    event: "#EC4899",
  },
  dark: {
    text: "#F1F5F9",
    textSecondary: "#94A3B8",
    background: "#0A1628",
    surface: "#152238",
    surfaceSecondary: "#1E3252",
    tint: "#2DD4BF",
    tintLight: "#042F2E",
    accent: "#FB923C",
    accentLight: "#431407",
    border: "#1E3252",
    tabIconDefault: "#475569",
    tabIconSelected: "#2DD4BF",
    danger: "#F87171",
    success: "#34D399",
    cardShadow: "rgba(0, 0, 0, 0.3)",
    internship: "#A78BFA",
    fulltime: "#2DD4BF",
    parttime: "#60A5FA",
    hackathon: "#FB923C",
    event: "#F472B6",
  },
};

export default Colors;

export type ColorScheme = typeof Colors.light;

export function getColors(scheme: "light" | "dark" | null | undefined): ColorScheme {
  return scheme === "dark" ? Colors.dark : Colors.light;
}
