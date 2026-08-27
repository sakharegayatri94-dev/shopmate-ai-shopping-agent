import React from 'react';
import { useShop } from '../context/ShopContext';
import { Heart, ShoppingCart, Trash2, ArrowRight, Sparkles, TrendingDown } from 'lucide-react';

export const WishlistPage: React.FC = () => {
  const {
    wishlist,
    wishlistCount,
    removeFromWishlist,
    moveToCartFromWishlist,
    addToCart,
    viewProduct,
    setPage,
  } = useShop();

  if (wishlistCount === 0) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center space-y-6">
        <div className="w-16 h-16 rounded-3xl bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 flex items-center justify-center mx-auto shadow-md">
          <Heart className="w-8 h-8" />
        </div>
        <h2 className="text-2xl sm:text-3xl font-black text-zinc-900 dark:text-white">
          Your Wishlist is Empty
        </h2>
        <p className="text-xs sm:text-sm text-zinc-500 max-w-sm mx-auto leading-relaxed">
          Save your favorite products while exploring to track price drops and AI recommendation scores.
        </p>
        <button
          onClick={() => setPage('explore')}
          className="px-6 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md transition-all inline-flex items-center gap-2"
        >
          <Sparkles className="w-4 h-4" />
          <span>Explore Products Now</span>
        </button>
      </div>
    );
  }

  const handleMoveAllToCart = async () => {
    for (const item of wishlist) {
      await addToCart(item.productId, 1);
      await removeFromWishlist(item.productId);
    }
  };

  return (
    <div id="wishlist-page" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-rose-100 dark:bg-rose-950/80 text-rose-700 dark:text-rose-300 text-xs font-extrabold flex items-center gap-1">
              <Heart className="w-3.5 h-3.5 fill-rose-600 text-rose-600" />
              Saved Items
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-zinc-900 dark:text-white">
              My Wishlist ({wishlistCount})
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-zinc-500 mt-1">
            Products you saved for future purchases with live price tracking.
          </p>
        </div>

        <button
          onClick={handleMoveAllToCart}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md transition-all self-start sm:self-auto"
        >
          <ShoppingCart className="w-4 h-4" />
          <span>Move All to Cart</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {wishlist.map((item) => {
          const p = item.product;
          if (!p) return null;

          return (
            <div
              key={item.productId || p.id}
              className="group flex flex-col bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden shadow-xs hover:shadow-lg transition-all"
            >
              <div
                onClick={() => viewProduct(p.id)}
                className="relative aspect-4/3 overflow-hidden bg-zinc-100 dark:bg-zinc-800 cursor-pointer"
              >
                <img
                  src={p.imageUrl}
                  alt={p.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    removeFromWishlist(p.id);
                  }}
                  className="absolute top-2.5 right-2.5 p-2 rounded-full bg-white/90 dark:bg-zinc-900/90 text-zinc-400 hover:text-rose-500 shadow-md transition-colors"
                  title="Remove from wishlist"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <span className="text-[10px] font-bold uppercase text-indigo-600">{p.brand}</span>
                  <h3
                    onClick={() => viewProduct(p.id)}
                    className="font-bold text-sm text-zinc-900 dark:text-white line-clamp-2 hover:text-indigo-600 cursor-pointer"
                  >
                    {p.name}
                  </h3>

                  {p.priceTrend === 'dropping' && (
                    <div className="flex items-center gap-1 text-[11px] text-emerald-600 font-bold mt-1.5">
                      <TrendingDown className="w-3 h-3" />
                      <span>Price Dropped!</span>
                    </div>
                  )}
                </div>

                <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800">
                  <div className="flex items-baseline justify-between mb-3">
                    <span className="text-lg font-black text-zinc-900 dark:text-white">
                      ₹{p.price.toLocaleString('en-IN')}
                    </span>
                    {p.originalPrice > p.price && (
                      <span className="text-xs text-zinc-400 line-through">
                        ₹{p.originalPrice.toLocaleString('en-IN')}
                      </span>
                    )}
                  </div>

                  <button
                    onClick={() => moveToCartFromWishlist(p.id)}
                    className="w-full py-2 px-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-xs flex items-center justify-center gap-1.5 transition-all"
                  >
                    <ShoppingCart className="w-3.5 h-3.5" />
                    <span>Move to Cart</span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
