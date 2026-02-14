import React, { useMemo } from "react";
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  useColorScheme,
  Platform,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { getColors } from "@/constants/colors";
import { SEED_OPPORTUNITIES } from "@/lib/seed-data";
import { useAuth } from "@/lib/auth-context";
import OpportunityCard from "@/components/OpportunityCard";

export default function SavedScreen() {
  const scheme = useColorScheme();
  const colors = getColors(scheme);
  const insets = useSafeAreaInsets();
  const { savedIds, toggleBookmark, isLoggedIn } = useAuth();

  const webTopInset = Platform.OS === "web" ? 67 : 0;

  const savedOpportunities = useMemo(
    () => SEED_OPPORTUNITIES.filter((o) => savedIds.includes(o.id)),
    [savedIds]
  );

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View
        style={[
          styles.header,
          {
            paddingTop: (Platform.OS === "web" ? webTopInset : insets.top) + 12,
            backgroundColor: colors.surface,
            borderBottomColor: colors.border,
          },
        ]}
      >
        <Text style={[styles.title, { color: colors.text }]}>Saved</Text>
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
          {savedOpportunities.length} {savedOpportunities.length === 1 ? "opportunity" : "opportunities"} bookmarked
        </Text>
      </View>

      <FlatList
        data={savedOpportunities}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        contentInsetAdjustmentBehavior="automatic"
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <View style={[styles.emptyIcon, { backgroundColor: colors.surfaceSecondary }]}>
              <Ionicons name="bookmark-outline" size={40} color={colors.textSecondary} />
            </View>
            <Text style={[styles.emptyTitle, { color: colors.text }]}>
              No saved opportunities
            </Text>
            <Text style={[styles.emptySubtext, { color: colors.textSecondary }]}>
              Tap the bookmark icon on any opportunity to save it here for later
            </Text>
          </View>
        }
        renderItem={({ item }) => (
          <OpportunityCard
            opportunity={item}
            isSaved={true}
            onPress={() =>
              router.push({ pathname: "/opportunity/[id]", params: { id: item.id } })
            }
            onBookmark={() => toggleBookmark(item.id)}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    paddingHorizontal: 20,
    paddingBottom: 14,
    borderBottomWidth: 1,
  },
  title: {
    fontSize: 26,
    fontFamily: "Inter_700Bold",
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    fontFamily: "Inter_400Regular",
  },
  listContent: {
    paddingTop: 14,
    paddingBottom: 100,
  },
  emptyState: {
    alignItems: "center",
    justifyContent: "center",
    paddingTop: 80,
    paddingHorizontal: 40,
    gap: 12,
  },
  emptyIcon: {
    width: 80,
    height: 80,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },
  emptyTitle: {
    fontSize: 18,
    fontFamily: "Inter_600SemiBold",
    textAlign: "center",
  },
  emptySubtext: {
    fontSize: 14,
    fontFamily: "Inter_400Regular",
    textAlign: "center",
    lineHeight: 20,
  },
});
