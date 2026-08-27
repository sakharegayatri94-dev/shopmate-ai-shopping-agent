import {
  Product,
  ParsedSearchFilter,
  ComparisonVerdict,
  AIAnalysis,
  AIShoppingMode,
  UserProfile,
  CartItem,
  WishlistItem,
  Order,
  ProductReview,
} from '../types';

export const api = {
  // Products
  async getProducts(params?: {
    category?: string;
    minPrice?: number;
    maxPrice?: number;
    brand?: string;
    search?: string;
    mode?: AIShoppingMode;
    sortBy?: string;
    tag?: string;
    badge?: string;
  }): Promise<{ total: number; products: Product[] }> {
    const searchParams = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== '') {
          searchParams.append(key, String(value));
        }
      });
    }
    const res = await fetch(`/api/products?${searchParams.toString()}`);
    if (!res.ok) throw new Error('Failed to fetch products');
    return res.json();
  },

  async getProductById(id: string): Promise<Product> {
    const res = await fetch(`/api/products/${id}`);
    if (!res.ok) throw new Error('Product not found');
    return res.json();
  },

  async getProductAnalysis(id: string): Promise<AIAnalysis> {
    const res = await fetch(`/api/products/${id}/analysis`);
    if (!res.ok) throw new Error('Failed to fetch AI analysis');
    return res.json();
  },

  async addReview(
    productId: string,
    review: { userName: string; rating: number; title?: string; comment: string }
  ): Promise<ProductReview> {
    const res = await fetch(`/api/products/${productId}/reviews`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(review),
    });
    if (!res.ok) throw new Error('Failed to submit review');
    return res.json();
  },

  // Categories & Deals
  async getCategories(): Promise<{ id: string; name: string; icon: string; count: number }[]> {
    const res = await fetch('/api/categories');
    if (!res.ok) throw new Error('Failed to fetch categories');
    return res.json();
  },

  async getDeals(params?: { category?: string; priceRange?: string }): Promise<{ dealsCount: number; deals: Product[] }> {
    const sp = new URLSearchParams();
    if (params?.category) sp.append('category', params.category);
    if (params?.priceRange) sp.append('priceRange', params.priceRange);
    const res = await fetch(`/api/deals?${sp.toString()}`);
    if (!res.ok) throw new Error('Failed to fetch deals');
    return res.json();
  },

  // AI Services
  async parseQuery(query: string): Promise<ParsedSearchFilter> {
    const res = await fetch('/api/ai/parse-query', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query }),
    });
    if (!res.ok) throw new Error('Failed to parse query');
    return res.json();
  },

  async sendMessageToGemini(
    message: string,
    options?: {
      history?: { role: 'user' | 'assistant'; text: string }[];
      shoppingMode?: AIShoppingMode;
      userId?: string;
    }
  ): Promise<{
    text: string;
    recommendedProductIds: string[];
    recommendedProducts: Product[];
    structuredRecommendations: {
      productId: string;
      reason: string;
      score: number;
      pros: string[];
      cons: string[];
      bestFor: string;
      alternative: string;
    }[];
  }> {
    const res = await fetch('/api/ai/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        messages: options?.history || [],
        currentMessage: message,
        shoppingMode: options?.shoppingMode,
        userId: options?.userId,
      }),
    });
    if (!res.ok) {
      const errData = await res.json().catch(() => ({ error: res.statusText }));
      const errorMsg = errData.error || `HTTP error ${res.status}: ${res.statusText}`;
      throw new Error(errorMsg);
    }
    return res.json();
  },

  async sendChatMessage(payload: {
    messages: { role: 'user' | 'assistant'; text: string }[];
    currentMessage: string;
    shoppingMode?: AIShoppingMode;
    userId?: string;
  }): Promise<{
    text: string;
    recommendedProductIds: string[];
    recommendedProducts: Product[];
    structuredRecommendations: {
      productId: string;
      reason: string;
      score: number;
      pros: string[];
      cons: string[];
      bestFor: string;
      alternative: string;
    }[];
  }> {
    return api.sendMessageToGemini(payload.currentMessage, {
      history: payload.messages,
      shoppingMode: payload.shoppingMode,
      userId: payload.userId,
    });
  },

  async compareProducts(productIds: string[]): Promise<{ products: Product[]; verdict: ComparisonVerdict }> {
    const res = await fetch('/api/ai/compare', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ productIds }),
    });
    if (!res.ok) throw new Error('Failed to compare products');
    return res.json();
  },

  async getPersonalized(userId?: string): Promise<{
    recommendedForYou: Product[];
    becauseYouViewed: Product[];
    trending: Product[];
    bestDeals: Product[];
    aiPicks: Product[];
  }> {
    const sp = userId ? `?userId=${userId}` : '';
    const res = await fetch(`/api/ai/personalized${sp}`);
    if (!res.ok) throw new Error('Failed to fetch personalized products');
    return res.json();
  },

  // User & Auth
  async getUserProfile(userId?: string): Promise<UserProfile> {
    const sp = userId ? `?userId=${userId}` : '';
    const res = await fetch(`/api/user/profile${sp}`);
    if (!res.ok) throw new Error('Failed to fetch user profile');
    return res.json();
  },

  async updatePreferences(preferences: Partial<UserProfile['preferences']>, userId?: string): Promise<UserProfile> {
    const res = await fetch('/api/user/preferences', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ preferences, userId }),
    });
    if (!res.ok) throw new Error('Failed to update preferences');
    return res.json();
  },

  async recordProductView(productId: string, userId?: string): Promise<void> {
    await fetch('/api/user/view', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ productId, userId }),
    });
  },

  async login(email: string, password: string): Promise<{ user: UserProfile; token: string }> {
    const res = await fetch('/api/user/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.error || 'Login failed');
    }
    return res.json();
  },

  async signup(name: string, email: string, password: string): Promise<{ user: UserProfile; token: string }> {
    const res = await fetch('/api/user/signup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password }),
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.error || 'Signup failed');
    }
    return res.json();
  },

  // Cart & Wishlist
  async getCart(userId?: string): Promise<CartItem[]> {
    const sp = userId ? `?userId=${userId}` : '';
    const res = await fetch(`/api/cart${sp}`);
    if (!res.ok) throw new Error('Failed to fetch cart');
    return res.json();
  },

  async addToCart(productId: string, quantity = 1, userId?: string): Promise<CartItem[]> {
    const res = await fetch('/api/cart', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ productId, quantity, userId }),
    });
    if (!res.ok) throw new Error('Failed to add to cart');
    return res.json();
  },

  async updateCartQuantity(productId: string, quantity: number, userId?: string): Promise<CartItem[]> {
    const res = await fetch('/api/cart', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ productId, quantity, userId }),
    });
    if (!res.ok) throw new Error('Failed to update cart');
    return res.json();
  },

  async removeFromCart(productId: string, userId?: string): Promise<CartItem[]> {
    const sp = userId ? `?userId=${userId}` : '';
    const res = await fetch(`/api/cart/${productId}${sp}`, {
      method: 'DELETE',
    });
    if (!res.ok) throw new Error('Failed to remove from cart');
    return res.json();
  },

  async clearCart(userId?: string): Promise<CartItem[]> {
    const sp = userId ? `?userId=${userId}` : '';
    const res = await fetch(`/api/cart${sp}`, {
      method: 'DELETE',
    });
    if (!res.ok) throw new Error('Failed to clear cart');
    return res.json();
  },

  async getWishlist(userId?: string): Promise<WishlistItem[]> {
    const sp = userId ? `?userId=${userId}` : '';
    const res = await fetch(`/api/wishlist${sp}`);
    if (!res.ok) throw new Error('Failed to fetch wishlist');
    return res.json();
  },

  async addToWishlist(productId: string, userId?: string): Promise<WishlistItem[]> {
    const res = await fetch('/api/wishlist', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ productId, userId }),
    });
    if (!res.ok) throw new Error('Failed to add to wishlist');
    return res.json();
  },

  async removeFromWishlist(productId: string, userId?: string): Promise<WishlistItem[]> {
    const sp = userId ? `?userId=${userId}` : '';
    const res = await fetch(`/api/wishlist/${productId}${sp}`, {
      method: 'DELETE',
    });
    if (!res.ok) throw new Error('Failed to remove from wishlist');
    return res.json();
  },

  // Orders
  async getOrders(userId?: string): Promise<Order[]> {
    const sp = userId ? `?userId=${userId}` : '';
    const res = await fetch(`/api/orders${sp}`);
    if (!res.ok) throw new Error('Failed to fetch orders');
    return res.json();
  },

  async createOrder(
    orderData: Omit<Order, 'id' | 'date' | 'status'>,
    userId?: string
  ): Promise<Order> {
    const res = await fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ orderData, userId }),
    });
    if (!res.ok) throw new Error('Failed to create order');
    return res.json();
  },
};

export const sendMessageToGemini = api.sendMessageToGemini;
