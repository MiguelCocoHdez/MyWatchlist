import { Instrument } from "./Instruments";

export type RootStackParamList = { // Define the types for each screen in the navigation stack
  Login: undefined;
  Tabs: undefined;
  Details: { instrument: Instrument };
};