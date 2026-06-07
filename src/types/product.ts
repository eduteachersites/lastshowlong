export type ProductUnit =
  | "each"
  | "rolls"
  | "oz"
  | "fl oz"
  | "count"
  | "lbs"
  | "kg"
  | "g"
  | "ml"
  | "L"
  | "packs"
  | "bottles"
  | "bags"
  | "boxes"
  | "cans"
  | "tubes"
  | "pills"
  | "tablets";

export interface Product {
  id: string;
  name: string;
  quantity: number;
  unit: ProductUnit;
  purchaseDate: string; // ISO date string
  ranOutDate?: string; // ISO date string, optional
  totalPrice?: number; // optional, in dollars
  createdAt: string; // ISO date string
}

export type FilterType = "all" | "active" | "finished";
export type SortType = "newest" | "oldest" | "name";

export interface ExpiryItem {
  id: string;
  name: string;
  category: "medication" | "food" | "cosmetic" | "supplement" | "other";
  quantity?: number;
  unit?: string;
  purchaseDate?: string; // ISO date string, optional
  expiryDate: string; // ISO date string
  notes?: string;
  createdAt: string; // ISO date string
}

export type ExpiryCategory = ExpiryItem["category"];
export type ExpiryFilterType = "all" | "expired" | "expiring-soon" | "valid";
