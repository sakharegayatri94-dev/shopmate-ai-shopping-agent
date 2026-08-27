import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { api } from '../services/api';
import { X, Lock, Mail, User, Sparkles, ArrowRight, ShieldCheck } from 'lucide-react';

export const AuthModal: React.FC = () => {
  const { isAuthModalOpen, setIsAuthModalOpen, setUser, showToast } = useShop();

  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isAuthModalOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      if (mode === 'login') {
        const res = await api.login(email, password);
        setUser(res.user);
        showToast(`Welcome back, ${res.user.name}!`, 'success');
      } else {
        const res = await api.signup(name, email, password);
        setUser(res.user);
        showToast(`Account created! Welcome to ShopMate AI, ${res.user.name}.`, 'success');
      }
      setIsAuthModalOpen(false);
    } catch (err: any) {
      setError(err.message || 'Authentication failed. Check your inputs.');
    } finally {
      setLoading(false);
    }
  };

  const handleQuickDemo = (demoType: 'default' | 'student') => {
    if (demoType === 'default') {
      setEmail('alex.sharma@example.com');
      setPassword('password123');
    } else {
      setEmail('student@example.com');
      setPassword('password123');
    }
  };

  return (
    <div
      id="auth-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-md animate-fade-in"
    >
      <div className="relative w-full max-w-md bg-white dark:bg-[#121217] border border-zinc-200 dark:border-white/10 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-5">
        <button
          onClick={() => setIsAuthModalOpen(false)}
          className="absolute top-4 right-4 p-2 text-zinc-400 hover:text-zinc-700 dark:hover:text-white rounded-xl hover:bg-zinc-100 dark:hover:bg-white/5"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-600 to-violet-500 text-white flex items-center justify-center mx-auto mb-3 shadow-md shadow-indigo-500/20">
            <Sparkles className="w-6 h-6" />
          </div>
          <h3 className="text-2xl font-black text-zinc-900 dark:text-white">
            {mode === 'login' ? 'Welcome Back' : 'Create an Account'}
          </h3>
          <p className="text-xs text-zinc-500 dark:text-slate-400 mt-1">
            {mode === 'login'
              ? 'Access saved preferences, comparison trays, and custom AI history.'
              : 'Unlock personalized AI shopping reasoning tailored to your goals.'}
          </p>
        </div>

        {error && (
          <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/20 text-rose-600 dark:text-rose-400 text-xs font-medium">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-3.5">
          {mode === 'signup' && (
            <div>
              <label className="block text-xs font-bold text-zinc-700 dark:text-slate-300 mb-1">
                Full Name
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-zinc-400 dark:text-slate-500 absolute left-3 top-3" />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Alex Sharma"
                  className="w-full bg-zinc-50 dark:bg-[#1c1c24] border border-zinc-200 dark:border-white/10 rounded-xl pl-9 pr-3 py-2.5 text-xs sm:text-sm text-zinc-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-zinc-700 dark:text-slate-300 mb-1">
              Email Address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-zinc-400 dark:text-slate-500 absolute left-3 top-3" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="alex.sharma@example.com"
                className="w-full bg-zinc-50 dark:bg-[#1c1c24] border border-zinc-200 dark:border-white/10 rounded-xl pl-9 pr-3 py-2.5 text-xs sm:text-sm text-zinc-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-zinc-700 dark:text-slate-300 mb-1">
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-zinc-400 dark:text-slate-500 absolute left-3 top-3" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-zinc-50 dark:bg-[#1c1c24] border border-zinc-200 dark:border-white/10 rounded-xl pl-9 pr-3 py-2.5 text-xs sm:text-sm text-zinc-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-bold text-xs sm:text-sm shadow-md transition-all flex items-center justify-center gap-2"
          >
            {loading ? (
              <span>Authenticating...</span>
            ) : (
              <>
                <span>{mode === 'login' ? 'Sign In' : 'Sign Up'}</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        {/* Quick Demo Credentials Autofill */}
        <div className="pt-3 border-t border-zinc-100 dark:border-white/5 text-center">
          <p className="text-[11px] text-zinc-500 dark:text-slate-400 font-semibold mb-2">Quick Test One-Click Fill:</p>
          <div className="flex justify-center gap-2">
            <button
              type="button"
              onClick={() => handleQuickDemo('default')}
              className="px-3 py-1.5 rounded-lg bg-zinc-100 dark:bg-[#1c1c24] border dark:border-white/5 text-[11px] font-semibold text-zinc-700 dark:text-slate-300 hover:bg-indigo-50 dark:hover:bg-indigo-500/10 transition-colors"
            >
              Demo Profile (Alex)
            </button>
            <button
              type="button"
              onClick={() => handleQuickDemo('student')}
              className="px-3 py-1.5 rounded-lg bg-zinc-100 dark:bg-[#1c1c24] border dark:border-white/5 text-[11px] font-semibold text-zinc-700 dark:text-slate-300 hover:bg-indigo-50 dark:hover:bg-indigo-500/10 transition-colors"
            >
              Student Profile
            </button>
          </div>
        </div>

        {/* Mode Toggle Switcher */}
        <div className="text-center text-xs text-zinc-500 dark:text-slate-400">
          {mode === 'login' ? (
            <p>
              Don't have an account?{' '}
              <button
                onClick={() => setMode('signup')}
                className="text-indigo-600 dark:text-indigo-400 font-bold hover:underline"
              >
                Sign Up
              </button>
            </p>
          ) : (
            <p>
              Already have an account?{' '}
              <button
                onClick={() => setMode('login')}
                className="text-indigo-600 dark:text-indigo-400 font-bold hover:underline"
              >
                Sign In
              </button>
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
