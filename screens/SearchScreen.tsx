import { useEffect, useMemo, useState } from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";
import { useInstrumentsStore } from "../store/useInstrumentsStore";
import InstrumentComponent from "../components/global/InstrumentComponent";
import { useNavigation, NavigationProp } from "@react-navigation/native";
import { Instrument } from "../types/Instruments";
import SearchbarComponent from "../components/global/SearchbarComponent";
import { SafeAreaView } from "react-native-safe-area-context";
import HeaderComponent from "../components/global/HeaderComponent";
import {RootStackParamList} from "../types/RootStackParamList";


export default function SearchScreen() {
  
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  const { instruments } = useInstrumentsStore();
  const [query, setQuery] = useState("");

  const filteredInstruments = useMemo(() => { // Use useMemo to avoid filtering on every render unless query or instruments change
    if (!query) return instruments;
    const lower = query.toLowerCase();
    return instruments.filter(
      (inst) =>
        inst.name.toLowerCase().includes(lower) ||
        inst.symbol.toLowerCase().includes(lower)
    );
  }, [query, instruments]);
 
  const handlePress = (instrument: Instrument) => {
    navigation.navigate("Details", { instrument });
  };

  return (
    <SafeAreaView style={styles.container}>
      <HeaderComponent title="MyWatchList" />

      <SearchbarComponent value={query} onChangeText={setQuery} />
 
      <FlatList
        data={filteredInstruments}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <InstrumentComponent instrument={item} onPress={handlePress} />
        )}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No instruments found</Text>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0F172A",
    paddingHorizontal: 16,
    paddingTop: 16,
    gap: 16,
  },
  sectionTitle: {
    color: "#94A3B8",
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 1.2,
  },
  emptyText: {
    color: "#94A3B8",
    textAlign: "center",
    marginTop: 40,
    fontSize: 15,
  },
});