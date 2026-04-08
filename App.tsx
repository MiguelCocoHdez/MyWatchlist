import { SafeAreaProvider } from "react-native-safe-area-context";
import { useEffect } from "react";
import AppNavigation from "./navigation/AppNavigation";
import { useInstrumentsStore } from "./store/useInstrumentsStore";
import { StatusBar } from "expo-status-bar";

export default function App() {
  const { fetchInstruments, startSimulation, stopSimulation } = useInstrumentsStore();

  useEffect(() => { // Fetch instruments and start simulation when the app loads in the app component, so it's available across all screens
    fetchInstruments();
    startSimulation();

    return () => stopSimulation();
  }, []);

  return (
    <SafeAreaProvider> // Wrap the entire app in SafeAreaProvider to ensure safe area context is available through the app
      <StatusBar style="light" />
      <AppNavigation />
    </SafeAreaProvider>
  );
}
