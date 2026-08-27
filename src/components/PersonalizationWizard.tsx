import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import {
  X,
  Sparkles,
  Sliders,
  DollarSign,
  Layers,
  Heart,
  CheckCircle,
  ArrowRight,
  ArrowLeft,
  Check,
} from 'lucide-react';
import { ProductCategory, AIShoppingMode } from '../types';

export const PersonalizationWizard: React.FC = () => {
  const { isPrefWizardOpen, setIsPrefWizardOpen, user, updateUserPreferences, setShoppingMode } =
    useShop();

  const [step, setStep] = useState(1);
  const [targetCategory, setTargetCategory] = useState<ProductCategory>(
    user?.preferences?.targetCategory || 'laptops'
  );
  const [budgetMax, setBudgetMax] = useState<number>(user?.preferences?.budgetMax || 60000);
  const [preferredBrands, setPreferredBrands] = useState<string[]>(
    user?.preferences?.preferredBrands || ['Acer', 'Sony', 'OnePlus']
  );
  const [priorities, setPriorities] = useState<string[]>(
    user?.preferences?.priorities || ['Performance', 'Battery Life', 'Value for Money']
  );
  const [mode, setMode] = useState<AIShoppingMode>('best-value');

  if (!isPrefWizardOpen) return null;

  const categories: { id: ProductCategory; name: string }[] = [
    { id: 'laptops', name: 'Laptops & Workstations' },
    { id: 'smartphones', name: 'Smartphones & 5G' },
    { id: 'audio', name: 'Headphones & TWS' },
    { id: 'wearables', name: 'Smartwatches & Fitness' },
    { id: 'gaming', name: 'Gaming Gear & Consoles' },
    { id: 'fashion-footwear', name: 'Running & Footwear' },
    { id: 'lifestyle-gifts', name: 'Gifts & Essentials' },
  ];

  const brandOptions = [
    'Apple',
    'Samsung',
    'Sony',
    'Acer',
    'Lenovo',
    'OnePlus',
    'Nike',
    'Sennheiser',
    'Anker',
    'TP-Link',
  ];

  const priorityOptions = [
    'Performance & Speed',
    'Battery Longevity',
    'Display / Screen Quality',
    'Value for Money',
    'Build & Durability',
    'Noise Cancellation (ANC)',
    'Camera Quality',
    'Lightweight & Portability',
  ];

  const toggleBrand = (brand: string) => {
    setPreferredBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
    );
  };

  const togglePriority = (p: string) => {
    setPriorities((prev) =>
      prev.includes(p) ? prev.filter((item) => item !== p) : [...prev, p]
    );
  };

  const handleSave = async () => {
    await updateUserPreferences({
      targetCategory,
      budgetMax,
      preferredBrands,
      priorities,
    });
    setShoppingMode(mode);
    setIsPrefWizardOpen(false);
  };

  return (
    <div
      id="personalization-wizard-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-md animate-fade-in"
    >
      <div className="relative w-full max-w-xl bg-white dark:bg-[#121217] border border-zinc-200 dark:border-white/10 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-zinc-100 dark:border-white/5 pb-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-500 text-white flex items-center justify-center shadow-md">
              <Sliders className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-lg text-zinc-900 dark:text-white">
                Personalize AI Shopping Agent
              </h3>
              <p className="text-xs text-zinc-500 dark:text-slate-400">Step {step} of 4: Customizing your recommendations</p>
            </div>
          </div>
          <button
            onClick={() => setIsPrefWizardOpen(false)}
            className="p-2 text-zinc-400 hover:text-zinc-700 dark:hover:text-white rounded-xl hover:bg-zinc-100 dark:hover:bg-white/5"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step Indicator */}
        <div className="grid grid-cols-4 gap-2">
          {[1, 2, 3, 4].map((s) => (
            <div
              key={s}
              className={`h-1.5 rounded-full transition-all ${
                s <= step ? 'bg-indigo-600' : 'bg-zinc-200 dark:bg-[#1c1c24]'
              }`}
            />
          ))}
        </div>

        {/* Step 1: Category */}
        {step === 1 && (
          <div className="space-y-4">
            <div>
              <h4 className="font-bold text-zinc-900 dark:text-white text-base">
                What are you primarily shopping for?
              </h4>
              <p className="text-xs text-zinc-500 dark:text-slate-400">
                The AI will tailor comparison criteria and spec weighting to this category.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {categories.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setTargetCategory(c.id)}
                  className={`p-3 rounded-2xl text-left border transition-all text-xs font-semibold flex items-center justify-between ${
                    targetCategory === c.id
                      ? 'bg-indigo-50 dark:bg-indigo-500/10 border-indigo-500 text-indigo-600 dark:text-indigo-400'
                      : 'border-zinc-200 dark:border-white/5 bg-zinc-50/50 dark:bg-[#1c1c24] hover:border-zinc-300 dark:hover:border-white/10 text-zinc-700 dark:text-slate-300'
                  }`}
                >
                  <span>{c.name}</span>
                  {targetCategory === c.id && <Check className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 2: Budget */}
        {step === 2 && (
          <div className="space-y-5">
            <div>
              <h4 className="font-bold text-zinc-900 dark:text-white text-base">
                What is your target budget ceiling?
              </h4>
              <p className="text-xs text-zinc-500 dark:text-slate-400">
                Products above this amount will only be suggested if they provide massive value jumps.
              </p>
            </div>

            <div className="bg-zinc-50 dark:bg-[#1c1c24] p-5 rounded-2xl border border-zinc-200 dark:border-white/5 text-center space-y-4">
              <span className="text-3xl font-black text-indigo-600 dark:text-indigo-400">
                ₹{budgetMax.toLocaleString('en-IN')}
              </span>

              <input
                type="range"
                min="1000"
                max="150000"
                step="1000"
                value={budgetMax}
                onChange={(e) => setBudgetMax(Number(e.target.value))}
                className="w-full h-2 bg-zinc-200 dark:bg-[#252530] rounded-lg appearance-none cursor-pointer accent-indigo-600"
              />

              <div className="flex justify-between text-xs text-zinc-400 dark:text-slate-500 font-semibold">
                <span>₹1,000 (Gifts)</span>
                <span>₹60,000 (Mid-Range)</span>
                <span>₹1,50,000+ (Flagship)</span>
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Brands & Priorities */}
        {step === 3 && (
          <div className="space-y-4">
            <div>
              <h4 className="font-bold text-zinc-900 dark:text-white text-base">
                What features matter most to you?
              </h4>
              <p className="text-xs text-zinc-500 dark:text-slate-400">Select at least 2 top priorities.</p>
            </div>

            <div className="flex flex-wrap gap-2">
              {priorityOptions.map((p) => {
                const isSelected = priorities.includes(p);
                return (
                  <button
                    key={p}
                    onClick={() => togglePriority(p)}
                    className={`px-3 py-2 rounded-xl text-xs font-semibold border transition-all ${
                      isSelected
                        ? 'bg-indigo-600 border-indigo-600 text-white shadow-xs'
                        : 'border-zinc-200 dark:border-white/5 bg-zinc-50 dark:bg-[#1c1c24] text-zinc-600 dark:text-slate-300 hover:bg-zinc-100 dark:hover:bg-white/10'
                    }`}
                  >
                    {p}
                  </button>
                );
              })}
            </div>

            <div className="pt-2">
              <p className="text-xs font-bold text-zinc-600 dark:text-slate-400 mb-2">
                Preferred Brands (Optional):
              </p>
              <div className="flex flex-wrap gap-1.5">
                {brandOptions.map((b) => {
                  const isSelected = preferredBrands.includes(b);
                  return (
                    <button
                      key={b}
                      onClick={() => toggleBrand(b)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-medium border ${
                        isSelected
                          ? 'bg-indigo-50 dark:bg-indigo-500/10 border-indigo-400 text-indigo-600 dark:text-indigo-400'
                          : 'border-zinc-200 dark:border-white/5 bg-zinc-50 dark:bg-[#1c1c24] text-zinc-500 dark:text-slate-400'
                      }`}
                    >
                      {b}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Step 4: AI Persona Mode */}
        {step === 4 && (
          <div className="space-y-4">
            <div>
              <h4 className="font-bold text-zinc-900 dark:text-white text-base">
                Choose your AI Assistant Persona
              </h4>
              <p className="text-xs text-zinc-500 dark:text-slate-400">
                This dictates how the reasoning engine calculates product scores.
              </p>
            </div>

            <div className="space-y-2">
              {[
                { id: 'best-value', title: 'Value for Money Hunter', desc: 'Highest specs per rupee spent. Balances durability & price.' },
                { id: 'student', title: 'College / Student Mode', desc: 'Prioritizes coding, battery, portability, and student discounts.' },
                { id: 'budget', title: 'Strict Budget Finder', desc: 'Minimizes upfront cost while filtering out low-quality items.' },
                { id: 'best-quality', title: 'Top Quality & Flagship', desc: 'No compromises on display, build materials, or raw power.' },
              ].map((m) => (
                <button
                  key={m.id}
                  onClick={() => setMode(m.id as AIShoppingMode)}
                  className={`w-full p-3.5 rounded-2xl text-left border transition-all ${
                    mode === m.id
                      ? 'bg-indigo-50 dark:bg-indigo-500/10 border-indigo-500 text-indigo-900 dark:text-indigo-200'
                      : 'border-zinc-200 dark:border-white/5 bg-zinc-50 dark:bg-[#1c1c24] text-zinc-700 dark:text-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs">{m.title}</span>
                    {mode === m.id && <CheckCircle className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />}
                  </div>
                  <p className="text-[11px] text-zinc-500 dark:text-slate-400 mt-0.5">{m.desc}</p>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Footer Navigation */}
        <div className="flex items-center justify-between pt-4 border-t border-zinc-100 dark:border-white/5">
          {step > 1 ? (
            <button
              onClick={() => setStep(step - 1)}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-zinc-600 dark:text-slate-300 hover:bg-zinc-100 dark:hover:bg-white/5 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Previous</span>
            </button>
          ) : (
            <div />
          )}

          {step < 4 ? (
            <button
              onClick={() => setStep(step + 1)}
              className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-md transition-all"
            >
              <span>Continue</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={handleSave}
              className="flex items-center gap-1.5 px-6 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white text-xs font-bold shadow-lg shadow-indigo-500/25 transition-all"
            >
              <Sparkles className="w-4 h-4" />
              <span>Apply AI Preferences</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
