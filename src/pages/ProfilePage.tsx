import React, { useState, useEffect } from 'react';
import { useShop } from '../context/ShopContext';
import { Order, Product } from '../types';
import { api } from '../services/api';
import {
  User,
  SlidersHorizontal,
  Package,
  Clock,
  CheckCircle,
  Truck,
  Sparkles,
  Search,
  ArrowRight,
  LogOut,
} from 'lucide-react';

export const ProfilePage: React.FC = () => {
  const {
    user,
    setIsPrefWizardOpen,
    setIsAuthModalOpen,
    logout,
    viewProduct,
    runSmartSearch,
    setPage,
  } = useShop();

  const [orders, setOrders] = useState<Order[]>([]);
  const [recentlyViewed, setRecentlyViewed] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadUserData() {
      if (!user?.id) {
        setLoading(false);
        return;
      }

      setLoading(true);
      try {
        const orderList = await api.getOrders(user.id);
        setOrders(orderList);

        const { products: all } = await api.getProducts();
        const viewed = all.filter((p) => user.recentlyViewedIds?.includes(p.id));
        setRecentlyViewed(viewed);
      } catch (err) {
        console.warn('Profile data load warning:', err);
      } finally {
        setLoading(false);
      }
    }

    loadUserData();
  }, [user?.id, user?.recentlyViewedIds]);

  if (!user) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center space-y-6">
        <div className="w-16 h-16 rounded-3xl bg-indigo-50 dark:bg-zinc-800 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mx-auto shadow-md">
          <User className="w-8 h-8" />
        </div>
        <h2 className="text-2xl sm:text-3xl font-black text-zinc-900 dark:text-white">
          Sign In to Access Your Account
        </h2>
        <p className="text-xs sm:text-sm text-zinc-500 max-w-sm mx-auto leading-relaxed">
          Sign in to see your personalized recommendations, track orders, and configure AI shopping parameters.
        </p>
        <button
          onClick={() => setIsAuthModalOpen(true)}
          className="px-6 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md transition-all inline-flex items-center gap-2"
        >
          <User className="w-4 h-4" />
          <span>Sign In / Register</span>
        </button>
      </div>
    );
  }

  return (
    <div id="profile-page" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      {/* 1. Profile Header Card */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#121217] border border-zinc-200 dark:border-white/5 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="flex items-center space-x-4">
          <img
            src={
              user.avatarUrl ||
              'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80'
            }
            alt={user.name}
            className="w-16 h-16 rounded-2xl object-cover ring-2 ring-indigo-500/20"
          />
          <div className="space-y-1">
            <h1 className="text-xl sm:text-2xl font-black text-zinc-900 dark:text-white">
              {user.name}
            </h1>
            <p className="text-xs text-zinc-500 dark:text-slate-400">{user.email}</p>
            <span className="inline-block px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-500/10 border dark:border-emerald-500/20 text-emerald-700 dark:text-emerald-400 text-[10px] font-bold">
              ShopMate AI Prime Member
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button
            onClick={() => setIsPrefWizardOpen(true)}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-50 dark:bg-indigo-500/10 border dark:border-indigo-500/20 text-indigo-600 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-500/20 text-xs font-bold transition-colors"
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span>AI Preferences</span>
          </button>

          <button
            onClick={logout}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-zinc-200 dark:border-white/10 text-zinc-500 dark:text-slate-400 hover:text-rose-500 text-xs font-semibold hover:bg-zinc-100 dark:hover:bg-white/5 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      {/* 2. Active AI Shopping Persona Snapshot */}
      <section className="p-6 rounded-3xl bg-indigo-50/70 dark:bg-indigo-950/20 border border-indigo-200/80 dark:border-indigo-500/20 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            <h2 className="text-base sm:text-lg font-black text-indigo-950 dark:text-indigo-200">
              Active AI Recommendation Profile
            </h2>
          </div>
          <button
            onClick={() => setIsPrefWizardOpen(true)}
            className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline"
          >
            Change Settings
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <div className="p-4 rounded-2xl bg-white dark:bg-[#121217] border border-indigo-100 dark:border-white/5">
            <span className="font-bold text-zinc-400 dark:text-slate-400 uppercase tracking-wider block mb-1">
              Target Category
            </span>
            <span className="font-bold text-zinc-900 dark:text-white capitalize text-sm">
              {user.preferences?.targetCategory || 'Laptops & Computing'}
            </span>
          </div>

          <div className="p-4 rounded-2xl bg-white dark:bg-[#121217] border border-indigo-100 dark:border-white/5">
            <span className="font-bold text-zinc-400 dark:text-slate-400 uppercase tracking-wider block mb-1">
              Max Budget Limit
            </span>
            <span className="font-bold text-indigo-600 dark:text-indigo-400 text-sm">
              ₹{(user.preferences?.budgetMax || 60000).toLocaleString('en-IN')}
            </span>
          </div>

          <div className="p-4 rounded-2xl bg-white dark:bg-[#121217] border border-indigo-100 dark:border-white/5">
            <span className="font-bold text-zinc-400 dark:text-slate-400 uppercase tracking-wider block mb-1">
              Preferred Brands
            </span>
            <span className="font-bold text-zinc-900 dark:text-white text-sm">
              {user.preferences?.preferredBrands?.join(', ') || 'Acer, Sony, Apple'}
            </span>
          </div>
        </div>
      </section>

      {/* 3. Orders History */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <Package className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
          <h2 className="text-xl font-black text-zinc-900 dark:text-white">Order History</h2>
        </div>

        {orders.length === 0 ? (
          <div className="p-8 rounded-3xl bg-zinc-50 dark:bg-[#121217] border border-zinc-200 dark:border-white/5 text-center text-xs text-zinc-500 dark:text-slate-400">
            No orders placed yet. Add products to cart and try our simulated checkout!
          </div>
        ) : (
          <div className="space-y-3">
            {orders.map((order) => (
              <div
                key={order.id}
                className="p-5 rounded-2xl bg-white dark:bg-[#121217] border border-zinc-200 dark:border-white/5 shadow-xs space-y-3"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-100 dark:border-white/5 pb-3 text-xs">
                  <div className="space-y-0.5">
                    <span className="font-mono font-bold text-zinc-900 dark:text-white">
                      Order #{order.id}
                    </span>
                    <p className="text-zinc-400 dark:text-slate-500 text-[11px]">{order.date}</p>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="font-black text-zinc-900 dark:text-white text-sm">
                      ₹{order.total.toLocaleString('en-IN')}
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-emerald-100 dark:bg-emerald-500/10 border dark:border-emerald-500/20 text-emerald-700 dark:text-emerald-400 font-bold text-xs flex items-center gap-1">
                      <Truck className="w-3 h-3" />
                      {order.status}
                    </span>
                  </div>
                </div>

                <div className="space-y-2">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2.5">
                        {item.imageUrl && (
                          <img
                            src={item.imageUrl}
                            alt={item.productName}
                            className="w-10 h-10 rounded-lg object-cover bg-zinc-100 dark:bg-[#1c1c24]"
                          />
                        )}
                        <div>
                          <p className="font-semibold text-zinc-900 dark:text-white">{item.productName}</p>
                          <p className="text-[11px] text-zinc-500 dark:text-slate-400">Qty: {item.quantity}</p>
                        </div>
                      </div>
                      <span className="font-bold text-zinc-700 dark:text-slate-300">
                        ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* 4. AI Search & Exploration History */}
      {user.searchHistory && user.searchHistory.length > 0 && (
        <section className="space-y-3">
          <div className="flex items-center gap-2">
            <Search className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
            <h3 className="text-base font-bold text-zinc-900 dark:text-white">
              Recent AI Search Queries
            </h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {user.searchHistory.map((query, idx) => (
              <button
                key={idx}
                onClick={() => runSmartSearch(query)}
                className="px-3 py-1.5 rounded-xl bg-zinc-100 dark:bg-[#1c1c24] border dark:border-white/5 text-xs font-semibold text-zinc-700 dark:text-slate-300 hover:bg-indigo-50 dark:hover:bg-indigo-500/10 transition-colors"
              >
                "{query}"
              </button>
            ))}
          </div>
        </section>
      )}

      {/* 5. Recently Viewed Products */}
      {recentlyViewed.length > 0 && (
        <section className="space-y-4">
          <h3 className="text-base font-bold text-zinc-900 dark:text-white">
            Recently Viewed Items
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {recentlyViewed.map((prod) => (
              <div
                key={prod.id}
                onClick={() => viewProduct(prod.id)}
                className="p-3 rounded-2xl bg-white dark:bg-[#121217] border border-zinc-200 dark:border-white/5 cursor-pointer hover:border-indigo-500/40 transition-all space-y-2"
              >
                <img
                  src={prod.imageUrl}
                  alt={prod.name}
                  className="w-full aspect-square rounded-xl object-cover bg-zinc-100 dark:bg-[#1c1c24]"
                />
                <div>
                  <h4 className="font-bold text-xs text-zinc-900 dark:text-white truncate">
                    {prod.name}
                  </h4>
                  <span className="font-extrabold text-xs text-indigo-600 dark:text-indigo-400">
                    ₹{prod.price.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
