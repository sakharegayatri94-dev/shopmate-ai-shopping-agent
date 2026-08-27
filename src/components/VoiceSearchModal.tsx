import React, { useState, useEffect } from 'react';
import { useShop } from '../context/ShopContext';
import { Mic, MicOff, X, Sparkles, Volume2, ArrowRight } from 'lucide-react';

export const VoiceSearchModal: React.FC = () => {
  const { isVoiceModalOpen, setIsVoiceModalOpen, runSmartSearch, sendChatMessage, isChatDrawerOpen } =
    useShop();

  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [speechSupported, setSpeechSupported] = useState(true);

  const sampleVoiceQueries = [
    'I need a laptop for coding under ₹60,000',
    'Find me the best phone under ₹25,000',
    'Compare these two phones',
    'I need running shoes for daily use',
    'Find the cheapest good-quality option',
    'Suggest a laptop for a CSE student',
    'I need a gift for my friend under ₹2,000',
  ];

  useEffect(() => {
    if (!isVoiceModalOpen) {
      setIsListening(false);
      setTranscript('');
      return;
    }

    const SpeechRec = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRec) {
      setSpeechSupported(false);
      return;
    }

    try {
      const recognition = new SpeechRec();
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.lang = 'en-IN';

      recognition.onstart = () => {
        setIsListening(true);
      };

      recognition.onresult = (event: any) => {
        const current = event.resultIndex;
        const text = event.results[current][0].transcript;
        setTranscript(text);
      };

      recognition.onerror = (event: any) => {
        console.warn('Speech recognition error:', event.error);
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognition.start();

      return () => {
        try {
          recognition.stop();
        } catch (e) {}
      };
    } catch (e) {
      setSpeechSupported(false);
      setIsListening(false);
    }
  }, [isVoiceModalOpen]);

  if (!isVoiceModalOpen) return null;

  const handleExecuteQuery = (textToRun: string) => {
    setIsVoiceModalOpen(false);
    if (isChatDrawerOpen) {
      sendChatMessage(textToRun);
    } else {
      runSmartSearch(textToRun);
    }
  };

  return (
    <div
      id="voice-search-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-md animate-fade-in"
    >
      <div className="relative w-full max-w-lg bg-white dark:bg-[#121217] border border-zinc-200 dark:border-white/10 rounded-3xl p-6 sm:p-8 shadow-2xl text-center space-y-6">
        {/* Close Button */}
        <button
          onClick={() => setIsVoiceModalOpen(false)}
          className="absolute top-4 right-4 p-2 text-zinc-400 hover:text-zinc-700 dark:hover:text-white rounded-xl hover:bg-zinc-100 dark:hover:bg-white/5 transition-colors"
          title="Close voice search"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-500/10 border dark:border-indigo-500/20 text-indigo-600 dark:text-indigo-400 text-xs font-bold mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            Voice Shopping Assistant
          </div>
          <h3 className="text-2xl font-black text-zinc-900 dark:text-white">
            {isListening ? 'Listening to you...' : 'Speak Your Request'}
          </h3>
          <p className="text-xs text-zinc-500 dark:text-slate-400 mt-1">
            Say your budget, category, or preferred specs in natural language.
          </p>
        </div>

        {/* Animated Mic Waveform */}
        <div className="relative flex items-center justify-center py-6">
          {/* Animated pulse rings */}
          {isListening && (
            <>
              <div className="absolute w-32 h-32 rounded-full bg-indigo-500/20 animate-ping" />
              <div className="absolute w-24 h-24 rounded-full bg-indigo-500/30 animate-pulse" />
            </>
          )}

          <div
            className={`relative w-20 h-20 rounded-full flex items-center justify-center shadow-xl transition-all ${
              isListening
                ? 'bg-gradient-to-tr from-indigo-600 to-violet-500 text-white scale-110'
                : 'bg-zinc-100 dark:bg-[#1c1c24] border dark:border-white/5 text-zinc-600 dark:text-slate-300'
            }`}
          >
            {isListening ? (
              <Mic className="w-8 h-8 animate-bounce" />
            ) : (
              <MicOff className="w-8 h-8 text-zinc-400 dark:text-slate-500" />
            )}
          </div>
        </div>

        {/* Live Transcript Box */}
        <div className="min-h-[70px] bg-zinc-50 dark:bg-[#18181f] rounded-2xl p-4 border border-zinc-200/80 dark:border-white/5 flex items-center justify-center">
          {transcript ? (
            <p className="text-base font-semibold text-zinc-900 dark:text-white italic">
              "{transcript}"
            </p>
          ) : (
            <p className="text-xs text-zinc-400 dark:text-slate-500">
              {isListening
                ? 'Speak now... (e.g. "Find me a coding laptop under ₹60,000")'
                : 'Voice recognition idle. Click an example below to simulate voice prompt.'}
            </p>
          )}
        </div>

        {/* Action Button if transcript received */}
        {transcript && (
          <button
            onClick={() => handleExecuteQuery(transcript)}
            className="w-full py-3 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2"
          >
            <span>Search "{transcript}"</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        )}

        {/* Quick Voice Demo Phrases */}
        <div className="text-left pt-2 border-t border-zinc-100 dark:border-white/5">
          <p className="text-[11px] font-bold uppercase tracking-wider text-zinc-400 dark:text-slate-500 mb-2 flex items-center gap-1">
            <Volume2 className="w-3 h-3 text-indigo-500" />
            Or click a voice query to test:
          </p>
          <div className="flex flex-wrap gap-1.5 max-h-32 overflow-y-auto no-scrollbar">
            {sampleVoiceQueries.map((query, idx) => (
              <button
                key={idx}
                onClick={() => handleExecuteQuery(query)}
                className="text-xs font-medium px-2.5 py-1.5 rounded-lg bg-zinc-100 dark:bg-[#1c1c24] border dark:border-white/5 hover:bg-indigo-50 dark:hover:bg-indigo-500/10 text-zinc-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
              >
                "{query}"
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
