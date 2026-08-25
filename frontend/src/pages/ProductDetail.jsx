import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProductById, createReviewAsync, resetProductDetails } from '../redux/slices/productSlice';
import { addToCartAsync } from '../redux/slices/cartSlice';
import RatingStars from '../components/RatingStars';
import Loader from '../components/Loader';
import { ShoppingBag, ArrowLeft, Check, AlertTriangle, MessageSquare, ShieldCheck, Truck } from 'lucide-react';
import toast from 'react-hot-toast';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { product, loading, error, reviewSuccess } = useSelector((state) => state.products);
  const { userInfo } = useSelector((state) => state.auth);

  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);

  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submittingReview, setSubmittingReview] = useState(false);

  useEffect(() => {
    dispatch(fetchProductById(id));

    return () => {
      dispatch(resetProductDetails());
    };
  }, [dispatch, id]);

  useEffect(() => {
    if (reviewSuccess) {
      toast.success('Review submitted successfully!');
      setComment('');
      setRating(5);
      dispatch(fetchProductById(id));
    }
  }, [reviewSuccess, dispatch, id]);

  const handleAddToCart = () => {
    if (!userInfo) {
      toast.error('Please log in to add items to your cart');
      navigate(`/login?redirect=/product/${id}`);
      return;
    }

    dispatch(addToCartAsync({ productId: id, quantity }))
      .unwrap()
      .then(() => toast.success(`Added ${quantity} x ${product.name} to cart!`))
      .catch((err) => toast.error(err || 'Failed to add item to cart'));
  };

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!userInfo) {
      toast.error('Please log in to submit a review');
      navigate('/login');
      return;
    }
    if (!comment.trim()) {
      toast.error('Please write a comment for your review');
      return;
    }
    setSubmittingReview(true);
    dispatch(createReviewAsync({ productId: id, rating, comment }))
      .unwrap()
      .catch((err) => toast.error(err || 'Failed to submit review'))
      .finally(() => setSubmittingReview(false));
  };

  if (loading) return <Loader text="Fetching product details..." />;
  if (error) return (
    <div className="max-w-4xl mx-auto py-12 px-4 text-center">
      <div className="p-6 rounded-2xl bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 text-red-600 dark:text-red-400 font-semibold mb-4">
        {error}
      </div>
      <Link to="/" className="px-4 py-2 rounded-xl gradient-btn text-white text-xs font-semibold">
        Back to Catalog
      </Link>
    </div>
  );

  if (!product) return null;

  const images = product.images && product.images.length > 0 
    ? product.images 
    : ['https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80'];

  const hasDiscount = product.discountPrice && product.discountPrice > 0 && product.discountPrice < product.price;
  const currentPrice = hasDiscount ? product.discountPrice : product.price;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      
      {/* Back Button */}
      <Link to="/" className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400 hover:text-brand-600 dark:hover:text-white transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back to Catalog
      </Link>

      {/* Main Product Info Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        
        {/* Image Gallery */}
        <div className="space-y-4">
          <div className="aspect-square rounded-3xl overflow-hidden bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 flex items-center justify-center shadow-xs">
            <img
              src={images[selectedImage] || images[0]}
              alt={product.name}
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80';
              }}
              className="w-full h-full object-contain object-center rounded-2xl"
            />
          </div>

          {/* Thumbnails */}
          {images.length > 1 && (
            <div className="flex items-center gap-3 overflow-x-auto pb-2">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  className={`w-16 h-16 rounded-xl overflow-hidden border-2 transition-all shrink-0 ${
                    selectedImage === idx ? 'border-brand-600 scale-105' : 'border-slate-200 dark:border-slate-800 opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="Thumbnail" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Details Sidebar */}
        <div className="space-y-6 flex flex-col justify-between">
          <div className="space-y-4">
            
            <div className="flex items-center justify-between">
              <span className="px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-brand-600 dark:text-brand-400 text-xs font-semibold border border-slate-200 dark:border-slate-700">
                {product.category}
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">Brand: <strong className="text-slate-900 dark:text-slate-200">{product.brand || 'Generic'}</strong></span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-snug">
              {product.name}
            </h1>

            <RatingStars rating={product.ratings} numReviews={product.numReviews} size="md" />

            {/* Price Card */}
            <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs flex items-baseline gap-4">
              <span className="text-3xl font-black text-slate-900 dark:text-white">₹{currentPrice.toLocaleString('en-IN')}</span>
              {hasDiscount && (
                <span className="text-base text-slate-400 line-through">₹{product.price.toLocaleString('en-IN')}</span>
              )}
              {hasDiscount && (
                <span className="ml-auto px-2.5 py-1 rounded-lg bg-rose-50 dark:bg-rose-500/20 text-rose-600 dark:text-rose-400 text-xs font-bold">
                  Save ₹{(product.price - product.discountPrice).toLocaleString('en-IN')}
                </span>
              )}
            </div>

            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed pt-2">
              {product.description}
            </p>
          </div>

          {/* Action Box */}
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-5">
            
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-500 dark:text-slate-400">Stock Availability:</span>
              <span className={`font-semibold flex items-center gap-1.5 ${product.stock > 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-500'}`}>
                {product.stock > 0 ? (
                  <>
                    <Check className="w-4 h-4" /> In Stock ({product.stock} units)
                  </>
                ) : (
                  <>
                    <AlertTriangle className="w-4 h-4" /> Out of Stock
                  </>
                )}
              </span>
            </div>

            {/* Quantity Selector & Add to Cart CTA */}
            {product.stock > 0 && (
              <div className="flex flex-col sm:flex-row items-center gap-4">
                <div className="flex items-center gap-3 bg-slate-50 dark:bg-slate-950 px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-800 w-full sm:w-auto justify-between">
                  <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">Qty:</span>
                  <select
                    value={quantity}
                    onChange={(e) => setQuantity(Number(e.target.value))}
                    className="bg-transparent text-sm font-bold text-slate-900 dark:text-white outline-none cursor-pointer"
                  >
                    {Array.from({ length: Math.min(product.stock, 10) }, (_, i) => i + 1).map((n) => (
                      <option key={n} value={n} className="bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100">{n}</option>
                    ))}
                  </select>
                </div>

                <button
                  onClick={handleAddToCart}
                  className="flex-1 w-full py-3.5 rounded-2xl gradient-btn text-white font-bold text-sm shadow-xl hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-2"
                >
                  <ShoppingBag className="w-5 h-5" />
                  Add to Shopping Cart
                </button>
              </div>
            )}

            <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
              <span className="flex items-center gap-1.5"><Truck className="w-4 h-4 text-brand-600 dark:text-brand-400" /> Free Shipping over ₹1,000</span>
              <span className="flex items-center gap-1.5"><ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" /> 1-Year Guarantee</span>
            </div>

          </div>
        </div>

      </div>

      {/* Customer Reviews */}
      <div className="pt-10 border-t border-slate-200 dark:border-slate-800 space-y-8">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-brand-600 dark:text-brand-400" />
            Customer Reviews ({product.numReviews})
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          <div className="lg:col-span-2 space-y-4">
            {product.reviews && product.reviews.length > 0 ? (
              product.reviews.map((rev) => (
                <div key={rev._id} className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-900 dark:text-slate-100 text-sm">{rev.name}</span>
                    <span className="text-[11px] text-slate-400">
                      {new Date(rev.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <RatingStars rating={rev.rating} />
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed pt-1">
                    {rev.comment}
                  </p>
                </div>
              ))
            ) : (
              <div className="p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center text-slate-500 dark:text-slate-400 text-xs">
                No reviews yet for this product. Be the first customer to leave a review!
              </div>
            )}
          </div>

          <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-4 h-fit">
            <h3 className="font-bold text-slate-900 dark:text-slate-100 text-base">Write a Review</h3>

            {userInfo ? (
              <form onSubmit={handleReviewSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1.5">Rating (1 to 5 Stars)</label>
                  <select
                    value={rating}
                    onChange={(e) => setRating(Number(e.target.value))}
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-200 text-xs font-semibold outline-none"
                  >
                    <option value={5}>5 Stars - Excellent</option>
                    <option value={4}>4 Stars - Good</option>
                    <option value={3}>3 Stars - Average</option>
                    <option value={2}>2 Stars - Poor</option>
                    <option value={1}>1 Star - Terrible</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1.5">Your Review Comment</label>
                  <textarea
                    rows={4}
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Share details of your experience with this product..."
                    required
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-200 text-xs outline-none focus:border-brand-500"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submittingReview}
                  className="w-full py-2.5 rounded-xl gradient-btn text-white font-semibold text-xs shadow-md disabled:opacity-50"
                >
                  {submittingReview ? 'Submitting...' : 'Submit Review'}
                </button>
              </form>
            ) : (
              <div className="text-xs text-slate-500 dark:text-slate-400 space-y-3">
                <p>Please log in to submit a review for this product.</p>
                <Link
                  to={`/login?redirect=/product/${id}`}
                  className="block text-center py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-brand-600 dark:text-brand-400 font-semibold hover:bg-slate-200 dark:hover:bg-slate-700"
                >
                  Log In to Review
                </Link>
              </div>
            )}
          </div>

        </div>
      </div>

    </div>
  );
};

export default ProductDetail;
