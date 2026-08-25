import React from 'react';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { updateCartItemAsync, removeFromCartAsync } from '../redux/slices/cartSlice';
import { Trash2, Plus, Minus } from 'lucide-react';
import toast from 'react-hot-toast';

const CartItem = ({ item }) => {
  const dispatch = useDispatch();

  if (!item || !item.product) return null;
  const product = item.product;

  const handleQuantityChange = (newQty) => {
    if (newQty < 1) return;
    if (product.stock < newQty) {
      toast.error(`Only ${product.stock} units available`);
      return;
    }
    dispatch(updateCartItemAsync({ itemId: item._id, quantity: newQty }))
      .unwrap()
      .catch((err) => toast.error(err || 'Failed to update quantity'));
  };

  const handleRemove = () => {
    dispatch(removeFromCartAsync(item._id))
      .unwrap()
      .then(() => toast.success(`Removed ${product.name} from cart`))
      .catch((err) => toast.error(err || 'Failed to remove item'));
  };

  const imageSrc = product.images && product.images.length > 0 
    ? product.images[0] 
    : 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80';

  const itemTotal = item.price * item.quantity;

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs gap-4 transition-colors">
      
      {/* Product Image & Title */}
      <div className="flex items-center gap-4 w-full sm:w-auto">
        <Link to={`/product/${product._id}`} className="w-16 h-16 rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 shrink-0">
          <img
            src={imageSrc}
            alt={product.name}
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80';
            }}
            className="w-full h-full object-cover object-center"
          />
        </Link>

        <div className="min-w-0 flex-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-brand-600 dark:text-brand-400">
            {product.category}
          </span>
          <Link to={`/product/${product._id}`}>
            <h4 className="font-bold text-slate-900 dark:text-slate-100 hover:text-brand-600 dark:hover:text-brand-400 transition-colors text-sm line-clamp-1">
              {product.name}
            </h4>
          </Link>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            ₹{item.price.toLocaleString('en-IN')} each
          </span>
        </div>
      </div>

      {/* Quantity Controls & Price */}
      <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100 dark:border-slate-800">
        
        {/* Counter */}
        <div className="flex items-center gap-2 bg-slate-50 dark:bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-800">
          <button
            onClick={() => handleQuantityChange(item.quantity - 1)}
            disabled={item.quantity <= 1}
            className="text-slate-400 hover:text-slate-900 dark:hover:text-white disabled:opacity-30"
          >
            <Minus className="w-3.5 h-3.5" />
          </button>

          <span className="text-xs font-bold text-slate-900 dark:text-white w-6 text-center">
            {item.quantity}
          </span>

          <button
            onClick={() => handleQuantityChange(item.quantity + 1)}
            disabled={item.quantity >= product.stock}
            className="text-slate-400 hover:text-slate-900 dark:hover:text-white disabled:opacity-30"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Item Total Price */}
        <div className="text-right min-w-[80px]">
          <span className="block font-extrabold text-slate-900 dark:text-white text-sm">
            ₹{itemTotal.toLocaleString('en-IN')}
          </span>
        </div>

        {/* Trash Action */}
        <button
          onClick={handleRemove}
          className="p-2 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-500/10 transition-colors"
          title="Remove Item"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
};

export default CartItem;
