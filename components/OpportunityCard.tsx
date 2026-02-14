import React from "react";
import {
  StyleSheet,
  Text,
  View,
  Pressable,
  useColorScheme,
  Platform,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { getColors } from "@/constants/colors";
import { Opportunity, CATEGORY_LABELS, Category } from "@/lib/types";
import * as Haptics from "expo-haptics";

interface Props {
  opportunity: Opportunity;
  isSaved: boolean;
  onPress: () => void;
  onBookmark: () => void;
}

function getCategoryColor(category: Category, colors: ReturnType<typeof getColors>) {
  const map: Record<Category, string> = {
    internship: colors.internship,
    fulltime: colors.fulltime,
    parttime: colors.parttime,
    hackathon: colors.hackathon,
    event: colors.event,
  };
  return map[category];
}

function getCategoryIcon(category: Category): string {
  const map: Record<Category, string> = {
    internship: "school-outline",
    fulltime: "briefcase-outline",
    parttime: "time-outline",
    hackathon: "code-slash-outline",
    event: "calendar-outline",
  };
  return map[category] as string;
}

function formatDeadline(dateStr: string): string {
  const date = new Date(dateStr);
  const now = new Date();
  const diff = date.getTime() - now.getTime();
  const days = Math.ceil(diff / (1000 * 60 * 60 * 24));
  if (days < 0) return "Expired";
  if (days === 0) return "Today";
  if (days === 1) return "Tomorrow";
  if (days <= 7) return `${days} days left`;
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

export default function OpportunityCard({ opportunity, isSaved, onPress, onBookmark }: Props) {
  const scheme = useColorScheme();
  const colors = getColors(scheme);
  const catColor = getCategoryColor(opportunity.category, colors);
  const deadlineText = formatDeadline(opportunity.deadline);
  const isUrgent = deadlineText.includes("day") || deadlineText === "Today" || deadlineText === "Tomorrow";

  const handleBookmark = () => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    onBookmark();
  };

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        {
          backgroundColor: colors.surface,
          borderColor: colors.border,
          transform: [{ scale: pressed ? 0.98 : 1 }],
        },
      ]}
    >
      <View style={styles.header}>
        <View style={[styles.categoryBadge, { backgroundColor: catColor + "18" }]}>
          <Ionicons name={getCategoryIcon(opportunity.category) as any} size={12} color={catColor} />
          <Text style={[styles.categoryText, { color: catColor }]}>
            {CATEGORY_LABELS[opportunity.category]}
          </Text>
        </View>
        <Pressable onPress={handleBookmark} hitSlop={12}>
          <Ionicons
            name={isSaved ? "bookmark" : "bookmark-outline"}
            size={22}
            color={isSaved ? colors.accent : colors.textSecondary}
          />
        </Pressable>
      </View>

      <Text style={[styles.title, { color: colors.text }]} numberOfLines={2}>
        {opportunity.title}
      </Text>
      <Text style={[styles.org, { color: colors.tint }]}>
        {opportunity.organization}
      </Text>

      <View style={styles.details}>
        <View style={styles.detailRow}>
          <Ionicons name="location-outline" size={14} color={colors.textSecondary} />
          <Text style={[styles.detailText, { color: colors.textSecondary }]} numberOfLines={1}>
            {opportunity.remote ? "Remote" : opportunity.location}
          </Text>
        </View>
        {opportunity.salary ? (
          <View style={styles.detailRow}>
            <Ionicons name="cash-outline" size={14} color={colors.textSecondary} />
            <Text style={[styles.detailText, { color: colors.textSecondary }]} numberOfLines={1}>
              {opportunity.salary}
            </Text>
          </View>
        ) : null}
      </View>

      <View style={styles.footer}>
        <View style={styles.tags}>
          {opportunity.remote && (
            <View style={[styles.tag, { backgroundColor: colors.tintLight }]}>
              <Text style={[styles.tagText, { color: colors.tint }]}>Remote</Text>
            </View>
          )}
          {opportunity.paid && (
            <View style={[styles.tag, { backgroundColor: colors.accentLight }]}>
              <Text style={[styles.tagText, { color: colors.accent }]}>Paid</Text>
            </View>
          )}
        </View>
        <View style={styles.deadlineRow}>
          <Ionicons
            name="alarm-outline"
            size={13}
            color={isUrgent ? colors.danger : colors.textSecondary}
          />
          <Text
            style={[
              styles.deadlineText,
              { color: isUrgent ? colors.danger : colors.textSecondary },
            ]}
          >
            {deadlineText}
          </Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    padding: 16,
    marginHorizontal: 16,
    marginBottom: 12,
    borderWidth: 1,
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.06,
        shadowRadius: 8,
      },
      android: { elevation: 2 },
      default: {},
    }),
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  categoryBadge: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    gap: 4,
  },
  categoryText: {
    fontSize: 12,
    fontFamily: "Inter_600SemiBold",
  },
  title: {
    fontSize: 17,
    fontFamily: "Inter_600SemiBold",
    lineHeight: 22,
    marginBottom: 4,
  },
  org: {
    fontSize: 14,
    fontFamily: "Inter_500Medium",
    marginBottom: 12,
  },
  details: {
    gap: 6,
    marginBottom: 12,
  },
  detailRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  detailText: {
    fontSize: 13,
    fontFamily: "Inter_400Regular",
    flex: 1,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  tags: {
    flexDirection: "row",
    gap: 6,
  },
  tag: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  tagText: {
    fontSize: 11,
    fontFamily: "Inter_600SemiBold",
  },
  deadlineRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  deadlineText: {
    fontSize: 12,
    fontFamily: "Inter_500Medium",
  },
});
