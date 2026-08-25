import React, { useEffect, useState } from 'react';
import API from '../../services/api';
import Loader from '../../components/Loader';
import { Package, Shield, CheckCircle2, Clock } from 'lucide-react';
import toast from 'react-hot-toast';

const STATUSES = ['pending', 'shipped', 'delivered', 'cancelled'];

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchAllOrders = async () => {
    try {
      const { data } = await API.get('/orders');
      setOrders(data || []);
    } catch (err) {
      setError(err.response && err.response.data.message ? err.response.data.message : err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllOrders();
  }, []);

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await API.put(`/orders/${orderId}/status`, { status: newStatus });
      toast.success(`Order #${orderId.substring(orderId.length - 6)} status updated to "${newStatus}"`);
      setOrders(orders.map(o => o._id === orderId ? { ...o, status: newStatus } : o));
    } catch (err) {
      toast.error(err.response && err.response.data.message ? err.response.data.message : err.message);
    }
  };

  if (loading) return <Loader text="Loading store orders directory..." />;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header Bar */}
      <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 text-xs font-bold uppercase tracking-wider mb-1 border border-amber-500/20">
          <Shield className="w-3.5 h-3.5" /> Order Fulfillment
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">Customer Orders Management</h1>
      </div>

      {/* Orders Data Table */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 dark:bg-slate-950 text-slate-400 uppercase tracking-wider font-semibold border-b border-slate-200 dark:border-slate-800">
              <tr>
                <th className="p-4">Order ID</th>
                <th className="p-4">Customer</th>
                <th className="p-4">Date</th>
                <th className="p-4">Total (₹)</th>
                <th className="p-4">Payment</th>
                <th className="p-4">Fulfillment Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
              {orders.map((ord) => (
                <tr key={ord._id} className="hover:bg-slate-50 dark:hover:bg-slate-950/50 transition-colors">
                  <td className="p-4 font-mono font-bold text-slate-900 dark:text-white">
                    #{ord._id.substring(ord._id.length - 8)}
                  </td>
                  <td className="p-4">
                    <div className="font-bold text-slate-900 dark:text-white">{ord.user ? ord.user.name : 'Customer'}</div>
                    <span className="text-[10px] text-slate-400">{ord.user ? ord.user.email : ''}</span>
                  </td>
                  <td className="p-4 text-slate-500 dark:text-slate-400">
                    {new Date(ord.createdAt).toLocaleDateString('en-IN')}
                  </td>
                  <td className="p-4 font-bold text-slate-900 dark:text-white">
                    ₹{ord.totalPrice.toLocaleString('en-IN')}
                  </td>
                  <td className="p-4">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                      ord.isPaid
                        ? 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20'
                        : 'bg-amber-50 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20'
                    }`}>
                      {ord.isPaid ? 'PAID' : 'UNPAID'}
                    </span>
                  </td>
                  <td className="p-4">
                    <select
                      value={ord.status}
                      onChange={(e) => handleStatusChange(ord._id, e.target.value)}
                      className="px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-900 dark:text-slate-200 outline-none cursor-pointer"
                    >
                      {STATUSES.map(st => (
                        <option key={st} value={st} className="bg-white dark:bg-slate-900 uppercase">
                          {st}
                        </option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};

export default AdminOrders;
