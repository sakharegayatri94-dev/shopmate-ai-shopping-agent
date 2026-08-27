import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import {
  Sparkles,
  Search,
  Mic,
  ArrowRight,
  Laptop,
  Smartphone,
  Headphones,
  Watch,
  Gamepad2,
  Gift,
  Footprints,
  Home as HomeIcon,
  Zap,
} from 'lucide-react';

export const HeroSection: React.FC = () => {
  const { runSmartSearch, setIsVoiceModalOpen, setActiveCategoryFilter, setPage } = useShop();
  const [inputVal, setInputVal] = useState('');

  const examplePrompts = [
    'Find me a coding laptop under ₹60,000',
    'Best phone under ₹25,000 with AMOLED',
    'Headphones under ₹5,000 for studying',
    'Running shoes for daily road use',
    'Gift for my friend under ₹2,000',
    'Find the cheapest good-quality option',
  ];

  const categories = [
    { id: 'laptops', name: 'Laptops', icon: <Laptop className="w-5 h-5" />, tag: 'Coding & Work' },
    { id: 'smartphones', name: 'Phones', icon: <Smartphone className="w-5 h-5" />, tag: '5G & Camera' },
    { id: 'audio', name: 'Headphones', icon: <Headphones className="w-5 h-5" />, tag: 'ANC & Study' },
    { id: 'wearables', name: 'Smartwatches', icon: <Watch className="w-5 h-5" />, tag: 'GPS & Health' },
    { id: 'gaming', name: 'Gaming', icon: <Gamepad2 className="w-5 h-5" />, tag: 'Consoles & FPS' },
    { id: 'fashion-footwear', name: 'Footwear', icon: <Footprints className="w-5 h-5" />, tag: 'Running' },
    { id: 'lifestyle-gifts', name: 'Gifts', icon: <Gift className="w-5 h-5" />, tag: 'Under ₹2,000' },
    { id: 'home-tech', name: 'Smart Home', icon: <HomeIcon className="w-5 h-5" />, tag: 'Automation' },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputVal.trim()) {
      runSmartSearch(inputVal);
    }
  };

  const handleCategorySelect = (catId: string) => {
    setActiveCategoryFilter(catId);
    setPage('explore');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div id="hero-section" className="relative overflow-hidden pt-10 pb-16 lg:pt-16 lg:pb-24">
      {/* Background Subtle Gradient Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-indigo-500/10 dark:bg-indigo-500/15 blur-[120px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
        {/* Eyebrow badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold shadow-xs mb-6 animate-fade-in">
          <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
          <span>Powered by Google Gemini AI Engine</span>
        </div>

        {/* Large Heading */}
        <h1
          id="hero-title"
          className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-zinc-900 dark:text-white leading-[1.12]"
        >
          Your AI Shopping Assistant
        </h1>

        {/* Subtitle */}
        <p
          id="hero-subtitle"
          className="mt-4 text-base sm:text-lg text-zinc-600 dark:text-slate-300 max-w-2xl mx-auto font-normal leading-relaxed"
        >
          Tell me what you need. I'll find the best products for you.
        </p>

        {/* Large AI Search Box */}
        <form
          id="hero-search-form"
          onSubmit={handleSubmit}
          className="mt-8 relative max-w-3xl mx-auto shadow-2xl shadow-indigo-950/40 rounded-2xl p-1.5 bg-white dark:bg-[#121217] border border-zinc-200 dark:border-white/10 transition-all focus-within:ring-2 focus-within:ring-indigo-500/40 focus-within:border-indigo-500"
        >
          <div className="flex items-center gap-2 px-3 py-1">
            <Search className="w-5 h-5 text-zinc-400 dark:text-slate-500 shrink-0" />
            <input
              id="hero-search-input"
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder="e.g. I need a laptop for coding under ₹60,000 with 16GB RAM..."
              className="w-full bg-transparent border-0 text-zinc-900 dark:text-white placeholder-zinc-400 dark:placeholder-slate-500 text-sm sm:text-base focus:outline-hidden py-3 font-normal"
            />
            {/* Voice Input Button */}
            <button
              id="hero-voice-btn"
              type="button"
              onClick={() => setIsVoiceModalOpen(true)}
              className="p-2.5 rounded-xl text-zinc-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400 hover:bg-zinc-100 dark:hover:bg-white/5 transition-all shrink-0"
              title="Voice Search"
              aria-label="Voice Search"
            >
              <Mic className="w-5 h-5" />
            </button>
            {/* Search Submit Button */}
            <button
              id="hero-search-submit"
              type="submit"
              className="flex items-center gap-1.5 px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm transition-all shadow-md shadow-indigo-600/20 active:scale-95 shrink-0"
            >
              <Sparkles className="w-4 h-4" />
              <span>Search</span>
            </button>
          </div>
        </form>

        {/* Example Prompt Chips */}
        <div id="hero-example-prompts" className="mt-5 text-left max-w-3xl mx-auto">
          <p className="text-xs font-semibold text-zinc-500 dark:text-slate-400 mb-2 flex items-center gap-1">
            <Zap className="w-3 h-3 text-amber-500" />
            Try clicking any request:
          </p>
          <div className="flex flex-wrap gap-2">
            {examplePrompts.map((prompt, idx) => (
              <button
                key={idx}
                id={`example-prompt-${idx}`}
                onClick={() => {
                  setInputVal(prompt);
                  runSmartSearch(prompt);
                }}
                className="px-3 py-1.5 rounded-full bg-zinc-100 dark:bg-white/5 hover:bg-indigo-50 dark:hover:bg-indigo-500/10 border border-zinc-200/60 dark:border-white/10 text-zinc-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-300 text-xs font-medium transition-all text-left"
              >
                "{prompt}"
              </button>
            ))}
          </div>
        </div>

        {/* Quick Category Discovery Pills */}
        <div className="mt-12 pt-8 border-t border-zinc-200/80 dark:border-white/5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xs font-bold text-zinc-500 dark:text-slate-400 uppercase tracking-wider">
              Browse Popular Categories
            </h3>
            <button
              onClick={() => {
                setActiveCategoryFilter('all');
                setPage('explore');
              }}
              className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
            >
              View Full Catalog <ArrowRight className="w-3 h-3" />
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
            {categories.map((c) => (
              <button
                key={c.id}
                id={`cat-card-${c.id}`}
                onClick={() => handleCategorySelect(c.id)}
                className="group flex flex-col items-center justify-center p-3.5 rounded-2xl bg-white dark:bg-[#121217] border border-zinc-200/80 dark:border-white/5 hover:border-indigo-500/50 dark:hover:border-indigo-500/40 shadow-xs hover:shadow-md transition-all text-center"
              >
                <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-[#1c1c24] text-indigo-600 dark:text-indigo-400 flex items-center justify-center group-hover:scale-110 group-hover:bg-indigo-600 group-hover:text-white transition-all mb-2">
                  {c.icon}
                </div>
                <span className="text-xs font-semibold text-zinc-900 dark:text-slate-200 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                  {c.name}
                </span>
                <span className="text-[10px] text-zinc-400 dark:text-slate-500 mt-0.5 truncate w-full">
                  {c.tag}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
