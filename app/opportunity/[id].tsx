import React, { useMemo } from "react";
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  Pressable,
  useColorScheme,
  Platform,
  Linking,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { router, useLocalSearchParams } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { getColors } from "@/constants/colors";
import { SEED_OPPORTUNITIES } from "@/lib/seed-data";
import { CATEGORY_LABELS, Category } from "@/lib/types";
import { useAuth } from "@/lib/auth-context";
import * as Haptics from "expo-haptics";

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

export default function OpportunityDetailScreen() {
  const scheme = useColorScheme();
  const colors = getColors(scheme);
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { savedIds, toggleBookmark } = useAuth();

  const webTopInset = Platform.OS === "web" ? 67 : 0;
  const webBottomInset = Platform.OS === "web" ? 34 : 0;

  const opportunity = useMemo(
    () => SEED_OPPORTUNITIES.find((o) => o.id === id),
    [id]
  );

  if (!opportunity) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={[styles.errorCenter]}>
          <Ionicons name="alert-circle-outline" size={48} color={colors.textSecondary} />
          <Text style={[styles.errorText, { color: colors.text }]}>Opportunity not found</Text>
          <Pressable onPress={() => router.back()} style={[styles.backLink]}>
            <Text style={{ color: colors.tint, fontFamily: "Inter_600SemiBold" }}>Go Back</Text>
          </Pressable>
        </View>
      </View>
    );
  }

  const isSaved = savedIds.includes(opportunity.id);
  const catColor = getCategoryColor(opportunity.category, colors);

  const handleBookmark = () => {
    if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    toggleBookmark(opportunity.id);
  };

  const handleApply = () => {
    if (Platform.OS !== "web") Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    Linking.openURL(opportunity.applyLink);
  };

  const deadlineDate = new Date(opportunity.deadline);
  const formattedDeadline = deadlineDate.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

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
        <Pressable
          onPress={handleBookmark}
          style={[styles.navBtn, { backgroundColor: isSaved ? colors.accent + "18" : colors.surfaceSecondary }]}
          hitSlop={8}
        >
          <Ionicons
            name={isSaved ? "bookmark" : "bookmark-outline"}
            size={22}
            color={isSaved ? colors.accent : colors.text}
          />
        </Pressable>
      </View>

      <ScrollView
        contentContainerStyle={[styles.scrollContent, {
          paddingBottom: (Platform.OS === "web" ? webBottomInset : insets.bottom) + 90,
        }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.heroSection, { backgroundColor: colors.surface }]}>
          <View style={[styles.categoryBadge, { backgroundColor: catColor + "18" }]}>
            <Text style={[styles.categoryText, { color: catColor }]}>
              {CATEGORY_LABELS[opportunity.category]}
            </Text>
          </View>
          <Text style={[styles.detailTitle, { color: colors.text }]}>{opportunity.title}</Text>
          <Text style={[styles.orgName, { color: colors.tint }]}>{opportunity.organization}</Text>

          <View style={styles.metaGrid}>
            <View style={[styles.metaItem, { backgroundColor: colors.surfaceSecondary }]}>
              <Ionicons name="location-outline" size={18} color={colors.tint} />
              <Text style={[styles.metaLabel, { color: colors.textSecondary }]}>Location</Text>
              <Text style={[styles.metaValue, { color: colors.text }]} numberOfLines={1}>
                {opportunity.remote ? "Remote" : opportunity.location}
              </Text>
            </View>
            <View style={[styles.metaItem, { backgroundColor: colors.surfaceSecondary }]}>
              <Ionicons name="cash-outline" size={18} color={colors.tint} />
              <Text style={[styles.metaLabel, { color: colors.textSecondary }]}>Compensation</Text>
              <Text style={[styles.metaValue, { color: colors.text }]} numberOfLines={1}>
                {opportunity.salary || "Unpaid"}
              </Text>
            </View>
            <View style={[styles.metaItem, { backgroundColor: colors.surfaceSecondary }]}>
              <Ionicons name="calendar-outline" size={18} color={colors.tint} />
              <Text style={[styles.metaLabel, { color: colors.textSecondary }]}>Deadline</Text>
              <Text style={[styles.metaValue, { color: colors.text }]} numberOfLines={1}>
                {formattedDeadline}
              </Text>
            </View>
            <View style={[styles.metaItem, { backgroundColor: colors.surfaceSecondary }]}>
              <Ionicons name={opportunity.remote ? "wifi-outline" : "business-outline"} size={18} color={colors.tint} />
              <Text style={[styles.metaLabel, { color: colors.textSecondary }]}>Type</Text>
              <Text style={[styles.metaValue, { color: colors.text }]}>
                {opportunity.remote ? "Remote" : "On-site"}
              </Text>
            </View>
          </View>
        </View>

        <View style={[styles.section, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Description</Text>
          <Text style={[styles.sectionBody, { color: colors.textSecondary }]}>
            {opportunity.description}
          </Text>
        </View>

        <View style={[styles.section, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Eligibility</Text>
          <Text style={[styles.sectionBody, { color: colors.textSecondary }]}>
            {opportunity.eligibility}
          </Text>
        </View>
      </ScrollView>

      <View
        style={[
          styles.bottomBar,
          {
            backgroundColor: colors.surface,
            borderTopColor: colors.border,
            paddingBottom: (Platform.OS === "web" ? webBottomInset : insets.bottom) + 12,
          },
        ]}
      >
        <Pressable
          onPress={handleBookmark}
          style={[
            styles.bookmarkBtnBottom,
            {
              backgroundColor: isSaved ? colors.accent + "18" : colors.surfaceSecondary,
              borderColor: isSaved ? colors.accent + "40" : colors.border,
            },
          ]}
        >
          <Ionicons
            name={isSaved ? "bookmark" : "bookmark-outline"}
            size={22}
            color={isSaved ? colors.accent : colors.textSecondary}
          />
        </Pressable>
        <Pressable
          onPress={handleApply}
          style={({ pressed }) => [
            styles.applyBtn,
            {
              backgroundColor: colors.tint,
              opacity: pressed ? 0.9 : 1,
            },
          ]}
        >
          <Ionicons name="open-outline" size={18} color="#FFF" />
          <Text style={styles.applyText}>Apply Now</Text>
        </Pressable>
      </View>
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
  scrollContent: {
    paddingTop: 0,
  },
  heroSection: {
    padding: 20,
    gap: 8,
  },
  categoryBadge: {
    alignSelf: "flex-start",
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 20,
  },
  categoryText: {
    fontSize: 13,
    fontFamily: "Inter_600SemiBold",
  },
  detailTitle: {
    fontSize: 24,
    fontFamily: "Inter_700Bold",
    lineHeight: 30,
    marginTop: 4,
  },
  orgName: {
    fontSize: 16,
    fontFamily: "Inter_600SemiBold",
    marginBottom: 12,
  },
  metaGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    marginTop: 4,
  },
  metaItem: {
    width: "47%" as any,
    borderRadius: 12,
    padding: 14,
    gap: 4,
  },
  metaLabel: {
    fontSize: 11,
    fontFamily: "Inter_500Medium",
    textTransform: "uppercase",
    letterSpacing: 0.5,
    marginTop: 4,
  },
  metaValue: {
    fontSize: 14,
    fontFamily: "Inter_600SemiBold",
  },
  section: {
    marginHorizontal: 16,
    marginTop: 12,
    borderRadius: 16,
    borderWidth: 1,
    padding: 18,
  },
  sectionTitle: {
    fontSize: 17,
    fontFamily: "Inter_600SemiBold",
    marginBottom: 10,
  },
  sectionBody: {
    fontSize: 14,
    fontFamily: "Inter_400Regular",
    lineHeight: 22,
  },
  bottomBar: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 16,
    paddingTop: 12,
    borderTopWidth: 1,
  },
  bookmarkBtnBottom: {
    width: 50,
    height: 50,
    borderRadius: 14,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  applyBtn: {
    flex: 1,
    height: 50,
    borderRadius: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  applyText: {
    color: "#FFF",
    fontSize: 16,
    fontFamily: "Inter_600SemiBold",
  },
  errorCenter: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
  },
  errorText: {
    fontSize: 17,
    fontFamily: "Inter_600SemiBold",
  },
  backLink: {
    paddingVertical: 8,
  },
});
