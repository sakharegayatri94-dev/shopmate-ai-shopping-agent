import React, { useState, useEffect, useMemo } from 'react';
import { useShop } from '../context/ShopContext';
import { ProductGrid } from '../components/ProductGrid';
import { AdvancedFiltersPanel } from '../components/AdvancedFiltersPanel';
import {
  Product,
  ProductCategory,
  AdvancedFilterState,
  AIShoppingMode,
} from '../types';
import { api } from '../services/api';
import { calculateDynamicAIScore } from '../utils/aiScoring';
import {
  Filter,
  SlidersHorizontal,
  Sparkles,
  RotateCcw,
  Search,
  Check,
  ChevronDown,
  X,
  Zap,
  TrendingUp,
  Tag,
  Star,
  Layers,
} from 'lucide-react';

export const ExplorePage: React.FC = () => {
  const {
    activeCategoryFilter,
    setActiveCategoryFilter,
    shoppingMode,
    setShoppingMode,
    parsedFilter,
    setParsedFilter,
    searchQuery,
    setSearchQuery,
    user,
  } = useShop();

  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [layout, setLayout] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState<string>('ai-score');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Advanced Filter State
  const [filters, setFilters] = useState<AdvancedFilterState>({
    category: (activeCategoryFilter as ProductCategory) || 'all',
    brands: [],
    minPrice: 0,
    maxPrice: 150000,
    minRating: 0,
    minDiscount: 0,
    ram: [],
    storage: [],
    processor: [],
    displayType: [],
    screenSize: [],
    camera: [],
    features: [],
    priceDroppingOnly: false,
    badges: [],
  });

  // Sync category changes from global context or header
  useEffect(() => {
    if (activeCategoryFilter && activeCategoryFilter !== filters.category) {
      setFilters((prev) => ({
        ...prev,
        category: (activeCategoryFilter as ProductCategory) || 'all',
      }));
    }
  }, [activeCategoryFilter]);

  // Sync initial state if parsedFilter exists from Smart Natural Language Search
  useEffect(() => {
    if (parsedFilter) {
      setFilters((prev) => ({
        ...prev,
        category: parsedFilter.category || prev.category,
        maxPrice: parsedFilter.maxPrice || prev.maxPrice,
        minPrice: parsedFilter.minPrice || prev.minPrice,
        brands: parsedFilter.brand ? [parsedFilter.brand] : prev.brands,
        ram: parsedFilter.requiredRam ? [parsedFilter.requiredRam] : prev.ram,
        features: parsedFilter.requiredFeatures?.length
          ? parsedFilter.requiredFeatures
          : prev.features,
      }));
      if (parsedFilter.mode) {
        setShoppingMode(parsedFilter.mode);
      }
    }
  }, [parsedFilter, setShoppingMode]);

  // Fetch all products from API catalog
  useEffect(() => {
    async function loadCatalog() {
      setLoading(true);
      try {
        const { products } = await api.getProducts();
        setAllProducts(products);
      } catch (err) {
        console.warn('Failed to load products catalog:', err);
      } finally {
        setLoading(false);
      }
    }
    loadCatalog();
  }, []);

  // Update global category state when filter changes
  const handleFilterChange = (newFilters: AdvancedFilterState) => {
    setFilters(newFilters);
    if (newFilters.category !== activeCategoryFilter) {
      setActiveCategoryFilter(newFilters.category);
    }
  };

  const resetAllFilters = () => {
    const resetState: AdvancedFilterState = {
      category: 'all',
      brands: [],
      minPrice: 0,
      maxPrice: 150000,
      minRating: 0,
      minDiscount: 0,
      ram: [],
      storage: [],
      processor: [],
      displayType: [],
      screenSize: [],
      camera: [],
      features: [],
      priceDroppingOnly: false,
      badges: [],
    };
    setFilters(resetState);
    setActiveCategoryFilter('all');
    setParsedFilter(null);
    setSearchQuery('');
  };

  // Remove a specific active filter chip
  const removeFilterChip = (type: string, value?: string) => {
    setFilters((prev) => {
      switch (type) {
        case 'category':
          setActiveCategoryFilter('all');
          return { ...prev, category: 'all' };
        case 'brand':
          return { ...prev, brands: prev.brands.filter((b) => b !== value) };
        case 'price':
          return { ...prev, minPrice: 0, maxPrice: 150000 };
        case 'rating':
          return { ...prev, minRating: 0 };
        case 'discount':
          return { ...prev, minDiscount: 0 };
        case 'ram':
          return { ...prev, ram: prev.ram.filter((r) => r !== value) };
        case 'storage':
          return { ...prev, storage: prev.storage.filter((s) => s !== value) };
        case 'processor':
          return { ...prev, processor: prev.processor.filter((p) => p !== value) };
        case 'displayType':
          return { ...prev, displayType: prev.displayType.filter((d) => d !== value) };
        case 'feature':
          return { ...prev, features: prev.features.filter((f) => f !== value) };
        case 'priceDropping':
          return { ...prev, priceDroppingOnly: false };
        case 'badge':
          return { ...prev, badges: prev.badges.filter((b) => b !== value) };
        default:
          return prev;
      }
    });
  };

  // 1. Simultaneous Multi-Filter Application Engine
  const processedProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    // Step A: Filter through all active constraints simultaneously
    const filtered = allProducts.filter((p) => {
      // Category filter
      if (filters.category !== 'all' && p.category !== filters.category) {
        return false;
      }

      // Keyword search query across all relevant product fields
      if (query) {
        const fullText = `${p.name} ${p.brand} ${p.category} ${p.subcategory} ${p.description} ${p.tags.join(' ')} ${p.bestFor} ${Object.values(p.specs).join(' ')}`.toLowerCase();
        const tokens = query.split(/\s+/).filter(Boolean);
        const matchesAllTokens = tokens.every((token) => fullText.includes(token));
        if (!matchesAllTokens) return false;
      }

      // Price Range filter
      if (p.price < filters.minPrice || p.price > filters.maxPrice) {
        return false;
      }

      // Brands filter (multi-select OR inside brands)
      if (filters.brands.length > 0 && !filters.brands.includes(p.brand)) {
        return false;
      }

      // Customer Rating filter
      if (filters.minRating > 0 && p.rating < filters.minRating) {
        return false;
      }

      // Discount % filter
      if (filters.minDiscount > 0 && p.discountPercent < filters.minDiscount) {
        return false;
      }

      // Price Dropping Only filter
      if (filters.priceDroppingOnly && p.priceTrend !== 'dropping') {
        return false;
      }

      // AI Badges filter
      if (filters.badges.length > 0 && (!p.badge || !filters.badges.includes(p.badge))) {
        return false;
      }

      // Key Specs: RAM
      if (filters.ram.length > 0) {
        const hasMatchingRam = filters.ram.some((r) =>
          Object.values(p.specs).some((val) =>
            String(val).toLowerCase().includes(r.toLowerCase())
          )
        );
        if (!hasMatchingRam) return false;
      }

      // Key Specs: Storage
      if (filters.storage.length > 0) {
        const hasMatchingStorage = filters.storage.some((s) =>
          Object.values(p.specs).some((val) =>
            String(val).toLowerCase().includes(s.toLowerCase())
          )
        );
        if (!hasMatchingStorage) return false;
      }

      // Key Specs: Processor
      if (filters.processor.length > 0) {
        const hasMatchingProc = filters.processor.some((proc) =>
          Object.values(p.specs).some((val) =>
            String(val).toLowerCase().includes(proc.toLowerCase())
          )
        );
        if (!hasMatchingProc) return false;
      }

      // Key Specs: Display Type
      if (filters.displayType.length > 0) {
        const hasMatchingDisplay = filters.displayType.some((disp) =>
          Object.values(p.specs).some((val) =>
            String(val).toLowerCase().includes(disp.toLowerCase())
          ) || p.tags.some((t) => t.toLowerCase().includes(disp.toLowerCase()))
        );
        if (!hasMatchingDisplay) return false;
      }

      // Key Specs: Features / Tags
      if (filters.features.length > 0) {
        const hasMatchingFeature = filters.features.some((feat) =>
          p.tags.some((t) => t.toLowerCase().includes(feat.toLowerCase())) ||
          Object.values(p.specs).some((val) =>
            String(val).toLowerCase().includes(feat.toLowerCase())
          )
        );
        if (!hasMatchingFeature) return false;
      }

      return true;
    });

    // Step B: Calculate Dynamic AI Recommendation Score for each matching product
    const scored = filtered.map((product) => {
      const dynamicAiScore = calculateDynamicAIScore(product, {
        query: searchQuery,
        filters,
        mode: shoppingMode,
        userPreferences: user?.preferences,
      });

      return {
        ...product,
        dynamicAiScore,
        aiRecommendationScore: dynamicAiScore.score,
      };
    });

    // Step C: Apply Sorting (Dynamic AI Recommendation Score as default)
    scored.sort((a, b) => {
      if (sortBy === 'ai-score') {
        return (b.dynamicAiScore?.score || 0) - (a.dynamicAiScore?.score || 0);
      }
      if (sortBy === 'price-asc') {
        return a.price - b.price;
      }
      if (sortBy === 'price-desc') {
        return b.price - a.price;
      }
      if (sortBy === 'rating') {
        return b.rating - a.rating || b.reviewCount - a.reviewCount;
      }
      if (sortBy === 'discount') {
        return b.discountPercent - a.discountPercent;
      }
      if (sortBy === 'vfm') {
        return b.valueForMoneyScore - a.valueForMoneyScore;
      }
      return 0;
    });

    return scored;
  }, [allProducts, filters, searchQuery, shoppingMode, sortBy, user]);

  // Calculate active filter count
  const activeFiltersCount = useMemo(() => {
    let count = 0;
    if (filters.category !== 'all') count++;
    count += filters.brands.length;
    if (filters.minPrice > 0 || filters.maxPrice < 150000) count++;
    if (filters.minRating > 0) count++;
    if (filters.minDiscount > 0) count++;
    count += filters.ram.length;
    count += filters.storage.length;
    count += filters.processor.length;
    count += filters.displayType.length;
    count += filters.features.length;
    if (filters.priceDroppingOnly) count++;
    count += filters.badges.length;
    return count;
  }, [filters]);

  // Average AI Match Score of visible products
  const avgAiScore = useMemo(() => {
    if (processedProducts.length === 0) return 0;
    const total = processedProducts.reduce(
      (sum, p) => sum + (p.dynamicAiScore?.score || p.aiRecommendationScore),
      0
    );
    return Math.round(total / processedProducts.length);
  }, [processedProducts]);

  return (
    <div id="explore-page" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* 1. Parsed Natural Language Search Info Banner if available */}
      {parsedFilter && (
        <div
          id="parsed-filter-card"
          className="p-4 rounded-2xl bg-indigo-50/90 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-500/20 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 animate-fade-in"
        >
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-400">
                AI Intent Extraction Active
              </span>
            </div>
            <p className="text-xs sm:text-sm text-indigo-950 dark:text-slate-200 font-medium">
              {parsedFilter.explanation}
            </p>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {parsedFilter.category && parsedFilter.category !== 'all' && (
                <span className="px-2 py-0.5 rounded-md bg-indigo-100 dark:bg-indigo-500/15 text-indigo-800 dark:text-indigo-300 text-[11px] font-semibold border dark:border-indigo-500/20">
                  Category: {parsedFilter.category}
                </span>
              )}
              {parsedFilter.maxPrice && (
                <span className="px-2 py-0.5 rounded-md bg-indigo-100 dark:bg-indigo-500/15 text-indigo-800 dark:text-indigo-300 text-[11px] font-semibold border dark:border-indigo-500/20">
                  Under ₹{parsedFilter.maxPrice.toLocaleString('en-IN')}
                </span>
              )}
              {parsedFilter.purpose && (
                <span className="px-2 py-0.5 rounded-md bg-indigo-100 dark:bg-indigo-500/15 text-indigo-800 dark:text-indigo-300 text-[11px] font-semibold border dark:border-indigo-500/20">
                  Purpose: {parsedFilter.purpose}
                </span>
              )}
              {parsedFilter.requiredRam && (
                <span className="px-2 py-0.5 rounded-md bg-indigo-100 dark:bg-indigo-500/15 text-indigo-800 dark:text-indigo-300 text-[11px] font-semibold border dark:border-indigo-500/20">
                  RAM: {parsedFilter.requiredRam}
                </span>
              )}
            </div>
          </div>

          <button
            onClick={resetAllFilters}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-[#1c1c24] border border-indigo-200 dark:border-white/10 text-indigo-600 dark:text-indigo-300 text-xs font-semibold hover:bg-indigo-50 dark:hover:bg-white/10 transition-colors self-start sm:self-auto shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Clear AI Query</span>
          </button>
        </div>
      )}

      {/* 2. Top Header & Search Refining */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl sm:text-3xl font-black text-zinc-900 dark:text-white">
              Explore Catalog
            </h1>
            {activeFiltersCount > 0 && (
              <span className="px-2.5 py-0.5 rounded-full bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 text-xs font-bold border border-indigo-500/20">
                {activeFiltersCount} Filters Active
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-500 dark:text-slate-400 mt-1">
            <span>
              Showing{' '}
              <strong className="text-zinc-900 dark:text-slate-200">
                {processedProducts.length}
              </strong>{' '}
              matching products
            </span>
            {processedProducts.length > 0 && (
              <>
                <span>•</span>
                <span className="flex items-center gap-1 text-indigo-600 dark:text-indigo-400 font-semibold">
                  <Sparkles className="w-3.5 h-3.5" />
                  Avg AI Match: {avgAiScore}%
                </span>
              </>
            )}
            <span>•</span>
            <span className="capitalize">
              Mode: <strong className="text-zinc-700 dark:text-slate-300">{shoppingMode.replace('-', ' ')}</strong>
            </span>
          </div>
        </div>

        {/* Search Bar on Explore Page */}
        <div className="flex items-center gap-2 max-w-md w-full">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-zinc-400 dark:text-slate-500 absolute left-3 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Refine search query, specs, brand..."
              className="w-full bg-white dark:bg-[#121217] border border-zinc-200 dark:border-white/10 rounded-xl pl-9 pr-8 py-2 text-xs sm:text-sm text-zinc-900 dark:text-white placeholder-zinc-400 dark:placeholder-slate-500 focus:outline-hidden focus:ring-2 focus:ring-indigo-500 shadow-xs"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-2.5 p-0.5 text-zinc-400 hover:text-zinc-600 dark:hover:text-white"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <button
            onClick={() => setMobileFilterOpen(true)}
            className="md:hidden flex items-center gap-1.5 px-3 py-2 rounded-xl bg-indigo-600 text-white text-xs font-semibold shadow-xs"
          >
            <Filter className="w-4 h-4" />
            <span>Filters ({activeFiltersCount})</span>
          </button>
        </div>
      </div>

      {/* 3. Active Filter Chips Strip */}
      {(activeFiltersCount > 0 || searchQuery) && (
        <div className="flex flex-wrap items-center gap-2 p-3 bg-zinc-50 dark:bg-[#121217]/60 border border-zinc-200/80 dark:border-white/5 rounded-2xl animate-fade-in">
          <span className="text-xs font-bold text-zinc-500 dark:text-slate-400 uppercase tracking-wider text-[11px] mr-1">
            Active:
          </span>

          {/* Search Query Chip */}
          {searchQuery && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white dark:bg-[#1c1c24] border border-zinc-200 dark:border-white/10 text-zinc-800 dark:text-slate-200 text-xs font-medium shadow-xs">
              <Search className="w-3 h-3 text-indigo-400" />
              <span>"{searchQuery}"</span>
              <button
                onClick={() => setSearchQuery('')}
                className="hover:text-rose-500 ml-0.5"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          )}

          {/* Category Chip */}
          {filters.category !== 'all' && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-200 dark:border-indigo-500/20 text-indigo-700 dark:text-indigo-300 text-xs font-semibold shadow-xs">
              <Layers className="w-3 h-3" />
              <span className="capitalize">{filters.category}</span>
              <button
                onClick={() => removeFilterChip('category')}
                className="hover:text-rose-500 ml-0.5"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          )}

          {/* Price Range Chip */}
          {(filters.minPrice > 0 || filters.maxPrice < 150000) && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20 text-emerald-700 dark:text-emerald-300 text-xs font-semibold shadow-xs">
              <Tag className="w-3 h-3" />
              <span>
                ₹{filters.minPrice.toLocaleString('en-IN')} - ₹{filters.maxPrice.toLocaleString('en-IN')}
              </span>
              <button
                onClick={() => removeFilterChip('price')}
                className="hover:text-rose-500 ml-0.5"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          )}

          {/* Brand Chips */}
          {filters.brands.map((b) => (
            <span
              key={b}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-blue-50 dark:bg-blue-500/10 border border-blue-200 dark:border-blue-500/20 text-blue-700 dark:text-blue-300 text-xs font-semibold shadow-xs"
            >
              <span>Brand: {b}</span>
              <button
                onClick={() => removeFilterChip('brand', b)}
                className="hover:text-rose-500 ml-0.5"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}

          {/* RAM Chips */}
          {filters.ram.map((r) => (
            <span
              key={r}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-violet-50 dark:bg-violet-500/10 border border-violet-200 dark:border-violet-500/20 text-violet-700 dark:text-violet-300 text-xs font-semibold shadow-xs"
            >
              <span>RAM: {r}</span>
              <button
                onClick={() => removeFilterChip('ram', r)}
                className="hover:text-rose-500 ml-0.5"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}

          {/* Storage Chips */}
          {filters.storage.map((s) => (
            <span
              key={s}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-purple-50 dark:bg-purple-500/10 border border-purple-200 dark:border-purple-500/20 text-purple-700 dark:text-purple-300 text-xs font-semibold shadow-xs"
            >
              <span>Storage: {s}</span>
              <button
                onClick={() => removeFilterChip('storage', s)}
                className="hover:text-rose-500 ml-0.5"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}

          {/* Processor Chips */}
          {filters.processor.map((p) => (
            <span
              key={p}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-cyan-50 dark:bg-cyan-500/10 border border-cyan-200 dark:border-cyan-500/20 text-cyan-700 dark:text-cyan-300 text-xs font-semibold shadow-xs"
            >
              <span>CPU: {p}</span>
              <button
                onClick={() => removeFilterChip('processor', p)}
                className="hover:text-rose-500 ml-0.5"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}

          {/* Display Type Chips */}
          {filters.displayType.map((d) => (
            <span
              key={d}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-teal-50 dark:bg-teal-500/10 border border-teal-200 dark:border-teal-500/20 text-teal-700 dark:text-teal-300 text-xs font-semibold shadow-xs"
            >
              <span>Display: {d}</span>
              <button
                onClick={() => removeFilterChip('displayType', d)}
                className="hover:text-rose-500 ml-0.5"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}

          {/* Feature Chips */}
          {filters.features.map((f) => (
            <span
              key={f}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/20 text-amber-700 dark:text-amber-300 text-xs font-semibold shadow-xs"
            >
              <span>{f}</span>
              <button
                onClick={() => removeFilterChip('feature', f)}
                className="hover:text-rose-500 ml-0.5"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}

          {/* Rating Chip */}
          {filters.minRating > 0 && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/20 text-amber-700 dark:text-amber-300 text-xs font-semibold shadow-xs">
              <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
              <span>{filters.minRating}★ & Up</span>
              <button
                onClick={() => removeFilterChip('rating')}
                className="hover:text-rose-500 ml-0.5"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          )}

          {/* Discount Chip */}
          {filters.minDiscount > 0 && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/20 text-rose-700 dark:text-rose-300 text-xs font-semibold shadow-xs">
              <span>{filters.minDiscount}%+ Discount</span>
              <button
                onClick={() => removeFilterChip('discount')}
                className="hover:text-rose-500 ml-0.5"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          )}

          {/* Price Dropping Chip */}
          {filters.priceDroppingOnly && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20 text-emerald-700 dark:text-emerald-300 text-xs font-semibold shadow-xs">
              <span>Price Dropping</span>
              <button
                onClick={() => removeFilterChip('priceDropping')}
                className="hover:text-rose-500 ml-0.5"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          )}

          {/* AI Badge Chips */}
          {filters.badges.map((badge) => (
            <span
              key={badge}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-200 dark:border-indigo-500/20 text-indigo-700 dark:text-indigo-300 text-xs font-semibold shadow-xs"
            >
              <span>{badge}</span>
              <button
                onClick={() => removeFilterChip('badge', badge)}
                className="hover:text-rose-500 ml-0.5"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}

          {/* Clear All Button */}
          <button
            onClick={resetAllFilters}
            className="text-xs font-bold text-rose-600 dark:text-rose-400 hover:underline px-2 py-1 ml-auto"
          >
            Clear All
          </button>
        </div>
      )}

      {/* 4. Main Explore Layout: Sidebar Filters + Main Product Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Desktop Sidebar Filters */}
        <aside className="hidden md:block space-y-6">
          <div className="p-5 rounded-3xl bg-white dark:bg-[#121217] border border-zinc-200/80 dark:border-white/5 shadow-xs">
            <AdvancedFiltersPanel
              products={allProducts}
              filters={filters}
              onFilterChange={handleFilterChange}
              onReset={resetAllFilters}
            />
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="md:col-span-3 space-y-6">
          {/* Controls Bar (Sort by & Layout Switcher) */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3 bg-white dark:bg-[#121217] border border-zinc-200/80 dark:border-white/5 rounded-2xl shadow-xs">
            {/* Sort By Dropdown */}
            <div className="flex items-center gap-2 text-xs">
              <span className="text-zinc-500 dark:text-slate-400 font-semibold">Sort by:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-zinc-50 dark:bg-[#0e0e11] border border-zinc-200 dark:border-white/10 rounded-xl px-3 py-1.5 text-xs font-bold text-zinc-800 dark:text-slate-200 focus:outline-hidden focus:ring-2 focus:ring-indigo-500"
              >
                <option value="ai-score">AI Recommendation Score (Highest Match)</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Customer Rating (Highest)</option>
                <option value="discount">Biggest Discount (%)</option>
                <option value="vfm">Value for Money Score (Highest)</option>
              </select>
            </div>

            {/* Shopping Mode Quick Selector */}
            <div className="flex items-center gap-2">
              <span className="text-xs text-zinc-500 dark:text-slate-400 font-semibold hidden lg:inline">
                Mode:
              </span>
              <select
                value={shoppingMode}
                onChange={(e) => setShoppingMode(e.target.value as AIShoppingMode)}
                className="bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-200 dark:border-indigo-500/20 rounded-xl px-3 py-1.5 text-xs font-bold text-indigo-700 dark:text-indigo-300 focus:outline-hidden"
              >
                <option value="best-value">Best Value Mode</option>
                <option value="budget">Budget Mode</option>
                <option value="best-quality">Best Quality / Flagship</option>
                <option value="premium">Premium Luxury</option>
                <option value="student">Student / Coding Mode</option>
                <option value="gift">Gift / Present Mode</option>
              </select>
            </div>
          </div>

          {/* Product Grid */}
          <ProductGrid
            products={processedProducts}
            layout={layout}
            onLayoutChange={setLayout}
            showLayoutToggle={true}
            contextFilter={filters}
            emptyMessage="No products match your selected combination of category, brands, price range, and specs. Try clearing some filters or widening your budget."
          />
        </main>
      </div>

      {/* Mobile Slide-Over Filter Drawer */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 flex bg-zinc-950/80 backdrop-blur-xs animate-fade-in">
          <div className="w-84 max-w-full bg-white dark:bg-[#121217] border-l border-zinc-200 dark:border-white/10 h-full p-6 space-y-6 overflow-y-auto ml-auto shadow-2xl">
            <div className="flex items-center justify-between border-b border-zinc-200 dark:border-white/5 pb-3">
              <span className="font-extrabold text-base text-zinc-900 dark:text-white flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-indigo-500" />
                Filter Catalog
              </span>
              <button
                onClick={() => setMobileFilterOpen(false)}
                className="p-1.5 rounded-xl text-zinc-400 hover:text-zinc-700 dark:hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <AdvancedFiltersPanel
              products={allProducts}
              filters={filters}
              onFilterChange={handleFilterChange}
              onReset={resetAllFilters}
              isMobileDrawer={true}
              onCloseMobile={() => setMobileFilterOpen(false)}
            />
          </div>
        </div>
      )}
    </div>
  );
};
