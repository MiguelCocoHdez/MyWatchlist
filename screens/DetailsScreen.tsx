import { RouteProp, useRoute } from "@react-navigation/native";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { RootStackParamList } from "../types/RootStackParamList";
import { useInstrumentsStore } from "../store/useInstrumentsStore";
import Ionicons from "@react-native-vector-icons/ionicons";
import React from "react";
import HeaderComponent from "../components/global/HeaderComponent";
import PriceChartComponent from "../components/detailsscreen/PriceChartComponent";
import ActionButtonsComponent from "../components/detailsscreen/ActionButtonsComponent";

type DetailsRouteProp = RouteProp<RootStackParamList, "Details">;

export default function DetailsScreen() {
  const route = useRoute<DetailsRouteProp>();
  const { instrument } = route.params; // Use the instrument passed from SearchScreen for the id
  const { instruments } = useInstrumentsStore(); // Use the store to get the live data

  const liveInstrument =
    instruments.find((i) => i.id === instrument.id) ?? instrument;

  const { watchlist, addToWatchlist, removeFromWatchlist, toggleFavorite } = useInstrumentsStore();

  const isInWatchlist = watchlist.some((i) => i.id === instrument.id);
  const isInFavorites = watchlist.find((i) => i.id === instrument.id)?.isFavorite ?? false;
  const isPositive = liveInstrument.changePercent >= 0;

  const handleWatchlist = () => {
    if (isInWatchlist) {
      removeFromWatchlist(instrument.id);
    } else {
      addToWatchlist(instrument);
    }
  };

  const handleFavorite = () => {
    toggleFavorite(instrument.id);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <HeaderComponent title="MyWatchList" />

        {/* Name + Price + Change */}
        <View style={styles.priceSection}>
          <Text style={styles.name}>{instrument.name}</Text>
          <Text style={styles.price}>${liveInstrument.price.toFixed(2)}</Text>
          <View style={styles.changeRow}>
            <Ionicons
              name={isPositive ? "trending-up" : "trending-down"}
              size={16}
              color={isPositive ? "#4ADE80" : "#F87171"}
            />
            <Text
              style={[
                styles.changePercent,
                { color: isPositive ? "#4ADE80" : "#F87171" },
              ]}
            >
              {isPositive ? "+" : ""}
              {liveInstrument.changePercent.toFixed(2)}%
            </Text>
          </View>
        </View>

        <PriceChartComponent priceHistory={liveInstrument.priceHistory} />

        {/* Buttons */}
        <ActionButtonsComponent
          isInWatchlist={isInWatchlist}
          isInFavorites={isInFavorites}
          onWatchlistPress={handleWatchlist}
          onFavoritePress={handleFavorite}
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
  },
  priceSection: {
    marginTop: 8,
    marginBottom: 16,
  },
  name: {
    color: "#94A3B8",
    fontSize: 15,
    marginBottom: 6,
  },
  price: {
    color: "#F1F5F9",
    fontSize: 36,
    fontWeight: "700",
    marginBottom: 6,
  },
  changeRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  changePercent: {
    fontSize: 16,
    fontWeight: "600",
  },
  buttonsContainer: {
    gap: 12,
    paddingBottom: 32,
  },
  button: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#2E90FA",
    borderRadius: 12,
    paddingVertical: 16,
    gap: 8,
  },
  buttonActive: {
    backgroundColor: "#4ADE80",
  },
  buttonOutline: {
    backgroundColor: "#1E293B",
  },
  buttonDanger: {
    backgroundColor: "#1E293B",
    borderWidth: 1,
    borderColor: "#F87171",
  },
  buttonText: {
    color: "#F1F5F9",
    fontSize: 15,
    fontWeight: "600",
  },
  buttonTextActive: {
    color: "#0F172A",
  },
  buttonTextDanger: {
    color: "#F87171",
  },
});
