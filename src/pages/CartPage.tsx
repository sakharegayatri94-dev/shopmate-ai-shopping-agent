import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { api } from '../services/api';
import {
  ShoppingCart,
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  ShieldCheck,
  Tag,
  CheckCircle,
  Truck,
  Sparkles,
  X,
  CreditCard,
  QrCode,
  Banknote,
} from 'lucide-react';

export const CartPage: React.FC = () => {
  const {
    cart,
    cartCount,
    cartTotal,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    viewProduct,
    setPage,
    user,
    showToast,
  } = useShop();

  const [promoCode, setPromoCode] = useState('');
  const [discountAmount, setDiscountAmount] = useState(0);
  const [promoApplied, setPromoApplied] = useState(false);

  // Checkout modal state
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState<'details' | 'success'>('details');
  const [recipientName, setRecipientName] = useState(user?.name || 'Alex Sharma');
  const [recipientPhone, setRecipientPhone] = useState('+91 98765 43210');
  const [streetAddress, setStreetAddress] = useState('Flat 402, Green Meadows');
  const [city, setCity] = useState('Bengaluru');
  const [pincode, setPincode] = useState('560100');
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'cod' | 'card'>('upi');
  const [placedOrderId, setPlacedOrderId] = useState<string>('');
  const [placingOrder, setPlacingOrder] = useState(false);

  const applyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const code = promoCode.trim().toUpperCase();
    if (code === 'AI10' || code === 'SHOPMATE10') {
      const disc = Math.round(cartTotal * 0.1);
      setDiscountAmount(disc);
      setPromoApplied(true);
      showToast('10% AI Promotional discount applied!', 'success');
    } else if (code === 'STUDENT5') {
      const disc = Math.round(cartTotal * 0.05);
      setDiscountAmount(disc);
      setPromoApplied(true);
      showToast('5% Student voucher applied!', 'success');
    } else {
      showToast('Invalid promo code. Try "AI10" or "STUDENT5"', 'error');
    }
  };

  const finalTotal = Math.max(0, cartTotal - discountAmount);

  const handleCheckoutSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setPlacingOrder(true);
    try {
      const formattedAddress = `${recipientName}, ${streetAddress}, ${city} - ${pincode} (Ph: ${recipientPhone})`;
      const order = await api.createOrder(
        {
          items: cart.map((item) => ({
            productId: item.productId,
            productName: item.product?.name || 'Product',
            price: item.product?.price || 0,
            quantity: item.quantity,
            imageUrl: item.product?.imageUrl || '',
          })),
          subtotal: cartTotal,
          discount: discountAmount,
          shipping: 0,
          total: finalTotal,
          deliveryAddress: formattedAddress,
          paymentMethod: paymentMethod === 'upi' ? 'UPI' : paymentMethod === 'cod' ? 'Cash on Delivery' : 'Credit Card',
        },
        user?.id
      );

      setPlacedOrderId(order.id);
      setCheckoutStep('success');
      await clearCart();
      showToast('Order confirmed successfully!', 'success');
    } catch (err) {
      showToast('Checkout failed. Please retry.', 'error');
    } finally {
      setPlacingOrder(false);
    }
  };

  if (cartCount === 0 && checkoutStep !== 'success') {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center space-y-6">
        <div className="w-16 h-16 rounded-3xl bg-indigo-50 dark:bg-[#1c1c24] text-indigo-600 dark:text-indigo-400 flex items-center justify-center mx-auto shadow-md">
          <ShoppingCart className="w-8 h-8" />
        </div>
        <h2 className="text-2xl sm:text-3xl font-black text-zinc-900 dark:text-white">
          Your Shopping Cart is Empty
        </h2>
        <p className="text-xs sm:text-sm text-zinc-500 dark:text-slate-400 max-w-sm mx-auto leading-relaxed">
          Looks like you haven't added any items yet. Browse our curated AI recommendations and deals.
        </p>
        <button
          onClick={() => setPage('explore')}
          className="px-6 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-md transition-all inline-flex items-center gap-2"
        >
          <Sparkles className="w-4 h-4" />
          <span>Start Shopping</span>
        </button>
      </div>
    );
  }

  return (
    <div id="cart-page" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-zinc-900 dark:text-white">
            Shopping Cart ({cartCount} {cartCount === 1 ? 'item' : 'items'})
          </h1>
          <p className="text-xs text-zinc-500 dark:text-slate-400 mt-1">Review your selected items and simulated checkout.</p>
        </div>
        <button
          onClick={clearCart}
          className="text-xs font-semibold text-zinc-400 dark:text-slate-400 hover:text-rose-500 transition-colors"
        >
          Clear Cart
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Cart Items List */}
        <div className="lg:col-span-8 space-y-4">
          {cart.map((item) => {
            const p = item.product;
            if (!p) return null;

            return (
              <div
                key={p.id}
                className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#121217] border border-zinc-200 dark:border-white/5 shadow-xs gap-4"
              >
                <div
                  onClick={() => viewProduct(p.id)}
                  className="flex items-center space-x-4 cursor-pointer flex-1 min-w-0"
                >
                  <img
                    src={p.imageUrl}
                    alt={p.name}
                    className="w-20 h-20 rounded-xl object-cover bg-zinc-100 dark:bg-[#1c1c24] shrink-0"
                  />
                  <div className="min-w-0 space-y-1">
                    <span className="text-[10px] font-bold uppercase text-indigo-600 dark:text-indigo-400">{p.brand}</span>
                    <h3 className="font-bold text-sm text-zinc-900 dark:text-white truncate hover:text-indigo-400">
                      {p.name}
                    </h3>
                    <div className="flex items-baseline gap-2">
                      <span className="text-sm font-black text-zinc-900 dark:text-white">
                        ₹{p.price.toLocaleString('en-IN')}
                      </span>
                      {p.originalPrice > p.price && (
                        <span className="text-xs text-zinc-400 dark:text-slate-500 line-through">
                          ₹{p.originalPrice.toLocaleString('en-IN')}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Quantity Increaser & Controls */}
                <div className="flex items-center justify-between w-full sm:w-auto sm:space-x-4 border-t sm:border-t-0 pt-3 sm:pt-0 border-zinc-100 dark:border-white/5">
                  <div className="flex items-center space-x-2 bg-zinc-100 dark:bg-[#1c1c24] p-1 rounded-xl">
                    <button
                      onClick={() => updateCartQuantity(p.id, item.quantity - 1)}
                      className="p-1 rounded-lg hover:bg-white dark:hover:bg-white/10 text-zinc-600 dark:text-slate-300"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-6 text-center text-xs font-bold text-zinc-900 dark:text-white">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateCartQuantity(p.id, item.quantity + 1)}
                      className="p-1 rounded-lg hover:bg-white dark:hover:bg-white/10 text-zinc-600 dark:text-slate-300"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="text-right min-w-[90px]">
                    <span className="text-sm font-black text-zinc-900 dark:text-white block">
                      ₹{(p.price * item.quantity).toLocaleString('en-IN')}
                    </span>
                  </div>

                  <button
                    onClick={() => removeFromCart(p.id)}
                    className="p-2 text-zinc-400 hover:text-rose-500 rounded-lg hover:bg-zinc-100 dark:hover:bg-white/5 transition-colors"
                    title="Remove item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right: Order Summary */}
        <div className="lg:col-span-4 space-y-5">
          <div className="p-6 rounded-3xl bg-white dark:bg-[#121217] border border-zinc-200 dark:border-white/5 shadow-lg space-y-5">
            <h3 className="font-black text-lg text-zinc-900 dark:text-white">Order Summary</h3>

            {/* Promo Code Form */}
            <form onSubmit={applyPromo} className="space-y-2">
              <label className="text-xs font-bold text-zinc-500 dark:text-slate-400 uppercase tracking-wider">
                Discount / AI Voucher
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  placeholder="Code (try AI10)"
                  className="flex-1 bg-zinc-50 dark:bg-[#1c1c24] border border-zinc-200 dark:border-white/10 rounded-xl px-3 py-2 text-xs font-semibold text-zinc-900 dark:text-white uppercase focus:outline-hidden focus:ring-2 focus:ring-indigo-500"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-zinc-900 dark:bg-[#252530] hover:bg-zinc-800 dark:hover:bg-[#2e2e3d] text-white text-xs font-bold rounded-xl transition-colors"
                >
                  Apply
                </button>
              </div>
              {promoApplied && (
                <span className="text-[11px] text-emerald-500 font-bold block">
                  ✓ Voucher Applied (Saved ₹{discountAmount.toLocaleString('en-IN')})
                </span>
              )}
            </form>

            {/* Price Calculations */}
            <div className="space-y-2 text-xs text-zinc-600 dark:text-slate-400 pt-2 border-t border-zinc-100 dark:border-white/5">
              <div className="flex justify-between">
                <span>Items Subtotal</span>
                <span className="font-semibold text-zinc-900 dark:text-white">
                  ₹{cartTotal.toLocaleString('en-IN')}
                </span>
              </div>

              {discountAmount > 0 && (
                <div className="flex justify-between text-emerald-500 font-bold">
                  <span>AI Voucher Discount</span>
                  <span>- ₹{discountAmount.toLocaleString('en-IN')}</span>
                </div>
              )}

              <div className="flex justify-between">
                <span>Delivery & Shipping</span>
                <span className="text-emerald-500 font-bold">FREE</span>
              </div>

              <div className="flex justify-between">
                <span>Estimated Taxes (GST)</span>
                <span className="text-zinc-500 dark:text-slate-500 font-medium">Included</span>
              </div>

              <div className="flex justify-between text-base font-black text-zinc-900 dark:text-white pt-3 border-t border-zinc-100 dark:border-white/5">
                <span>Final Total</span>
                <span>₹{finalTotal.toLocaleString('en-IN')}</span>
              </div>
            </div>

            {/* Proceed to Checkout Button */}
            <button
              onClick={() => {
                setCheckoutStep('details');
                setIsCheckoutOpen(true);
              }}
              className="w-full py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold text-xs sm:text-sm shadow-lg shadow-indigo-600/25 transition-all flex items-center justify-center gap-2 active:scale-98"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            {/* Security Assurance */}
            <div className="flex items-center justify-center gap-2 text-[11px] text-zinc-400 dark:text-slate-500 font-medium pt-1">
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
              <span>Safe & Secure Simulated Order Flow</span>
            </div>
          </div>
        </div>
      </div>

      {/* Checkout Modal */}
      {isCheckoutOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-md animate-fade-in">
          <div className="relative w-full max-w-lg bg-white dark:bg-[#121217] border border-zinc-200 dark:border-white/10 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto">
            {checkoutStep === 'details' ? (
              <>
                <div className="flex items-center justify-between border-b border-zinc-100 dark:border-white/5 pb-3">
                  <div>
                    <h3 className="text-xl font-black text-zinc-900 dark:text-white">
                      Complete Your Order
                    </h3>
                    <p className="text-xs text-zinc-500 dark:text-slate-400">Total: ₹{finalTotal.toLocaleString('en-IN')}</p>
                  </div>
                  <button
                    onClick={() => setIsCheckoutOpen(false)}
                    className="p-1.5 text-zinc-400 hover:text-white rounded-lg"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <form onSubmit={handleCheckoutSubmit} className="space-y-4">
                  {/* Delivery Info */}
                  <div className="space-y-3">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-slate-400">
                      1. Delivery Address
                    </h4>
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="text"
                        required
                        placeholder="Recipient Name"
                        value={recipientName}
                        onChange={(e) => setRecipientName(e.target.value)}
                        className="bg-zinc-50 dark:bg-[#1c1c24] border border-zinc-200 dark:border-white/10 rounded-xl px-3 py-2 text-xs text-zinc-900 dark:text-white"
                      />
                      <input
                        type="text"
                        required
                        placeholder="Phone Number"
                        value={recipientPhone}
                        onChange={(e) => setRecipientPhone(e.target.value)}
                        className="bg-zinc-50 dark:bg-[#1c1c24] border border-zinc-200 dark:border-white/10 rounded-xl px-3 py-2 text-xs text-zinc-900 dark:text-white"
                      />
                    </div>
                    <input
                      type="text"
                      required
                      placeholder="Street Address, Landmark"
                      value={streetAddress}
                      onChange={(e) => setStreetAddress(e.target.value)}
                      className="w-full bg-zinc-50 dark:bg-[#1c1c24] border border-zinc-200 dark:border-white/10 rounded-xl px-3 py-2 text-xs text-zinc-900 dark:text-white"
                    />
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="text"
                        required
                        placeholder="City"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="bg-zinc-50 dark:bg-[#1c1c24] border border-zinc-200 dark:border-white/10 rounded-xl px-3 py-2 text-xs text-zinc-900 dark:text-white"
                      />
                      <input
                        type="text"
                        required
                        placeholder="PIN Code"
                        value={pincode}
                        onChange={(e) => setPincode(e.target.value)}
                        className="bg-zinc-50 dark:bg-[#1c1c24] border border-zinc-200 dark:border-white/10 rounded-xl px-3 py-2 text-xs text-zinc-900 dark:text-white"
                      />
                    </div>
                  </div>

                  {/* Payment Method */}
                  <div className="space-y-2 pt-2 border-t border-zinc-100 dark:border-white/5">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-slate-400">
                      2. Payment Method
                    </h4>
                    <div className="grid grid-cols-3 gap-2">
                      <button
                        type="button"
                        onClick={() => setPaymentMethod('upi')}
                        className={`p-3 rounded-xl border text-center text-xs font-bold flex flex-col items-center gap-1.5 ${
                          paymentMethod === 'upi'
                            ? 'bg-indigo-50 dark:bg-indigo-500/10 border-indigo-500 text-indigo-600 dark:text-indigo-400'
                            : 'border-zinc-200 dark:border-white/5 text-zinc-600 dark:text-slate-400 bg-zinc-50 dark:bg-[#1c1c24]'
                        }`}
                      >
                        <QrCode className="w-5 h-5" />
                        <span>Instant UPI</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setPaymentMethod('cod')}
                        className={`p-3 rounded-xl border text-center text-xs font-bold flex flex-col items-center gap-1.5 ${
                          paymentMethod === 'cod'
                            ? 'bg-indigo-50 dark:bg-indigo-500/10 border-indigo-500 text-indigo-600 dark:text-indigo-400'
                            : 'border-zinc-200 dark:border-white/5 text-zinc-600 dark:text-slate-400 bg-zinc-50 dark:bg-[#1c1c24]'
                        }`}
                      >
                        <Banknote className="w-5 h-5" />
                        <span>Pay on Delivery</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setPaymentMethod('card')}
                        className={`p-3 rounded-xl border text-center text-xs font-bold flex flex-col items-center gap-1.5 ${
                          paymentMethod === 'card'
                            ? 'bg-indigo-50 dark:bg-indigo-500/10 border-indigo-500 text-indigo-600 dark:text-indigo-400'
                            : 'border-zinc-200 dark:border-white/5 text-zinc-600 dark:text-slate-400 bg-zinc-50 dark:bg-[#1c1c24]'
                        }`}
                      >
                        <CreditCard className="w-5 h-5" />
                        <span>Credit / Debit</span>
                      </button>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={placingOrder}
                    className="w-full py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold text-sm shadow-md transition-all mt-4"
                  >
                    {placingOrder ? 'Processing Order...' : `Place Order (₹${finalTotal.toLocaleString('en-IN')})`}
                  </button>
                </form>
              </>
            ) : (
              /* Success confirmation */
              <div className="text-center py-6 space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-500/10 border dark:border-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto shadow-md">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-black text-zinc-900 dark:text-white">
                  Order Successfully Placed!
                </h3>
                <p className="text-xs text-zinc-500 dark:text-slate-400 max-w-sm mx-auto">
                  Order ID: <span className="font-mono font-bold text-zinc-800 dark:text-slate-200">{placedOrderId}</span>. We will dispatch your items within 24 hours.
                </p>

                <div className="flex gap-3 justify-center pt-2">
                  <button
                    onClick={() => {
                      setIsCheckoutOpen(false);
                      setPage('profile');
                    }}
                    className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs"
                  >
                    View in My Orders
                  </button>
                  <button
                    onClick={() => {
                      setIsCheckoutOpen(false);
                      setPage('explore');
                    }}
                    className="px-5 py-2.5 rounded-xl bg-zinc-100 dark:bg-[#1c1c24] text-zinc-800 dark:text-slate-200 font-bold text-xs"
                  >
                    Continue Shopping
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
