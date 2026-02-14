export type ThemeKey = "white" | "amoled" | "midnight" | "ocean" | "forest";

export interface ThemeColors {
  text: string;
  textSecondary: string;
  background: string;
  surface: string;
  surfaceSecondary: string;
  tint: string;
  tintLight: string;
  accent: string;
  accentLight: string;
  border: string;
  tabIconDefault: string;
  tabIconSelected: string;
  danger: string;
  success: string;
  cardShadow: string;
  internship: string;
  fulltime: string;
  parttime: string;
  hackathon: string;
  event: string;
  isDark: boolean;
}

export const THEME_META: Record<ThemeKey, { label: string; icon: string; preview: string; previewBg: string }> = {
  white: { label: "White", icon: "sunny-outline", preview: "#0D9488", previewBg: "#F5F5F5" },
  amoled: { label: "AMOLED", icon: "moon-outline", preview: "#2DD4BF", previewBg: "#000000" },
  midnight: { label: "Midnight", icon: "cloudy-night-outline", preview: "#818CF8", previewBg: "#0F172A" },
  ocean: { label: "Ocean", icon: "water-outline", preview: "#38BDF8", previewBg: "#0C1222" },
  forest: { label: "Forest", icon: "leaf-outline", preview: "#4ADE80", previewBg: "#0A1A0F" },
};

const THEMES: Record<ThemeKey, ThemeColors> = {
  white: {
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
    isDark: false,
  },
  amoled: {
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
    isDark: true,
  },
  midnight: {
    text: "#E2E8F0",
    textSecondary: "#64748B",
    background: "#0F172A",
    surface: "#1E293B",
    surfaceSecondary: "#283548",
    tint: "#818CF8",
    tintLight: "#1E1B4B",
    accent: "#F59E0B",
    accentLight: "#451A03",
    border: "#2D3A50",
    tabIconDefault: "#475569",
    tabIconSelected: "#818CF8",
    danger: "#FB7185",
    success: "#34D399",
    cardShadow: "rgba(0, 0, 0, 0)",
    internship: "#C084FC",
    fulltime: "#818CF8",
    parttime: "#67E8F9",
    hackathon: "#FBBF24",
    event: "#F472B6",
    isDark: true,
  },
  ocean: {
    text: "#E0F2FE",
    textSecondary: "#7DD3FC",
    background: "#0C1222",
    surface: "#121D33",
    surfaceSecondary: "#1A2940",
    tint: "#38BDF8",
    tintLight: "#082F49",
    accent: "#FB923C",
    accentLight: "#431407",
    border: "#1E3048",
    tabIconDefault: "#3B5578",
    tabIconSelected: "#38BDF8",
    danger: "#F87171",
    success: "#34D399",
    cardShadow: "rgba(0, 0, 0, 0)",
    internship: "#A78BFA",
    fulltime: "#38BDF8",
    parttime: "#67E8F9",
    hackathon: "#FB923C",
    event: "#F472B6",
    isDark: true,
  },
  forest: {
    text: "#ECFDF5",
    textSecondary: "#6EE7B7",
    background: "#0A1A0F",
    surface: "#11261A",
    surfaceSecondary: "#1A3525",
    tint: "#4ADE80",
    tintLight: "#052E16",
    accent: "#FBBF24",
    accentLight: "#451A03",
    border: "#1D3D28",
    tabIconDefault: "#2D5F3F",
    tabIconSelected: "#4ADE80",
    danger: "#F87171",
    success: "#4ADE80",
    cardShadow: "rgba(0, 0, 0, 0)",
    internship: "#C084FC",
    fulltime: "#4ADE80",
    parttime: "#67E8F9",
    hackathon: "#FBBF24",
    event: "#F472B6",
    isDark: true,
  },
};

export default THEMES;

export function getThemeColors(key: ThemeKey): ThemeColors {
  return THEMES[key];
}
