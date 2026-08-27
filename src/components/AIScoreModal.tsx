import React from 'react';
import { Product, DynamicAIScore } from '../types';
import {
  Sparkles,
  X,
  CheckCircle2,
  TrendingUp,
  Cpu,
  Wallet,
  Star,
  Zap,
} from 'lucide-react';

interface AIScoreModalProps {
  product: Product;
  dynamicScore: DynamicAIScore;
  isOpen: boolean;
  onClose: () => void;
}

export const AIScoreModal: React.FC<AIScoreModalProps> = ({
  product,
  dynamicScore,
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  const { score, label, explanation, matchReasons, breakdown } = dynamicScore;

  // Score gradient & color styling
  const getScoreColor = (val: number) => {
    if (val >= 94) return 'from-emerald-500 to-teal-400 text-emerald-400';
    if (val >= 86) return 'from-indigo-500 to-violet-400 text-indigo-400';
    if (val >= 75) return 'from-blue-500 to-indigo-400 text-blue-400';
    return 'from-amber-500 to-orange-400 text-amber-400';
  };

  return (
    <div
      id={`ai-score-modal-${product.id}`}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-md animate-fade-in"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-xl bg-white dark:bg-[#121217] border border-zinc-200 dark:border-white/10 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto no-scrollbar"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-zinc-100 dark:border-white/5 pb-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-indigo-600 to-violet-500 text-white flex items-center justify-center shadow-lg shadow-indigo-600/20">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-lg text-zinc-900 dark:text-white flex items-center gap-2">
                AI Recommendation Score
              </h3>
              <p className="text-xs text-zinc-500 dark:text-slate-400">
                Contextual matching calculated by Gemini Reasoning Engine
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-zinc-400 hover:text-zinc-700 dark:hover:text-white rounded-xl hover:bg-zinc-100 dark:hover:bg-white/5 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Big Score Header Pill */}
        <div className="p-5 rounded-2xl bg-gradient-to-br from-indigo-50/80 via-white to-violet-50/50 dark:from-[#181822] dark:via-[#13131a] dark:to-[#1a1728] border border-indigo-100 dark:border-indigo-500/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">
              {product.brand} • {product.category}
            </span>
            <h4 className="text-base font-bold text-zinc-900 dark:text-white leading-tight">
              {product.name}
            </h4>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 text-xs font-bold border border-emerald-200/60 dark:border-emerald-500/20 mt-1">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>{label}</span>
            </div>
          </div>

          <div className="text-right sm:text-center shrink-0 self-end sm:self-auto">
            <div className="inline-flex flex-col items-center justify-center p-3 sm:p-4 rounded-2xl bg-white dark:bg-[#0c0c10] border border-zinc-200 dark:border-white/10 shadow-inner">
              <span className="text-3xl sm:text-4xl font-black bg-gradient-to-r from-indigo-600 to-violet-500 dark:from-indigo-400 dark:to-violet-400 bg-clip-text text-transparent font-mono">
                {score}%
              </span>
              <span className="text-[10px] uppercase font-bold text-zinc-400 dark:text-slate-500 tracking-wider">
                Overall Match
              </span>
            </div>
          </div>
        </div>

        {/* AI Explanation Text */}
        <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-[#18181f] border border-zinc-200/80 dark:border-white/5 space-y-1.5">
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 flex items-center gap-1.5">
            <Zap className="w-3.5 h-3.5" />
            AI Decision Rationale
          </span>
          <p className="text-xs sm:text-sm text-zinc-700 dark:text-slate-300 leading-relaxed font-medium">
            {explanation}
          </p>
        </div>

        {/* Matching Criteria Breakdown Bars */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-slate-400">
            Score Breakdown by Criteria
          </h4>

          <div className="space-y-3">
            {/* 1. Query & Context Relevance */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-zinc-700 dark:text-slate-300 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
                  Search & Context Relevance
                </span>
                <span className="text-indigo-600 dark:text-indigo-400 font-mono">
                  {breakdown.queryRelevance} / 30 pts
                </span>
              </div>
              <div className="h-2 w-full bg-zinc-100 dark:bg-[#1c1c24] rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-indigo-600 to-indigo-400 rounded-full transition-all duration-500"
                  style={{ width: `${(breakdown.queryRelevance / 30) * 100}%` }}
                />
              </div>
            </div>

            {/* 2. Hardware Specification Match */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-zinc-700 dark:text-slate-300 flex items-center gap-1.5">
                  <Cpu className="w-3.5 h-3.5 text-violet-500" />
                  Hardware Spec Alignment (RAM/CPU/Display)
                </span>
                <span className="text-violet-600 dark:text-violet-400 font-mono">
                  {breakdown.specMatch} / 25 pts
                </span>
              </div>
              <div className="h-2 w-full bg-zinc-100 dark:bg-[#1c1c24] rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-violet-600 to-purple-400 rounded-full transition-all duration-500"
                  style={{ width: `${(breakdown.specMatch / 25) * 100}%` }}
                />
              </div>
            </div>

            {/* 3. Budget & Price Efficiency */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-zinc-700 dark:text-slate-300 flex items-center gap-1.5">
                  <Wallet className="w-3.5 h-3.5 text-emerald-500" />
                  Price Headroom & Value-per-Rupee
                </span>
                <span className="text-emerald-600 dark:text-emerald-400 font-mono">
                  {breakdown.budgetFit} / 20 pts
                </span>
              </div>
              <div className="h-2 w-full bg-zinc-100 dark:bg-[#1c1c24] rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-emerald-600 to-teal-400 rounded-full transition-all duration-500"
                  style={{ width: `${(breakdown.budgetFit / 20) * 100}%` }}
                />
              </div>
            </div>

            {/* 4. Shopping Mode Synergy */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-zinc-700 dark:text-slate-300 flex items-center gap-1.5">
                  <TrendingUp className="w-3.5 h-3.5 text-blue-500" />
                  Persona & Mode Synergy
                </span>
                <span className="text-blue-600 dark:text-blue-400 font-mono">
                  {breakdown.modeSynergy} / 15 pts
                </span>
              </div>
              <div className="h-2 w-full bg-zinc-100 dark:bg-[#1c1c24] rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-blue-600 to-cyan-400 rounded-full transition-all duration-500"
                  style={{ width: `${(breakdown.modeSynergy / 15) * 100}%` }}
                />
              </div>
            </div>

            {/* 5. Customer Sentiment */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-zinc-700 dark:text-slate-300 flex items-center gap-1.5">
                  <Star className="w-3.5 h-3.5 text-amber-500" />
                  Customer Ratings & Verified Sentiment
                </span>
                <span className="text-amber-600 dark:text-amber-400 font-mono">
                  {breakdown.customerSentiment} / 10 pts
                </span>
              </div>
              <div className="h-2 w-full bg-zinc-100 dark:bg-[#1c1c24] rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-amber-500 to-yellow-400 rounded-full transition-all duration-500"
                  style={{ width: `${(breakdown.customerSentiment / 10) * 100}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Key Positive Factors */}
        {matchReasons.length > 0 && (
          <div className="space-y-2 pt-2 border-t border-zinc-100 dark:border-white/5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-slate-400">
              Key Match Signals
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {matchReasons.map((reason, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-2 p-2.5 rounded-xl bg-zinc-50 dark:bg-[#18181f] border border-zinc-200/60 dark:border-white/5 text-xs text-zinc-800 dark:text-slate-200 font-medium"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                  <span className="truncate">{reason}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="pt-2">
          <button
            onClick={onClose}
            className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-md shadow-indigo-600/20 transition-all"
          >
            Got it, continue shopping
          </button>
        </div>
      </div>
    </div>
  );
};
