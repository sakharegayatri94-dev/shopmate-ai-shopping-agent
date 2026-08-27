import React, { useState, useMemo } from 'react';
import {
  Product,
  ProductCategory,
  AdvancedFilterState,
} from '../types';
import {
  SlidersHorizontal,
  RotateCcw,
  Search,
  Check,
  ChevronDown,
  ChevronUp,
  Star,
  Sparkles,
  TrendingDown,
  Cpu,
  HardDrive,
  Monitor,
  Camera,
  Layers,
  Tag,
  ShieldCheck,
} from 'lucide-react';

interface AdvancedFiltersPanelProps {
  products: Product[];
  filters: AdvancedFilterState;
  onFilterChange: (filters: AdvancedFilterState) => void;
  onReset: () => void;
  isMobileDrawer?: boolean;
  onCloseMobile?: () => void;
}

export const AdvancedFiltersPanel: React.FC<AdvancedFiltersPanelProps> = ({
  products,
  filters,
  onFilterChange,
  onReset,
  isMobileDrawer = false,
  onCloseMobile,
}) => {
  // Collapsible section state
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    categories: true,
    price: true,
    brands: true,
    specs: true,
    ratings: true,
    deals: true,
  });

  const [brandSearch, setBrandSearch] = useState('');

  const toggleSection = (section: string) => {
    setOpenSections((prev) => ({ ...prev, [section]: !prev[section] }));
  };

  const categories: { id: ProductCategory | 'all'; label: string; icon?: string }[] = [
    { id: 'all', label: 'All Categories' },
    { id: 'laptops', label: 'Laptops' },
    { id: 'smartphones', label: 'Smartphones' },
    { id: 'audio', label: 'Audio & ANC' },
    { id: 'wearables', label: 'Smartwatches' },
    { id: 'gaming', label: 'Gaming Gear' },
    { id: 'fashion-footwear', label: 'Running & Shoes' },
    { id: 'lifestyle-gifts', label: 'Gifts & Essentials' },
    { id: 'home-tech', label: 'Smart Home' },
  ];

  // Calculate available brands and their product counts
  const availableBrandsWithCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    products.forEach((p) => {
      if (filters.category === 'all' || p.category === filters.category) {
        counts[p.brand] = (counts[p.brand] || 0) + 1;
      }
    });
    return Object.entries(counts)
      .map(([brand, count]) => ({ brand, count }))
      .sort((a, b) => b.count - a.count || a.brand.localeCompare(b.brand));
  }, [products, filters.category]);

  const filteredBrands = useMemo(() => {
    if (!brandSearch.trim()) return availableBrandsWithCounts;
    return availableBrandsWithCounts.filter((b) =>
      b.brand.toLowerCase().includes(brandSearch.toLowerCase())
    );
  }, [availableBrandsWithCounts, brandSearch]);

  // Brand Toggle
  const toggleBrand = (brand: string) => {
    const nextBrands = filters.brands.includes(brand)
      ? filters.brands.filter((b) => b !== brand)
      : [...filters.brands, brand];
    onFilterChange({ ...filters, brands: nextBrands });
  };

  // Spec Toggles
  const toggleRam = (ramValue: string) => {
    const next = filters.ram.includes(ramValue)
      ? filters.ram.filter((r) => r !== ramValue)
      : [...filters.ram, ramValue];
    onFilterChange({ ...filters, ram: next });
  };

  const toggleStorage = (storageValue: string) => {
    const next = filters.storage.includes(storageValue)
      ? filters.storage.filter((s) => s !== storageValue)
      : [...filters.storage, storageValue];
    onFilterChange({ ...filters, storage: next });
  };

  const toggleProcessor = (procValue: string) => {
    const next = filters.processor.includes(procValue)
      ? filters.processor.filter((p) => p !== procValue)
      : [...filters.processor, procValue];
    onFilterChange({ ...filters, processor: next });
  };

  const toggleDisplayType = (displayValue: string) => {
    const next = filters.displayType.includes(displayValue)
      ? filters.displayType.filter((d) => d !== displayValue)
      : [...filters.displayType, displayValue];
    onFilterChange({ ...filters, displayType: next });
  };

  const toggleFeature = (featValue: string) => {
    const next = filters.features.includes(featValue)
      ? filters.features.filter((f) => f !== featValue)
      : [...filters.features, featValue];
    onFilterChange({ ...filters, features: next });
  };

  const toggleBadge = (badgeValue: string) => {
    const next = filters.badges.includes(badgeValue)
      ? filters.badges.filter((b) => b !== badgeValue)
      : [...filters.badges, badgeValue];
    onFilterChange({ ...filters, badges: next });
  };

  // Category-specific spec options
  const isLaptops = filters.category === 'laptops' || filters.category === 'all';
  const isPhones = filters.category === 'smartphones' || filters.category === 'all';
  const isAudio = filters.category === 'audio' || filters.category === 'all';
  const isWearables = filters.category === 'wearables' || filters.category === 'all';

  const pricePresets = [
    { label: 'Under ₹10k', min: 0, max: 10000 },
    { label: '₹10k - ₹30k', min: 10000, max: 30000 },
    { label: '₹30k - ₹60k', min: 30000, max: 60000 },
    { label: '₹60k - ₹1L', min: 60000, max: 100000 },
    { label: 'Flagship (>₹1L)', min: 100000, max: 150000 },
  ];

  return (
    <div className="space-y-5 text-zinc-900 dark:text-white">
      {/* Header with Title & Reset */}
      <div className="flex items-center justify-between pb-3 border-b border-zinc-100 dark:border-white/5">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-indigo-500" />
          <span className="font-extrabold text-sm tracking-tight">Advanced Filters</span>
        </div>
        <button
          onClick={onReset}
          className="flex items-center gap-1 text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 hover:underline transition-colors"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Reset All</span>
        </button>
      </div>

      {/* 1. Category Selection */}
      <div className="space-y-2.5">
        <button
          type="button"
          onClick={() => toggleSection('categories')}
          className="w-full flex items-center justify-between text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-slate-400 hover:text-zinc-900 dark:hover:text-white"
        >
          <span className="flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5 text-indigo-500" />
            Category
          </span>
          {openSections.categories ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </button>

        {openSections.categories && (
          <div className="space-y-1 pt-1">
            {categories.map((cat) => {
              const isSelected = filters.category === cat.id;
              // Count matching products
              const count =
                cat.id === 'all'
                  ? products.length
                  : products.filter((p) => p.category === cat.id).length;

              return (
                <button
                  key={cat.id}
                  onClick={() => onFilterChange({ ...filters, category: cat.id })}
                  className={`w-full text-left px-3 py-1.5 rounded-xl text-xs font-medium transition-all flex items-center justify-between ${
                    isSelected
                      ? 'bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 font-bold border border-indigo-200/60 dark:border-indigo-500/20'
                      : 'text-zinc-600 dark:text-slate-400 hover:bg-zinc-100 dark:hover:bg-white/5'
                  }`}
                >
                  <span className="truncate">{cat.label}</span>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] text-zinc-400 dark:text-slate-500 font-mono">
                      {count}
                    </span>
                    {isSelected && <Check className="w-3.5 h-3.5 text-indigo-500" />}
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* 2. Price Range & Quick Presets */}
      <div className="space-y-3 pt-3 border-t border-zinc-100 dark:border-white/5">
        <button
          type="button"
          onClick={() => toggleSection('price')}
          className="w-full flex items-center justify-between text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-slate-400 hover:text-zinc-900 dark:hover:text-white"
        >
          <span className="flex items-center gap-1.5">
            <Tag className="w-3.5 h-3.5 text-emerald-500" />
            Price Range
          </span>
          {openSections.price ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </button>

        {openSections.price && (
          <div className="space-y-3 pt-1">
            {/* Quick Price Presets */}
            <div className="flex flex-wrap gap-1">
              {pricePresets.map((preset) => {
                const isActive =
                  filters.minPrice === preset.min && filters.maxPrice === preset.max;
                return (
                  <button
                    key={preset.label}
                    onClick={() =>
                      onFilterChange({
                        ...filters,
                        minPrice: preset.min,
                        maxPrice: preset.max,
                      })
                    }
                    className={`px-2 py-1 rounded-lg text-[10px] font-semibold border transition-all ${
                      isActive
                        ? 'bg-indigo-600 border-indigo-600 text-white shadow-xs'
                        : 'border-zinc-200 dark:border-white/5 bg-zinc-50 dark:bg-[#18181f] text-zinc-600 dark:text-slate-400 hover:border-zinc-300 dark:hover:border-white/10'
                    }`}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>

            {/* Slider */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center text-xs">
                <span className="text-zinc-500 dark:text-slate-400 text-[11px]">Max Limit</span>
                <span className="font-black text-indigo-600 dark:text-indigo-400 font-mono">
                  ₹{filters.maxPrice.toLocaleString('en-IN')}
                </span>
              </div>
              <input
                type="range"
                min="1000"
                max="150000"
                step="1000"
                value={filters.maxPrice}
                onChange={(e) =>
                  onFilterChange({ ...filters, maxPrice: Number(e.target.value) })
                }
                className="w-full h-1.5 bg-zinc-200 dark:bg-[#1c1c24] rounded-lg appearance-none cursor-pointer accent-indigo-500"
              />
              <div className="flex justify-between text-[10px] text-zinc-400 dark:text-slate-500 font-mono">
                <span>₹1,000</span>
                <span>₹1,50,000</span>
              </div>
            </div>

            {/* Min & Max Inputs */}
            <div className="grid grid-cols-2 gap-2 pt-1">
              <div>
                <label className="text-[10px] text-zinc-400 dark:text-slate-500 uppercase font-semibold">
                  Min (₹)
                </label>
                <input
                  type="number"
                  value={filters.minPrice === 0 ? '' : filters.minPrice}
                  placeholder="0"
                  onChange={(e) =>
                    onFilterChange({
                      ...filters,
                      minPrice: e.target.value ? Number(e.target.value) : 0,
                    })
                  }
                  className="w-full px-2.5 py-1.5 rounded-lg bg-zinc-50 dark:bg-[#18181f] border border-zinc-200 dark:border-white/10 text-xs font-semibold text-zinc-900 dark:text-white focus:outline-hidden focus:ring-1 focus:ring-indigo-500"
                />
              </div>
              <div>
                <label className="text-[10px] text-zinc-400 dark:text-slate-500 uppercase font-semibold">
                  Max (₹)
                </label>
                <input
                  type="number"
                  value={filters.maxPrice}
                  onChange={(e) =>
                    onFilterChange({
                      ...filters,
                      maxPrice: Number(e.target.value) || 150000,
                    })
                  }
                  className="w-full px-2.5 py-1.5 rounded-lg bg-zinc-50 dark:bg-[#18181f] border border-zinc-200 dark:border-white/10 text-xs font-semibold text-zinc-900 dark:text-white focus:outline-hidden focus:ring-1 focus:ring-indigo-500"
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 3. Brands Multi-Select */}
      {availableBrandsWithCounts.length > 0 && (
        <div className="space-y-2.5 pt-3 border-t border-zinc-100 dark:border-white/5">
          <button
            type="button"
            onClick={() => toggleSection('brands')}
            className="w-full flex items-center justify-between text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-slate-400 hover:text-zinc-900 dark:hover:text-white"
          >
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-blue-500" />
              Brands {filters.brands.length > 0 && `(${filters.brands.length})`}
            </span>
            {openSections.brands ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>

          {openSections.brands && (
            <div className="space-y-2 pt-1">
              {/* Brand Search Bar */}
              {availableBrandsWithCounts.length > 6 && (
                <div className="relative">
                  <Search className="w-3 h-3 text-zinc-400 dark:text-slate-500 absolute left-2.5 top-2" />
                  <input
                    type="text"
                    value={brandSearch}
                    onChange={(e) => setBrandSearch(e.target.value)}
                    placeholder="Search brands..."
                    className="w-full pl-7 pr-2 py-1 rounded-lg bg-zinc-50 dark:bg-[#18181f] border border-zinc-200 dark:border-white/10 text-[11px] text-zinc-900 dark:text-white focus:outline-hidden"
                  />
                </div>
              )}

              {/* Brands Checkboxes */}
              <div className="space-y-1 max-h-44 overflow-y-auto no-scrollbar pr-1">
                {filteredBrands.map(({ brand, count }) => {
                  const isChecked = filters.brands.includes(brand);
                  return (
                    <label
                      key={brand}
                      className="flex items-center justify-between py-1 px-1.5 rounded-lg hover:bg-zinc-50 dark:hover:bg-white/5 text-xs text-zinc-700 dark:text-slate-300 cursor-pointer select-none transition-colors"
                    >
                      <div className="flex items-center space-x-2">
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => toggleBrand(brand)}
                          className="w-3.5 h-3.5 rounded-sm border-zinc-300 dark:border-white/20 text-indigo-600 dark:bg-[#1c1c24] focus:ring-indigo-500"
                        />
                        <span className={`text-xs ${isChecked ? 'font-bold text-indigo-600 dark:text-indigo-400' : ''}`}>
                          {brand}
                        </span>
                      </div>
                      <span className="text-[10px] text-zinc-400 dark:text-slate-500 font-mono">
                        {count}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {/* 4. Key Specifications (RAM, Storage, Processor, Display) */}
      <div className="space-y-3 pt-3 border-t border-zinc-100 dark:border-white/5">
        <button
          type="button"
          onClick={() => toggleSection('specs')}
          className="w-full flex items-center justify-between text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-slate-400 hover:text-zinc-900 dark:hover:text-white"
        >
          <span className="flex items-center gap-1.5">
            <Cpu className="w-3.5 h-3.5 text-violet-500" />
            Key Specifications
          </span>
          {openSections.specs ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </button>

        {openSections.specs && (
          <div className="space-y-4 pt-1">
            {/* RAM Spec (for Laptops, Smartphones, Gaming) */}
            {(isLaptops || isPhones) && (
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-zinc-600 dark:text-slate-300 flex items-center gap-1">
                  <HardDrive className="w-3 h-3 text-indigo-400" />
                  RAM Capacity
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {['8GB', '12GB', '16GB', '24GB', '32GB'].map((ramOpt) => {
                    const isSelected = filters.ram.includes(ramOpt);
                    return (
                      <button
                        key={ramOpt}
                        onClick={() => toggleRam(ramOpt)}
                        className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition-all ${
                          isSelected
                            ? 'bg-indigo-600 border-indigo-600 text-white shadow-xs'
                            : 'border-zinc-200 dark:border-white/5 bg-zinc-50 dark:bg-[#18181f] text-zinc-600 dark:text-slate-400 hover:bg-zinc-100 dark:hover:bg-white/5'
                        }`}
                      >
                        {ramOpt}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Storage Spec */}
            {(isLaptops || isPhones) && (
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-zinc-600 dark:text-slate-300 flex items-center gap-1">
                  <HardDrive className="w-3 h-3 text-violet-400" />
                  Storage Capacity
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {['128GB', '256GB', '512GB', '1TB', '2TB'].map((stOpt) => {
                    const isSelected = filters.storage.includes(stOpt);
                    return (
                      <button
                        key={stOpt}
                        onClick={() => toggleStorage(stOpt)}
                        className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition-all ${
                          isSelected
                            ? 'bg-violet-600 border-violet-600 text-white shadow-xs'
                            : 'border-zinc-200 dark:border-white/5 bg-zinc-50 dark:bg-[#18181f] text-zinc-600 dark:text-slate-400 hover:bg-zinc-100 dark:hover:bg-white/5'
                        }`}
                      >
                        {stOpt}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Processor Family (Laptops / Phones) */}
            {(isLaptops || isPhones) && (
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-zinc-600 dark:text-slate-300 flex items-center gap-1">
                  <Cpu className="w-3 h-3 text-emerald-400" />
                  Processor Family
                </label>
                <div className="grid grid-cols-2 gap-1.5">
                  {[
                    { id: 'Intel', label: 'Intel Core / Ultra' },
                    { id: 'AMD', label: 'AMD Ryzen 5/7/9' },
                    { id: 'Apple', label: 'Apple M-Series / Bionic' },
                    { id: 'Snapdragon', label: 'Snapdragon 7/8 Gen' },
                  ].map((proc) => {
                    const isSelected = filters.processor.includes(proc.id);
                    return (
                      <button
                        key={proc.id}
                        onClick={() => toggleProcessor(proc.id)}
                        className={`p-1.5 rounded-lg text-[11px] font-medium border text-left truncate transition-all ${
                          isSelected
                            ? 'bg-indigo-600 border-indigo-600 text-white font-bold'
                            : 'border-zinc-200 dark:border-white/5 bg-zinc-50 dark:bg-[#18181f] text-zinc-600 dark:text-slate-400 hover:bg-zinc-100 dark:hover:bg-white/5'
                        }`}
                      >
                        {proc.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Display & Screen Types */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-zinc-600 dark:text-slate-300 flex items-center gap-1">
                <Monitor className="w-3 h-3 text-cyan-400" />
                Display & Visuals
              </label>
              <div className="flex flex-wrap gap-1.5">
                {['OLED', 'AMOLED', '120Hz', '144Hz', 'Anti-Glare'].map((disp) => {
                  const isSelected = filters.displayType.includes(disp);
                  return (
                    <button
                      key={disp}
                      onClick={() => toggleDisplayType(disp)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition-all ${
                        isSelected
                          ? 'bg-cyan-600 border-cyan-600 text-white shadow-xs'
                          : 'border-zinc-200 dark:border-white/5 bg-zinc-50 dark:bg-[#18181f] text-zinc-600 dark:text-slate-400 hover:bg-zinc-100 dark:hover:bg-white/5'
                      }`}
                    >
                      {disp}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Key Feature Highlights */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-zinc-600 dark:text-slate-300 flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-amber-400" />
                Special Features
              </label>
              <div className="flex flex-wrap gap-1.5">
                {[
                  'ANC',
                  'Fast Charging',
                  'GPS',
                  'Lightweight',
                  'Battery King',
                  'Water Resistant',
                ].map((feat) => {
                  const isSelected = filters.features.includes(feat);
                  return (
                    <button
                      key={feat}
                      onClick={() => toggleFeature(feat)}
                      className={`px-2 py-0.5 rounded-lg text-[11px] font-medium border transition-all ${
                        isSelected
                          ? 'bg-amber-600 border-amber-600 text-white font-bold'
                          : 'border-zinc-200 dark:border-white/5 bg-zinc-50 dark:bg-[#18181f] text-zinc-600 dark:text-slate-400 hover:bg-zinc-100 dark:hover:bg-white/5'
                      }`}
                    >
                      {feat}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 5. Customer Ratings Filter */}
      <div className="space-y-2.5 pt-3 border-t border-zinc-100 dark:border-white/5">
        <button
          type="button"
          onClick={() => toggleSection('ratings')}
          className="w-full flex items-center justify-between text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-slate-400 hover:text-zinc-900 dark:hover:text-white"
        >
          <span className="flex items-center gap-1.5">
            <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
            Customer Ratings
          </span>
          {openSections.ratings ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </button>

        {openSections.ratings && (
          <div className="space-y-1 pt-1">
            {[
              { val: 0, label: 'All Ratings' },
              { val: 4.5, label: '4.5★ & Above (Top Rated)' },
              { val: 4.0, label: '4.0★ & Above (Highly Rated)' },
              { val: 3.5, label: '3.5★ & Above' },
            ].map((ratingItem) => {
              const isSelected = filters.minRating === ratingItem.val;
              return (
                <button
                  key={ratingItem.val}
                  onClick={() =>
                    onFilterChange({ ...filters, minRating: ratingItem.val })
                  }
                  className={`w-full text-left px-3 py-1.5 rounded-xl text-xs font-medium transition-all flex items-center justify-between ${
                    isSelected
                      ? 'bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-300 font-bold border border-amber-200 dark:border-amber-500/20'
                      : 'text-zinc-600 dark:text-slate-400 hover:bg-zinc-100 dark:hover:bg-white/5'
                  }`}
                >
                  <span className="flex items-center gap-1.5">
                    {ratingItem.val > 0 && <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />}
                    {ratingItem.label}
                  </span>
                  {isSelected && <Check className="w-3.5 h-3.5 text-amber-500" />}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* 6. Deals & Badges */}
      <div className="space-y-2.5 pt-3 border-t border-zinc-100 dark:border-white/5">
        <button
          type="button"
          onClick={() => toggleSection('deals')}
          className="w-full flex items-center justify-between text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-slate-400 hover:text-zinc-900 dark:hover:text-white"
        >
          <span className="flex items-center gap-1.5">
            <TrendingDown className="w-3.5 h-3.5 text-rose-500" />
            Deals & Badges
          </span>
          {openSections.deals ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </button>

        {openSections.deals && (
          <div className="space-y-2 pt-1">
            {/* Price Dropping Only Toggle */}
            <label className="flex items-center justify-between p-2 rounded-xl bg-zinc-50 dark:bg-[#18181f] border border-zinc-200/60 dark:border-white/5 cursor-pointer select-none">
              <span className="text-xs font-semibold text-zinc-700 dark:text-slate-300 flex items-center gap-1.5">
                <TrendingDown className="w-3.5 h-3.5 text-emerald-500" />
                Price Dropping Only
              </span>
              <input
                type="checkbox"
                checked={filters.priceDroppingOnly}
                onChange={(e) =>
                  onFilterChange({ ...filters, priceDroppingOnly: e.target.checked })
                }
                className="w-4 h-4 rounded-sm border-zinc-300 dark:border-white/20 text-indigo-600 dark:bg-[#1c1c24] focus:ring-indigo-500"
              />
            </label>

            {/* Discount Tiers */}
            <div className="space-y-1">
              <span className="text-[10px] uppercase font-bold text-zinc-400 dark:text-slate-500">
                Minimum Discount
              </span>
              <div className="grid grid-cols-4 gap-1">
                {[0, 10, 20, 30].map((disc) => (
                  <button
                    key={disc}
                    onClick={() => onFilterChange({ ...filters, minDiscount: disc })}
                    className={`py-1 px-1.5 rounded-lg text-xs font-semibold border text-center transition-all ${
                      filters.minDiscount === disc
                        ? 'bg-rose-600 border-rose-600 text-white'
                        : 'border-zinc-200 dark:border-white/5 bg-zinc-50 dark:bg-[#18181f] text-zinc-600 dark:text-slate-400 hover:bg-zinc-100 dark:hover:bg-white/5'
                    }`}
                  >
                    {disc === 0 ? 'All' : `${disc}%+`}
                  </button>
                ))}
              </div>
            </div>

            {/* Curated AI Badges */}
            <div className="space-y-1 pt-1">
              <span className="text-[10px] uppercase font-bold text-zinc-400 dark:text-slate-500">
                AI Badges
              </span>
              <div className="flex flex-wrap gap-1">
                {['AI Recommended', 'Best Value', 'Best Rated', 'Budget Pick'].map((badge) => {
                  const isSelected = filters.badges.includes(badge);
                  return (
                    <button
                      key={badge}
                      onClick={() => toggleBadge(badge)}
                      className={`px-2 py-0.5 rounded-lg text-[10px] font-bold border transition-all ${
                        isSelected
                          ? 'bg-indigo-600 border-indigo-600 text-white shadow-xs'
                          : 'border-zinc-200 dark:border-white/5 bg-zinc-50 dark:bg-[#18181f] text-zinc-600 dark:text-slate-400 hover:bg-zinc-100 dark:hover:bg-white/5'
                      }`}
                    >
                      {badge}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>

      {isMobileDrawer && onCloseMobile && (
        <div className="pt-4 border-t border-zinc-200 dark:border-white/5">
          <button
            onClick={onCloseMobile}
            className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-md transition-all"
          >
            Apply Filters
          </button>
        </div>
      )}
    </div>
  );
};
