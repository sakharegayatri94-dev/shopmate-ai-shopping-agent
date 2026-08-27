import React, { useState, useEffect } from 'react';
import { useShop } from '../context/ShopContext';
import { Product, ComparisonVerdict } from '../types';
import { api } from '../services/api';
import {
  Scale,
  Sparkles,
  Trophy,
  Tag,
  Zap,
  CheckCircle,
  X,
  ShoppingCart,
  ArrowUpRight,
  Plus,
  Trash2,
  Check,
  AlertTriangle,
  Flame,
} from 'lucide-react';

export const ComparePage: React.FC = () => {
  const {
    compareIds,
    removeFromCompare,
    clearCompare,
    addToCompare,
    viewProduct,
    addToCart,
    setPage,
  } = useShop();

  const [products, setProducts] = useState<Product[]>([]);
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [verdict, setVerdict] = useState<ComparisonVerdict | null>(null);
  const [loading, setLoading] = useState(false);
  const [isAddPickerOpen, setIsAddPickerOpen] = useState(false);

  useEffect(() => {
    async function loadComparisonData() {
      try {
        const { products: all } = await api.getProducts();
        setAllProducts(all);

        if (compareIds.length >= 2) {
          setLoading(true);
          const res = await api.compareProducts(compareIds);
          setProducts(res.products);
          setVerdict(res.verdict);
        } else if (compareIds.length === 1) {
          const single = all.filter((p) => compareIds.includes(p.id));
          setProducts(single);
          setVerdict(null);
        } else {
          setProducts([]);
          setVerdict(null);
        }
      } catch (err) {
        console.warn('Comparison loading error:', err);
      } finally {
        setLoading(false);
      }
    }
    loadComparisonData();
  }, [compareIds]);

  if (compareIds.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-6">
        <div className="w-16 h-16 rounded-3xl bg-indigo-50 dark:bg-zinc-800 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mx-auto shadow-md">
          <Scale className="w-8 h-8" />
        </div>
        <h2 className="text-3xl font-black text-zinc-900 dark:text-white">
          No Products in Comparison
        </h2>
        <p className="text-sm text-zinc-500 max-w-md mx-auto leading-relaxed">
          Select 2 to 4 products from the store or explore page to generate a deep AI specification matrix and declared winners.
        </p>
        <button
          onClick={() => setPage('explore')}
          className="px-6 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow-md transition-all inline-flex items-center gap-2"
        >
          <Sparkles className="w-4 h-4" />
          <span>Browse Products to Compare</span>
        </button>
      </div>
    );
  }

  const specKeys = [
    'Processor',
    'RAM',
    'Storage',
    'Display',
    'Battery',
    'Charging',
    'Camera',
    'Weight',
    'Warranty',
  ];

  return (
    <div id="compare-page" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-indigo-100 dark:bg-indigo-500/10 border dark:border-indigo-500/20 text-indigo-700 dark:text-indigo-400 text-xs font-extrabold flex items-center gap-1">
              <Scale className="w-3.5 h-3.5" />
              Side-by-Side Matrix
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-zinc-900 dark:text-white">
              Product Comparison & AI Verdict
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-zinc-500 dark:text-slate-400 mt-1">
            Comparing <span className="font-bold text-zinc-900 dark:text-slate-200">{products.length}</span> products with Gemini AI spec scoring.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {products.length < 4 && (
            <button
              onClick={() => setIsAddPickerOpen(true)}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-50 dark:bg-indigo-500/10 border dark:border-indigo-500/20 text-indigo-600 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-500/20 text-xs font-bold transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>Add Product ({products.length}/4)</span>
            </button>
          )}
          <button
            onClick={clearCompare}
            className="p-2 rounded-xl border border-zinc-200 dark:border-white/10 text-zinc-500 dark:text-slate-400 hover:text-rose-500 dark:hover:text-rose-400 hover:bg-zinc-100 dark:hover:bg-white/5 transition-colors"
            title="Clear all"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Loading state */}
      {loading && (
        <div className="p-8 rounded-3xl bg-indigo-50 dark:bg-indigo-950/20 border border-indigo-200 dark:border-indigo-500/20 text-center space-y-2">
          <Sparkles className="w-6 h-6 text-indigo-400 animate-spin mx-auto" />
          <p className="text-sm font-bold text-indigo-950 dark:text-indigo-200">
            Gemini AI is analyzing specifications and computing winner verdicts...
          </p>
        </div>
      )}

      {/* 1. AI Winner Verdict Banner */}
      {verdict && !loading && (
        <div
          id="ai-comparison-verdict-banner"
          className="p-6 sm:p-8 rounded-3xl bg-gradient-to-tr from-indigo-950/80 via-[#121217] to-[#09090b] border border-indigo-500/30 text-white shadow-2xl space-y-6 animate-fade-in"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-amber-400 text-zinc-950 flex items-center justify-center font-bold shadow-md">
                <Trophy className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider">
                  AI Decision Engine
                </span>
                <h2 className="text-xl sm:text-2xl font-black">Official Winner Verdicts</h2>
              </div>
            </div>
            <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-semibold backdrop-blur-md text-slate-300">
              Evaluated across 15+ metrics
            </span>
          </div>

          {/* Executive Summary */}
          <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-sm leading-relaxed text-slate-200 font-normal">
            <span className="font-bold text-amber-300">Executive Summary: </span>
            {verdict.summaryVerdict}
          </div>

          {/* 4 Winner Category Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Best Overall */}
            <div className="p-4 rounded-2xl bg-white/5 border border-amber-400/30 space-y-2">
              <div className="flex items-center gap-1.5 text-amber-300 text-xs font-bold uppercase">
                <Trophy className="w-4 h-4" />
                <span>Best Overall</span>
              </div>
              <p className="font-bold text-sm text-white">
                {products.find((p) => p.id === verdict.bestOverallId)?.name || 'Winner'}
              </p>
              <p className="text-xs text-slate-300 leading-snug">{verdict.bestOverallReason}</p>
            </div>

            {/* Best Value */}
            <div className="p-4 rounded-2xl bg-white/5 border border-emerald-400/30 space-y-2">
              <div className="flex items-center gap-1.5 text-emerald-300 text-xs font-bold uppercase">
                <Zap className="w-4 h-4" />
                <span>Best Value for Money</span>
              </div>
              <p className="font-bold text-sm text-white">
                {products.find((p) => p.id === verdict.bestValueId)?.name || 'Winner'}
              </p>
              <p className="text-xs text-slate-300 leading-snug">{verdict.bestValueReason}</p>
            </div>

            {/* Best Budget */}
            <div className="p-4 rounded-2xl bg-white/5 border border-purple-400/30 space-y-2">
              <div className="flex items-center gap-1.5 text-purple-300 text-xs font-bold uppercase">
                <Tag className="w-4 h-4" />
                <span>Best Budget Option</span>
              </div>
              <p className="font-bold text-sm text-white">
                {products.find((p) => p.id === verdict.bestBudgetId)?.name || 'Winner'}
              </p>
              <p className="text-xs text-slate-300 leading-snug">{verdict.bestBudgetReason}</p>
            </div>

            {/* Best Performance */}
            <div className="p-4 rounded-2xl bg-white/5 border border-blue-400/30 space-y-2">
              <div className="flex items-center gap-1.5 text-blue-300 text-xs font-bold uppercase">
                <Flame className="w-4 h-4" />
                <span>Top Raw Performance</span>
              </div>
              <p className="font-bold text-sm text-white">
                {products.find((p) => p.id === verdict.bestPerformanceId)?.name || 'Winner'}
              </p>
              <p className="text-xs text-slate-300 leading-snug">{verdict.bestPerformanceReason}</p>
            </div>
          </div>

          {/* Key Differences List */}
          {verdict.keyDifferences && verdict.keyDifferences.length > 0 && (
            <div className="pt-2">
              <p className="text-xs font-bold text-indigo-400 uppercase tracking-wider mb-2">
                Key Differentiators at a Glance:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-200">
                {verdict.keyDifferences.map((diff, i) => (
                  <div key={i} className="flex items-start gap-2 bg-white/5 border border-white/5 p-2 rounded-xl">
                    <CheckCircle className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                    <span>{diff}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* 2. Side-by-Side Spec Comparison Table */}
      <div className="overflow-x-auto rounded-3xl border border-zinc-200 dark:border-white/5 bg-white dark:bg-[#121217] shadow-xl">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-zinc-200 dark:border-white/5 bg-zinc-50 dark:bg-[#0e0e11]">
              <th className="p-4 sm:p-6 w-48 text-xs font-bold uppercase tracking-wider text-zinc-400 dark:text-slate-500">
                Specification
              </th>
              {products.map((p) => (
                <th key={p.id} className="p-4 sm:p-6 min-w-[240px] align-top">
                  <div className="relative space-y-3">
                    <button
                      onClick={() => removeFromCompare(p.id)}
                      className="absolute -top-2 -right-2 p-1.5 text-zinc-400 hover:text-rose-500 rounded-full bg-white dark:bg-[#1c1c24] border border-zinc-200 dark:border-white/10 shadow-xs"
                      title="Remove product"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>

                    <div className="w-full h-32 rounded-xl overflow-hidden bg-zinc-100 dark:bg-[#1c1c24]">
                      <img src={p.imageUrl} alt={p.name} className="w-full h-full object-cover" />
                    </div>

                    <div>
                      <span className="text-[10px] font-bold uppercase text-indigo-600 dark:text-indigo-400">
                        {p.brand}
                      </span>
                      <h3
                        onClick={() => viewProduct(p.id)}
                        className="font-bold text-sm text-zinc-900 dark:text-white line-clamp-2 hover:text-indigo-400 cursor-pointer"
                      >
                        {p.name}
                      </h3>
                    </div>

                    <div className="flex items-baseline gap-1.5">
                      <span className="text-xl font-black text-zinc-900 dark:text-white">
                        ₹{p.price.toLocaleString('en-IN')}
                      </span>
                      {p.originalPrice > p.price && (
                        <span className="text-xs text-zinc-400 dark:text-slate-500 line-through">
                          ₹{p.originalPrice.toLocaleString('en-IN')}
                        </span>
                      )}
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={() => addToCart(p.id, 1)}
                        className="flex-1 py-2 px-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-xs flex items-center justify-center gap-1"
                      >
                        <ShoppingCart className="w-3.5 h-3.5" />
                        <span>Add</span>
                      </button>
                      <button
                        onClick={() => viewProduct(p.id)}
                        className="p-2 rounded-xl border border-zinc-200 dark:border-white/10 text-zinc-600 dark:text-slate-300 hover:bg-zinc-100 dark:hover:bg-white/5"
                        title="View details"
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-200 dark:divide-white/5 text-xs sm:text-sm">
            {/* AI Recommendation Score */}
            <tr className="bg-indigo-50/40 dark:bg-indigo-500/5">
              <td className="p-4 sm:p-5 font-bold text-indigo-900 dark:text-indigo-300">
                AI Match Score
              </td>
              {products.map((p) => (
                <td key={p.id} className="p-4 sm:p-5">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-600 text-white font-bold text-xs">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{p.aiRecommendationScore} / 100</span>
                  </div>
                </td>
              ))}
            </tr>

            {/* Customer Rating */}
            <tr>
              <td className="p-4 sm:p-5 font-bold text-zinc-600 dark:text-slate-400">
                Customer Rating
              </td>
              {products.map((p) => (
                <td key={p.id} className="p-4 sm:p-5 font-semibold dark:text-slate-200">
                  {p.rating} ★ ({p.reviewCount.toLocaleString()} reviews)
                </td>
              ))}
            </tr>

            {/* Value for Money Score */}
            <tr>
              <td className="p-4 sm:p-5 font-bold text-zinc-600 dark:text-slate-400">
                Value-for-Money Score
              </td>
              {products.map((p) => (
                <td key={p.id} className="p-4 sm:p-5 font-bold text-emerald-600 dark:text-emerald-400">
                  {p.valueForMoneyScore} / 100
                </td>
              ))}
            </tr>

            {/* Dynamic Spec Rows */}
            {specKeys.map((k) => (
              <tr key={k}>
                <td className="p-4 sm:p-5 font-bold text-zinc-600 dark:text-slate-400">{k}</td>
                {products.map((p) => (
                  <td key={p.id} className="p-4 sm:p-5 text-zinc-800 dark:text-slate-200 font-medium">
                    {p.specs[k] || (p.specs as any)[k.toLowerCase()] || '—'}
                  </td>
                ))}
              </tr>
            ))}

            {/* Target Use / Best For */}
            <tr>
              <td className="p-4 sm:p-5 font-bold text-zinc-600 dark:text-slate-400">Best For</td>
              {products.map((p) => (
                <td key={p.id} className="p-4 sm:p-5 text-xs text-zinc-700 dark:text-slate-300 leading-relaxed">
                  {p.bestFor}
                </td>
              ))}
            </tr>

            {/* Who Should Avoid */}
            <tr>
              <td className="p-4 sm:p-5 font-bold text-zinc-600 dark:text-slate-400">
                Who Should Avoid
              </td>
              {products.map((p) => (
                <td key={p.id} className="p-4 sm:p-5 text-xs text-amber-700 dark:text-amber-400 leading-relaxed">
                  {p.whoShouldAvoid}
                </td>
              ))}
            </tr>

            {/* Pros */}
            <tr>
              <td className="p-4 sm:p-5 font-bold text-zinc-600 dark:text-slate-400">Pros</td>
              {products.map((p) => (
                <td key={p.id} className="p-4 sm:p-5 space-y-1">
                  {p.pros.map((pro, i) => (
                    <div key={i} className="flex items-center gap-1.5 text-xs text-emerald-600 dark:text-emerald-400 font-medium">
                      <Check className="w-3.5 h-3.5 shrink-0" />
                      <span>{pro}</span>
                    </div>
                  ))}
                </td>
              ))}
            </tr>

            {/* Cons */}
            <tr>
              <td className="p-4 sm:p-5 font-bold text-zinc-600 dark:text-slate-400">Cons</td>
              {products.map((p) => (
                <td key={p.id} className="p-4 sm:p-5 space-y-1">
                  {p.cons.map((con, i) => (
                    <div key={i} className="flex items-center gap-1.5 text-xs text-rose-600 dark:text-rose-400 font-medium">
                      <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                      <span>{con}</span>
                    </div>
                  ))}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>

      {/* Add Product Modal Picker */}
      {isAddPickerOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-md">
          <div className="w-full max-w-xl bg-white dark:bg-[#121217] border border-zinc-200 dark:border-white/10 rounded-3xl p-6 shadow-2xl space-y-4 max-h-[80vh] flex flex-col">
            <div className="flex items-center justify-between border-b border-zinc-100 dark:border-white/5 pb-3">
              <h3 className="font-bold text-base text-zinc-900 dark:text-white">
                Select Product to Compare
              </h3>
              <button
                onClick={() => setIsAddPickerOpen(false)}
                className="p-1.5 text-zinc-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto space-y-2 pr-1">
              {allProducts
                .filter((p) => !compareIds.includes(p.id))
                .map((p) => (
                  <div
                    key={p.id}
                    className="flex items-center justify-between p-3 rounded-2xl bg-zinc-50 dark:bg-[#1c1c24] border border-zinc-200 dark:border-white/5 hover:border-indigo-500/40 transition-all"
                  >
                    <div className="flex items-center gap-3">
                      <img src={p.imageUrl} alt={p.name} className="w-12 h-12 rounded-xl object-cover" />
                      <div>
                        <span className="text-[10px] uppercase font-bold text-indigo-400">{p.brand}</span>
                        <h4 className="font-bold text-xs text-zinc-900 dark:text-white line-clamp-1">{p.name}</h4>
                        <span className="font-extrabold text-xs dark:text-slate-200">₹{p.price.toLocaleString('en-IN')}</span>
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        addToCompare(p.id);
                        setIsAddPickerOpen(false);
                      }}
                      className="px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs"
                    >
                      Add
                    </button>
                  </div>
                ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
