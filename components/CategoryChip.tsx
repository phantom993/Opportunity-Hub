import React from "react";
import { StyleSheet, Text, Pressable, useColorScheme, Platform } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { getColors } from "@/constants/colors";
import { Category, CATEGORY_LABELS } from "@/lib/types";
import * as Haptics from "expo-haptics";

interface Props {
  category: Category | "all";
  isActive: boolean;
  onPress: () => void;
}

const ICON_MAP: Record<string, string> = {
  all: "grid-outline",
  internship: "school-outline",
  fulltime: "briefcase-outline",
  parttime: "time-outline",
  hackathon: "code-slash-outline",
  event: "calendar-outline",
};

export default function CategoryChip({ category, isActive, onPress }: Props) {
  const scheme = useColorScheme();
  const colors = getColors(scheme);

  const handlePress = () => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    onPress();
  };

  return (
    <Pressable
      onPress={handlePress}
      style={[
        styles.chip,
        {
          backgroundColor: isActive ? colors.tint : colors.surfaceSecondary,
          borderColor: isActive ? colors.tint : colors.border,
        },
      ]}
    >
      <Ionicons
        name={ICON_MAP[category] as any}
        size={14}
        color={isActive ? "#FFF" : colors.textSecondary}
      />
      <Text
        style={[
          styles.label,
          { color: isActive ? "#FFF" : colors.textSecondary },
        ]}
      >
        {category === "all" ? "All" : CATEGORY_LABELS[category]}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    gap: 5,
  },
  label: {
    fontSize: 13,
    fontFamily: "Inter_500Medium",
  },
});
