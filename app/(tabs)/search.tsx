import React, { useState, useMemo } from "react";
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  FlatList,
  Pressable,
  useColorScheme,
  Platform,
  ScrollView,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { getColors } from "@/constants/colors";
import { SEED_OPPORTUNITIES } from "@/lib/seed-data";
import { useAuth } from "@/lib/auth-context";
import OpportunityCard from "@/components/OpportunityCard";
import * as Haptics from "expo-haptics";

type FilterOption = {
  key: string;
  label: string;
  icon: string;
};

const LOCATION_FILTERS: FilterOption[] = [
  { key: "all", label: "All Locations", icon: "globe-outline" },
  { key: "remote", label: "Remote", icon: "wifi-outline" },
  { key: "onsite", label: "On-site", icon: "business-outline" },
];

const PAYMENT_FILTERS: FilterOption[] = [
  { key: "all", label: "All", icon: "cash-outline" },
  { key: "paid", label: "Paid", icon: "checkmark-circle-outline" },
  { key: "unpaid", label: "Unpaid", icon: "close-circle-outline" },
];

const DEADLINE_FILTERS: FilterOption[] = [
  { key: "all", label: "Any Time", icon: "calendar-outline" },
  { key: "week", label: "This Week", icon: "alarm-outline" },
  { key: "month", label: "This Month", icon: "time-outline" },
];

function FilterChip({
  option,
  isActive,
  onPress,
  colors,
}: {
  option: FilterOption;
  isActive: boolean;
  onPress: () => void;
  colors: ReturnType<typeof getColors>;
}) {
  return (
    <Pressable
      onPress={() => {
        if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        onPress();
      }}
      style={[
        styles.filterChip,
        {
          backgroundColor: isActive ? colors.tint : colors.surfaceSecondary,
          borderColor: isActive ? colors.tint : colors.border,
        },
      ]}
    >
      <Ionicons
        name={option.icon as any}
        size={14}
        color={isActive ? "#FFF" : colors.textSecondary}
      />
      <Text
        style={[
          styles.filterLabel,
          { color: isActive ? "#FFF" : colors.textSecondary },
        ]}
      >
        {option.label}
      </Text>
    </Pressable>
  );
}

