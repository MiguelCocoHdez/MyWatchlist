import Ionicons from "@react-native-vector-icons/ionicons";
import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

interface Props {
  isInWatchlist: boolean;
  isInFavorites: boolean;
  onWatchlistPress: () => void;
  onFavoritePress: () => void;
}

const ActionButtonsComponent = ({
  isInWatchlist,
  isInFavorites,
  onWatchlistPress,
  onFavoritePress,
}: Props) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={[styles.button, isInFavorites && styles.buttonFavoriteActive]}
        onPress={onFavoritePress}
      >
        <Ionicons
          name={isInFavorites ? "star" : "star-outline"}
          size={18}
          color={isInFavorites ? "#0F172A" : "#F1F5F9"}
        />
        <Text style={[styles.buttonText, isInFavorites && styles.buttonTextDark]}>
          {isInFavorites ? "Remove from Favorites" : "Add to Favorites"}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, styles.buttonOutline, isInWatchlist && styles.buttonWatchlistActive]}
        onPress={onWatchlistPress}
      >
        <Ionicons
          name={isInWatchlist ? "close-circle-outline" : "add-circle-outline"}
          size={18}
          color={isInWatchlist ? "#F87171" : "#F1F5F9"}
        />
        <Text style={[styles.buttonText, isInWatchlist && styles.buttonTextDanger]}>
          {isInWatchlist ? "Remove from Watchlist" : "Add to Watchlist"}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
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
  buttonFavoriteActive: {
    backgroundColor: "#4ADE80",
  },
  buttonOutline: {
    backgroundColor: "#1E293B",
  },
  buttonWatchlistActive: {
    borderWidth: 1,
    borderColor: "#F87171",
  },
  buttonText: {
    color: "#F1F5F9",
    fontSize: 15,
    fontWeight: "600",
  },
  buttonTextDark: {
    color: "#0F172A",
  },
  buttonTextDanger: {
    color: "#F87171",
  },
});

export default ActionButtonsComponent;