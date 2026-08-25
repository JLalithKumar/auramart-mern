import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import API from '../services/api';
import Loader from '../components/Loader';
import { Package, MapPin, CreditCard, Clock, CheckCircle2, ArrowLeft, ShieldCheck } from 'lucide-react';
import toast from 'react-hot-toast';

const OrderDetail = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [paying, setPaying] = useState(false);

  const fetchOrder = async () => {
    try {
      const { data } = await API.get(`/orders/${id}`);
      setOrder(data);
    } catch (err) {
      setError(err.response && err.response.data.message ? err.response.data.message : err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrder();
  }, [id]);

  const handlePayOrder = async (autoPay = false) => {
    setPaying(true);
    try {
      const { data: session } = await API.post('/payment/create-checkout-session', {
        orderId: order._id,
        autoPay
      });

      if (autoPay) {
        toast.success('Instant payment simulated! Order marked as PAID.');
        fetchOrder();
      } else if (session && session.url) {
        window.location.href = session.url;
      }
    } catch (err) {
      toast.error(err.response && err.response.data.message ? err.response.data.message : err.message);
    } finally {
      setPaying(false);
    }
  };

  if (loading) return <Loader text="Retrieving order receipt..." />;

  if (error) {
    return (
      <div className="max-w-4xl mx-auto py-12 px-4 text-center space-y-4">
        <div className="p-6 rounded-2xl bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 text-red-600 dark:text-red-400 text-xs font-semibold">
          {error}
        </div>
        <Link to="/orders" className="inline-block px-4 py-2 rounded-xl gradient-btn text-white text-xs font-semibold">
          Back to Orders
        </Link>
      </div>
    );
  }

  if (!order) return null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Back Button */}
      <Link to="/orders" className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400 hover:text-brand-600 dark:hover:text-white transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back to My Orders
      </Link>

      {/* Status Bar */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs text-slate-400">Order ID #{order._id}</span>
          <h1 className="text-2xl font-black text-slate-900 dark:text-white">
            Order Total: ₹{order.totalPrice.toLocaleString('en-IN')}
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Placed on {new Date(order.createdAt).toLocaleString('en-IN')}
          </p>
        </div>

        <div className="flex items-center gap-3 flex-wrap">
          <span className={`px-3 py-1.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 ${
            order.isPaid
              ? 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20'
              : 'bg-amber-50 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20'
          }`}>
            {order.isPaid ? <CheckCircle2 className="w-4 h-4" /> : <Clock className="w-4 h-4" />}
            {order.isPaid ? 'Payment Confirmed' : 'Payment Pending'}
          </span>

          <span className="px-3 py-1.5 rounded-xl text-xs font-bold uppercase tracking-wider bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
            STATUS: {order.status}
          </span>
        </div>
      </div>

      {/* Payment Required Action Box (if Unpaid) */}
      {!order.isPaid && (
        <div className="p-6 rounded-3xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 text-amber-900 dark:text-amber-200 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="font-bold text-sm">Payment Action Required</h3>
            <p className="text-xs opacity-80 mt-0.5">Complete your payment via Stripe or run instant test mode to mark order as paid.</p>
          </div>
          <div className="flex items-center gap-3 flex-wrap">
            <button
              onClick={() => handlePayOrder(false)}
              disabled={paying}
              className="px-5 py-2.5 rounded-xl gradient-btn text-white font-bold text-xs shadow-md disabled:opacity-50"
            >
              Pay Now via Stripe
            </button>
            <button
              onClick={() => handlePayOrder(true)}
              disabled={paying}
              className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md transition-all flex items-center gap-1.5 disabled:opacity-50"
            >
              <CheckCircle2 className="w-4 h-4" />
              Simulate Payment (Dev Test Mode)
            </button>
          </div>
        </div>
      )}

      {/* Details Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Items List */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
          <h3 className="font-bold text-slate-900 dark:text-white text-base border-b border-slate-100 dark:border-slate-800 pb-3 flex items-center gap-2">
            <Package className="w-5 h-5 text-brand-600 dark:text-brand-400" />
            Purchased Items ({order.orderItems.length})
          </h3>

          <div className="space-y-3">
            {order.orderItems.map((item, idx) => (
              <div key={idx} className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                <div className="flex items-center gap-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80';
                    }}
                    className="w-14 h-14 rounded-xl object-cover bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shrink-0"
                  />
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-slate-100 text-sm">{item.name}</h4>
                    <span className="text-xs text-slate-500 dark:text-slate-400">
                      ₹{item.price.toLocaleString('en-IN')} x {item.qty}
                    </span>
                  </div>
                </div>

                <span className="font-extrabold text-slate-900 dark:text-white text-sm">
                  ₹{(item.price * item.qty).toLocaleString('en-IN')}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar Summary */}
        <div className="space-y-6">
          
          {/* Shipping Address */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
            <h4 className="font-bold text-slate-900 dark:text-white text-sm flex items-center gap-2">
              <MapPin className="w-4 h-4 text-brand-600 dark:text-brand-400" /> Shipping Address
            </h4>
            <div className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              <p className="font-bold text-slate-900 dark:text-slate-100">{order.user ? order.user.name : 'Customer'}</p>
              <p>{order.shippingAddress.street}</p>
              <p>{order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zip}</p>
              <p>{order.shippingAddress.country}</p>
            </div>
          </div>

          {/* Payment Summary */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
            <h4 className="font-bold text-slate-900 dark:text-white text-sm flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
              <CreditCard className="w-4 h-4 text-brand-600 dark:text-brand-400" /> Payment Summary
            </h4>

            <div className="space-y-2 text-xs text-slate-500 dark:text-slate-400">
              <div className="flex justify-between">
                <span>Items Subtotal:</span>
                <span className="font-semibold text-slate-900 dark:text-slate-200">₹{order.itemsPrice.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between">
                <span>Tax (10% GST):</span>
                <span className="font-semibold text-slate-900 dark:text-slate-200">₹{order.taxPrice.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping:</span>
                <span className="font-semibold text-slate-900 dark:text-slate-200">{order.shippingPrice === 0 ? 'FREE' : `₹${order.shippingPrice}`}</span>
              </div>
              <div className="flex justify-between font-extrabold text-sm text-slate-900 dark:text-white pt-2 border-t border-slate-100 dark:border-slate-800">
                <span>Total Amount:</span>
                <span className="gradient-text">₹{order.totalPrice.toLocaleString('en-IN')}</span>
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};

export default OrderDetail;
