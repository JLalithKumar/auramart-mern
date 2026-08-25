import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../redux/slices/productSlice';
import ProductCard from '../components/ProductCard';
import Loader from '../components/Loader';
import { Search, SlidersHorizontal, ArrowUpDown, RefreshCw, ChevronLeft, ChevronRight, ShoppingBag, ShieldCheck, Zap } from 'lucide-react';

const CATEGORIES = ['All', 'Electronics', 'Apparel', 'Books', 'Home & Kitchen', 'Beauty', 'Sports'];

const Home = () => {
  const dispatch = useDispatch();
  const { products, loading, error, page, pages, total } = useSelector((state) => state.products);

  const [keyword, setKeyword] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [sort, setSort] = useState('latest');
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    dispatch(fetchProducts({
      keyword,
      category: selectedCategory === 'All' ? '' : selectedCategory,
      minPrice,
      maxPrice,
      sort,
      page: currentPage
    }));
  }, [dispatch, selectedCategory, sort, currentPage]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setCurrentPage(1);
    dispatch(fetchProducts({
      keyword,
      category: selectedCategory === 'All' ? '' : selectedCategory,
      minPrice,
      maxPrice,
      sort,
      page: 1
    }));
  };

  const handleResetFilters = () => {
    setKeyword('');
    setSelectedCategory('All');
    setMinPrice('');
    setMaxPrice('');
    setSort('latest');
    setCurrentPage(1);
    dispatch(fetchProducts({ page: 1 }));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      
      {/* Hero Banner */}
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 dark:from-slate-900 dark:via-indigo-950 dark:to-slate-900 p-8 sm:p-14 text-white shadow-xl border border-blue-500/20 dark:border-slate-800">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 dark:bg-brand-500/20 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-purple-400/20 dark:bg-purple-500/20 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 max-w-2xl space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/20 dark:bg-white/10 backdrop-blur-md border border-white/30 dark:border-white/20 text-white text-xs font-semibold">
            <Zap className="w-3.5 h-3.5 text-amber-300 fill-amber-300" /> Welcome to AuraMart Premium Store
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight text-white">
            Discover Quality Products <span className="text-amber-300 dark:text-transparent dark:bg-gradient-to-r dark:from-blue-400 dark:via-indigo-300 dark:to-purple-400 dark:bg-clip-text">For Every Lifestyle</span>
          </h1>
          <p className="text-blue-100 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
            Explore curated collections across Electronics, Fashion, Books, Home, Beauty, and Sports with instant Stripe checkout and 24-hour dispatch.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            {/* Guaranteed High-Contrast CTA Button */}
            <a
              href="#catalog"
              style={{ backgroundColor: '#ffffff', color: '#0f172a' }}
              className="px-6 py-3 rounded-2xl font-black text-xs shadow-xl flex items-center gap-2 transition-all hover:scale-105 hover:bg-slate-100 cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4 text-blue-600" />
              <span>Shop Catalog</span>
            </a>

            <div className="flex items-center gap-2 text-xs text-blue-100 dark:text-slate-300 font-medium">
              <ShieldCheck className="w-4 h-4 text-emerald-300 dark:text-emerald-400" /> 100% Verified Buyer Protection
            </div>
          </div>
        </div>
      </div>

      {/* Filter & Search Toolbar */}
      <div id="catalog" className="space-y-6">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-4 p-4 rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 shadow-xs">
          
          {/* Search Input */}
          <form onSubmit={handleSearchSubmit} className="relative w-full lg:w-96">
            <input
              type="text"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              placeholder="Search products by name, category, or brand..."
              className="w-full pl-10 pr-24 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 text-xs placeholder-slate-400 outline-none focus:border-brand-500 transition-all"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <button
              type="submit"
              className="absolute right-1.5 top-1.5 px-3 py-1.5 rounded-lg gradient-btn text-white text-xs font-semibold shadow-xs"
            >
              Search
            </button>
          </form>

          {/* Sort & Price Range controls */}
          <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
            
            {/* Price Inputs */}
            <div className="flex items-center gap-2 bg-slate-50 dark:bg-slate-950 p-1.5 rounded-xl border border-slate-200 dark:border-slate-800">
              <span className="text-xs text-slate-400 px-1">₹</span>
              <input
                type="number"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
                placeholder="Min"
                className="w-16 bg-transparent text-xs text-slate-900 dark:text-slate-200 outline-none"
              />
              <span className="text-slate-400">-</span>
              <input
                type="number"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                placeholder="Max"
                className="w-16 bg-transparent text-xs text-slate-900 dark:text-slate-200 outline-none"
              />
            </div>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-2 bg-slate-50 dark:bg-slate-950 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800">
              <ArrowUpDown className="w-3.5 h-3.5 text-slate-400" />
              <select
                value={sort}
                onChange={(e) => { setSort(e.target.value); setCurrentPage(1); }}
                className="bg-transparent text-xs text-slate-800 dark:text-slate-200 font-medium outline-none cursor-pointer"
              >
                <option value="latest" className="bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100">Latest Arrival</option>
                <option value="price-asc" className="bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100">Price: Low to High</option>
                <option value="price-desc" className="bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100">Price: High to Low</option>
                <option value="rating" className="bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100">Highest Rated</option>
              </select>
            </div>

            <button
              onClick={handleResetFilters}
              className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
              title="Reset Filters"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => { setSelectedCategory(cat); setCurrentPage(1); }}
              className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                selectedCategory === cat
                  ? 'gradient-btn text-white shadow-md shadow-brand-500/20'
                  : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 border border-slate-200 dark:border-slate-800 shadow-xs'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Main Product Grid */}
      {loading ? (
        <Loader text="Fetching catalog items..." />
      ) : error ? (
        <div className="p-8 rounded-2xl bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 text-center text-red-600 dark:text-red-400 font-medium text-sm">
          {error}
        </div>
      ) : products.length === 0 ? (
        <div className="py-16 text-center space-y-4 bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 shadow-xs">
          <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-800 mx-auto flex items-center justify-center text-slate-400">
            <SlidersHorizontal className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-slate-200">No Products Found</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
            We couldn't find any products in category "{selectedCategory}". Try choosing another category or resetting filters.
          </p>
          <button
            onClick={handleResetFilters}
            className="px-4 py-2 rounded-xl gradient-btn text-white text-xs font-semibold shadow-md"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>

          {/* Pagination Controls */}
          {pages > 1 && (
            <div className="flex items-center justify-center gap-2 pt-6">
              <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                className="p-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              {Array.from({ length: pages }, (_, i) => i + 1).map((pageNum) => (
                <button
                  key={pageNum}
                  onClick={() => setCurrentPage(pageNum)}
                  className={`w-9 h-9 rounded-xl text-xs font-bold transition-all ${
                    currentPage === pageNum
                      ? 'gradient-btn text-white shadow-md'
                      : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                  }`}
                >
                  {pageNum}
                </button>
              ))}

              <button
                disabled={currentPage === pages}
                onClick={() => setCurrentPage((prev) => Math.min(prev + 1, pages))}
                className="p-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>
      )}

    </div>
  );
};

export default Home;
