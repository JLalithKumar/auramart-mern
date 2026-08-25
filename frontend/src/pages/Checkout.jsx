import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { fetchCart } from '../redux/slices/cartSlice';
import API from '../services/api';
import Loader from '../components/Loader';
import { CreditCard, MapPin, ShieldCheck, Lock, ArrowLeft, ShoppingBag, CheckCircle2 } from 'lucide-react';
import toast from 'react-hot-toast';

const Checkout = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { cart, loading: cartLoading } = useSelector((state) => state.cart);
  const { userInfo } = useSelector((state) => state.auth);

  const [street, setStreet] = useState('');
  const [city, setCity] = useState('Coimbatore');
  const [state, setState] = useState('Tamil Nadu');
  const [zip, setZip] = useState('641001');
  const [country, setCountry] = useState('India');

  const [processing, setProcessing] = useState(false);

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

  const handleCreateOrderAndPay = async (autoPay = false) => {
    if (!street || !city || !state || !zip || !country) {
      toast.error('Please complete all shipping address fields');
      return;
    }

    if (items.length === 0) {
      toast.error('Your cart is empty');
      navigate('/cart');
      return;
    }

    setProcessing(true);
    try {
      // 1. Create Order in Backend
      const { data: order } = await API.post('/orders', {
        shippingAddress: { street, city, state, zip, country },
        paymentMethod: 'Stripe'
      });

      if (autoPay) {
        toast.success('Simulating instant test payment...');
      } else {
        toast.success('Order placed! Initializing Stripe Checkout...');
      }

      // 2. Request Stripe Checkout Session or Auto-Pay
      const { data: session } = await API.post('/payment/create-checkout-session', {
        orderId: order._id,
        autoPay
      });

      if (session && session.url) {
        window.location.href = session.url;
      } else {
        navigate(`/order/${order._id}`);
      }
    } catch (err) {
      toast.error(err.response && err.response.data.message ? err.response.data.message : err.message);
      setProcessing(false);
    }
  };

  if (cartLoading) return <Loader text="Loading checkout details..." />;

  if (items.length === 0) {
    return (
      <div className="max-w-md mx-auto py-16 px-4 text-center space-y-4">
        <div className="p-6 rounded-2xl glass-card text-slate-700 dark:text-slate-300">
          Your cart is empty. Add products before checking out.
        </div>
        <Link to="/" className="inline-block px-4 py-2 rounded-xl gradient-btn text-white text-xs font-semibold">
          Return to Catalog
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Back to Cart */}
      <Link to="/cart" className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400 hover:text-brand-600 dark:hover:text-white transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back to Cart
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Shipping Form */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-6">
          <div className="flex items-center gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
            <div className="p-2.5 rounded-xl bg-brand-500/10 text-brand-600 dark:text-brand-400">
              <MapPin className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">Shipping Address (India)</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">Where should we deliver your order?</p>
            </div>
          </div>

          <form onSubmit={(e) => { e.preventDefault(); handleCreateOrderAndPay(false); }} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                Street Address
              </label>
              <input
                type="text"
                value={street}
                onChange={(e) => setStreet(e.target.value)}
                placeholder="123 MNG Street, Gandhipuram"
                required
                className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 text-sm outline-none focus:border-brand-500"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                  City
                </label>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Coimbatore"
                  required
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 text-sm outline-none focus:border-brand-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                  State / Province
                </label>
                <input
                  type="text"
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  placeholder="Tamil Nadu"
                  required
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 text-sm outline-none focus:border-brand-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                  Postal / PIN Code
                </label>
                <input
                  type="text"
                  value={zip}
                  onChange={(e) => setZip(e.target.value)}
                  placeholder="641001"
                  required
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 text-sm outline-none focus:border-brand-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                  Country
                </label>
                <input
                  type="text"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  placeholder="India"
                  required
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 text-sm outline-none focus:border-brand-500"
                />
              </div>
            </div>

            <div className="pt-4 space-y-3">
              <button
                type="submit"
                disabled={processing}
                className="w-full py-4 rounded-2xl gradient-btn text-white font-bold text-sm shadow-xl hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {processing ? (
                  <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                ) : (
                  <>
                    <CreditCard className="w-5 h-5" />
                    Place Order & Pay ₹{Number(totalPrice).toLocaleString('en-IN')} via Stripe
                  </>
                )}
              </button>

              {/* Dev Instant Auto-Pay Simulation Button */}
              <button
                type="button"
                disabled={processing}
                onClick={() => handleCreateOrderAndPay(true)}
                className="w-full py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2"
              >
                <CheckCircle2 className="w-4 h-4" />
                Simulate Instant Test Payment (Mark as Paid Immediately)
              </button>
            </div>
          </form>
        </div>

        {/* Order Preview Sidebar */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-6 h-fit">
          <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 border-b border-slate-100 dark:border-slate-800 pb-3 flex items-center gap-2">
            <ShoppingBag className="w-4 h-4 text-brand-600 dark:text-brand-400" />
            Items in Order ({items.length})
          </h3>

          <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
            {items.map((item) => {
              if (!item || !item.product) return null;
              const product = item.product;
              const image = product.images && product.images.length > 0 ? product.images[0] : 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80';
              return (
                <div key={item._id} className="flex items-center justify-between text-xs py-1">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <img
                      src={image}
                      alt={product.name || 'Product'}
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80';
                      }}
                      className="w-10 h-10 rounded-lg object-cover bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 shrink-0"
                    />
                    <span className="truncate text-slate-900 dark:text-slate-200 font-semibold">{product.name || 'Product'}</span>
                  </div>
                  <span className="font-bold text-slate-700 dark:text-slate-300 ml-2">x{item.quantity}</span>
                </div>
              );
            })}
          </div>

          <div className="space-y-2 text-xs text-slate-500 dark:text-slate-400 border-t border-slate-100 dark:border-slate-800 pt-4">
            <div className="flex justify-between">
              <span>Items Total:</span>
              <span className="font-semibold text-slate-900 dark:text-slate-200">₹{itemsPrice.toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between">
              <span>Estimated Tax (10% GST):</span>
              <span className="font-semibold text-slate-900 dark:text-slate-200">₹{taxPrice.toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping Fee:</span>
              <span className="font-semibold text-slate-900 dark:text-slate-200">{shippingPrice === 0 ? 'FREE' : `₹${shippingPrice}`}</span>
            </div>
            <div className="flex justify-between font-extrabold text-sm text-slate-900 dark:text-white pt-2 border-t border-slate-100 dark:border-slate-800">
              <span>Total Amount:</span>
              <span className="gradient-text">₹{Number(totalPrice).toLocaleString('en-IN')}</span>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-2">
            <Lock className="w-4 h-4 text-brand-600 dark:text-brand-400 shrink-0" />
            Your payment card will be processed securely via Stripe INR.
          </div>
        </div>

      </div>

    </div>
  );
};

export default Checkout;
