export interface Instrument {
  id: string;
  name: string;
  symbol: string;
  price: number;
  priceHistory: number[]; 
  changePercent: number;
  isFavorite: boolean;
}

export type SortField = "name" | "price" | "changePercent";