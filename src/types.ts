export type ProductCategory =
  | 'laptops'
  | 'smartphones'
  | 'audio'
  | 'wearables'
  | 'gaming'
  | 'cameras'
  | 'home-tech'
  | 'fashion-footwear'
  | 'lifestyle-gifts';

export type AIShoppingMode =
  | 'budget'
  | 'best-quality'
  | 'best-value'
  | 'premium'
  | 'student'
  | 'gift';

export interface ProductSpec {
  processor?: string;
  ram?: string;
  storage?: string;
  display?: string;
  battery?: string;
  camera?: string;
  weight?: string;
  warranty?: string;
  os?: string;
  material?: string;
  noiseCancellation?: string;
  connectivity?: string;
  waterResistance?: string;
  specialFeature?: string;
  [key: string]: string | undefined;
}

export interface PriceHistoryPoint {
  month: string;
  price: number;
}

export interface ProductReview {
  id: string;
  userName: string;
  rating: number;
  date: string;
  title: string;
  comment: string;
  verified: boolean;
  helpfulCount: number;
}

export interface AIScoreBreakdown {
  queryRelevance: number; // 0-30
  specMatch: number; // 0-25
  budgetFit: number; // 0-20
  modeSynergy: number; // 0-15
  customerSentiment: number; // 0-10
}

export interface DynamicAIScore {
  score: number; // 0-100
  label: string; // "Exceptional Match" | "Great Fit" | "Good Match" | "Moderate Match"
  explanation: string;
  matchReasons: string[];
  breakdown: AIScoreBreakdown;
}

export interface AdvancedFilterState {
  category: ProductCategory | 'all';
  brands: string[];
  minPrice: number;
  maxPrice: number;
  minRating: number;
  minDiscount: number;
  ram: string[];
  storage: string[];
  processor: string[];
  displayType: string[];
  screenSize: string[];
  camera: string[];
  features: string[];
  priceDroppingOnly: boolean;
  badges: string[];
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: ProductCategory;
  subcategory: string;
  price: number;
  originalPrice: number;
  discountPercent: number;
  rating: number;
  reviewCount: number;
  imageUrl: string;
  galleryImages: string[];
  description: string;
  specs: ProductSpec;
  tags: string[];
  badge?: 'AI Recommended' | 'Best Value' | 'Popular' | 'Best Rated' | 'Budget Pick';
  pros: string[];
  cons: string[];
  bestFor: string;
  whoShouldAvoid: string;
  valueForMoneyScore: number; // 0 - 100
  aiRecommendationScore: number; // 0 - 100
  dynamicAiScore?: DynamicAIScore;
  lowestRecordedPrice: number;
  previousPrice: number;
  priceTrend: 'dropping' | 'stable' | 'rising';
  priceHistory: PriceHistoryPoint[];
  reviews: ProductReview[];
  isDemo?: boolean;
}

export interface UserPreferences {
  targetCategory?: ProductCategory;
  budgetMin?: number;
  budgetMax?: number;
  preferredBrands: string[];
  mainPurpose?: string;
  importantFeatures: string[];
  qualityPreference: 'budget-first' | 'balanced-value' | 'top-tier-premium';
  defaultAiMode: AIShoppingMode;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
  joinedDate: string;
  preferences: UserPreferences;
  savedSearches: string[];
  recentlyViewedIds: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor?: string;
  selectedVariant?: string;
}

export interface WishlistItem {
  productId: string;
  addedAt: string;
  product?: Product;
}

export interface OrderItem {
  productId: string;
  productName: string;
  price: number;
  quantity: number;
  imageUrl: string;
}

export interface Order {
  id: string;
  date: string;
  items: OrderItem[];
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  status: 'Processing' | 'Shipped' | 'Out for Delivery' | 'Delivered';
  deliveryAddress: string;
  paymentMethod: string;
}

export interface ParsedSearchFilter {
  category?: ProductCategory | 'all';
  minPrice?: number;
  maxPrice?: number;
  brand?: string;
  purpose?: string;
  requiredRam?: string;
  requiredFeatures?: string[];
  mode?: AIShoppingMode;
  extractedQueryText: string;
  explanation: string;
}

export interface AIRecommendation {
  productId: string;
  product?: Product;
  reason: string;
  aiScore: number;
  pros: string[];
  cons: string[];
  bestFor: string;
  alternativeProductIds?: string[];
  isTopPick?: boolean;
  valueVerdict?: string;
}

export interface AIAnalysis {
  whyThisProduct: string;
  whoShouldBuy: string;
  whoShouldAvoid: string;
  bestAlternative: string;
  isWorthPrice: string;
  verdictScore: number;
}

export interface ComparisonVerdict {
  bestOverallId: string;
  bestOverallReason: string;
  bestBudgetId: string;
  bestBudgetReason: string;
  bestPerformanceId: string;
  bestPerformanceReason: string;
  bestValueId: string;
  bestValueReason: string;
  summaryVerdict: string;
  keyDifferences: string[];
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  timestamp: string;
  text: string;
  recommendedProductIds?: string[];
  recommendedProducts?: Product[];
  filterContext?: Partial<ParsedSearchFilter>;
  shoppingMode?: AIShoppingMode;
  structuredRecommendations?: {
    productId: string;
    reason: string;
    score: number;
    pros: string[];
    cons: string[];
    bestFor: string;
    alternative: string;
  }[];
}
