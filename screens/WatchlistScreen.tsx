import { View, Text, FlatList, StyleSheet } from "react-native";
import { Instrument, SortField } from "../types/Instruments";
import { useEffect, useMemo, useState } from "react";
import { useInstrumentsStore } from "../store/useInstrumentsStore";
import { RootStackParamList } from "../types/RootStackParamList";
import { NavigationProp, useNavigation } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";
import HeaderComponent from "../components/global/HeaderComponent";
import FilterComponent from "../components/watchlist/FilterComponent";
import InstrumentComponent from "../components/global/InstrumentComponent";

export default function WatchlistScreen() {
  
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  const { watchlist } = useInstrumentsStore();
  const [activeFilter, setActiveFilter] = useState<SortField>("name");

  const sortedWatchlist = useMemo(() => { // Use useMemo to avoid sorting on every render unless watchlist or activeFilter changes
    return [...watchlist].sort((a, b) => {
      if (activeFilter === "name") return a.name.localeCompare(b.name);
      if (activeFilter === "price") return b.price - a.price;
      if (activeFilter === "changePercent") return b.changePercent - a.changePercent;
      return 0;
    });
  }, [watchlist, activeFilter]);

  const handlePress = (instrument: Instrument) => {
    navigation.navigate("Details", { instrument });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <HeaderComponent title="MyWatchlist" onLogout={() => navigation.navigate("Login")} />
        
        <View style={styles.filterContainer}>
          <FilterComponent activeFilter={activeFilter} onFilterChange={setActiveFilter} />
        </View>
        
        <FlatList
          data={sortedWatchlist}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <InstrumentComponent instrument={item} onPress={handlePress} />
          )}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>No instruments in your watchlist</Text>
              <Text style={styles.emptySubtext}>Search for instruments to add them</Text>
            </View>
          }
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#0F172A",
  },
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  filterContainer: {
    marginTop: 14,
  },
  emptyContainer: {
    flex: 1,
    alignItems: "center",
    marginTop: 80,
    gap: 8,
  },
  emptyText: {
    color: "#F1F5F9",
    fontSize: 16,
    fontWeight: "600",
  },
  emptySubtext: {
    color: "#94A3B8",
    fontSize: 14,
  },
});