import React, { createContext, useContext, useState, useEffect, useMemo, ReactNode } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { ThemeKey, ThemeColors, getThemeColors } from "@/constants/colors";

const STORAGE_KEY = "opportunity_hub_theme";

interface ThemeContextValue {
  themeKey: ThemeKey;
  colors: ThemeColors;
  setTheme: (key: ThemeKey) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [themeKey, setThemeKey] = useState<ThemeKey>("amoled");

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY).then((stored) => {
      if (stored && (stored === "white" || stored === "amoled" || stored === "midnight" || stored === "ocean" || stored === "forest")) {
        setThemeKey(stored as ThemeKey);
      }
    });
  }, []);

  const setTheme = (key: ThemeKey) => {
    setThemeKey(key);
    AsyncStorage.setItem(STORAGE_KEY, key);
  };

  const value = useMemo(
    () => ({
      themeKey,
      colors: getThemeColors(themeKey),
      setTheme,
    }),
    [themeKey]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be used within ThemeProvider");
  return context;
}
