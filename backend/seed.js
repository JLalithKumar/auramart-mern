const mongoose = require('mongoose');
const Product = require('./models/Product');

const sampleProducts = [
  // Electronics
  {
    name: 'Wireless ANC Headphones Pro',
    price: 2499.00,
    discountPrice: 1999.00,
    description: 'Immersive spatial audio with active noise cancellation and 40-hour battery life.',
    category: 'Electronics',
    brand: 'SoundPulse',
    stock: 25,
    images: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80'],
    ratings: 4.8,
    numReviews: 12
  },
  {
    name: 'Ultra Slim Smartwatch Series X',
    price: 2999.00,
    discountPrice: 2699.00,
    description: 'Always-on AMOLED display, heart rate monitor, ECG app, and water resistance up to 50m.',
    category: 'Electronics',
    brand: 'TechCorp',
    stock: 18,
    images: ['https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80'],
    ratings: 4.6,
    numReviews: 8
  },
  // Apparel
  {
    name: 'Premium Organic Cotton Hoodie',
    price: 1499.00,
    discountPrice: 1199.00,
    description: 'Ultra-soft 100% organic heavy fleece hoodie with tailored relaxed fit.',
    category: 'Apparel',
    brand: 'EcoFit',
    stock: 40,
    images: ['https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=800&q=80'],
    ratings: 4.7,
    numReviews: 15
  },
  {
    name: 'Urban Minimalist Sneakers',
    price: 2199.00,
    discountPrice: 1799.00,
    description: 'Breathable mesh upper with cushioned memory foam soles for all-day comfort.',
    category: 'Apparel',
    brand: 'SoleCraft',
    stock: 30,
    images: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80'],
    ratings: 4.9,
    numReviews: 22
  },
  // Books
  {
    name: 'The Art of Clean Architecture: Hardcover Edition',
    price: 899.00,
    discountPrice: 699.00,
    description: 'A comprehensive practical guide to building resilient, scalable, maintainable software systems.',
    category: 'Books',
    brand: 'OReilly Press',
    stock: 50,
    images: ['https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80'],
    ratings: 4.9,
    numReviews: 34
  },
  {
    name: 'Designing Data-Intensive Applications',
    price: 1299.00,
    discountPrice: 999.00,
    description: 'The definitive handbook on distributed data systems, reliability, scalability, and consistency.',
    category: 'Books',
    brand: 'OReilly Press',
    stock: 40,
    images: ['https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&w=800&q=80'],
    ratings: 5.0,
    numReviews: 48
  },
  {
    name: 'Mastering Modern UI & UX Design: Collector Book',
    price: 999.00,
    discountPrice: 799.00,
    description: 'Learn modern design principles, typography, color harmony, micro-interactions, and design systems.',
    category: 'Books',
    brand: 'Design Media',
    stock: 35,
    images: ['https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&w=800&q=80'],
    ratings: 4.8,
    numReviews: 19
  },
  // Home & Kitchen
  {
    name: 'Smart Barista Espresso Machine',
    price: 4999.00,
    discountPrice: 4299.00,
    description: '15-bar Italian pump with digital temperature control and automatic milk frother.',
    category: 'Home & Kitchen',
    brand: 'BrewMaster',
    stock: 12,
    images: ['https://images.unsplash.com/photo-1517668808822-9ebe02f2a698?auto=format&fit=crop&w=800&q=80'],
    ratings: 4.7,
    numReviews: 27
  },
  {
    name: 'High-Speed Countertop Nutri-Blender Pro',
    price: 2499.00,
    discountPrice: 1899.00,
    description: 'High-performance 1200W motor with 6 stainless steel extraction blades for smoothies, shakes, and fresh fruit juices.',
    category: 'Home & Kitchen',
    brand: 'ChefCraft',
    stock: 20,
    images: ['https://images.unsplash.com/photo-1585515320310-259814833e62?auto=format&fit=crop&w=800&q=80'],
    ratings: 4.8,
    numReviews: 31
  },
  // Beauty
  {
    name: 'Hydrating Botanical Face Serum',
    price: 799.00,
    discountPrice: 599.00,
    description: 'Rich in Vitamin C and Hyaluronic Acid to restore skin radiance and moisture.',
    category: 'Beauty',
    brand: 'GlowOrganics',
    stock: 45,
    images: ['https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80'],
    ratings: 4.9,
    numReviews: 41
  },
  {
    name: 'Luxury Rose Water Body Lotion',
    price: 499.00,
    discountPrice: 399.00,
    description: 'Nourishing shea butter cream infused with natural damask rose petals.',
    category: 'Beauty',
    brand: 'LuxeGlow',
    stock: 60,
    images: ['https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=80'],
    ratings: 4.6,
    numReviews: 18
  },
  // Sports
  {
    name: 'Pro Non-Slip Yoga Mat',
    price: 699.00,
    discountPrice: 499.00,
    description: '6mm eco-friendly TPE mat with alignment lines and high-density cushioning.',
    category: 'Sports',
    brand: 'ZenFit',
    stock: 50,
    images: ['https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?auto=format&fit=crop&w=800&q=80'],
    ratings: 4.8,
    numReviews: 29
  },
  {
    name: 'Adjustable Dumbbell Set (5-50 lbs)',
    price: 4499.00,
    discountPrice: 3999.00,
    description: 'Quick-change weight dial system replacing 15 sets of weights for home workouts.',
    category: 'Sports',
    brand: 'IronFlex',
    stock: 15,
    images: ['https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=800&q=80'],
    ratings: 4.9,
    numReviews: 52
  }
];

const seedProducts = async () => {
  try {
    const count = await Product.countDocuments();
    if (count === 0) {
      await Product.insertMany(sampleProducts);
      console.log('✅ Seeded default products in INR for all categories (Electronics, Apparel, Books, Home, Beauty, Sports)');
    }
  } catch (error) {
    console.error('Seeding Error:', error.message);
  }
};

module.exports = seedProducts;
