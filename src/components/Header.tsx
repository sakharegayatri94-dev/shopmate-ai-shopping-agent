import React, { useState } from 'react';
import { useShop, AppPage } from '../context/ShopContext';
import { AIShoppingMode } from '../types';
import {
  Sparkles,
  Search,
  Scale,
  Heart,
  ShoppingCart,
  User,
  Sun,
  Moon,
  Bot,
  SlidersHorizontal,
  Flame,
  Menu,
  X,
  GraduationCap,
  Gift,
  Zap,
  Crown,
  Tag,
  CheckCircle,
} from 'lucide-react';

export const Header: React.FC = () => {
  const {
    page,
    setPage,
    cartCount,
    wishlistCount,
    compareIds,
    shoppingMode,
    setShoppingMode,
    theme,
    toggleTheme,
    user,
    setIsAuthModalOpen,
    setIsPrefWizardOpen,
    setIsChatDrawerOpen,
    logout,
  } = useShop();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);

  const navItems: { id: AppPage; label: string; icon: React.ReactNode; badge?: number }[] = [
    { id: 'home', label: 'Home', icon: <Sparkles className="w-4 h-4" /> },
    { id: 'explore', label: 'Explore', icon: <Search className="w-4 h-4" /> },
    { id: 'compare', label: 'Compare', icon: <Scale className="w-4 h-4" />, badge: compareIds.length },
    { id: 'deals', label: 'Deals', icon: <Flame className="w-4 h-4 text-amber-500" /> },
    { id: 'wishlist', label: 'Wishlist', icon: <Heart className="w-4 h-4" />, badge: wishlistCount },
    { id: 'cart', label: 'Cart', icon: <ShoppingCart className="w-4 h-4" />, badge: cartCount },
  ];

  const modes: { id: AIShoppingMode; label: string; icon: React.ReactNode }[] = [
    { id: 'best-value', label: 'Best Value', icon: <Zap className="w-3.5 h-3.5" /> },
    { id: 'budget', label: 'Budget Pick', icon: <Tag className="w-3.5 h-3.5" /> },
    { id: 'best-quality', label: 'Top Quality', icon: <CheckCircle className="w-3.5 h-3.5" /> },
    { id: 'premium', label: 'Premium', icon: <Crown className="w-3.5 h-3.5" /> },
    { id: 'student', label: 'Student', icon: <GraduationCap className="w-3.5 h-3.5" /> },
    { id: 'gift', label: 'Gift Finder', icon: <Gift className="w-3.5 h-3.5" /> },
  ];

  return (
    <header
      id="main-header"
      className="sticky top-0 z-40 bg-white/90 dark:bg-[#0e0e11]/95 backdrop-blur-md border-b border-zinc-200/80 dark:border-white/5 transition-colors"
    >
      {/* Top Banner with Active AI Mode Selector */}
      <div
        id="header-ai-mode-bar"
        className="hidden md:flex items-center justify-between px-6 py-1.5 text-xs bg-zinc-100/70 dark:bg-[#09090b] border-b border-zinc-200/50 dark:border-white/5 text-zinc-600 dark:text-slate-400"
      >
        <div className="flex items-center space-x-2">
          <span className="font-semibold text-zinc-700 dark:text-slate-300 flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-indigo-600 dark:text-indigo-400" />
            AI Mode:
          </span>
          <div className="flex items-center gap-1">
            {modes.map((m) => (
              <button
                key={m.id}
                id={`mode-btn-${m.id}`}
                onClick={() => setShoppingMode(m.id)}
                className={`flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium transition-all ${
                  shoppingMode === m.id
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'text-zinc-600 dark:text-slate-400 hover:bg-zinc-200 dark:hover:bg-white/5 hover:text-zinc-900 dark:hover:text-white'
                }`}
              >
                {m.icon}
                <span>{m.label}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsPrefWizardOpen(true)}
            className="flex items-center gap-1 text-indigo-600 dark:text-indigo-400 hover:underline font-medium"
          >
            <SlidersHorizontal className="w-3 h-3" />
            Personalize AI Preferences
          </button>
          <span className="text-zinc-400 dark:text-zinc-700">|</span>
          <span className="text-zinc-500 dark:text-slate-500">Currency: INR (₹)</span>
        </div>
      </div>

      {/* Main Nav Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Logo */}
        <button
          id="brand-logo"
          onClick={() => setPage('home')}
          className="flex items-center space-x-2.5 text-left group shrink-0"
        >
          <div className="w-9 h-9 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-bold shadow-md shadow-indigo-600/30 group-hover:scale-105 transition-transform">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-1.5 font-bold text-lg tracking-tight text-zinc-900 dark:text-white">
              <span>ShopMate</span>
              <span className="px-1.5 py-0.2 rounded bg-indigo-500/10 border border-indigo-500/20 text-indigo-600 dark:text-indigo-400 text-xs font-semibold">
                AI
              </span>
            </div>
            <p className="text-[10px] text-zinc-500 dark:text-slate-400 font-medium tracking-wide">
              Smart Shopping Engine
            </p>
          </div>
        </button>

        {/* Desktop Navigation Links */}
        <nav id="desktop-nav" className="hidden lg:flex items-center space-x-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              id={`nav-${item.id}`}
              onClick={() => setPage(item.id)}
              className={`relative flex items-center space-x-2 px-3.5 py-2 rounded-xl text-sm font-medium transition-all ${
                page === item.id
                  ? 'bg-zinc-100 dark:bg-white/10 text-zinc-900 dark:text-white shadow-xs'
                  : 'text-zinc-600 dark:text-slate-400 hover:bg-zinc-100/60 dark:hover:bg-white/5 hover:text-zinc-900 dark:hover:text-white'
              }`}
            >
              {item.icon}
              <span>{item.label}</span>
              {typeof item.badge === 'number' && item.badge > 0 && (
                <span className="ml-1.5 px-1.5 py-0.2 rounded-full bg-indigo-600 text-white text-[11px] font-bold">
                  {item.badge}
                </span>
              )}
            </button>
          ))}
        </nav>

        {/* Actions (AI Chat Trigger, Theme Toggle, Profile) */}
        <div className="flex items-center space-x-2.5">
          {/* Ask AI Shopping Assistant Button */}
          <button
            id="open-ai-chat-btn"
            onClick={() => setIsChatDrawerOpen(true)}
            className="flex items-center space-x-2 px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold shadow-md shadow-indigo-600/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
          >
            <Bot className="w-4 h-4" />
            <span className="hidden sm:inline">Ask AI Assistant</span>
          </button>

          {/* Theme Toggle Button */}
          <button
            id="theme-toggle-btn"
            onClick={toggleTheme}
            className="p-2.5 rounded-xl border border-zinc-200 dark:border-white/10 text-zinc-600 dark:text-slate-400 hover:bg-zinc-100 dark:hover:bg-white/5 transition-colors"
            aria-label="Toggle Dark / Light Mode"
            title={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} Mode`}
          >
            {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4 text-amber-400" />}
          </button>

          {/* User Profile / Auth */}
          <div className="relative">
            {user ? (
              <div>
                <button
                  id="user-profile-menu-btn"
                  onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                  className="flex items-center space-x-2 p-1.5 rounded-xl border border-zinc-200 dark:border-white/10 hover:bg-zinc-100 dark:hover:bg-white/5 transition-colors"
                >
                  <img
                    src={user.avatarUrl || 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80'}
                    alt={user.name}
                    className="w-7 h-7 rounded-lg object-cover"
                  />
                  <span className="hidden xl:inline text-xs font-semibold text-zinc-800 dark:text-slate-200">
                    {user.name.split(' ')[0]}
                  </span>
                </button>

                {profileDropdownOpen && (
                  <div
                    id="user-profile-dropdown"
                    className="absolute right-0 mt-2 w-56 bg-white dark:bg-[#121217] border border-zinc-200 dark:border-white/10 rounded-2xl shadow-2xl py-2 z-50 text-sm"
                  >
                    <div className="px-4 py-2 border-b border-zinc-100 dark:border-white/5">
                      <p className="font-semibold text-zinc-900 dark:text-white truncate">{user.name}</p>
                      <p className="text-xs text-zinc-500 dark:text-slate-400 truncate">{user.email}</p>
                    </div>
                    <button
                      onClick={() => {
                        setPage('profile');
                        setProfileDropdownOpen(false);
                      }}
                      className="w-full text-left px-4 py-2 hover:bg-zinc-50 dark:hover:bg-white/5 text-zinc-700 dark:text-slate-300 flex items-center gap-2"
                    >
                      <User className="w-4 h-4 text-zinc-400" />
                      My Profile & Orders
                    </button>
                    <button
                      onClick={() => {
                        setIsPrefWizardOpen(true);
                        setProfileDropdownOpen(false);
                      }}
                      className="w-full text-left px-4 py-2 hover:bg-zinc-50 dark:hover:bg-white/5 text-zinc-700 dark:text-slate-300 flex items-center gap-2"
                    >
                      <SlidersHorizontal className="w-4 h-4 text-zinc-400" />
                      Shopping Preferences
                    </button>
                    <div className="border-t border-zinc-100 dark:border-white/5 my-1"></div>
                    <button
                      onClick={() => {
                        logout();
                        setProfileDropdownOpen(false);
                      }}
                      className="w-full text-left px-4 py-2 hover:bg-rose-50 dark:hover:bg-rose-950/40 text-rose-600 dark:text-rose-400 text-xs font-semibold"
                    >
                      Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button
                id="header-login-btn"
                onClick={() => setIsAuthModalOpen(true)}
                className="flex items-center space-x-1.5 px-3.5 py-2 rounded-xl border border-zinc-200 dark:border-white/10 text-sm font-semibold text-zinc-700 dark:text-slate-200 hover:bg-zinc-100 dark:hover:bg-white/5 transition-colors"
              >
                <User className="w-4 h-4" />
                <span>Sign In</span>
              </button>
            )}
          </div>

          {/* Mobile Menu Hamburger */}
          <button
            id="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl text-zinc-600 dark:text-slate-300 hover:bg-zinc-100 dark:hover:bg-white/5"
            aria-label="Toggle mobile menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Dropdown */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-menu"
          className="lg:hidden px-4 pt-2 pb-6 border-t border-zinc-200 dark:border-white/5 bg-white dark:bg-[#0e0e11] space-y-2"
        >
          <div className="grid grid-cols-2 gap-2 pt-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setPage(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`flex items-center justify-between p-3 rounded-xl text-sm font-medium ${
                  page === item.id
                    ? 'bg-indigo-600 text-white'
                    : 'bg-zinc-100 dark:bg-white/5 text-zinc-700 dark:text-slate-300'
                }`}
              >
                <div className="flex items-center gap-2">
                  {item.icon}
                  <span>{item.label}</span>
                </div>
                {typeof item.badge === 'number' && item.badge > 0 && (
                  <span className="px-1.5 py-0.5 rounded-full bg-indigo-500 text-white text-xs font-bold">
                    {item.badge}
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Mobile Mode Switcher */}
          <div className="pt-3 border-t border-zinc-100 dark:border-white/5">
            <p className="text-xs font-semibold text-zinc-500 dark:text-slate-400 mb-2">Select AI Shopping Mode:</p>
            <div className="flex flex-wrap gap-1.5">
              {modes.map((m) => (
                <button
                  key={m.id}
                  onClick={() => {
                    setShoppingMode(m.id);
                  }}
                  className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium ${
                    shoppingMode === m.id
                      ? 'bg-indigo-600 text-white'
                      : 'bg-zinc-100 dark:bg-white/5 text-zinc-700 dark:text-slate-400'
                  }`}
                >
                  {m.icon}
                  <span>{m.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
