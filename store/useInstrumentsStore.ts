import { create } from "zustand";
import { Instrument } from "../types/Instruments";
import { mockInstruments } from "../mocks/instruments.mock";
import { createJSONStorage, persist } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";

interface State {
  instruments: Instrument[];
  watchlist: Instrument[];
  fetchInstruments: () => void; //if we were fetching from an API, this would be an async function
  startSimulation: () => void;
  stopSimulation: () => void;
  addToWatchlist: (instrument: Instrument) => void;
  removeFromWatchlist: (id: string) => void;
  toggleFavorite: (id: string) => void;
}

let simulationInterval: ReturnType<typeof setInterval> | null = null; // Store the interval ID so we can clear it when needed

export const useInstrumentsStore = create<State>()( // Create a Zustand store with the defined state and actions
  persist( // Use the persist middleware to save the store in AsyncStorage, so it persists across app restarts
    (set) => ({
      instruments: [],
      watchlist: [],

      fetchInstruments: () => {
        set({
          instruments: mockInstruments, //Simulate fetching data from an API using instruments.mock.ts
        });
      },

      startSimulation: () => {
        simulationInterval =setInterval(() => { // Save the interval ID so we can clear it later
          set((state) => {
            const updatedInstruments = state.instruments.map((inst) => {
              
              const newPrice = parseFloat(
                (inst.price * (1 + (Math.random() - 0.5) / 10)).toFixed(2),
              );
              
              const changePercent = parseFloat(
                (((newPrice - inst.price) / inst.price) * 100).toFixed(2),
              );
              
              return {
                ...inst,
                price: newPrice,
                changePercent,
                priceHistory: [...inst.priceHistory, newPrice],
              };
            });

            // Sync the watchlist with the updated instruments. If an instrument in the watchlist has been updated, replace it with the updated version
            const updatedWatchlist = state.watchlist.map((wInst) => {
              const updated = updatedInstruments.find((i) => i.id === wInst.id);
              return updated
                ? { ...updated, isFavorite: wInst.isFavorite }
                : wInst; // Preserve the isFavorite property from the watchlist
            });

            return {
              instruments: updatedInstruments,
              watchlist: updatedWatchlist,
            };
          });
        }, 5000);
      },

      // Needed for clean up when the app unmounts, to prevent memory leaks and unnecessary updates when the app is not active
      stopSimulation: () => {
        if (simulationInterval) { // Clear the interval to stop the simulation when the component unmounts
          clearInterval(simulationInterval);
          simulationInterval = null;
        }
      },

      addToWatchlist: (instrument) => {
        set((state) => ({
          watchlist: [...state.watchlist, instrument],
        }));
      },

      removeFromWatchlist: (id) => {
        set((state) => ({
          watchlist: state.watchlist.filter((inst) => inst.id !== id),
        }));
      },

      toggleFavorite: (id) => {
        // If the instrument is not in the watchlist, do nothing. If it is, toggle its isFavorite property
        set((state) => ({
          watchlist: state.watchlist.map((inst) =>
            inst.id === id ? { ...inst, isFavorite: !inst.isFavorite } : inst,
          ),
        }));
      },
    }),
    // Persist configuration
    {
      name: "instruments-storage", // name of the item in storage
      storage: createJSONStorage(() => AsyncStorage), // use AsyncStorage for React Native
    },
  ),
);
