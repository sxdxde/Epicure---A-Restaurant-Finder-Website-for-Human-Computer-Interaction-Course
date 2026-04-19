// ─────────────────────────────────────────────────────────────────────────────
// FlavorMap — Central Type Definitions
// ─────────────────────────────────────────────────────────────────────────────

export interface CityData {
  name: string;
  lat: number;
  lon: number;
  cuisine: string;
  color: string;      // Color psychology: each cuisine has a signature color
  country: string;
}

export interface ArcPair {
  from: string;       // city name
  to: string;         // city name
  color: string;
}

// ── Restaurant domain types ───────────────────────────────────────────────────

export type PriceLevel = 1 | 2 | 3 | 4;   // $ $$ $$$ $$$$
export type CuisineType =
  | 'Japanese' | 'French' | 'Indian' | 'Italian' | 'Chinese'
  | 'Mexican'  | 'Thai'   | 'Korean' | 'Greek'   | 'American'
  | 'Mediterranean' | 'Middle Eastern' | 'Brazilian' | 'Turkish';

export interface Restaurant {
  id: string;
  name: string;
  cuisine: CuisineType;
  cuisineEmoji: string;
  rating: number;             // 1–5 with one decimal
  reviewCount: number;
  priceLevel: PriceLevel;
  distance: number;           // km from search location
  address: string;
  city: string;
  phone: string;
  website?: string;
  description: string;
  shortDescription: string;
  heroImage: string;
  images: string[];
  tags: string[];             // Gestalt Similarity: shared visual language for tags
  isOpen: boolean;
  openUntil: string;          // e.g. "10:30 PM"
  tablesAvailable: number;    // Cialdini Scarcity: "Only N tables left tonight"
  isPopular: boolean;         // Cialdini Social Proof: "Popular tonight"
  isTrending: boolean;
  awards: string[];           // Cialdini Authority: Michelin stars, awards
  lat: number;
  lon: number;
  menu: MenuSection[];
  reviews: Review[];
  openingHours: OpeningHours;
}

export interface MenuSection {
  section: string;
  items: MenuItem[];
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image?: string;
  isVeg: boolean;
  isChefSpecial: boolean;    // Von Restorff Effect: highlighted item
  allergens?: string[];
  calories?: number;
}

export interface Review {
  id: string;
  authorName: string;
  authorAvatar: string;
  rating: number;
  date: string;
  body: string;
  helpful: number;
  verified: boolean;          // Cialdini Authority
}

export interface OpeningHours {
  monday:    string;
  tuesday:   string;
  wednesday: string;
  thursday:  string;
  friday:    string;
  saturday:  string;
  sunday:    string;
}

// ── Search / filter types ─────────────────────────────────────────────────────

export interface SearchFilters {
  query: string;
  cuisines: CuisineType[];
  priceRange: PriceLevel[];
  minRating: number;
  maxDistance: number;        // km
  openNow: boolean;
  hasAvailability: boolean;
  sortBy: SortOption;
}

export type SortOption = 'relevance' | 'rating' | 'distance' | 'price_low' | 'price_high' | 'most_reviewed';

// ── UI state types ────────────────────────────────────────────────────────────

export type ToastVariant = 'success' | 'error' | 'warning' | 'info';

export interface Toast {
  id: string;
  message: string;
  variant: ToastVariant;
  duration?: number;
}

// Reservation Wizard states (S4: Closure – user knows when task is done)
export type WizardStep = 'date' | 'time' | 'party' | 'confirm' | 'success';

export interface ReservationData {
  date: string;
  time: string;
  partySize: number;
  specialRequests: string;
  name: string;
  phone: string;
  email: string;
}
