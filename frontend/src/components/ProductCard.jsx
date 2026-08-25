import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addToCartAsync } from '../redux/slices/cartSlice';
import RatingStars from './RatingStars';
import { ShoppingBag } from 'lucide-react';
import toast from 'react-hot-toast';

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { userInfo } = useSelector((state) => state.auth);

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (!userInfo) {
      toast.error('Please log in to add items to your cart');
      navigate('/login');
      return;
    }

    if (product.stock <= 0) {
      toast.error('Sorry, this product is currently out of stock');
      return;
    }

    dispatch(addToCartAsync({ productId: product._id, quantity: 1 }))
      .unwrap()
      .then(() => toast.success(`Added ${product.name} to cart!`))
      .catch((err) => toast.error(err || 'Failed to add item to cart'));
  };

  const imageSrc = product.images && product.images.length > 0 
    ? product.images[0] 
    : 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80';

  const hasDiscount = product.discountPrice && product.discountPrice > 0 && product.discountPrice < product.price;

  return (
    <div className="group rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800/80 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col justify-between h-full">
      <Link to={`/product/${product._id}`} className="block relative overflow-hidden bg-slate-100 dark:bg-slate-950 aspect-square">
        <img
          src={imageSrc}
          alt={product.name}
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80';
          }}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />

        {/* Category Pill */}
        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-white/90 dark:bg-slate-950/80 backdrop-blur-md border border-slate-200 dark:border-slate-700/50 text-[11px] font-semibold text-slate-800 dark:text-slate-200 shadow-xs">
          {product.category}
        </span>

        {/* Discount Tag */}
        {hasDiscount && (
          <span className="absolute top-3 right-3 px-2.5 py-1 rounded-lg bg-rose-600 text-white text-[11px] font-bold shadow-md">
            SALE
          </span>
        )}

        {/* Out of Stock Overlay */}
        {product.stock <= 0 && (
          <div className="absolute inset-0 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center">
            <span className="px-3 py-1.5 rounded-xl bg-red-500/20 border border-red-500/30 text-red-400 text-xs font-bold uppercase tracking-wider">
              Out of Stock
            </span>
          </div>
        )}
      </Link>

      <div className="p-5 flex flex-col flex-1 justify-between space-y-4">
        <div>
          <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
            <span className="font-medium text-slate-500 dark:text-slate-400">{product.brand || 'Generic'}</span>
            <span className={product.stock > 0 ? 'text-emerald-600 dark:text-emerald-400 font-semibold' : 'text-rose-500'}>
              {product.stock > 0 ? `${product.stock} in stock` : 'Unavailable'}
            </span>
          </div>

          <Link to={`/product/${product._id}`}>
            <h3 className="font-bold text-slate-900 dark:text-slate-100 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors line-clamp-1 text-base">
              {product.name}
            </h3>
          </Link>

          <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 mt-1.5 leading-relaxed">
            {product.description}
          </p>
        </div>

        <div className="space-y-3 pt-3 border-t border-slate-100 dark:border-slate-800">
          <RatingStars rating={product.ratings} numReviews={product.numReviews} />

          <div className="flex items-center justify-between">
            <div>
              {hasDiscount ? (
                <div className="flex items-baseline gap-1.5">
                  <span className="text-xl font-extrabold text-slate-900 dark:text-white">₹{product.discountPrice.toLocaleString('en-IN')}</span>
                  <span className="text-xs text-slate-400 line-through">₹{product.price.toLocaleString('en-IN')}</span>
                </div>
              ) : (
                <span className="text-xl font-extrabold text-slate-900 dark:text-white">₹{product.price.toLocaleString('en-IN')}</span>
              )}
            </div>

            <button
              onClick={handleAddToCart}
              disabled={product.stock <= 0}
              className="p-2.5 rounded-xl gradient-btn disabled:opacity-50 disabled:cursor-not-allowed text-white transition-all shadow-md hover:scale-105 active:scale-95"
              title="Add to Cart"
            >
              <ShoppingBag className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
