import React, { useState } from 'react';
import { Product, AdvancedFilterState } from '../types';
import { useShop } from '../context/ShopContext';
import { calculateDynamicAIScore } from '../utils/aiScoring';
import { AIScoreModal } from './AIScoreModal';
import {
  Star,
  Heart,
  Scale,
  ShoppingCart,
  Sparkles,
  Check,
  TrendingDown,
  Info,
  ChevronRight,
  ShieldCheck,
} from 'lucide-react';

interface ProductCardProps {
  product: Product;
  highlightSpecs?: string[];
  layout?: 'grid' | 'list';
  contextFilter?: Partial<AdvancedFilterState>;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  highlightSpecs,
  layout = 'grid',
  contextFilter,
}) => {
  const {
    viewProduct,
    addToCart,
    addToWishlist,
    removeFromWishlist,
    isInWishlist,
    addToCompare,
    removeFromCompare,
    isInCompare,
    shoppingMode,
    searchQuery,
    user,
  } = useShop();

  const [isScoreModalOpen, setIsScoreModalOpen] = useState(false);

  const isFavorited = isInWishlist(product.id);
  const isCompared = isInCompare(product.id);

  // Dynamic AI Recommendation Score
  const dynamicScore = product.dynamicAiScore || calculateDynamicAIScore(product, {
    query: searchQuery,
    filters: contextFilter,
    mode: shoppingMode,
    userPreferences: user?.preferences,
  });

  const { score, label, matchReasons } = dynamicScore;

  // Badge styling mapping
  const badgeClasses: Record<string, string> = {
    'AI Recommended': 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white',
    'Best Value': 'bg-emerald-600 text-white',
    'Popular': 'bg-blue-600 text-white',
    'Best Rated': 'bg-amber-500 text-zinc-950 font-bold',
    'Budget Pick': 'bg-purple-600 text-white',
  };

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isFavorited) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product.id);
    }
  };

  const handleCompareToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isCompared) {
      removeFromCompare(product.id);
    } else {
      addToCompare(product.id);
    }
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product.id, 1);
  };

  const handleScoreClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsScoreModalOpen(true);
  };

  // Score Badge Color Scheme
  const getScoreTheme = (val: number) => {
    if (val >= 94) {
      return {
        badgeBg: 'bg-emerald-500/15 border-emerald-500/30 text-emerald-600 dark:text-emerald-400',
        dotBg: 'bg-emerald-500',
        ringGlow: 'ring-1 ring-emerald-500/30',
        tagText: 'Top Match',
      };
    }
    if (val >= 86) {
      return {
        badgeBg: 'bg-indigo-500/15 border-indigo-500/30 text-indigo-600 dark:text-indigo-400',
        dotBg: 'bg-indigo-500',
        ringGlow: 'ring-1 ring-indigo-500/30',
        tagText: 'Great Fit',
      };
    }
    if (val >= 75) {
      return {
        badgeBg: 'bg-blue-500/15 border-blue-500/30 text-blue-600 dark:text-blue-400',
        dotBg: 'bg-blue-500',
        ringGlow: 'ring-1 ring-blue-500/30',
        tagText: 'Good Fit',
      };
    }
    return {
      badgeBg: 'bg-zinc-500/15 border-zinc-500/30 text-zinc-600 dark:text-slate-400',
      dotBg: 'bg-zinc-400',
      ringGlow: 'ring-1 ring-zinc-500/30',
      tagText: 'Moderate Fit',
    };
  };

  const scoreTheme = getScoreTheme(score);

  if (layout === 'list') {
    return (
      <>
        <div
          id={`product-card-${product.id}`}
          onClick={() => viewProduct(product.id)}
          className="group flex flex-col sm:flex-row bg-white dark:bg-[#121217] border border-zinc-200 dark:border-white/5 hover:border-indigo-500/50 dark:hover:border-indigo-500/40 rounded-2xl p-4 shadow-xs hover:shadow-xl transition-all cursor-pointer gap-5"
        >
          {/* Product Image */}
          <div className="relative sm:w-56 h-48 sm:h-auto rounded-xl overflow-hidden bg-zinc-100 dark:bg-[#1c1c24] shrink-0">
            <img
              src={product.imageUrl}
              alt={product.name}
              loading="lazy"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            {product.badge && (
              <span
                className={`absolute top-2 left-2 text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-md shadow-xs ${
                  badgeClasses[product.badge] || 'bg-zinc-800 text-white'
                }`}
              >
                {product.badge}
              </span>
            )}
            <button
              onClick={handleWishlistToggle}
              className="absolute top-2 right-2 p-1.5 rounded-full bg-white/90 dark:bg-[#0e0e11]/90 border dark:border-white/10 shadow-md text-zinc-600 dark:text-slate-300 hover:text-rose-500 dark:hover:text-rose-400 transition-colors"
              title={isFavorited ? 'Remove from Wishlist' : 'Add to Wishlist'}
            >
              <Heart className={`w-4 h-4 ${isFavorited ? 'text-rose-500 fill-rose-500' : ''}`} />
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">
                  {product.brand}
                </span>

                {/* Prominent AI Recommendation Score Pill */}
                <button
                  type="button"
                  onClick={handleScoreClick}
                  className={`flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-extrabold transition-all hover:scale-105 ${scoreTheme.badgeBg} ${scoreTheme.ringGlow}`}
                  title="Click to view full AI Match Breakdown & Reasoning"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span className="font-mono text-sm">{score}%</span>
                  <span className="font-semibold text-[11px] hidden sm:inline">• {label}</span>
                  <Info className="w-3 h-3 opacity-70 ml-0.5" />
                </button>
              </div>

              <h3 className="font-bold text-zinc-900 dark:text-white text-base mt-1 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors line-clamp-2">
                {product.name}
              </h3>

              {/* Rating & Reviews */}
              <div className="flex items-center gap-2 mt-1.5 text-xs text-zinc-500 dark:text-slate-400">
                <div className="flex items-center gap-1 bg-amber-50 dark:bg-amber-950/50 px-1.5 py-0.5 rounded-md text-amber-700 dark:text-amber-300 font-bold">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <span>{product.rating}</span>
                </div>
                <span>({product.reviewCount.toLocaleString()} verified reviews)</span>
              </div>

              {/* Key Specs Pills */}
              <div className="flex flex-wrap gap-1.5 mt-3">
                {Object.entries(product.specs)
                  .slice(0, 3)
                  .map(([k, val]) => (
                    <span
                      key={k}
                      className="px-2.5 py-0.5 rounded-full bg-zinc-100 dark:bg-white/5 border dark:border-white/5 text-zinc-700 dark:text-slate-300 text-[11px] font-medium"
                    >
                      {val}
                    </span>
                  ))}
              </div>

              {/* Match Factors Signal */}
              {matchReasons && matchReasons.length > 0 && (
                <div className="flex flex-wrap items-center gap-1.5 mt-2.5">
                  <span className="text-[10px] uppercase font-bold text-indigo-600 dark:text-indigo-400">
                    AI Match Signals:
                  </span>
                  {matchReasons.slice(0, 2).map((reason, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 rounded-md bg-indigo-50/80 dark:bg-indigo-950/40 border border-indigo-200/50 dark:border-indigo-500/20 text-indigo-700 dark:text-indigo-300 text-[10px] font-medium flex items-center gap-1"
                    >
                      <Check className="w-2.5 h-2.5 text-emerald-500" />
                      {reason}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Pricing & Actions */}
            <div className="flex items-center justify-between pt-4 mt-4 border-t border-zinc-100 dark:border-white/5">
              <div>
                <div className="flex items-baseline gap-2">
                  <span className="text-xl font-black text-zinc-900 dark:text-white font-mono">
                    ₹{product.price.toLocaleString('en-IN')}
                  </span>
                  {product.originalPrice > product.price && (
                    <span className="text-xs text-zinc-400 dark:text-slate-500 line-through">
                      ₹{product.originalPrice.toLocaleString('en-IN')}
                    </span>
                  )}
                  {product.discountPercent > 0 && (
                    <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
                      {product.discountPercent}% OFF
                    </span>
                  )}
                </div>
                {product.priceTrend === 'dropping' && (
                  <div className="flex items-center gap-1 text-[11px] text-emerald-600 dark:text-emerald-400 font-medium mt-0.5">
                    <TrendingDown className="w-3 h-3" />
                    <span>Lowest price in 30 days</span>
                  </div>
                )}
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleCompareToggle}
                  className={`p-2 rounded-xl border text-xs font-medium transition-all ${
                    isCompared
                      ? 'bg-indigo-600 border-indigo-600 text-white'
                      : 'border-zinc-300 dark:border-white/10 text-zinc-600 dark:text-slate-300 hover:bg-zinc-100 dark:hover:bg-white/5'
                  }`}
                  title={isCompared ? 'In Compare' : 'Add to Compare'}
                >
                  <Scale className="w-4 h-4" />
                </button>

                <button
                  onClick={handleAddToCart}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs shadow-md shadow-indigo-600/20 transition-all active:scale-95"
                >
                  <ShoppingCart className="w-3.5 h-3.5" />
                  <span>Add to Cart</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* AI Score Breakdown Modal */}
        <AIScoreModal
          product={product}
          dynamicScore={dynamicScore}
          isOpen={isScoreModalOpen}
          onClose={() => setIsScoreModalOpen(false)}
        />
      </>
    );
  }

  // Grid Layout
  return (
    <>
      <div
        id={`product-card-${product.id}`}
        onClick={() => viewProduct(product.id)}
        className="group relative flex flex-col bg-white dark:bg-[#121217] border border-zinc-200/80 dark:border-white/5 hover:border-indigo-500/50 dark:hover:border-indigo-500/40 rounded-2xl overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 cursor-pointer"
      >
        {/* Top Image Container */}
        <div className="relative w-full aspect-4/3 overflow-hidden bg-zinc-100 dark:bg-[#1c1c24]">
          <img
            src={product.imageUrl}
            alt={product.name}
            loading="lazy"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />

          {/* Badges */}
          <div className="absolute top-2.5 left-2.5 flex flex-col gap-1 z-10">
            {product.badge && (
              <span
                className={`text-[10px] uppercase font-extrabold tracking-wider px-2 py-0.5 rounded-md shadow-xs ${
                  badgeClasses[product.badge] || 'bg-zinc-800 text-white'
                }`}
              >
                {product.badge}
              </span>
            )}
            {product.discountPercent >= 25 && (
              <span className="bg-rose-600 text-white text-[10px] font-bold px-1.5 py-0.2 rounded-md shadow-xs w-fit">
                {product.discountPercent}% OFF
              </span>
            )}
          </div>

          {/* Wishlist Floating Button */}
          <button
            onClick={handleWishlistToggle}
            className="absolute top-2.5 right-2.5 p-2 rounded-full bg-white/90 dark:bg-[#0e0e11]/90 border dark:border-white/10 backdrop-blur-md shadow-md text-zinc-600 dark:text-slate-300 hover:text-rose-500 dark:hover:text-rose-400 transition-all z-10 hover:scale-110"
            title={isFavorited ? 'Remove from Wishlist' : 'Add to Wishlist'}
          >
            <Heart className={`w-4 h-4 ${isFavorited ? 'text-rose-500 fill-rose-500' : ''}`} />
          </button>

          {/* Prominently Displayed AI Recommendation Score Banner on Card */}
          <div
            onClick={handleScoreClick}
            className="absolute bottom-2 left-2 right-2 flex items-center justify-between px-2.5 py-1.5 rounded-xl bg-zinc-950/85 dark:bg-[#09090b]/90 border border-white/10 backdrop-blur-md text-white text-xs hover:border-indigo-400/50 transition-all group/score"
            title="Click to view AI Recommendation Score breakdown"
          >
            <div className="flex items-center gap-1.5">
              <div className="w-5 h-5 rounded-md bg-gradient-to-tr from-indigo-600 to-violet-500 flex items-center justify-center text-white shadow-xs">
                <Sparkles className="w-3 h-3" />
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] font-bold text-slate-300 uppercase tracking-tight leading-none">
                  AI Match
                </span>
                <span className="text-[9px] text-indigo-300 font-medium leading-tight">
                  {label}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-sm text-indigo-400 font-mono tracking-tight">
                {score}%
              </span>
              <Info className="w-3 h-3 text-slate-400 group-hover/score:text-white transition-colors" />
            </div>
          </div>
        </div>

        {/* Card Body */}
        <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
          <div>
            {/* Brand & Category */}
            <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-slate-400">
              <span className="font-semibold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider text-[10px]">
                {product.brand}
              </span>
              <div className="flex items-center gap-1 text-amber-500 font-bold text-xs">
                <Star className="w-3 h-3 fill-amber-400" />
                <span>{product.rating}</span>
                <span className="text-zinc-400 dark:text-slate-500 text-[10px]">
                  ({product.reviewCount})
                </span>
              </div>
            </div>

            {/* Product Name */}
            <h3 className="font-bold text-zinc-900 dark:text-white text-sm mt-1 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors line-clamp-2 leading-snug">
              {product.name}
            </h3>

            {/* Key Specs Pills */}
            <div className="flex flex-wrap gap-1 mt-2.5">
              {Object.entries(product.specs)
                .slice(0, 2)
                .map(([k, val]) => (
                  <span
                    key={k}
                    className="px-2 py-0.5 rounded-md bg-zinc-100 dark:bg-white/5 border dark:border-white/5 text-zinc-600 dark:text-slate-300 text-[10px] font-medium truncate max-w-[140px]"
                  >
                    {val}
                  </span>
                ))}
            </div>

            {/* Match Reason Mini Pill */}
            {matchReasons && matchReasons.length > 0 && (
              <div className="mt-2 flex items-center gap-1 text-[10px] text-emerald-600 dark:text-emerald-400 font-medium truncate">
                <Check className="w-3 h-3 shrink-0" />
                <span className="truncate">{matchReasons[0]}</span>
              </div>
            )}
          </div>

          {/* Pricing & Footer Actions */}
          <div className="pt-3 border-t border-zinc-100 dark:border-white/5">
            <div className="flex items-baseline justify-between">
              <div className="flex items-baseline gap-1.5">
                <span className="text-lg font-black text-zinc-900 dark:text-white font-mono">
                  ₹{product.price.toLocaleString('en-IN')}
                </span>
                {product.originalPrice > product.price && (
                  <span className="text-xs text-zinc-400 dark:text-slate-500 line-through">
                    ₹{product.originalPrice.toLocaleString('en-IN')}
                  </span>
                )}
              </div>

              {product.discountPercent > 0 && (
                <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
                  {product.discountPercent}% OFF
                </span>
              )}
            </div>

            {/* Buttons */}
            <div className="grid grid-cols-5 gap-1.5 mt-3">
              <button
                onClick={handleCompareToggle}
                className={`col-span-2 flex items-center justify-center gap-1 py-2 px-2 rounded-xl text-xs font-semibold border transition-all ${
                  isCompared
                    ? 'bg-indigo-50 dark:bg-indigo-500/10 border-indigo-500/30 text-indigo-600 dark:text-indigo-300'
                    : 'border-zinc-200 dark:border-white/10 text-zinc-700 dark:text-slate-300 hover:bg-zinc-100 dark:hover:bg-white/5'
                }`}
                title={isCompared ? 'Remove Compare' : 'Add to Compare'}
              >
                {isCompared ? (
                  <Check className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                ) : (
                  <Scale className="w-3.5 h-3.5" />
                )}
                <span>{isCompared ? 'Compared' : 'Compare'}</span>
              </button>

              <button
                onClick={handleAddToCart}
                className="col-span-3 flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-xs shadow-indigo-600/20 transition-all active:scale-95"
              >
                <ShoppingCart className="w-3.5 h-3.5" />
                <span>Add to Cart</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* AI Score Breakdown Modal */}
      <AIScoreModal
        product={product}
        dynamicScore={dynamicScore}
        isOpen={isScoreModalOpen}
        onClose={() => setIsScoreModalOpen(false)}
      />
    </>
  );
};
