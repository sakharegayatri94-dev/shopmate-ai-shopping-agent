import React, { useEffect, useState } from 'react';
import { useShop } from '../context/ShopContext';
import { HeroSection } from '../components/HeroSection';
import { ProductGrid } from '../components/ProductGrid';
import { Product } from '../types';
import { api } from '../services/api';
import {
  Sparkles,
  Flame,
  Zap,
  Tag,
  ArrowRight,
  SlidersHorizontal,
  Bot,
  Laptop,
  Smartphone,
  Headphones,
  Footprints,
  Gift,
} from 'lucide-react';

export const HomePage: React.FC = () => {
  const {
    user,
    setPage,
    setActiveCategoryFilter,
    setShoppingMode,
    setIsChatDrawerOpen,
    setIsPrefWizardOpen,
  } = useShop();

  const [loading, setLoading] = useState(true);
  const [recommended, setRecommended] = useState<Product[]>([]);
  const [trending, setTrending] = useState<Product[]>([]);
  const [bestDeals, setBestDeals] = useState<Product[]>([]);
  const [aiPicks, setAiPicks] = useState<Product[]>([]);

  useEffect(() => {
    async function loadHomeFeed() {
      setLoading(true);
      try {
        const personalized = await api.getPersonalized(user?.id);
        setRecommended(personalized.recommendedForYou);
        setTrending(personalized.trending);
        setBestDeals(personalized.bestDeals);
        setAiPicks(personalized.aiPicks);
      } catch (err) {
        console.warn('Home feed load warning:', err);
      } finally {
        setLoading(false);
      }
    }
    loadHomeFeed();
  }, [user?.id]);

  const handlePersonaClick = (category: string, mode: any) => {
    setActiveCategoryFilter(category);
    setShoppingMode(mode);
    setPage('explore');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div id="home-page" className="space-y-16 pb-12">
      {/* 1. Hero Search & Prompts */}
      <HeroSection />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* 2. AI Tailored Recommendations Section */}
        <section id="ai-personalized-section">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-indigo-100 dark:bg-indigo-500/10 border dark:border-indigo-500/20 text-indigo-700 dark:text-indigo-400 text-xs font-extrabold flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                  Personalized AI Feed
                </span>
                <h2 className="text-2xl font-black text-zinc-900 dark:text-white">
                  Recommended for You
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-zinc-500 dark:text-slate-400 mt-1">
                Curated based on your target budget (₹
                {(user?.preferences?.budgetMax || 60000).toLocaleString('en-IN')}) and focus on{' '}
                {user?.preferences?.targetCategory || 'technology'}.
              </p>
            </div>

            <button
              onClick={() => setIsPrefWizardOpen(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl border border-zinc-200 dark:border-white/10 text-zinc-700 dark:text-slate-300 hover:bg-zinc-100 dark:hover:bg-white/5 text-xs font-semibold transition-all self-start sm:self-auto"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-indigo-400" />
              <span>Customize AI Filter</span>
            </button>
          </div>

          <ProductGrid products={recommended} />
        </section>

        {/* 3. AI Interactive Assistant Callout Banner */}
        <section
          id="ai-callout-banner"
          className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-950/80 via-[#121217] to-[#0e0e11] p-8 sm:p-10 text-white shadow-xl border border-indigo-500/20"
        >
          <div className="relative z-10 max-w-2xl space-y-4">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 backdrop-blur-md text-indigo-300 text-xs font-bold">
              <Bot className="w-4 h-4 text-indigo-400" />
              <span>Have a specific budget or comparison in mind?</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-black tracking-tight leading-tight">
              Ask ShopMate AI to compare any products or find budget alternatives
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
              Type or speak queries like <i>"Compare Acer Swift Go with IdeaPad Slim 5"</i> or{' '}
              <i>"Find me good running shoes under ₹3,000"</i>. ShopMate gives transparent pros, cons, and spec verdicts.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <button
                onClick={() => setIsChatDrawerOpen(true)}
                className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-lg shadow-indigo-600/20 transition-all flex items-center gap-2 active:scale-95"
              >
                <Sparkles className="w-4 h-4 text-white" />
                <span>Open Conversational Assistant</span>
              </button>
              <button
                onClick={() => {
                  setPage('compare');
                }}
                className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-semibold text-xs transition-colors"
              >
                View Side-by-Side Comparison Tool
              </button>
            </div>
          </div>

          {/* Decorative geometric blur circles */}
          <div className="absolute right-0 top-0 bottom-0 w-1/2 bg-gradient-to-l from-indigo-500/10 to-transparent pointer-events-none" />
          <div className="absolute -right-12 -bottom-12 w-64 h-64 rounded-full bg-indigo-600/20 blur-3xl pointer-events-none" />
        </section>

        {/* 4. Shop by Intent & Persona */}
        <section id="shop-by-persona-section">
          <div className="mb-6">
            <h2 className="text-2xl font-black text-zinc-900 dark:text-white">
              Shop by Specific Workload & Persona
            </h2>
            <p className="text-xs sm:text-sm text-zinc-500 dark:text-slate-400 mt-1">
              Select your primary goal to see AI-ranked products tailored to your needs.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div
              onClick={() => handlePersonaClick('laptops', 'student')}
              className="group p-5 rounded-2xl bg-white dark:bg-[#121217] border border-zinc-200 dark:border-white/5 hover:border-indigo-500/50 dark:hover:border-indigo-500/40 shadow-xs hover:shadow-lg transition-all cursor-pointer space-y-3"
            >
              <div className="w-12 h-12 rounded-xl bg-indigo-50 dark:bg-[#1c1c24] text-indigo-600 dark:text-indigo-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Laptop className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-zinc-900 dark:text-white text-base group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                Coding & CSE Students
              </h4>
              <p className="text-xs text-zinc-500 dark:text-slate-400 leading-relaxed">
                Prioritizes 16GB RAM, high-res displays for reading code, and 10+ hr battery longevity.
              </p>
              <span className="inline-flex items-center gap-1 text-xs font-bold text-indigo-600 dark:text-indigo-400">
                Explore picks <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>

            <div
              onClick={() => handlePersonaClick('smartphones', 'best-value')}
              className="group p-5 rounded-2xl bg-white dark:bg-[#121217] border border-zinc-200 dark:border-white/5 hover:border-indigo-500/50 dark:hover:border-indigo-500/40 shadow-xs hover:shadow-lg transition-all cursor-pointer space-y-3"
            >
              <div className="w-12 h-12 rounded-xl bg-emerald-50 dark:bg-[#1c1c24] text-emerald-600 dark:text-emerald-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Smartphone className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-zinc-900 dark:text-white text-base group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                Value Flagship Phones
              </h4>
              <p className="text-xs text-zinc-500 dark:text-slate-400 leading-relaxed">
                Under ₹25k to ₹40k with 120Hz AMOLED screens, Sony OIS sensors, and fast charging.
              </p>
              <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                Explore picks <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>

            <div
              onClick={() => handlePersonaClick('audio', 'best-quality')}
              className="group p-5 rounded-2xl bg-white dark:bg-[#121217] border border-zinc-200 dark:border-white/5 hover:border-indigo-500/50 dark:hover:border-indigo-500/40 shadow-xs hover:shadow-lg transition-all cursor-pointer space-y-3"
            >
              <div className="w-12 h-12 rounded-xl bg-violet-50 dark:bg-[#1c1c24] text-violet-600 dark:text-violet-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Headphones className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-zinc-900 dark:text-white text-base group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors">
                Quiet Study & ANC
              </h4>
              <p className="text-xs text-zinc-500 dark:text-slate-400 leading-relaxed">
                Industry-leading active noise cancellation for distraction-free deep work and study.
              </p>
              <span className="inline-flex items-center gap-1 text-xs font-bold text-violet-600 dark:text-violet-400">
                Explore picks <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>

            <div
              onClick={() => handlePersonaClick('lifestyle-gifts', 'gift')}
              className="group p-5 rounded-2xl bg-white dark:bg-[#121217] border border-zinc-200 dark:border-white/5 hover:border-indigo-500/50 dark:hover:border-indigo-500/40 shadow-xs hover:shadow-lg transition-all cursor-pointer space-y-3"
            >
              <div className="w-12 h-12 rounded-xl bg-rose-50 dark:bg-[#1c1c24] text-rose-600 dark:text-rose-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Gift className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-zinc-900 dark:text-white text-base group-hover:text-rose-600 dark:group-hover:text-rose-400 transition-colors">
                Gifts Under ₹2,000
              </h4>
              <p className="text-xs text-zinc-500 dark:text-slate-400 leading-relaxed">
                Thoughtful, highly-rated essentials and audio gear that make perfect memorable presents.
              </p>
              <span className="inline-flex items-center gap-1 text-xs font-bold text-rose-600 dark:text-rose-400">
                Explore picks <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>
        </section>

        {/* 5. Highest AI Score Recommendations */}
        <section id="ai-top-score-picks">
          <div className="flex items-center justify-between mb-6">
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-violet-100 dark:bg-violet-500/10 border dark:border-violet-500/20 text-violet-700 dark:text-violet-400 text-xs font-extrabold flex items-center gap-1">
                  <Zap className="w-3.5 h-3.5 text-violet-400" />
                  Top Rated Value
                </span>
                <h2 className="text-2xl font-black text-zinc-900 dark:text-white">
                  Editor's Choice AI Picks
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-zinc-500 dark:text-slate-400 mt-1">
                Products scoring 95+ in our multi-variable price-to-performance algorithm.
              </p>
            </div>

            <button
              onClick={() => {
                setActiveCategoryFilter('all');
                setPage('explore');
              }}
              className="text-xs sm:text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
            >
              View all <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <ProductGrid products={aiPicks} />
        </section>

        {/* 6. Today's High-Discount Deals */}
        <section id="deals-preview-section">
          <div className="flex items-center justify-between mb-6">
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-rose-100 dark:bg-rose-500/10 border dark:border-rose-500/20 text-rose-700 dark:text-rose-400 text-xs font-extrabold flex items-center gap-1">
                  <Flame className="w-3.5 h-3.5 text-rose-400" />
                  Limited Time Offers
                </span>
                <h2 className="text-2xl font-black text-zinc-900 dark:text-white">
                  Biggest Price Drops Today
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-zinc-500 dark:text-slate-400 mt-1">
                Save up to 40% on verified products with price drop alerts.
              </p>
            </div>

            <button
              onClick={() => setPage('deals')}
              className="text-xs sm:text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
            >
              Explore all deals <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <ProductGrid products={bestDeals} />
        </section>
      </div>
    </div>
  );
};
