import React, { useEffect, useState } from 'react';
import { useShop } from '../context/ShopContext';
import { Product } from '../types';
import { api } from '../services/api';
import { Scale, X, Sparkles, ArrowRight, Trash2 } from 'lucide-react';

export const ComparisonTray: React.FC = () => {
  const { compareIds, removeFromCompare, clearCompare, setPage, page } = useShop();
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    if (compareIds.length === 0) {
      setProducts([]);
      return;
    }

    async function loadProducts() {
      try {
        const { products: all } = await api.getProducts();
        const matched = all.filter((p) => compareIds.includes(p.id));
        setProducts(matched);
      } catch (err) {
        console.warn('Failed to load comparison tray products:', err);
      }
    }

    loadProducts();
  }, [compareIds]);

  if (compareIds.length === 0 || page === 'compare') {
    return null;
  }

  const handleCompareClick = () => {
    setPage('compare');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div
      id="comparison-sticky-tray"
      className="fixed bottom-0 left-0 right-0 z-30 bg-white/95 dark:bg-[#0e0e11]/95 backdrop-blur-md border-t border-zinc-200 dark:border-white/5 shadow-2xl p-3 sm:px-6 transition-all animate-slide-up"
    >
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        {/* Left info */}
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-100 dark:bg-indigo-500/10 border dark:border-indigo-500/20 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0">
            <Scale className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-sm text-zinc-900 dark:text-white">Product Comparison</span>
              <span className="px-2 py-0.5 rounded-full bg-indigo-600 text-white text-xs font-bold">
                {compareIds.length} / 4
              </span>
            </div>
            <p className="text-xs text-zinc-500 dark:text-slate-400">
              {compareIds.length < 2
                ? 'Add at least 1 more product to compare specs and get an AI verdict'
                : 'Ready for deep AI specification matrix and winner verdict'}
            </p>
          </div>
        </div>

        {/* Product items thumbnail list */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
          {products.map((p) => (
            <div
              key={p.id}
              className="relative flex items-center gap-2 p-1.5 pr-3 rounded-xl bg-zinc-100 dark:bg-[#18181f] border border-zinc-200 dark:border-white/5 shrink-0"
            >
              <img src={p.imageUrl} alt={p.name} className="w-8 h-8 rounded-lg object-cover bg-white dark:bg-[#1c1c24]" />
              <div className="text-left max-w-[120px]">
                <p className="text-xs font-bold text-zinc-900 dark:text-white truncate">{p.name}</p>
                <p className="text-[10px] text-zinc-500 dark:text-indigo-400 font-semibold">₹{p.price.toLocaleString('en-IN')}</p>
              </div>
              <button
                onClick={() => removeFromCompare(p.id)}
                className="p-1 text-zinc-400 hover:text-rose-500 rounded-md hover:bg-zinc-200 dark:hover:bg-white/5 transition-colors ml-1"
                title="Remove from compare"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          ))}
        </div>

        {/* Action buttons */}
        <div className="flex items-center space-x-2 shrink-0 self-end sm:self-auto">
          <button
            onClick={clearCompare}
            className="p-2.5 rounded-xl border border-zinc-200 dark:border-white/10 text-zinc-500 dark:text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-zinc-100 dark:hover:bg-white/5 transition-colors"
            title="Clear comparison list"
          >
            <Trash2 className="w-4 h-4" />
          </button>

          <button
            onClick={handleCompareClick}
            disabled={compareIds.length < 2}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 disabled:opacity-50 text-white font-bold text-xs shadow-md transition-all active:scale-95"
          >
            <Sparkles className="w-4 h-4" />
            <span>Compare Now ({compareIds.length})</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
