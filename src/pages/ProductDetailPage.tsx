import React, { useState, useEffect } from 'react';
import { useShop } from '../context/ShopContext';
import { Product, AIAnalysis, ProductReview } from '../types';
import { api } from '../services/api';
import { ProductCard } from '../components/ProductCard';
import { calculateDynamicAIScore } from '../utils/aiScoring';
import { AIScoreModal } from '../components/AIScoreModal';
import {
  Star,
  Sparkles,
  Heart,
  Scale,
  ShoppingCart,
  ShieldCheck,
  Truck,
  RotateCcw,
  CheckCircle2,
  AlertTriangle,
  TrendingDown,
  ChevronRight,
  Send,
  User,
  ArrowLeft,
  Share2,
  Info,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';

export const ProductDetailPage: React.FC = () => {
  const {
    selectedProductId,
    addToCart,
    addToWishlist,
    removeFromWishlist,
    isInWishlist,
    addToCompare,
    removeFromCompare,
    isInCompare,
    setPage,
    showToast,
    shoppingMode,
    user,
    searchQuery,
  } = useShop();

  const [product, setProduct] = useState<Product | null>(null);
  const [analysis, setAnalysis] = useState<AIAnalysis | null>(null);
  const [similarProducts, setSimilarProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [analysisLoading, setAnalysisLoading] = useState(true);
  const [isScoreModalOpen, setIsScoreModalOpen] = useState(false);

  // Review form state
  const [reviewerName, setReviewerName] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [submittingReview, setSubmittingReview] = useState(false);

  useEffect(() => {
    if (!selectedProductId) return;

    async function loadData() {
      setLoading(true);
      setAnalysisLoading(true);
      try {
        const prod = await api.getProductById(selectedProductId);
        setProduct(prod);

        // Load similar products
        const { products: all } = await api.getProducts({ category: prod.category });
        setSimilarProducts(all.filter((p) => p.id !== prod.id).slice(0, 4));

        // Load AI deep analysis
        try {
          const aiVerdict = await api.getProductAnalysis(selectedProductId);
          setAnalysis(aiVerdict);
        } catch (e) {
          console.warn('AI analysis load fallback:', e);
        }
      } catch (err) {
        console.error('Failed to load product details:', err);
      } finally {
        setLoading(false);
        setAnalysisLoading(false);
      }
    }

    loadData();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [selectedProductId]);

  if (loading || !product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center space-y-3">
        <Sparkles className="w-8 h-8 text-indigo-600 animate-spin mx-auto" />
        <p className="text-sm font-semibold text-zinc-500">Loading product details and AI analysis...</p>
      </div>
    );
  }

  const isFavorited = isInWishlist(product.id);
  const isCompared = isInCompare(product.id);

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewerName.trim() || !reviewComment.trim()) return;

    setSubmittingReview(true);
    try {
      const newRev = await api.addReview(product.id, {
        userName: reviewerName.trim(),
        rating: reviewRating,
        title: 'Verified Customer Review',
        comment: reviewComment.trim(),
      });
      setProduct((prev) =>
        prev
          ? {
              ...prev,
              reviews: [newRev, ...prev.reviews],
              reviewCount: prev.reviewCount + 1,
            }
          : prev
      );
      setReviewerName('');
      setReviewComment('');
      showToast('Thank you! Your review has been published.', 'success');
    } catch (err) {
      showToast('Failed to submit review', 'error');
    } finally {
      setSubmittingReview(false);
    }
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      showToast('Product link copied to clipboard!', 'info');
    }
  };

  const lowestPrice = Math.min(...product.priceHistory.map((p) => p.price));
  const highestPrice = Math.max(...product.priceHistory.map((p) => p.price));

  return (
    <div id="product-detail-page" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      {/* Breadcrumb Navigation */}
      <div className="flex items-center space-x-2 text-xs text-zinc-500">
        <button onClick={() => setPage('home')} className="hover:text-indigo-600">
          Home
        </button>
        <ChevronRight className="w-3.5 h-3.5" />
        <button onClick={() => setPage('explore')} className="hover:text-indigo-600 capitalize">
          {product.category}
        </button>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-zinc-900 dark:text-white font-medium truncate max-w-xs">{product.name}</span>
      </div>

      {/* 1. Main Product Showcase */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left Image Area */}
        <div className="lg:col-span-6 space-y-4">
          <div className="relative aspect-4/3 rounded-3xl overflow-hidden bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-800 shadow-lg">
            <img
              src={product.imageUrl}
              alt={product.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            {product.badge && (
              <span className="absolute top-4 left-4 text-xs uppercase font-black px-3 py-1 rounded-lg bg-indigo-600 text-white shadow-md">
                {product.badge}
              </span>
            )}
            <button
              onClick={() => (isFavorited ? removeFromWishlist(product.id) : addToWishlist(product.id))}
              className="absolute top-4 right-4 p-2.5 rounded-full bg-white/90 dark:bg-zinc-900/90 backdrop-blur-md shadow-md text-zinc-600 dark:text-zinc-300 hover:text-rose-500 transition-transform hover:scale-110"
              title={isFavorited ? 'Remove from Wishlist' : 'Add to Wishlist'}
            >
              <Heart className={`w-5 h-5 ${isFavorited ? 'text-rose-500 fill-rose-500' : ''}`} />
            </button>
          </div>

          {/* Value Badges & Assurance */}
          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="p-3 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs">
              <Truck className="w-4 h-4 mx-auto text-indigo-600 mb-1" />
              <span className="font-bold text-zinc-900 dark:text-white block">Free Delivery</span>
              <span className="text-[10px] text-zinc-500">2-3 Business Days</span>
            </div>
            <div className="p-3 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs">
              <RotateCcw className="w-4 h-4 mx-auto text-indigo-600 mb-1" />
              <span className="font-bold text-zinc-900 dark:text-white block">7-Day Replacement</span>
              <span className="text-[10px] text-zinc-500">Hassle-free return</span>
            </div>
            <div className="p-3 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs">
              <ShieldCheck className="w-4 h-4 mx-auto text-indigo-600 mb-1" />
              <span className="font-bold text-zinc-900 dark:text-white block">Official Warranty</span>
              <span className="text-[10px] text-zinc-500">{product.specs.Warranty || '1 Year Brand'}</span>
            </div>
          </div>
        </div>

        {/* Right Info & Actions Area */}
        <div className="lg:col-span-6 space-y-6">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-black text-indigo-600 dark:text-indigo-400 uppercase tracking-widest">
                {product.brand}
              </span>
              <button
                onClick={handleShare}
                className="p-2 text-zinc-400 hover:text-zinc-700 dark:hover:text-white rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                title="Share link"
              >
                <Share2 className="w-4 h-4" />
              </button>
            </div>

            <h1 className="text-2xl sm:text-3xl font-black text-zinc-900 dark:text-white mt-1 leading-tight">
              {product.name}
            </h1>

            {/* Rating Stars & Verified Reviews */}
            <div className="flex items-center gap-3 mt-3 text-xs">
              <div className="flex items-center gap-1 bg-amber-50 dark:bg-amber-950/80 px-2.5 py-1 rounded-lg text-amber-700 dark:text-amber-300 font-extrabold">
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                <span>{product.rating}</span>
              </div>
              <span className="text-zinc-500 font-semibold">
                {product.reviewCount.toLocaleString()} Verified Buyer Reviews
              </span>
            </div>
          </div>

          {/* Pricing Box */}
          <div className="p-5 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-2">
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-black text-zinc-900 dark:text-white">
                ₹{product.price.toLocaleString('en-IN')}
              </span>
              {product.originalPrice > product.price && (
                <span className="text-base text-zinc-400 line-through">
                  ₹{product.originalPrice.toLocaleString('en-IN')}
                </span>
              )}
              {product.discountPercent > 0 && (
                <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300">
                  Save ₹{(product.originalPrice - product.price).toLocaleString('en-IN')} ({product.discountPercent}% OFF)
                </span>
              )}
            </div>
            <p className="text-[11px] text-zinc-500">Inclusive of all taxes & simulated promotional vouchers.</p>

            {product.priceTrend === 'dropping' && (
              <div className="flex items-center gap-1.5 text-xs text-emerald-600 dark:text-emerald-400 font-bold pt-1">
                <TrendingDown className="w-4 h-4" />
                <span>Lowest recorded price in the last 30 days</span>
              </div>
            )}
          </div>

          {/* Dual AI Scores: Match & Value-for-Money */}
          {(() => {
            const dynamicScore = product.dynamicAiScore || calculateDynamicAIScore(product, {
              query: searchQuery,
              mode: shoppingMode,
              userPreferences: user?.preferences,
            });

            return (
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setIsScoreModalOpen(true)}
                  className="p-4 rounded-2xl bg-indigo-50/70 dark:bg-indigo-950/40 border border-indigo-200/80 dark:border-indigo-800/80 hover:border-indigo-500/50 transition-all text-left group"
                >
                  <div className="flex items-center justify-between text-xs font-bold text-indigo-700 dark:text-indigo-300 mb-1">
                    <span className="flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5" /> AI Match Score
                    </span>
                    <span className="flex items-center gap-1 font-mono text-sm">
                      {dynamicScore.score}%
                      <Info className="w-3 h-3 opacity-60 group-hover:opacity-100 transition-opacity" />
                    </span>
                  </div>
                  <div className="w-full h-2 bg-indigo-200 dark:bg-indigo-900 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-indigo-600 rounded-full transition-all duration-500"
                      style={{ width: `${dynamicScore.score}%` }}
                    />
                  </div>
                  <span className="text-[10px] text-indigo-600/80 dark:text-indigo-300/80 font-medium block mt-1.5 truncate">
                    {dynamicScore.label} • Click for breakdown
                  </span>
                </button>

                <div className="p-4 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/40 border border-emerald-200/80 dark:border-emerald-800/80">
                  <div className="flex items-center justify-between text-xs font-bold text-emerald-700 dark:text-emerald-300 mb-1">
                    <span>Value-for-Money</span>
                    <span className="font-mono text-sm">{product.valueForMoneyScore}%</span>
                  </div>
                  <div className="w-full h-2 bg-emerald-200 dark:bg-emerald-900 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-emerald-600 rounded-full transition-all duration-500"
                      style={{ width: `${product.valueForMoneyScore}%` }}
                    />
                  </div>
                  <span className="text-[10px] text-emerald-600/80 dark:text-emerald-300/80 font-medium block mt-1.5 truncate">
                    Fair spec-to-cost rating
                  </span>
                </div>
              </div>
            );
          })()}

          {/* Description */}
          <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed font-normal">
            {product.description}
          </p>

          {/* Action Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
            <button
              onClick={() => addToCart(product.id, 1)}
              className="sm:col-span-2 py-3.5 px-6 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-sm shadow-lg shadow-indigo-600/25 transition-all flex items-center justify-center gap-2 active:scale-98"
            >
              <ShoppingCart className="w-4 h-4" />
              <span>Add to Cart</span>
            </button>

            <button
              onClick={() => (isCompared ? removeFromCompare(product.id) : addToCompare(product.id))}
              className={`py-3.5 px-4 rounded-2xl text-xs font-bold border transition-all flex items-center justify-center gap-1.5 ${
                isCompared
                  ? 'bg-indigo-50 dark:bg-indigo-950 border-indigo-500 text-indigo-600 dark:text-indigo-300'
                  : 'border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800'
              }`}
            >
              <Scale className="w-4 h-4" />
              <span>{isCompared ? 'In Compare' : 'Compare'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. AI Deep Analysis & Structured 5-Question Verdict */}
      <section id="ai-deep-verdict" className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-indigo-600 text-white flex items-center justify-center">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-zinc-900 dark:text-white">
              AI Deep Analysis & Buying Verdict
            </h2>
            <p className="text-xs text-zinc-500">Unbiased evaluation calculated by Gemini AI Engine</p>
          </div>
        </div>

        {analysisLoading ? (
          <div className="p-6 rounded-3xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-center text-xs text-zinc-500">
            Generating AI structured analysis...
          </div>
        ) : analysis ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* 1. Why this product? */}
            <div className="p-5 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-2 shadow-xs">
              <span className="text-xs font-black uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                1. Why Choose This?
              </span>
              <p className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                {analysis.whyThisProduct}
              </p>
            </div>

            {/* 2. Who should buy? */}
            <div className="p-5 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-2 shadow-xs">
              <span className="text-xs font-black uppercase tracking-wider text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> 2. Ideal For
              </span>
              <p className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                {analysis.whoShouldBuy}
              </p>
            </div>

            {/* 3. Who should avoid? */}
            <div className="p-5 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-2 shadow-xs">
              <span className="text-xs font-black uppercase tracking-wider text-amber-600 dark:text-amber-400 flex items-center gap-1">
                <AlertTriangle className="w-3.5 h-3.5" /> 3. Trade-offs / Skip If
              </span>
              <p className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                {analysis.whoShouldAvoid}
              </p>
            </div>

            {/* 4. Best Alternative */}
            <div className="p-5 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-2 shadow-xs">
              <span className="text-xs font-black uppercase tracking-wider text-violet-600 dark:text-violet-400">
                4. Best Alternative
              </span>
              <p className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                {analysis.bestAlternative}
              </p>
            </div>

            {/* 5. Is it worth the price? */}
            <div className="md:col-span-2 p-5 rounded-2xl bg-indigo-50/80 dark:bg-indigo-950/40 border border-indigo-200/80 dark:border-indigo-800/80 space-y-2 shadow-xs">
              <span className="text-xs font-black uppercase tracking-wider text-indigo-800 dark:text-indigo-300">
                5. Price & Value Verdict
              </span>
              <p className="text-xs sm:text-sm text-indigo-950 dark:text-indigo-100 font-medium leading-relaxed">
                {analysis.isWorthPrice}
              </p>
            </div>
          </div>
        ) : null}
      </section>

      {/* 3. Price History Intelligence Graph */}
      <section id="price-history-section" className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-zinc-900 dark:text-white">
              Price Trend & History Intelligence
            </h2>
            <p className="text-xs text-zinc-500">Track 90-day price fluctuations to find the best buying window.</p>
          </div>
          <div className="flex items-center gap-3 text-xs font-semibold">
            <span className="text-emerald-600">Lowest: ₹{lowestPrice.toLocaleString('en-IN')}</span>
            <span className="text-zinc-400">|</span>
            <span className="text-zinc-500">Highest: ₹{highestPrice.toLocaleString('en-IN')}</span>
          </div>
        </div>

        <div className="p-6 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-xs h-72">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={product.priceHistory} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="priceColor" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#4f46e5" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#3f3f46" opacity={0.2} />
              <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#71717a' }} tickLine={false} />
              <YAxis
                domain={['auto', 'auto']}
                tick={{ fontSize: 11, fill: '#71717a' }}
                tickLine={false}
                tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`}
              />
              <Tooltip
                formatter={(value: any) => [`₹${Number(value).toLocaleString('en-IN')}`, 'Price']}
                contentStyle={{
                  backgroundColor: '#18181b',
                  borderRadius: '12px',
                  border: '1px solid #3f3f46',
                  color: '#fff',
                  fontSize: '12px',
                }}
              />
              <Area type="monotone" dataKey="price" stroke="#4f46e5" strokeWidth={2.5} fillOpacity={1} fill="url(#priceColor)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* 4. Full Specifications Grid */}
      <section id="full-specifications" className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-black text-zinc-900 dark:text-white">
          Technical Specifications
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {Object.entries(product.specs).map(([key, val]) => (
            <div
              key={key}
              className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 text-xs"
            >
              <span className="font-bold text-zinc-400 uppercase tracking-wider block mb-1">
                {key}
              </span>
              <span className="font-semibold text-zinc-900 dark:text-white text-sm">
                {val}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Customer Reviews & Add Review Form */}
      <section id="customer-reviews-section" className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl sm:text-2xl font-black text-zinc-900 dark:text-white">
            Customer Reviews ({product.reviewCount})
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Write a review form */}
          <div className="lg:col-span-5 p-6 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-4 shadow-xs">
            <h3 className="font-bold text-base text-zinc-900 dark:text-white">
              Write a Verified Review
            </h3>
            <form onSubmit={handleReviewSubmit} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-zinc-500 mb-1">Your Name</label>
                <input
                  type="text"
                  required
                  value={reviewerName}
                  onChange={(e) => setReviewerName(e.target.value)}
                  placeholder="e.g. Rahul Sen"
                  className="w-full bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl px-3 py-2 text-xs text-zinc-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-zinc-500 mb-1">Rating</label>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setReviewRating(s)}
                      className="p-1 text-amber-400 hover:scale-110 transition-transform"
                    >
                      <Star className={`w-6 h-6 ${s <= reviewRating ? 'fill-amber-400' : 'text-zinc-300 dark:text-zinc-700'}`} />
                    </button>
                  ))}
                  <span className="text-xs font-bold ml-2 text-zinc-600 dark:text-zinc-400">{reviewRating} Stars</span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-zinc-500 mb-1">Review Experience</label>
                <textarea
                  required
                  rows={3}
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  placeholder="Share details on battery, performance, and everyday use..."
                  className="w-full bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl px-3 py-2 text-xs text-zinc-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <button
                type="submit"
                disabled={submittingReview}
                className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-1.5"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{submittingReview ? 'Submitting...' : 'Post Review'}</span>
              </button>
            </form>
          </div>

          {/* Existing reviews list */}
          <div className="lg:col-span-7 space-y-3">
            {product.reviews.map((rev) => (
              <div
                key={rev.id}
                className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 space-y-2"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full bg-indigo-100 dark:bg-indigo-950 text-indigo-600 flex items-center justify-center font-bold text-xs">
                      <User className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <span className="font-bold text-xs text-zinc-900 dark:text-white block">{rev.userName}</span>
                      <span className="text-[10px] text-zinc-400">{rev.date}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 text-amber-500 text-xs font-bold">
                    <Star className="w-3.5 h-3.5 fill-amber-400" />
                    <span>{rev.rating}</span>
                  </div>
                </div>

                <p className="text-xs text-zinc-700 dark:text-zinc-300 leading-relaxed">{rev.comment}</p>

                {rev.verified && (
                  <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
                    <ShieldCheck className="w-3 h-3" /> Verified Purchase
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Similar Alternatives Carousel */}
      {similarProducts.length > 0 && (
        <section id="similar-products-section" className="space-y-6 pt-6 border-t border-zinc-200 dark:border-zinc-800">
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-zinc-900 dark:text-white">
              Similar Products & Alternatives
            </h2>
            <p className="text-xs text-zinc-500">Compare with other top picks in {product.category}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {similarProducts.map((sim) => (
              <ProductCard key={sim.id} product={sim} />
            ))}
          </div>
        </section>
      )}

      {/* Dynamic AI Score Breakdown Modal */}
      {product && (
        <AIScoreModal
          product={product}
          dynamicScore={
            product.dynamicAiScore ||
            calculateDynamicAIScore(product, {
              query: searchQuery,
              mode: shoppingMode,
              userPreferences: user?.preferences,
            })
          }
          isOpen={isScoreModalOpen}
          onClose={() => setIsScoreModalOpen(false)}
        />
      )}
    </div>
  );
};
