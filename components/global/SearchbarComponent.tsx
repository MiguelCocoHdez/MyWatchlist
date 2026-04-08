import Ionicons from "@react-native-vector-icons/ionicons";
import React from "react";
import { TextInput, View, StyleSheet } from "react-native";


interface Props {
  value: string;
  onChangeText: (text: string) => void;
}

const SearchbarComponent = ({ value, onChangeText }: Props) => {
  return (
    <View style={styles.container}>
      <Ionicons name="search" size={18} color="#94A3B8" />
      <TextInput
        style={styles.input}
        placeholder="Search by name or symbol"
        placeholderTextColor="#94A3B8"
        value={value}
        onChangeText={onChangeText}
        autoCapitalize="none"
        autoCorrect={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1E293B",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    gap: 10,
  },
  input: {
    flex: 1,
    color: "#F1F5F9",
    fontSize: 15,
  },
});

export default SearchbarComponent;