import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { fetchCart } from '../redux/slices/cartSlice';
import CartItem from '../components/CartItem';
import Loader from '../components/Loader';
import { ShoppingBag, ArrowRight, ArrowLeft, ShieldCheck, Truck } from 'lucide-react';

const Cart = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { cart, loading, error } = useSelector((state) => state.cart);
  const { userInfo } = useSelector((state) => state.auth);

  useEffect(() => {
    if (userInfo) {
      dispatch(fetchCart());
    }
  }, [dispatch, userInfo]);

  const items = cart && cart.items ? cart.items.filter(item => item && item.product) : [];

  const itemsPrice = items.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const taxPrice = Number((0.10 * itemsPrice).toFixed(2));
  const shippingPrice = itemsPrice > 1000 || itemsPrice === 0 ? 0 : 100;
  const totalPrice = (itemsPrice + taxPrice + shippingPrice).toFixed(2);

  if (loading) return <Loader text="Loading your shopping cart..." />;

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-md mx-auto text-center space-y-5 bg-white dark:bg-slate-900/60 p-10 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xs">
          <div className="w-20 h-20 rounded-full bg-brand-500/10 text-brand-600 dark:text-brand-400 mx-auto flex items-center justify-center">
            <ShoppingBag className="w-10 h-10" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Your Shopping Cart is Empty</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            Looks like you haven't added any products to your cart yet. Explore our curated collections!
          </p>
          <Link to="/" className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl gradient-btn text-white text-xs font-bold shadow-lg">
            <ArrowLeft className="w-4 h-4" /> Start Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">Shopping Cart</h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">Review your selected items before proceeding to checkout</p>
        </div>
        <Link to="/" className="text-xs font-semibold text-brand-600 dark:text-brand-400 hover:underline flex items-center gap-1">
          <ArrowLeft className="w-4 h-4" /> Continue Shopping
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Cart Item Rows */}
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <CartItem key={item._id} item={item} />
          ))}

          {/* Shipping Banner */}
          <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20 text-emerald-800 dark:text-emerald-300 text-xs flex items-center gap-3">
            <Truck className="w-5 h-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
            <span>
              {itemsPrice >= 1000
                ? '🎉 Congratulations! You qualified for Free Express Shipping.'
                : `Add ₹${(1000 - itemsPrice).toLocaleString('en-IN')} more to unlock FREE Express Shipping!`}
            </span>
          </div>
        </div>

        {/* Order Summary Card */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-6 h-fit">
          <h3 className="text-base font-bold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-3">
            Order Summary
          </h3>

          <div className="space-y-3 text-xs text-slate-600 dark:text-slate-400">
            <div className="flex justify-between">
              <span>Items Total ({items.reduce((acc, item) => acc + item.quantity, 0)} items):</span>
              <span className="font-semibold text-slate-900 dark:text-white">₹{itemsPrice.toLocaleString('en-IN')}</span>
            </div>

            <div className="flex justify-between">
              <span>Estimated Tax (10% GST):</span>
              <span className="font-semibold text-slate-900 dark:text-white">₹{taxPrice.toLocaleString('en-IN')}</span>
            </div>

            <div className="flex justify-between">
              <span>Shipping Fee:</span>
              <span className="font-semibold text-slate-900 dark:text-white">
                {shippingPrice === 0 ? <strong className="text-emerald-600 dark:text-emerald-400">FREE</strong> : `₹${shippingPrice}`}
              </span>
            </div>

            <div className="flex justify-between text-base font-extrabold text-slate-900 dark:text-white pt-3 border-t border-slate-100 dark:border-slate-800">
              <span>Estimated Total:</span>
              <span className="gradient-text">₹{Number(totalPrice).toLocaleString('en-IN')}</span>
            </div>
          </div>

          <button
            onClick={() => navigate('/checkout')}
            className="w-full py-4 rounded-2xl gradient-btn text-white font-bold text-sm shadow-xl hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-2"
          >
            Proceed to Checkout
            <ArrowRight className="w-4 h-4" />
          </button>

          <div className="flex items-center justify-center gap-2 text-[11px] text-slate-400">
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            <span>Encrypted Stripe PCI-DSS Checkout</span>
          </div>
        </div>

      </div>

    </div>
  );
};

export default Cart;
