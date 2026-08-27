import React, { useState, useRef, useEffect } from 'react';
import { useShop } from '../context/ShopContext';
import {
  X,
  Sparkles,
  Send,
  Mic,
  Trash2,
  ShoppingCart,
  Scale,
  ArrowUpRight,
  Zap,
  CheckCircle2,
  AlertTriangle,
  Bot,
  User,
  SlidersHorizontal,
} from 'lucide-react';
import { AIShoppingMode } from '../types';

export const AIChatDrawer: React.FC = () => {
  const {
    isChatDrawerOpen,
    setIsChatDrawerOpen,
    chatMessages,
    isAiTyping,
    sendChatMessage,
    clearChat,
    viewProduct,
    addToCart,
    addToCompare,
    shoppingMode,
    setShoppingMode,
    setIsVoiceModalOpen,
    setIsPrefWizardOpen,
  } = useShop();

  const [inputVal, setInputVal] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isChatDrawerOpen) {
      scrollToBottom();
    }
  }, [chatMessages, isAiTyping, isChatDrawerOpen]);

  if (!isChatDrawerOpen) return null;

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputVal.trim() && !isAiTyping) {
      sendChatMessage(inputVal);
      setInputVal('');
    }
  };

  const quickPrompts = [
    'I need a laptop for coding under ₹60,000',
    'Find me the best phone under ₹25,000',
    'Suggest running shoes for daily use',
    'Find the cheapest good-quality option',
    'I need a gift for my friend under ₹2,000',
  ];

  const modes: { id: AIShoppingMode; label: string }[] = [
    { id: 'best-value', label: 'Best Value' },
    { id: 'budget', label: 'Budget' },
    { id: 'best-quality', label: 'Top Quality' },
    { id: 'student', label: 'Student' },
    { id: 'gift', label: 'Gift' },
  ];

  return (
    <div
      id="ai-chat-drawer-container"
      className="fixed inset-0 z-50 flex justify-end bg-zinc-950/75 backdrop-blur-xs transition-opacity"
    >
      <div
        id="ai-chat-drawer"
        className="w-full max-w-xl bg-white dark:bg-[#0e0e11] h-full flex flex-col shadow-2xl border-l border-zinc-200 dark:border-white/5 animate-slide-left overflow-hidden"
      >
        {/* Header */}
        <div className="p-4 border-b border-zinc-200 dark:border-white/5 bg-zinc-50 dark:bg-[#121217] flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-500 text-white flex items-center justify-center shadow-md shadow-indigo-500/25">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-1.5 font-bold text-zinc-900 dark:text-white text-base">
                <span>ShopMate AI Assistant</span>
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              </div>
              <p className="text-xs text-zinc-500 dark:text-slate-400">
                Live reasoning with Gemini AI
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-1">
            <button
              onClick={clearChat}
              className="p-2 text-zinc-400 hover:text-zinc-700 dark:hover:text-white rounded-lg hover:bg-zinc-200/60 dark:hover:bg-white/5 transition-colors"
              title="Clear chat history"
            >
              <Trash2 className="w-4 h-4" />
            </button>
            <button
              onClick={() => setIsChatDrawerOpen(false)}
              className="p-2 text-zinc-400 hover:text-zinc-700 dark:hover:text-white rounded-lg hover:bg-zinc-200/60 dark:hover:bg-white/5 transition-colors"
              title="Close chat"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* AI Shopping Mode Switcher Bar inside Drawer */}
        <div className="px-4 py-2 bg-zinc-100 dark:bg-[#09090b] border-b border-zinc-200 dark:border-white/5 flex items-center justify-between text-xs">
          <div className="flex items-center gap-1 overflow-x-auto no-scrollbar py-0.5">
            <span className="text-zinc-500 dark:text-slate-400 font-medium shrink-0 mr-1">Focus:</span>
            {modes.map((m) => (
              <button
                key={m.id}
                onClick={() => setShoppingMode(m.id)}
                className={`px-2.5 py-1 rounded-full text-xs font-semibold shrink-0 transition-colors ${
                  shoppingMode === m.id
                    ? 'bg-indigo-600 text-white'
                    : 'bg-white dark:bg-[#1c1c24] border dark:border-white/5 text-zinc-600 dark:text-slate-300 hover:bg-zinc-200 dark:hover:bg-white/10'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
          <button
            onClick={() => setIsPrefWizardOpen(true)}
            className="text-indigo-600 dark:text-indigo-400 hover:underline font-semibold shrink-0 ml-2"
            title="Configure profile"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 inline" />
          </button>
        </div>

        {/* Messages Body */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 dark:bg-[#0e0e11]">
          {chatMessages.map((msg) => (
            <div
              key={msg.id}
              className={`flex gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {msg.sender === 'assistant' && (
                <div className="w-8 h-8 rounded-lg bg-indigo-100 dark:bg-indigo-500/10 border dark:border-indigo-500/20 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0 mt-1">
                  <Bot className="w-4 h-4" />
                </div>
              )}

              <div
                className={`max-w-[88%] space-y-3 ${
                  msg.sender === 'user'
                    ? 'bg-indigo-600 text-white p-3.5 rounded-2xl rounded-tr-xs shadow-md'
                    : 'bg-zinc-100 dark:bg-[#18181f] text-zinc-900 dark:text-slate-100 p-4 rounded-2xl rounded-tl-xs border border-zinc-200/60 dark:border-white/5'
                }`}
              >
                {/* Main Text Content */}
                <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.text}</p>

                {/* Embedded Structured Recommendations if present */}
                {msg.recommendedProducts && msg.recommendedProducts.length > 0 && (
                  <div className="space-y-3 pt-2">
                    <p className="text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300 flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5" />
                      Top Recommended Matches:
                    </p>

                    {msg.recommendedProducts.map((prod) => {
                      const recDetail = msg.structuredRecommendations?.find(
                        (r) => r.productId === prod.id
                      );

                      return (
                        <div
                          key={prod.id}
                          className="bg-white dark:bg-[#121217] rounded-xl p-3.5 border border-zinc-200 dark:border-white/5 shadow-xs space-y-2.5 text-zinc-900 dark:text-zinc-100"
                        >
                          <div className="flex gap-3">
                            <img
                              src={prod.imageUrl}
                              alt={prod.name}
                              className="w-16 h-16 rounded-lg object-cover bg-zinc-100 dark:bg-[#1c1c24] shrink-0"
                            />
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between">
                                <span className="text-[10px] font-bold uppercase text-indigo-600 dark:text-indigo-400">
                                  {prod.brand}
                                </span>
                                <span className="text-xs font-bold px-1.5 py-0.2 bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 rounded-md">
                                  {prod.aiRecommendationScore}% Match
                                </span>
                              </div>
                              <h4 className="font-bold text-xs truncate mt-0.5">{prod.name}</h4>
                              <div className="flex items-baseline gap-1.5 mt-1">
                                <span className="text-sm font-extrabold text-zinc-900 dark:text-white">
                                  ₹{prod.price.toLocaleString('en-IN')}
                                </span>
                                {prod.originalPrice > prod.price && (
                                  <span className="text-[11px] text-zinc-400 dark:text-slate-500 line-through">
                                    ₹{prod.originalPrice.toLocaleString('en-IN')}
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>

                          {/* Why Selected Reason */}
                          {recDetail?.reason && (
                            <div className="text-xs bg-indigo-50/70 dark:bg-indigo-500/10 border dark:border-indigo-500/20 p-2 rounded-lg text-indigo-950 dark:text-indigo-200 leading-snug">
                              <span className="font-semibold text-indigo-700 dark:text-indigo-300">Why it fits: </span>
                              {recDetail.reason}
                            </div>
                          )}

                          {/* Pros & Cons summary */}
                          {recDetail?.pros && recDetail.pros.length > 0 && (
                            <div className="grid grid-cols-2 gap-2 text-[11px]">
                              <div className="space-y-1">
                                <span className="font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                                  <CheckCircle2 className="w-3 h-3" /> Pros:
                                </span>
                                {recDetail.pros.slice(0, 2).map((pro, i) => (
                                  <p key={i} className="text-zinc-600 dark:text-slate-400 line-clamp-1">
                                    • {pro}
                                  </p>
                                ))}
                              </div>
                              <div className="space-y-1">
                                <span className="font-semibold text-amber-600 dark:text-amber-400 flex items-center gap-1">
                                  <AlertTriangle className="w-3 h-3" /> Note:
                                </span>
                                {recDetail.cons?.slice(0, 1).map((con, i) => (
                                  <p key={i} className="text-zinc-600 dark:text-slate-400 line-clamp-1">
                                    • {con}
                                  </p>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Action Buttons */}
                          <div className="flex items-center gap-2 pt-1 border-t border-zinc-100 dark:border-white/5">
                            <button
                              onClick={() => {
                                viewProduct(prod.id);
                                setIsChatDrawerOpen(false);
                              }}
                              className="flex-1 py-1.5 px-2 rounded-lg bg-zinc-100 dark:bg-[#1c1c24] hover:bg-zinc-200 dark:hover:bg-white/10 text-zinc-800 dark:text-slate-200 text-xs font-semibold flex items-center justify-center gap-1 transition-colors"
                            >
                              <span>View Product</span>
                              <ArrowUpRight className="w-3 h-3" />
                            </button>
                            <button
                              onClick={() => addToCompare(prod.id)}
                              className="p-1.5 rounded-lg border border-zinc-200 dark:border-white/10 text-zinc-600 dark:text-slate-300 hover:bg-zinc-100 dark:hover:bg-white/5 transition-colors"
                              title="Add to comparison"
                            >
                              <Scale className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => addToCart(prod.id, 1)}
                              className="py-1.5 px-3 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold flex items-center gap-1 shadow-xs transition-colors"
                            >
                              <ShoppingCart className="w-3 h-3" />
                              <span>Add</span>
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                <span className="block text-[10px] text-zinc-400 dark:text-slate-500 text-right mt-1">
                  {msg.timestamp}
                </span>
              </div>

              {msg.sender === 'user' && (
                <div className="w-8 h-8 rounded-lg bg-indigo-600 text-white flex items-center justify-center shrink-0 mt-1">
                  <User className="w-4 h-4" />
                </div>
              )}
            </div>
          ))}

          {/* AI Typing indicator */}
          {isAiTyping && (
            <div className="flex gap-3 justify-start">
              <div className="w-8 h-8 rounded-lg bg-indigo-100 dark:bg-indigo-500/10 border dark:border-indigo-500/20 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0 mt-1">
                <Bot className="w-4 h-4" />
              </div>
              <div className="bg-zinc-100 dark:bg-[#18181f] border dark:border-white/5 p-3.5 rounded-2xl rounded-tl-xs flex items-center space-x-2.5">
                <Sparkles className="w-4 h-4 text-indigo-600 dark:text-indigo-400 animate-spin" />
                <span className="text-xs text-zinc-600 dark:text-slate-300 font-medium">
                  ShopMate AI is thinking...
                </span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Quick Suggestion Chips */}
        <div className="px-4 py-2 bg-zinc-50 dark:bg-[#121217] border-t border-zinc-200 dark:border-white/5 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          <span className="text-[11px] font-semibold text-zinc-400 dark:text-slate-500 shrink-0">Try:</span>
          {quickPrompts.map((qp, idx) => (
            <button
              key={idx}
              onClick={() => {
                sendChatMessage(qp);
              }}
              className="px-2.5 py-1 rounded-full bg-white dark:bg-[#1c1c24] border border-zinc-200 dark:border-white/10 text-zinc-700 dark:text-slate-300 text-xs font-medium shrink-0 hover:border-indigo-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors truncate max-w-[200px]"
            >
              {qp}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <form
          onSubmit={handleSend}
          className="p-3 border-t border-zinc-200 dark:border-white/5 bg-white dark:bg-[#121217] flex items-center gap-2"
        >
          <button
            type="button"
            onClick={() => setIsVoiceModalOpen(true)}
            className="p-2.5 rounded-xl text-zinc-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400 hover:bg-zinc-100 dark:hover:bg-white/5 transition-colors"
            title="Voice input"
          >
            <Mic className="w-5 h-5" />
          </button>

          <input
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            placeholder="Ask anything: 'Compare these laptops', 'Best phone under ₹25k'..."
            className="flex-1 bg-zinc-100 dark:bg-[#1c1c24] border border-transparent dark:border-white/10 rounded-xl px-4 py-2.5 text-sm text-zinc-900 dark:text-white placeholder-zinc-400 dark:placeholder-slate-500 focus:outline-hidden focus:ring-2 focus:ring-indigo-500"
          />

          <button
            type="submit"
            disabled={!inputVal.trim() || isAiTyping}
            className="p-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white transition-all shadow-xs"
          >
            <Send className="w-5 h-5" />
          </button>
        </form>
      </div>
    </div>
  );
};
