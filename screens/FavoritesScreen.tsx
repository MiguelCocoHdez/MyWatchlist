import { View, Text, FlatList, StyleSheet } from "react-native";
import { Instrument } from "../types/Instruments";
import { useInstrumentsStore } from "../store/useInstrumentsStore";
import { RootStackParamList } from "../types/RootStackParamList";
import { NavigationProp, useNavigation } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";
import InstrumentComponent from "../components/global/InstrumentComponent";
import HeaderComponent from "../components/global/HeaderComponent";

export default function FavoritesScreen() {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  const { watchlist } = useInstrumentsStore();

  const favorites = watchlist.filter((inst) => inst.isFavorite);

  const handlePress = (instrument: Instrument) => {
    navigation.navigate("Details", { instrument });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <HeaderComponent title="MyWatchlist" />
        

        <View style={styles.titleContainer}>
          <Text style={{ color: "#F1F5F9", fontSize: 20, fontWeight: "600" }}>
            Favorites
          </Text>
          
          <Text style={styles.counter}>
          {favorites.length}{" "}
          {favorites.length === 1 ? "instrument" : "instruments"}
        </Text>
        </View>

        <FlatList
          data={favorites}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <InstrumentComponent instrument={item} onPress={handlePress} />
          )}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyIcon}>⭐</Text>
              <Text style={styles.emptyText}>No favorites yet</Text>
              <Text style={styles.emptySubtext}>
                Open any instrument and tap "Add to Favorites"
              </Text>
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
  titleContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 18,
    marginTop: 16,
    paddingHorizontal: 12,
  },
  counter: {
    color: "#94A3B8",
    fontSize: 16,
  },
  emptyContainer: {
    alignItems: "center",
    marginTop: 80,
    gap: 8,
  },
  emptyIcon: {
    fontSize: 40,
    marginBottom: 8,
  },
  emptyText: {
    color: "#F1F5F9",
    fontSize: 16,
    fontWeight: "600",
  },
  emptySubtext: {
    color: "#94A3B8",
    fontSize: 14,
    textAlign: "center",
    paddingHorizontal: 32,
  },
});
