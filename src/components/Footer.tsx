import React from 'react';
import { useShop } from '../context/ShopContext';
import { Sparkles, ShieldCheck, Cpu, RefreshCw, Heart, MessageSquare } from 'lucide-react';

export const Footer: React.FC = () => {
  const { setPage, setActiveCategoryFilter, setIsChatDrawerOpen } = useShop();

  const handleCategoryClick = (catId: string) => {
    setActiveCategoryFilter(catId);
    setPage('explore');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      id="main-footer"
      className="bg-zinc-100 dark:bg-[#0e0e11] border-t border-zinc-200 dark:border-white/5 text-zinc-600 dark:text-slate-400 text-sm transition-colors mt-16"
    >
      {/* Trust & AI Pillars */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 border-b border-zinc-200 dark:border-white/5">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="flex items-start space-x-3.5">
            <div className="w-10 h-10 rounded-xl bg-indigo-100 dark:bg-[#1c1c24] text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0">
              <Cpu className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-semibold text-zinc-900 dark:text-white text-sm">Gemini AI Intelligence</h4>
              <p className="text-xs text-zinc-500 dark:text-slate-400 mt-0.5">Deep reasoning on specs, real use cases, and price-to-performance.</p>
            </div>
          </div>

          <div className="flex items-start space-x-3.5">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-[#1c1c24] text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-semibold text-zinc-900 dark:text-white text-sm">Unbiased Explanations</h4>
              <p className="text-xs text-zinc-500 dark:text-slate-400 mt-0.5">Transparent pros, cons, and honest 'Who should avoid' advice.</p>
            </div>
          </div>

          <div className="flex items-start space-x-3.5">
            <div className="w-10 h-10 rounded-xl bg-violet-100 dark:bg-[#1c1c24] text-violet-600 dark:text-violet-400 flex items-center justify-center shrink-0">
              <RefreshCw className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-semibold text-zinc-900 dark:text-white text-sm">Smart Multi-Comparison</h4>
              <p className="text-xs text-zinc-500 dark:text-slate-400 mt-0.5">Side-by-side matrices with AI winner declarations across 15+ specs.</p>
            </div>
          </div>

          <div className="flex items-start space-x-3.5">
            <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-[#1c1c24] text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
              <MessageSquare className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-semibold text-zinc-900 dark:text-white text-sm">Natural Voice & Chat</h4>
              <p className="text-xs text-zinc-500 dark:text-slate-400 mt-0.5">Speak or type naturally; no complicated filters required.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
          <div className="md:col-span-2 space-y-3.5">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-bold">
                <Sparkles className="w-4 h-4" />
              </div>
              <span className="font-bold text-base text-zinc-900 dark:text-white">ShopMate AI</span>
            </div>
            <p className="text-xs leading-relaxed text-zinc-500 dark:text-slate-400 max-w-sm">
              Your next-generation personal shopping companion. Powered by Gemini, ShopMate AI understands your budget, intended use case, and specifications to recommend the right products.
            </p>
            <div className="pt-2">
              <button
                onClick={() => setIsChatDrawerOpen(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-50 dark:bg-indigo-500/10 border dark:border-indigo-500/20 text-indigo-600 dark:text-indigo-400 text-xs font-semibold hover:bg-indigo-100 dark:hover:bg-indigo-500/20 transition-colors"
              >
                <Sparkles className="w-3.5 h-3.5" />
                Launch Conversational Assistant
              </button>
            </div>
          </div>

          <div>
            <h5 className="font-semibold text-xs text-zinc-900 dark:text-white uppercase tracking-wider mb-3">
              Explore Categories
            </h5>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => handleCategoryClick('laptops')} className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  Laptops & Computing
                </button>
              </li>
              <li>
                <button onClick={() => handleCategoryClick('smartphones')} className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  Smartphones & Tablets
                </button>
              </li>
              <li>
                <button onClick={() => handleCategoryClick('audio')} className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  Audio & Headphones
                </button>
              </li>
              <li>
                <button onClick={() => handleCategoryClick('wearables')} className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  Smartwatches & Fitness
                </button>
              </li>
              <li>
                <button onClick={() => handleCategoryClick('gaming')} className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  Gaming Consoles
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h5 className="font-semibold text-xs text-zinc-900 dark:text-white uppercase tracking-wider mb-3">
              AI Shopping Modes
            </h5>
            <ul className="space-y-2 text-xs">
              <li><button onClick={() => { setPage('explore'); }} className="hover:text-indigo-600 dark:hover:text-indigo-400">Best Value Mode</button></li>
              <li><button onClick={() => { setPage('explore'); }} className="hover:text-indigo-600 dark:hover:text-indigo-400">Student Budget Mode</button></li>
              <li><button onClick={() => { setPage('explore'); }} className="hover:text-indigo-600 dark:hover:text-indigo-400">Gift Finder Mode</button></li>
              <li><button onClick={() => { setPage('explore'); }} className="hover:text-indigo-600 dark:hover:text-indigo-400">Top Quality Mode</button></li>
              <li><button onClick={() => { setPage('compare'); }} className="hover:text-indigo-600 dark:hover:text-indigo-400">Multi-Product Compare</button></li>
            </ul>
          </div>

          <div>
            <h5 className="font-semibold text-xs text-zinc-900 dark:text-white uppercase tracking-wider mb-3">
              Price Transparency
            </h5>
            <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/20 border border-amber-200/60 dark:border-amber-500/20 text-[11px] leading-relaxed text-amber-800 dark:text-amber-300">
              <span className="font-semibold block mb-0.5">Verified Demo Catalog</span>
              All prices, discounts, and histories are simulated for interactive demonstration. No live payment gateways are active.
            </div>
          </div>
        </div>

        <div className="pt-8 mt-8 border-t border-zinc-200 dark:border-white/5 flex flex-col sm:flex-row items-center justify-between text-xs text-zinc-500 dark:text-slate-500">
          <p>© 2026 ShopMate AI. All rights reserved.</p>
          <p className="flex items-center gap-1 mt-2 sm:mt-0">
            Engineered with <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 inline" /> & Google Gemini API
          </p>
        </div>
      </div>
    </footer>
  );
};
