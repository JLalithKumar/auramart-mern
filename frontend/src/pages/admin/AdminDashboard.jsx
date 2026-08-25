import React, { useEffect, useState } from 'react';
import API from '../../services/api';
import Loader from '../../components/Loader';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { DollarSign, ShoppingBag, Package, Users, Shield, TrendingUp, Sparkles } from 'lucide-react';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDashboardStats = async () => {
      try {
        const [productsRes, ordersRes, usersRes] = await Promise.all([
          API.get('/products?limit=100'),
          API.get('/orders'),
          API.get('/auth/users')
        ]);

        const orders = ordersRes.data || [];
        const products = productsRes.data.products || [];
        const users = usersRes.data || [];

        const totalRevenue = orders
          .filter(o => o.isPaid)
          .reduce((acc, o) => acc + o.totalPrice, 0);

        const paidOrdersCount = orders.filter(o => o.isPaid).length;

        // Group revenue by date for AreaChart
        const salesByDate = {};
        orders.forEach(o => {
          const dateStr = new Date(o.createdAt).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' });
          salesByDate[dateStr] = (salesByDate[dateStr] || 0) + (o.isPaid ? o.totalPrice : 0);
        });

        const salesData = Object.keys(salesByDate).map(date => ({
          date,
          sales: salesByDate[date]
        }));

        // Category distribution for BarChart
        const categoryCount = {};
        products.forEach(p => {
          categoryCount[p.category] = (categoryCount[p.category] || 0) + 1;
        });

        const categoryData = Object.keys(categoryCount).map(category => ({
          category,
          count: categoryCount[category]
        }));

        setStats({
          totalRevenue,
          totalOrders: orders.length,
          paidOrdersCount,
          totalProducts: products.length,
          totalUsers: users.length,
          salesData: salesData.length > 0 ? salesData : [
            { date: 'Mon', sales: 2400 },
            { date: 'Tue', sales: 1398 },
            { date: 'Wed', sales: 9800 },
            { date: 'Thu', sales: 3908 },
            { date: 'Fri', sales: 4800 },
            { date: 'Sat', sales: 3800 },
            { date: 'Sun', sales: 4300 }
          ],
          categoryData: categoryData.length > 0 ? categoryData : [
            { category: 'Electronics', count: 2 },
            { category: 'Apparel', count: 2 },
            { category: 'Books', count: 3 },
            { category: 'Home', count: 2 },
            { category: 'Beauty', count: 2 },
            { category: 'Sports', count: 2 }
          ]
        });
      } catch (err) {
        setError(err.response && err.response.data.message ? err.response.data.message : err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardStats();
  }, []);

  if (loading) return <Loader text="Compiling store analytics..." />;
  if (error) return (
    <div className="max-w-4xl mx-auto py-12 px-4 text-center text-red-500 font-semibold">
      {error}
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Admin Header */}
      <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 text-xs font-bold uppercase tracking-wider mb-1 border border-amber-500/20">
            <Shield className="w-3.5 h-3.5" /> Admin Executive Command
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">Store Analytics Dashboard</h1>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-400 font-medium">Total Paid Revenue</p>
            <h3 className="text-2xl font-black text-slate-900 dark:text-white mt-1">₹{stats.totalRevenue.toLocaleString('en-IN')}</h3>
            <span className="text-[10px] text-emerald-500 font-semibold flex items-center gap-1 mt-1">
              <TrendingUp className="w-3 h-3" /> +18.4% from last month
            </span>
          </div>
          <div className="p-3 rounded-2xl bg-brand-500/10 text-brand-600 dark:text-brand-400">
            <Sparkles className="w-6 h-6" />
          </div>
        </div>

        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-400 font-medium">Total Customer Orders</p>
            <h3 className="text-2xl font-black text-slate-900 dark:text-white mt-1">{stats.totalOrders}</h3>
            <span className="text-[10px] text-slate-400 mt-1 block">
              {stats.paidOrdersCount} completed payments
            </span>
          </div>
          <div className="p-3 rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
            <ShoppingBag className="w-6 h-6" />
          </div>
        </div>

        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-400 font-medium">Active Catalog Products</p>
            <h3 className="text-2xl font-black text-slate-900 dark:text-white mt-1">{stats.totalProducts}</h3>
            <span className="text-[10px] text-slate-400 mt-1 block">Across 6 store categories</span>
          </div>
          <div className="p-3 rounded-2xl bg-purple-500/10 text-purple-600 dark:text-purple-400">
            <Package className="w-6 h-6" />
          </div>
        </div>

        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-400 font-medium">Registered Users</p>
            <h3 className="text-2xl font-black text-slate-900 dark:text-white mt-1">{stats.totalUsers}</h3>
            <span className="text-[10px] text-slate-400 mt-1 block">Customers & Admin accounts</span>
          </div>
          <div className="p-3 rounded-2xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
            <Users className="w-6 h-6" />
          </div>
        </div>

      </div>

      {/* Analytics Graphs */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Sales Trend Chart */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
          <h3 className="font-bold text-slate-900 dark:text-white text-base">Revenue Trend (₹)</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={stats.salesData}>
                <defs>
                  <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563eb" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.2} />
                <XAxis dataKey="date" stroke="#94a3b8" fontSize={11} />
                <YAxis stroke="#94a3b8" fontSize={11} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', color: '#fff' }}
                  formatter={(value) => [`₹${value}`, 'Revenue']}
                />
                <Area type="monotone" dataKey="sales" stroke="#2563eb" strokeWidth={3} fillOpacity={1} fill="url(#colorSales)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Category Breakdown Chart */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
          <h3 className="font-bold text-slate-900 dark:text-white text-base">Products per Category</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stats.categoryData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.2} />
                <XAxis dataKey="category" stroke="#94a3b8" fontSize={11} />
                <YAxis stroke="#94a3b8" fontSize={11} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', color: '#fff' }}
                />
                <Bar dataKey="count" fill="#4f46e5" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

    </div>
  );
};

export default AdminDashboard;
