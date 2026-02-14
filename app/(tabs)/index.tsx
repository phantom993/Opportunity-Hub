import React, { useState, useMemo } from "react";
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  useColorScheme,
  Platform,
  RefreshControl,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { getColors } from "@/constants/colors";
import { SEED_OPPORTUNITIES } from "@/lib/seed-data";
import { Category } from "@/lib/types";
import { useAuth } from "@/lib/auth-context";
import OpportunityCard from "@/components/OpportunityCard";
import CategoryChip from "@/components/CategoryChip";

const CATEGORIES: (Category | "all")[] = ["all", "internship", "fulltime", "parttime", "hackathon", "event"];

export default function HomeScreen() {
  const scheme = useColorScheme();
  const colors = getColors(scheme);
  const insets = useSafeAreaInsets();
  const { savedIds, toggleBookmark } = useAuth();
  const [selectedCategory, setSelectedCategory] = useState<Category | "all">("all");
  const [refreshing, setRefreshing] = useState(false);

  const filtered = useMemo(() => {
    if (selectedCategory === "all") return SEED_OPPORTUNITIES;
    return SEED_OPPORTUNITIES.filter((o) => o.category === selectedCategory);
  }, [selectedCategory]);

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 800);
  };

  const webTopInset = Platform.OS === "web" ? 67 : 0;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View
        style={[
          styles.headerArea,
          {
            paddingTop: (Platform.OS === "web" ? webTopInset : insets.top) + 12,
            backgroundColor: colors.surface,
            borderBottomColor: colors.border,
          },
        ]}
      >
        <View style={styles.headerRow}>
          <View>
            <Text style={[styles.greeting, { color: colors.textSecondary }]}>
              Discover
            </Text>
            <Text style={[styles.headerTitle, { color: colors.text }]}>
              Opportunities
            </Text>
          </View>
          <View style={[styles.headerIcon, { backgroundColor: colors.tintLight }]}>
            <Ionicons name="rocket-outline" size={22} color={colors.tint} />
          </View>
        </View>

        <FlatList
          horizontal
          data={CATEGORIES}
          keyExtractor={(item) => item}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipContainer}
          renderItem={({ item }) => (
            <CategoryChip
              category={item}
              isActive={selectedCategory === item}
              onPress={() => setSelectedCategory(item)}
            />
          )}
        />
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        contentInsetAdjustmentBehavior="automatic"
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.tint} />
        }
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Ionicons name="search-outline" size={48} color={colors.textSecondary} />
            <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
              No opportunities in this category
            </Text>
          </View>
        }
        renderItem={({ item }) => (
          <OpportunityCard
            opportunity={item}
            isSaved={savedIds.includes(item.id)}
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
  container: {
    flex: 1,
  },
  headerArea: {
    borderBottomWidth: 1,
    paddingBottom: 12,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    marginBottom: 14,
  },
  greeting: {
    fontSize: 14,
    fontFamily: "Inter_500Medium",
    marginBottom: 2,
  },
  headerTitle: {
    fontSize: 26,
    fontFamily: "Inter_700Bold",
  },
  headerIcon: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  chipContainer: {
    paddingHorizontal: 16,
    gap: 8,
  },
  listContent: {
    paddingTop: 14,
    paddingBottom: 100,
  },
  emptyState: {
    alignItems: "center",
    justifyContent: "center",
    paddingTop: 80,
    gap: 12,
  },
  emptyText: {
    fontSize: 15,
    fontFamily: "Inter_500Medium",
  },
});
