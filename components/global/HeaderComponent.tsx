import Ionicons from "@react-native-vector-icons/ionicons";
import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";

interface Props {
  title: string;
  onLogout?: () => void; // Optional for logout action, only shown in Watchlist screen
}

const HeaderComponent = ({ title, onLogout }: Props) => {
  return (
    <View style={styles.container}>
      <View style={styles.side} />
      <Text style={styles.title}>{title}</Text>
      <View style={styles.side}>
        {onLogout && (
          <TouchableOpacity onPress={onLogout}>
            <Ionicons name="log-out-outline" size={22} color="#94A3B8" />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  side: {
    width: 30, // 👈 mismo ancho en ambos lados, título siempre centrado
    alignItems: "flex-end",
  },
  title: {
    color: "#F1F5F9",
    fontSize: 20,
    fontWeight: "700",
  },
});

export default HeaderComponent;