import React, { useState, useEffect } from 'react';
import { useShop } from '../context/ShopContext';
import { ProductGrid } from '../components/ProductGrid';
import { Product } from '../types';
import { api } from '../services/api';
import { Flame, Tag, Clock, Sparkles, TrendingDown, Gift, Zap } from 'lucide-react';

export const DealsPage: React.FC = () => {
  const [deals, setDeals] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'all' | 'under-1000' | 'under-5000' | 'under-10000' | 'student'>('all');

  useEffect(() => {
    async function loadDeals() {
      setLoading(true);
      try {
        let priceRange: string | undefined = undefined;
        let category: string | undefined = undefined;

        if (activeTab === 'under-1000') priceRange = 'under-1000';
        else if (activeTab === 'under-5000') priceRange = 'under-5000';
        else if (activeTab === 'under-10000') priceRange = 'under-10000';
        else if (activeTab === 'student') category = 'student';

        const res = await api.getDeals({ priceRange, category });
        setDeals(res.deals);
      } catch (err) {
        console.warn('Deals load error:', err);
      } finally {
        setLoading(false);
      }
    }
    loadDeals();
  }, [activeTab]);

  return (
    <div id="deals-page" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Deals Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-rose-950/80 via-[#121217] to-[#09090b] border border-rose-500/20 p-8 sm:p-12 text-white shadow-xl">
        <div className="relative z-10 max-w-2xl space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs font-extrabold">
            <Flame className="w-4 h-4 text-rose-400" />
            <span>Curated High-Discount Steals</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
            Exclusive Deals & Price Drops
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 max-w-lg leading-relaxed">
            Every deal in this section is verified against 90-day price trends so you never overpay. Up to 40% OFF with verified customer satisfaction.
          </p>

          <div className="flex items-center gap-4 text-xs font-semibold pt-2 text-rose-200/90">
            <div className="flex items-center gap-1.5">
              <Clock className="w-4 h-4" />
              <span>Refreshes Daily at Midnight</span>
            </div>
            <span>•</span>
            <div className="flex items-center gap-1.5">
              <TrendingDown className="w-4 h-4 text-emerald-400" />
              <span>Lowest 30-Day Price Guaranteed</span>
            </div>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-gradient-to-l from-rose-600/10 to-transparent pointer-events-none" />
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
        {[
          { id: 'all', label: 'All Hot Deals', icon: <Flame className="w-3.5 h-3.5" /> },
          { id: 'under-1000', label: 'Under ₹1,000 (Gifts & Essentials)', icon: <Gift className="w-3.5 h-3.5" /> },
          { id: 'under-5000', label: 'Under ₹5,000 (Accessories)', icon: <Tag className="w-3.5 h-3.5" /> },
          { id: 'under-10000', label: 'Under ₹10,000 (Audio & Gear)', icon: <Zap className="w-3.5 h-3.5" /> },
          { id: 'student', label: 'Student Specials', icon: <Sparkles className="w-3.5 h-3.5" /> },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex items-center gap-1.5 px-4 py-2.5 rounded-2xl text-xs font-bold shrink-0 transition-all ${
              activeTab === tab.id
                ? 'bg-rose-600 text-white shadow-md shadow-rose-600/20'
                : 'bg-white dark:bg-[#121217] border border-zinc-200 dark:border-white/5 text-zinc-700 dark:text-slate-300 hover:bg-zinc-100 dark:hover:bg-white/5'
            }`}
          >
            {tab.icon}
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Deals Grid */}
      <ProductGrid
        products={deals}
        title={
          activeTab === 'all'
            ? 'All Active Deals'
            : activeTab === 'under-1000'
            ? 'Gifts & Essentials Under ₹1,000'
            : activeTab === 'under-5000'
            ? 'Top Value Picks Under ₹5,000'
            : activeTab === 'under-10000'
            ? 'Performance Tech Under ₹10,000'
            : 'Student Special Discounts'
        }
        subtitle={`${deals.length} verified discount deals available now.`}
      />
    </div>
  );
};
