import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  Product,
  AIShoppingMode,
  CartItem,
  WishlistItem,
  UserProfile,
  ChatMessage,
  ParsedSearchFilter,
} from '../types';
import { api } from '../services/api';

export type AppPage =
  | 'home'
  | 'explore'
  | 'compare'
  | 'deals'
  | 'wishlist'
  | 'cart'
  | 'profile'
  | 'product-detail';

interface ToastInfo {
  id: string;
  message: string;
  type: 'success' | 'info' | 'error';
}

interface ShopContextType {
  page: AppPage;
  setPage: (page: AppPage) => void;
  selectedProductId: string | null;
  viewProduct: (id: string) => void;
  shoppingMode: AIShoppingMode;
  setShoppingMode: (mode: AIShoppingMode) => void;

  // Comparison
  compareIds: string[];
  addToCompare: (productId: string) => void;
  removeFromCompare: (productId: string) => void;
  clearCompare: () => void;
  isInCompare: (productId: string) => boolean;

  // Cart
  cart: CartItem[];
  cartCount: number;
  cartTotal: number;
  addToCart: (productId: string, quantity?: number) => Promise<void>;
  updateCartQuantity: (productId: string, quantity: number) => Promise<void>;
  removeFromCart: (productId: string) => Promise<void>;
  clearCart: () => Promise<void>;

  // Wishlist
  wishlist: WishlistItem[];
  wishlistCount: number;
  addToWishlist: (productId: string) => Promise<void>;
  removeFromWishlist: (productId: string) => Promise<void>;
  isInWishlist: (productId: string) => boolean;
  moveToCartFromWishlist: (productId: string) => Promise<void>;

  // User & Auth
  user: UserProfile | null;
  setUser: React.Dispatch<React.SetStateAction<UserProfile | null>>;
  logout: () => void;
  isAuthModalOpen: boolean;
  setIsAuthModalOpen: (open: boolean) => void;
  isPrefWizardOpen: boolean;
  setIsPrefWizardOpen: (open: boolean) => void;
  updateUserPreferences: (prefs: Partial<UserProfile['preferences']>) => Promise<void>;

  // AI Chat Assistant
  isChatDrawerOpen: boolean;
  setIsChatDrawerOpen: (open: boolean) => void;
  chatMessages: ChatMessage[];
  isAiTyping: boolean;
  sendChatMessage: (text: string) => Promise<void>;
  clearChat: () => void;

  // Voice Search
  isVoiceModalOpen: boolean;
  setIsVoiceModalOpen: (open: boolean) => void;

  // Smart Search & Filters
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  parsedFilter: ParsedSearchFilter | null;
  setParsedFilter: (filter: ParsedSearchFilter | null) => void;
  runSmartSearch: (query: string) => Promise<void>;
  activeCategoryFilter: string;
  setActiveCategoryFilter: (category: string) => void;

  // Theme
  theme: 'light' | 'dark';
  toggleTheme: () => void;

  // Toast
  toasts: ToastInfo[];
  showToast: (message: string, type?: 'success' | 'info' | 'error') => void;
  removeToast: (id: string) => void;
}

const ShopContext = createContext<ShopContextType | undefined>(undefined);

