import { TouchableOpacity, View, Text, StyleSheet } from "react-native";
import { Instrument } from "../../types/Instruments";


interface Props {
  instrument: Instrument;
  onPress: (instrument: Instrument) => void;
}

const InstrumentComponent = ({ instrument, onPress }: Props) => {
  const isPositive = instrument.changePercent >= 0;
 
  return (
    <TouchableOpacity style={styles.container} onPress={() => onPress(instrument)}>
      <View style={styles.iconContainer}>
        <Text style={styles.iconText}>{instrument.symbol.charAt(0)}</Text>
      </View>
 
      <View style={styles.info}>
        <Text style={styles.symbol}>{instrument.symbol}</Text>
        <Text style={styles.name}>{instrument.name}</Text>
      </View>
 
      <View style={styles.pricing}>
        <Text style={styles.price}>${instrument.price.toFixed(2)}</Text>
        <Text style={[styles.changePercent, { color: isPositive ? "#4ADE80" : "#F87171" }]}>
          {isPositive ? "+" : ""}{instrument.changePercent.toFixed(2)}%
        </Text>
      </View>
    </TouchableOpacity>
  );
};
 
const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: "#1E293B",
    borderRadius: 12,
    marginBottom: 8,
  },
  iconContainer: {
    width: 42,
    height: 42,
    borderRadius: 10,
    backgroundColor: "#0F172A",
    justifyContent: "center",
    alignItems: "center",
  },
  iconText: {
    color: "#F1F5F9",
    fontSize: 18,
    fontWeight: "700",
  },
  info: {
    flex: 1,
    marginLeft: 14,
  },
  symbol: {
    color: "#F1F5F9",
    fontSize: 15,
    fontWeight: "700",
  },
  name: {
    color: "#94A3B8",
    fontSize: 12,
    marginTop: 2,
  },
  pricing: {
    alignItems: "flex-end",
  },
  price: {
    color: "#F1F5F9",
    fontSize: 15,
    fontWeight: "600",
  },
  changePercent: {
    fontSize: 13,
    fontWeight: "500",
    marginTop: 2,
  },
});
 
export default InstrumentComponent;