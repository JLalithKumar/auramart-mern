import React from 'react';
import { Link } from 'react-router-dom';
import AuraLogo from './AuraLogo';
import { ShieldCheck, Truck, RefreshCw, Lock } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="mt-20 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-700 dark:text-slate-300 transition-colors">
      
      {/* Value Proposition Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 border-b border-slate-200 dark:border-slate-800">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex items-center gap-4 p-5 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 shadow-xs">
            <div className="p-3 rounded-xl bg-brand-500/10 text-brand-600 dark:text-brand-400">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-slate-900 dark:text-slate-100 text-sm">Free Express Shipping</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400">Complimentary delivery on all orders over $100</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-5 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 shadow-xs">
            <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-slate-900 dark:text-slate-100 text-sm">100% Encrypted Checkout</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400">256-bit SSL PCI-DSS certified Stripe gateway</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-5 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 shadow-xs">
            <div className="p-3 rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400">
              <RefreshCw className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-slate-900 dark:text-slate-100 text-sm">30-Day Money Back</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400">Hassle-free instant returns and exchanges</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Brand Info */}
          <div className="space-y-4">
            <Link to="/">
              <AuraLogo />
            </Link>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed pt-1">
              Your premier destination for high-performance electronics, fashion, books, home essentials, and sporting gear.
            </p>
            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <Lock className="w-3.5 h-3.5 text-emerald-500" />
              <span>Verified SSL Secure Merchant</span>
            </div>
          </div>

          {/* Customer Care */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-slate-100">Customer Service</h3>
            <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400">
              <li><Link to="/orders" className="hover:text-brand-600 dark:hover:text-white transition-colors">Track Your Order</Link></li>
              <li><a href="#shipping" className="hover:text-brand-600 dark:hover:text-white transition-colors">Shipping & Delivery Rates</a></li>
              <li><a href="#returns" className="hover:text-brand-600 dark:hover:text-white transition-colors">30-Day Return Policy</a></li>
              <li><a href="#faq" className="hover:text-brand-600 dark:hover:text-white transition-colors">Help Center & FAQ</a></li>
              <li><a href="#contact" className="hover:text-brand-600 dark:hover:text-white transition-colors">Contact Support</a></li>
            </ul>
          </div>

          {/* Shop Categories */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-slate-100">Shop Categories</h3>
            <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400">
              <li><Link to="/?category=Electronics" className="hover:text-brand-600 dark:hover:text-white transition-colors">Electronics & Gadgets</Link></li>
              <li><Link to="/?category=Apparel" className="hover:text-brand-600 dark:hover:text-white transition-colors">Apparel & Footwear</Link></li>
              <li><Link to="/?category=Books" className="hover:text-brand-600 dark:hover:text-white transition-colors">Books & Literature</Link></li>
              <li><Link to="/?category=Home%20%26%20Kitchen" className="hover:text-brand-600 dark:hover:text-white transition-colors">Home & Kitchen Appliances</Link></li>
              <li><Link to="/?category=Beauty" className="hover:text-brand-600 dark:hover:text-white transition-colors">Beauty & Skincare</Link></li>
              <li><Link to="/?category=Sports" className="hover:text-brand-600 dark:hover:text-white transition-colors">Sports & Outdoors</Link></li>
            </ul>
          </div>

          {/* Contact & Payment Methods */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-slate-100">Newsletter & Payment</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Subscribe for exclusive flash sale discounts and new product drops.
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs outline-none focus:border-brand-500"
              />
              <button className="px-3 py-2 rounded-xl gradient-btn text-white text-xs font-semibold shrink-0 shadow-md">
                Join
              </button>
            </div>

            <div className="pt-2">
              <p className="text-[11px] font-semibold text-slate-400 mb-1.5">Accepted Payment Gateways:</p>
              <div className="flex items-center gap-2">
                <span className="px-2 py-1 rounded bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-[10px] font-bold text-slate-700 dark:text-slate-300">VISA</span>
                <span className="px-2 py-1 rounded bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-[10px] font-bold text-slate-700 dark:text-slate-300">Mastercard</span>
                <span className="px-2 py-1 rounded bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-[10px] font-bold text-indigo-600 dark:text-indigo-400">Stripe</span>
                <span className="px-2 py-1 rounded bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-[10px] font-bold text-slate-700 dark:text-slate-300">Apple Pay</span>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Copyright Bar */}
      <div className="border-t border-slate-200 dark:border-slate-800 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
          <p>&copy; {new Date().getFullYear()} AuraMart Inc. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a href="#privacy" className="hover:underline">Privacy Policy</a>
            <a href="#terms" className="hover:underline">Terms of Service</a>
            <a href="#cookies" className="hover:underline">Cookie Preferences</a>
          </div>
        </div>
      </div>

    </footer>
  );
};

export default Footer;