export const ShopProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [page, setPage] = useState<AppPage>('home');
  const [selectedProductId, setSelectedProductId] = useState<string | null>('prod-lap-01');
  const [shoppingMode, setShoppingMode] = useState<AIShoppingMode>('best-value');
  const [compareIds, setCompareIds] = useState<string[]>(['prod-lap-01', 'prod-lap-02']);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<WishlistItem[]>([]);
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);
  const [isPrefWizardOpen, setIsPrefWizardOpen] = useState<boolean>(false);
  const [isChatDrawerOpen, setIsChatDrawerOpen] = useState<boolean>(false);
  const [isAiTyping, setIsAiTyping] = useState<boolean>(false);
  const [isVoiceModalOpen, setIsVoiceModalOpen] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [parsedFilter, setParsedFilter] = useState<ParsedSearchFilter | null>(null);
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<string>('all');
  const [toasts, setToasts] = useState<ToastInfo[]>([]);

  // Theme state - defaults to Sophisticated Dark
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');

  // Initialize Theme from localStorage / DOM (defaults to dark for Sophisticated Dark theme)
  useEffect(() => {
    const savedTheme = localStorage.getItem('shopmate-theme') as 'light' | 'dark' | null;
    const initialTheme = savedTheme || 'dark';
    setTheme(initialTheme);
    document.documentElement.classList.toggle('dark', initialTheme === 'dark');
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(nextTheme);
    localStorage.setItem('shopmate-theme', nextTheme);
    document.documentElement.classList.toggle('dark', nextTheme === 'dark');
  };

  const showToast = useCallback((message: string, type: 'success' | 'info' | 'error' = 'info') => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  }, []);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // Initial user data loading
  useEffect(() => {
    async function loadInitData() {
      try {
        const u = await api.getUserProfile();
        setUser(u);
        const c = await api.getCart(u.id);
        setCart(c);
        const w = await api.getWishlist(u.id);
        setWishlist(w);
      } catch (err) {
        console.warn('Init user data fetch warning:', err);
      }
    }
    loadInitData();
  }, []);

  // Initial Chat Welcome Message
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-welcome-01',
      sender: 'assistant',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      text: 'Hello! I am your AI Shopping Assistant at ShopMate AI ✨. Tell me what you need—like "Coding laptop under ₹60k", "Best phone under ₹25,000", or "Gift for a friend under ₹2,000"—and I will find, compare, and explain the best picks for you!',
    },
  ]);

  const viewProduct = useCallback((id: string) => {
    setSelectedProductId(id);
    setPage('product-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (user?.id) {
      api.recordProductView(id, user.id).catch(() => {});
    }
  }, [user?.id]);

  // Comparison Management
  const addToCompare = useCallback((productId: string) => {
    setCompareIds((prev) => {
      if (prev.includes(productId)) return prev;
      if (prev.length >= 4) {
        showToast('You can compare a maximum of 4 products at once.', 'error');
        return prev;
      }
      showToast('Product added to comparison table.', 'success');
      return [...prev, productId];
    });
  }, [showToast]);

  const removeFromCompare = useCallback((productId: string) => {
    setCompareIds((prev) => prev.filter((id) => id !== productId));
    showToast('Product removed from comparison.', 'info');
  }, [showToast]);

  const clearCompare = useCallback(() => {
    setCompareIds([]);
    showToast('Comparison list cleared.', 'info');
  }, [showToast]);

  const isInCompare = useCallback((productId: string) => {
    return compareIds.includes(productId);
  }, [compareIds]);

  // Cart Management
  const addToCart = useCallback(async (productId: string, quantity = 1) => {
    try {
      const updated = await api.addToCart(productId, quantity, user?.id);
      setCart(updated);
      showToast('Added to cart successfully!', 'success');
    } catch (err) {
      showToast('Failed to add item to cart', 'error');
    }
  }, [user?.id, showToast]);

  const updateCartQuantity = useCallback(async (productId: string, quantity: number) => {
    try {
      const updated = await api.updateCartQuantity(productId, quantity, user?.id);
      setCart(updated);
    } catch (err) {
      showToast('Failed to update cart quantity', 'error');
    }
  }, [user?.id, showToast]);

  const removeFromCart = useCallback(async (productId: string) => {
    try {
      const updated = await api.removeFromCart(productId, user?.id);
      setCart(updated);
      showToast('Removed from cart', 'info');
    } catch (err) {
      showToast('Failed to remove item', 'error');
    }
  }, [user?.id, showToast]);

  const clearCart = useCallback(async () => {
    try {
      const updated = await api.clearCart(user?.id);
      setCart(updated);
      showToast('Cart cleared', 'info');
    } catch (err) {
      showToast('Failed to clear cart', 'error');
    }
  }, [user?.id, showToast]);

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const cartTotal = cart.reduce((acc, item) => acc + (item.product?.price || 0) * item.quantity, 0);

  // Wishlist Management
  const addToWishlist = useCallback(async (productId: string) => {
    try {
      const updated = await api.addToWishlist(productId, user?.id);
      setWishlist(updated);
      showToast('Added to your Wishlist ❤️', 'success');
    } catch (err) {
      showToast('Failed to add to wishlist', 'error');
    }
  }, [user?.id, showToast]);

  const removeFromWishlist = useCallback(async (productId: string) => {
    try {
      const updated = await api.removeFromWishlist(productId, user?.id);
      setWishlist(updated);
      showToast('Removed from Wishlist', 'info');
    } catch (err) {
      showToast('Failed to remove from wishlist', 'error');
    }
  }, [user?.id, showToast]);

  const isInWishlist = useCallback((productId: string) => {
    return wishlist.some((item) => item.productId === productId);
  }, [wishlist]);

  const moveToCartFromWishlist = useCallback(async (productId: string) => {
    await addToCart(productId, 1);
    await removeFromWishlist(productId);
    showToast('Moved from Wishlist to Cart', 'success');
  }, [addToCart, removeFromWishlist, showToast]);

  // User Profile
  const updateUserPreferences = useCallback(async (prefs: Partial<UserProfile['preferences']>) => {
    try {
      const updatedUser = await api.updatePreferences(prefs, user?.id);
      setUser(updatedUser);
      showToast('Personalized preferences updated!', 'success');
    } catch (err) {
      showToast('Failed to update preferences', 'error');
    }
  }, [user?.id, showToast]);

  const logout = useCallback(() => {
    setUser(null);
    setCart([]);
    setWishlist([]);
    showToast('Logged out successfully', 'info');
  }, [showToast]);

  // Conversational AI Chat
  const sendChatMessage = useCallback(async (text: string) => {
    if (!text.trim()) return;

    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}-u`,
      sender: 'user',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      text: text.trim(),
    };

    setChatMessages((prev) => [...prev, userMsg]);
    setIsAiTyping(true);

    try {
      const conversationHistory = chatMessages.slice(-6).map((m) => ({
        role: m.sender,
        text: m.text,
      }));

      const res = await api.sendChatMessage({
        messages: conversationHistory,
        currentMessage: text.trim(),
        shoppingMode,
        userId: user?.id,
      });

      const aiMsg: ChatMessage = {
        id: `msg-${Date.now()}-ai`,
        sender: 'assistant',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        text: res.text,
        recommendedProductIds: res.recommendedProductIds,
        recommendedProducts: res.recommendedProducts,
        structuredRecommendations: res.structuredRecommendations,
        shoppingMode,
      };

      setChatMessages((prev) => [...prev, aiMsg]);
    } catch (err: any) {
      console.error('[ShopMate AI Technical Error]:', err);
      const errorMsg: ChatMessage = {
        id: `msg-${Date.now()}-err`,
        sender: 'assistant',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        text: "Sorry, I couldn't connect to the AI service. Please try again.",
      };
      setChatMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsAiTyping(false);
    }
  }, [chatMessages, shoppingMode, user?.id]);

  const clearChat = useCallback(() => {
    setChatMessages([
      {
        id: `msg-${Date.now()}`,
        sender: 'assistant',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        text: 'Chat history cleared. What can I help you find today?',
      },
    ]);
  }, []);

  // Smart Search
  const runSmartSearch = useCallback(async (query: string) => {
    if (!query.trim()) return;
    setSearchQuery(query);
    try {
      const parsed = await api.parseQuery(query);
      setParsedFilter(parsed);
      if (parsed.category && parsed.category !== 'all') {
        setActiveCategoryFilter(parsed.category);
      }
      if (parsed.mode) {
        setShoppingMode(parsed.mode);
      }
      setPage('explore');
    } catch (err) {
      setPage('explore');
    }
  }, []);

  return (
    <ShopContext.Provider
      value={{
        page,
        setPage,
        selectedProductId,
        viewProduct,
        shoppingMode,
        setShoppingMode,
        compareIds,
        addToCompare,
        removeFromCompare,
        clearCompare,
        isInCompare,
        cart,
        cartCount,
        cartTotal,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        wishlist,
        wishlistCount: wishlist.length,
        addToWishlist,
        removeFromWishlist,
        isInWishlist,
        moveToCartFromWishlist,
        user,
        setUser,
        logout,
        isAuthModalOpen,
        setIsAuthModalOpen,
        isPrefWizardOpen,
        setIsPrefWizardOpen,
        updateUserPreferences,
        isChatDrawerOpen,
        setIsChatDrawerOpen,
        chatMessages,
        isAiTyping,
        sendChatMessage,
        clearChat,
        isVoiceModalOpen,
        setIsVoiceModalOpen,
        searchQuery,
        setSearchQuery,
        parsedFilter,
        setParsedFilter,
        runSmartSearch,
        activeCategoryFilter,
        setActiveCategoryFilter,
        theme,
        toggleTheme,
        toasts,
        showToast,
        removeToast,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};

export const useShop = () => {
  const context = useContext(ShopContext);
  if (!context) {
    throw new Error('useShop must be used within a ShopProvider');
  }
  return context;
};
