import React from "react";
import { View, Text, StyleSheet } from "react-native";
import {
  VictoryChart,
  VictoryArea,
  VictoryTooltip,
  VictoryVoronoiContainer,
  VictoryAxis,
} from "victory-native"; // Had to use victory-native v36 because newest versions have another API

interface Props {
  priceHistory: number[];
}

const PriceChartComponent = ({ priceHistory }: Props) => {
  const chartData = priceHistory.map((price, index) => ({
    x: index,
    y: price,
  }));

  if (priceHistory.length <= 1) {
    //If not enough data to show a chart
    return (
      <View style={styles.noChartContainer}>
        <Text style={styles.noChartText}>Waiting for price history...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <VictoryChart
        height={240}
        padding={{ top: 20, bottom: 40, left: 50, right: 10 }}
        containerComponent={
          <VictoryVoronoiContainer
            labels={({ datum }) => `$${datum.y.toFixed(2)}`}
            labelComponent={<VictoryTooltip />}
          />
        }
      >
        <VictoryAxis
          style={{
            tickLabels: { fill: "#94A3B8", fontSize: 10 },
          }}
        />
        <VictoryAxis
          dependentAxis
          style={{
            tickLabels: { fill: "#94A3B8", fontSize: 10 },
          }}
        />
        <VictoryArea
          data={chartData}
          style={{
            data: {
              stroke: "#4ADE80",
              strokeWidth: 2,
              fill: "#4ADE8020",
            },
          }}
          animate={{ duration: 500 }}
        />
      </VictoryChart>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#1E293B",
    borderRadius: 8,
    marginBottom: 30,
    marginTop: 10,
    overflow: "hidden",
  },
  noChartContainer: {
    height: 220,
    backgroundColor: "#ff0000b2",
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 30,
    marginTop: 10,
  },
  noChartText: {
    color: "#94A3B8",
    fontSize: 14,
  },
});

export default PriceChartComponent;
