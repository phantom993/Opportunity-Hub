import React from "react";
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  Pressable,
  Platform,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "@/lib/theme-context";
import { ThemeKey, THEME_META } from "@/constants/colors";
import * as Haptics from "expo-haptics";

const THEME_KEYS: ThemeKey[] = ["white", "amoled", "midnight", "ocean", "forest"];

export default function SettingsScreen() {
  const { colors, themeKey, setTheme } = useTheme();
  const insets = useSafeAreaInsets();
  const webTopInset = Platform.OS === "web" ? 67 : 0;
  const webBottomInset = Platform.OS === "web" ? 34 : 0;

  const handleSelectTheme = (key: ThemeKey) => {
    if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setTheme(key);
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View
        style={[
          styles.topBar,
          {
            paddingTop: (Platform.OS === "web" ? webTopInset : insets.top) + 8,
            backgroundColor: colors.surface,
            borderBottomColor: colors.border,
          },
        ]}
      >
        <Pressable
          onPress={() => router.back()}
          style={[styles.navBtn, { backgroundColor: colors.surfaceSecondary }]}
          hitSlop={8}
        >
          <Ionicons name="arrow-back" size={22} color={colors.text} />
        </Pressable>
        <Text style={[styles.topBarTitle, { color: colors.text }]}>Settings</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView
        contentContainerStyle={[styles.scrollContent, {
          paddingBottom: (Platform.OS === "web" ? webBottomInset : insets.bottom) + 40,
        }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.section, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <View style={styles.sectionHeader}>
            <Ionicons name="color-palette-outline" size={20} color={colors.tint} />
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Appearance</Text>
          </View>
          <Text style={[styles.sectionDesc, { color: colors.textSecondary }]}>
            Choose a theme that suits your style
          </Text>

          <View style={styles.themeGrid}>
            {THEME_KEYS.map((key) => {
              const meta = THEME_META[key];
              const isActive = themeKey === key;
              return (
                <Pressable
                  key={key}
                  onPress={() => handleSelectTheme(key)}
                  style={[
                    styles.themeCard,
                    {
                      backgroundColor: colors.surfaceSecondary,
                      borderColor: isActive ? colors.tint : colors.border,
                      borderWidth: isActive ? 2 : 1,
                    },
                  ]}
                >
                  <View style={[styles.themePreview, { backgroundColor: meta.previewBg }]}>
                    <View style={[styles.previewBar, { backgroundColor: meta.preview, width: "70%" }]} />
                    <View style={[styles.previewBar, { backgroundColor: meta.preview, opacity: 0.4, width: "50%" }]} />
                    <View style={[styles.previewBar, { backgroundColor: meta.preview, opacity: 0.2, width: "85%" }]} />
                  </View>
                  <View style={styles.themeInfo}>
                    <Ionicons name={meta.icon as any} size={16} color={isActive ? colors.tint : colors.textSecondary} />
                    <Text
                      style={[
                        styles.themeName,
                        { color: isActive ? colors.tint : colors.text },
                      ]}
                    >
                      {meta.label}
                    </Text>
                  </View>
                  {isActive && (
                    <View style={[styles.activeIndicator, { backgroundColor: colors.tint }]}>
                      <Ionicons name="checkmark" size={12} color="#FFF" />
                    </View>
                  )}
                </Pressable>
              );
            })}
          </View>
        </View>

        <View style={[styles.section, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <View style={styles.sectionHeader}>
            <Ionicons name="information-circle-outline" size={20} color={colors.tint} />
            <Text style={[styles.sectionTitle, { color: colors.text }]}>About</Text>
          </View>

          <View style={[styles.infoRow, { borderBottomColor: colors.border }]}>
            <Text style={[styles.infoLabel, { color: colors.textSecondary }]}>App Version</Text>
            <Text style={[styles.infoValue, { color: colors.text }]}>1.0.0</Text>
          </View>
          <View style={[styles.infoRow, { borderBottomColor: "transparent" }]}>
            <Text style={[styles.infoLabel, { color: colors.textSecondary }]}>Built with</Text>
            <Text style={[styles.infoValue, { color: colors.text }]}>React Native + Expo</Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  topBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
  },
  navBtn: {
    width: 40,
    height: 40,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  topBarTitle: {
    fontSize: 18,
    fontFamily: "Inter_600SemiBold",
  },
  scrollContent: {
    padding: 16,
    gap: 16,
  },
  section: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 18,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 4,
  },
  sectionTitle: {
    fontSize: 17,
    fontFamily: "Inter_600SemiBold",
  },
  sectionDesc: {
    fontSize: 13,
    fontFamily: "Inter_400Regular",
    marginBottom: 16,
    marginTop: 2,
  },
  themeGrid: {
    gap: 10,
  },
  themeCard: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 14,
    padding: 12,
    gap: 14,
  },
  themePreview: {
    width: 52,
    height: 52,
    borderRadius: 10,
    padding: 10,
    justifyContent: "center",
    gap: 5,
  },
  previewBar: {
    height: 4,
    borderRadius: 2,
  },
  themeInfo: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  themeName: {
    fontSize: 15,
    fontFamily: "Inter_600SemiBold",
  },
  activeIndicator: {
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 14,
    borderBottomWidth: 1,
  },
  infoLabel: {
    fontSize: 14,
    fontFamily: "Inter_400Regular",
  },
  infoValue: {
    fontSize: 14,
    fontFamily: "Inter_500Medium",
  },
});