export default function SearchScreen() {
  const scheme = useColorScheme();
  const colors = getColors(scheme);
  const insets = useSafeAreaInsets();
  const { savedIds, toggleBookmark } = useAuth();
  const [query, setQuery] = useState("");
  const [locationFilter, setLocationFilter] = useState("all");
  const [paymentFilter, setPaymentFilter] = useState("all");
  const [deadlineFilter, setDeadlineFilter] = useState("all");
  const [showFilters, setShowFilters] = useState(false);

  const webTopInset = Platform.OS === "web" ? 67 : 0;

  const filtered = useMemo(() => {
    let results = [...SEED_OPPORTUNITIES];

    if (query.trim()) {
      const q = query.toLowerCase();
      results = results.filter(
        (o) =>
          o.title.toLowerCase().includes(q) ||
          o.organization.toLowerCase().includes(q) ||
          o.location.toLowerCase().includes(q) ||
          o.description.toLowerCase().includes(q)
      );
    }

    if (locationFilter === "remote") {
      results = results.filter((o) => o.remote);
    } else if (locationFilter === "onsite") {
      results = results.filter((o) => !o.remote);
    }

    if (paymentFilter === "paid") {
      results = results.filter((o) => o.paid);
    } else if (paymentFilter === "unpaid") {
      results = results.filter((o) => !o.paid);
    }

    if (deadlineFilter !== "all") {
      const now = new Date();
      results = results.filter((o) => {
        const deadline = new Date(o.deadline);
        const diff = deadline.getTime() - now.getTime();
        const days = diff / (1000 * 60 * 60 * 24);
        if (deadlineFilter === "week") return days >= 0 && days <= 7;
        if (deadlineFilter === "month") return days >= 0 && days <= 30;
        return true;
      });
    }

    return results;
  }, [query, locationFilter, paymentFilter, deadlineFilter]);

  const activeFilterCount = [locationFilter, paymentFilter, deadlineFilter].filter(
    (f) => f !== "all"
  ).length;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View
        style={[
          styles.searchHeader,
          {
            paddingTop: (Platform.OS === "web" ? webTopInset : insets.top) + 12,
            backgroundColor: colors.surface,
            borderBottomColor: colors.border,
          },
        ]}
      >
        <Text style={[styles.title, { color: colors.text }]}>Search</Text>
        <View style={styles.searchRow}>
          <View
            style={[
              styles.searchInput,
              { backgroundColor: colors.surfaceSecondary, borderColor: colors.border },
            ]}
          >
            <Ionicons name="search-outline" size={18} color={colors.textSecondary} />
            <TextInput
              value={query}
              onChangeText={setQuery}
              placeholder="Search opportunities..."
              placeholderTextColor={colors.textSecondary}
              style={[styles.input, { color: colors.text }]}
              returnKeyType="search"
            />
            {query.length > 0 && (
              <Pressable onPress={() => setQuery("")} hitSlop={8}>
                <Ionicons name="close-circle" size={18} color={colors.textSecondary} />
              </Pressable>
            )}
          </View>
          <Pressable
            onPress={() => {
              if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
              setShowFilters(!showFilters);
            }}
            style={[
              styles.filterBtn,
              {
                backgroundColor: showFilters ? colors.tint : colors.surfaceSecondary,
                borderColor: showFilters ? colors.tint : colors.border,
              },
            ]}
          >
            <Ionicons
              name="options-outline"
              size={20}
              color={showFilters ? "#FFF" : colors.textSecondary}
            />
            {activeFilterCount > 0 && (
              <View style={[styles.filterBadge, { backgroundColor: colors.accent }]}>
                <Text style={styles.filterBadgeText}>{activeFilterCount}</Text>
              </View>
            )}
          </Pressable>
        </View>

        {showFilters && (
          <View style={styles.filtersArea}>
            <Text style={[styles.filterSectionTitle, { color: colors.textSecondary }]}>
              Location
            </Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              <View style={styles.filterRow}>
                {LOCATION_FILTERS.map((opt) => (
                  <FilterChip
                    key={opt.key}
                    option={opt}
                    isActive={locationFilter === opt.key}
                    onPress={() => setLocationFilter(opt.key)}
                    colors={colors}
                  />
                ))}
              </View>
            </ScrollView>
            <Text style={[styles.filterSectionTitle, { color: colors.textSecondary }]}>
              Compensation
            </Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              <View style={styles.filterRow}>
                {PAYMENT_FILTERS.map((opt) => (
                  <FilterChip
                    key={opt.key}
                    option={opt}
                    isActive={paymentFilter === opt.key}
                    onPress={() => setPaymentFilter(opt.key)}
                    colors={colors}
                  />
                ))}
              </View>
            </ScrollView>
            <Text style={[styles.filterSectionTitle, { color: colors.textSecondary }]}>
              Deadline
            </Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              <View style={styles.filterRow}>
                {DEADLINE_FILTERS.map((opt) => (
                  <FilterChip
                    key={opt.key}
                    option={opt}
                    isActive={deadlineFilter === opt.key}
                    onPress={() => setDeadlineFilter(opt.key)}
                    colors={colors}
                  />
                ))}
              </View>
            </ScrollView>
          </View>
        )}
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        contentInsetAdjustmentBehavior="automatic"
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <Text style={[styles.resultCount, { color: colors.textSecondary }]}>
            {filtered.length} {filtered.length === 1 ? "result" : "results"}
          </Text>
        }
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Ionicons name="search-outline" size={48} color={colors.textSecondary} />
            <Text style={[styles.emptyTitle, { color: colors.text }]}>No results found</Text>
            <Text style={[styles.emptySubtext, { color: colors.textSecondary }]}>
              Try adjusting your search or filters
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
  container: { flex: 1 },
  searchHeader: {
    borderBottomWidth: 1,
    paddingBottom: 14,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 26,
    fontFamily: "Inter_700Bold",
    marginBottom: 14,
  },
  searchRow: {
    flexDirection: "row",
    gap: 10,
    alignItems: "center",
  },
  searchInput: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 12,
    height: 44,
    gap: 8,
  },
  input: {
    flex: 1,
    fontSize: 15,
    fontFamily: "Inter_400Regular",
    height: "100%",
  },
  filterBtn: {
    width: 44,
    height: 44,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  filterBadge: {
    position: "absolute",
    top: -4,
    right: -4,
    width: 18,
    height: 18,
    borderRadius: 9,
    alignItems: "center",
    justifyContent: "center",
  },
  filterBadgeText: {
    color: "#FFF",
    fontSize: 10,
    fontFamily: "Inter_700Bold",
  },
  filtersArea: {
    marginTop: 14,
    gap: 4,
  },
  filterSectionTitle: {
    fontSize: 12,
    fontFamily: "Inter_600SemiBold",
    marginTop: 6,
    marginBottom: 6,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  filterRow: {
    flexDirection: "row",
    gap: 8,
  },
  filterChip: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 18,
    borderWidth: 1,
    gap: 5,
  },
  filterLabel: {
    fontSize: 12,
    fontFamily: "Inter_500Medium",
  },
  listContent: {
    paddingTop: 8,
    paddingBottom: 100,
  },
  resultCount: {
    fontSize: 13,
    fontFamily: "Inter_500Medium",
    paddingHorizontal: 20,
    paddingVertical: 8,
  },
  emptyState: {
    alignItems: "center",
    justifyContent: "center",
    paddingTop: 60,
    gap: 8,
  },
  emptyTitle: {
    fontSize: 17,
    fontFamily: "Inter_600SemiBold",
  },
  emptySubtext: {
    fontSize: 14,
    fontFamily: "Inter_400Regular",
  },
});
