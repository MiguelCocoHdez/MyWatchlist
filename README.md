# MyWatchlist 📈

A React Native financial instruments tracker built with Expo, TypeScript, and Zustand.

---

## Setup Instructions

### Prerequisites
- Node.js 18+
- Expo CLI
- iOS Simulator / Android Emulator or Expo Go app

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd myWatchlist

# Install dependencies
npm install

# Start the development server
npx expo start
```

### Running the app
- Press `i` for iOS Simulator
- Press `a` for Android Emulator
- Scan the QR code with Expo Go on your physical device

### Login credentials
```
Email:    admin@admin.com
Password: 1234
```

---

## Tech Stack

| Tool | Purpose |
|------|---------|
| React Native + Expo | Mobile framework |
| TypeScript | Type safety |
| Zustand | Global state management |
| AsyncStorage | Data persistence |
| React Navigation | Navigation (Stack + Tabs) |
| Victory Native | Price history chart |
| Expo Vector Icons | UI icons |

---

## Architecture & Design Decisions

### Folder Structure
```
src/
├── components/
│   ├── globalscreen/          # Shared components (InstrumentItem, Header, SearchBar)
│   ├── detailsscreen/         # PriceChart, ActionButtons
│   ├── loginscreen/           # LoginForm
│   └── watchlistscreen/       # FilterBar
│ 
├── mocks/               # Mock data (instruments, user)
├── navigation/          # Stack and Tab navigators
├── screens/             # LoginScreen, WatchlistScreen, SearchScreen, FavoritesScreen, DetailsScreen
├── store/               # useInstrumentsStore, useThemeStore
└── types/               # TypeScript interfaces and types
```

### State Management
Two separate Zustand stores following the single responsibility principle:

- **`useInstrumentsStore`** — manages instruments, watchlist, favorites, real-time simulation, and sorting. Persists `instruments` and `watchlist` via AsyncStorage using Zustand's `persist` middleware.
- **`useThemeStore`** — manages dark/light mode preference, also persisted via AsyncStorage.

Separating stores by responsibility makes them easier to maintain, test, and reason about independently.

### Real-time Price Simulation
Prices update every 5 seconds using `setInterval`. The interval reference is stored in a module-level variable (outside the store) since intervals are not serializable and cannot be stored in Zustand state or AsyncStorage. A guard clause prevents duplicate intervals if `startSimulation` is called more than once.

When prices update, the watchlist is synced in the same `set` call to avoid stale data, while preserving each instrument's `isFavorite` property explicitly.

### Component Structure
`InstrumentItem` is a shared component used across Watchlist, Search, and Favorites screens. Each screen passes its own `onPress` handler, keeping the component decoupled from navigation logic.

### Persistence Strategy
Only `instruments` and `watchlist` are persisted using Zustand's `partialize` option. This avoids storing non-serializable values (like interval IDs) and keeps AsyncStorage clean.

---

## Known Limitations

- **Mock authentication** — Login is mocked with hardcoded credentials. A real implementation would use JWT tokens and a proper auth service.
- **Price history resets on app restart** — Since `priceHistory` is initialized from mock data, the chart starts fresh on every app launch.
- **No error handling for AsyncStorage failures** — If AsyncStorage fails to read or write, the app falls back silently without notifying the user.
- **Interval precision** — `setInterval` is not guaranteed to fire exactly every 5 seconds on all devices, especially when the app is in the background.
- **Dark mode not fully implemented** — The store and color architecture (`useThemeStore`, `useColors` hook, `colors.ts`) were designed but not fully wired up to all components due to time constraints.

---

## How I'd Improve This With More Time

Given more time, I would focus on two main areas.

First, I would complete the dark mode implementation by replacing all hardcoded color values with a centralized `useColors` hook connected to `useThemeStore`. This would allow seamless theme switching across all screens without touching individual component styles.

Second, I would improve the real-time simulation architecture. Currently, price history resets on every app launch because it's initialized from static mock data. I would persist `priceHistory` per instrument in AsyncStorage with a maximum cap (e.g. the last 50 prices) to avoid unbounded storage growth, and I would replace `setInterval` with a more robust WebSocket-based approach to simulate a real market data feed.

Additionally, I would add proper unit tests for the Zustand store actions, integration tests for the navigation flows, and skeleton loading states instead of simple text indicators for a more polished user experience.
