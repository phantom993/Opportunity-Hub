const Colors = {
  light: {
    text: "#0A0A0A",
    textSecondary: "#6B7280",
    background: "#F5F5F5",
    surface: "#FFFFFF",
    surfaceSecondary: "#EFEFEF",
    tint: "#0D9488",
    tintLight: "#CCFBF1",
    accent: "#F97316",
    accentLight: "#FFF7ED",
    border: "#E5E5E5",
    tabIconDefault: "#9CA3AF",
    tabIconSelected: "#0D9488",
    danger: "#EF4444",
    success: "#10B981",
    cardShadow: "rgba(0, 0, 0, 0.04)",
    internship: "#8B5CF6",
    fulltime: "#0D9488",
    parttime: "#3B82F6",
    hackathon: "#F97316",
    event: "#EC4899",
  },
  dark: {
    text: "#F5F5F5",
    textSecondary: "#737373",
    background: "#000000",
    surface: "#0A0A0A",
    surfaceSecondary: "#171717",
    tint: "#2DD4BF",
    tintLight: "#042F2E",
    accent: "#FB923C",
    accentLight: "#431407",
    border: "#1A1A1A",
    tabIconDefault: "#525252",
    tabIconSelected: "#2DD4BF",
    danger: "#F87171",
    success: "#34D399",
    cardShadow: "rgba(0, 0, 0, 0)",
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
