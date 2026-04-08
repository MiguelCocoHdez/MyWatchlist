import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { SortField } from "../../types/Instruments";
import Ionicons from "@react-native-vector-icons/ionicons";

interface Props {
  activeFilter: SortField;
  onFilterChange: (filter: SortField) => void;
}

const FILTERS: { label: string; value: SortField }[] = [
  { label: "Name", value: "name" },
  { label: "Price", value: "price" },
  { label: "% Change", value: "changePercent" },
];

const FilterComponent = ({ activeFilter, onFilterChange }: Props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>INSTRUMENTS</Text>
      <View style={styles.filters}>
        {FILTERS.map((filter) => { // Map the 3 filters to create the tabs
          const isActive = activeFilter === filter.value;
          return (
            <TouchableOpacity
              key={filter.value}
              style={[styles.tab, isActive && styles.tabActive]}
              onPress={() => onFilterChange(filter.value)}
            >
              <Text style={[styles.tabText, isActive && styles.tabTextActive]}>
                {filter.label}
              </Text>
              {isActive && (
                <Ionicons name="chevron-down" size={12} color="#FFFFFF" />
              )}
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  title: {
    color: "#F1F5F9",
    fontSize: 13,
    fontWeight: "700",
    letterSpacing: 1.2,
  },
  filters: {
    flexDirection: "row",
    gap: 6,
  },
  tab: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 4,
  },
  tabActive: {
    backgroundColor: "#2E90FA",
  },
  tabText: {
    color: "#94A3B8",
    fontSize: 13,
    fontWeight: "500",
  },
  tabTextActive: {
    color: "#FFFFFF",
    fontWeight: "600",
  },
});

export default FilterComponent;
