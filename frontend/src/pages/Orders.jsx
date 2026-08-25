import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import API from '../services/api';
import Loader from '../components/Loader';
import { Package, ArrowRight, Clock, CheckCircle2, AlertCircle } from 'lucide-react';
import toast from 'react-hot-toast';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const { data } = await API.get('/orders/myorders');
        setOrders(data);
      } catch (err) {
        setError(err.response && err.response.data.message ? err.response.data.message : err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  if (loading) return <Loader text="Loading your order history..." />;

  if (error) {
    return (
      <div className="max-w-4xl mx-auto py-12 px-4 text-center">
        <div className="p-6 rounded-2xl bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 text-red-600 dark:text-red-400 text-xs font-semibold">
          {error}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-3">
          <Package className="w-8 h-8 text-brand-600 dark:text-brand-400" />
          My Orders History
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Track fulfillment progress and inspect past purchase receipts</p>
      </div>

      {orders.length === 0 ? (
        <div className="max-w-md mx-auto py-12 text-center space-y-4 bg-white dark:bg-slate-900/60 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xs">
          <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-800 mx-auto flex items-center justify-center text-slate-400">
            <Package className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">No Orders Found</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">You haven't placed any orders yet.</p>
          <Link to="/" className="inline-block px-4 py-2.5 rounded-xl gradient-btn text-white text-xs font-bold shadow-md">
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order._id} className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs hover:border-brand-500/50 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-3 flex-wrap">
                  <span className="font-bold text-slate-900 dark:text-slate-100 text-sm">
                    Order #{order._id.substring(order._id.length - 8)}
                  </span>
                  <span className="text-xs text-slate-400">
                    • {new Date(order.createdAt).toLocaleDateString('en-IN')}
                  </span>
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                    order.isPaid
                      ? 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20'
                      : 'bg-amber-50 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20'
                  }`}>
                    {order.isPaid ? 'PAID' : 'UNPAID'}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
                    {order.status}
                  </span>
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  {order.orderItems.length} {order.orderItems.length === 1 ? 'item' : 'items'} • Total Amount: <strong className="text-slate-900 dark:text-white">₹{order.totalPrice.toLocaleString('en-IN')}</strong>
                </div>
              </div>

              <Link
                to={`/order/${order._id}`}
                className="px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 hover:bg-brand-600 hover:text-white dark:hover:bg-brand-600 dark:hover:text-white text-xs font-semibold transition-all flex items-center justify-center gap-1.5 self-start sm:self-auto"
              >
                Inspect Order <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ))}
        </div>
      )}

    </div>
  );
};

export default Orders;
