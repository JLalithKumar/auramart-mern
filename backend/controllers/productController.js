const Product = require('../models/Product');
const cloudinary = require('../config/cloudinary');

// @desc    Get all products with filtering, search, sorting & pagination
// @route   GET /api/products
// @access  Public
const getProducts = async (req, res, next) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    // Search query filter (Sanitized regex search)
    let query = {};

    if (req.query.keyword) {
      const sanitizedKeyword = req.query.keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      query.$or = [
        { name: { $regex: sanitizedKeyword, $options: 'i' } },
        { brand: { $regex: sanitizedKeyword, $options: 'i' } },
        { description: { $regex: sanitizedKeyword, $options: 'i' } }
      ];
    }

    // Category filter
    if (req.query.category) {
      query.category = req.query.category;
    }

    // Price range filter
    if (req.query.minPrice || req.query.maxPrice) {
      query.price = {};
      if (req.query.minPrice) query.price.$gte = Number(req.query.minPrice);
      if (req.query.maxPrice) query.price.$lte = Number(req.query.maxPrice);
    }

    // Sorting
    let sortOptions = { createdAt: -1 }; // Default: Latest
    if (req.query.sort) {
      if (req.query.sort === 'price-asc') sortOptions = { price: 1 };
      else if (req.query.sort === 'price-desc') sortOptions = { price: -1 };
      else if (req.query.sort === 'rating') sortOptions = { ratings: -1 };
    }

    const total = await Product.countDocuments(query);
    const products = await Product.find(query)
      .sort(sortOptions)
      .limit(limit)
      .skip(skip);

    res.json({
      products,
      page,
      pages: Math.ceil(total / limit),
      total
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single product by ID
// @route   GET /api/products/:id
// @access  Public
const getProductById = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);

    if (product) {
      res.json(product);
    } else {
      res.status(404);
      throw new Error('Product not found');
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Create a product (Admin only)
// @route   POST /api/products
// @access  Private/Admin
const createProduct = async (req, res, next) => {
  try {
    const { name, price, discountPrice, description, category, brand, stock, images } = req.body;

    let imageUrls = [];

    // Process uploaded file buffers if provided via Multer
    if (req.files && req.files.length > 0) {
      for (const file of req.files) {
        // Upload to Cloudinary or create dev placeholder URL if mock
        try {
          if (process.env.CLOUDINARY_CLOUD_NAME && process.env.CLOUDINARY_CLOUD_NAME !== 'demo_cloud') {
            const b64 = Buffer.from(file.buffer).toString('base64');
            let dataURI = "data:" + file.mimetype + ";base64," + b64;
            const result = await cloudinary.uploader.upload(dataURI, { folder: 'ecommerce-mern' });
            imageUrls.push(result.secure_url);
          } else {
            // Mock fallback Cloudinary URL for development testing
            imageUrls.push(`https://res.cloudinary.com/demo/image/upload/sample.jpg`);
          }
        } catch (cloudErr) {
          console.error('Cloudinary Upload Warning:', cloudErr.message);
          imageUrls.push(`https://res.cloudinary.com/demo/image/upload/sample.jpg`);
        }
      }
    } else if (images && Array.isArray(images)) {
      imageUrls = images;
    } else if (typeof images === 'string') {
      imageUrls = [images];
    } else {
      imageUrls = ['https://res.cloudinary.com/demo/image/upload/sample.jpg'];
    }

    const product = new Product({
      name: name || 'Sample Product Name',
      price: Number(price) || 0,
      discountPrice: Number(discountPrice) || 0,
      description: description || 'Sample product description',
      category: category || 'General',
      brand: brand || 'Generic',
      stock: Number(stock) || 0,
      images: imageUrls
    });

    const createdProduct = await product.save();
    res.status(201).json(createdProduct);
  } catch (error) {
    next(error);
  }
};

// @desc    Update a product (Admin only)
// @route   PUT /api/products/:id
// @access  Private/Admin
const updateProduct = async (req, res, next) => {
  try {
    const { name, price, discountPrice, description, category, brand, stock, images } = req.body;

    const product = await Product.findById(req.params.id);

    if (product) {
      product.name = name !== undefined ? name : product.name;
      product.price = price !== undefined ? Number(price) : product.price;
      product.discountPrice = discountPrice !== undefined ? Number(discountPrice) : product.discountPrice;
      product.description = description !== undefined ? description : product.description;
      product.category = category !== undefined ? category : product.category;
      product.brand = brand !== undefined ? brand : product.brand;
      product.stock = stock !== undefined ? Number(stock) : product.stock;
      if (images) {
        product.images = Array.isArray(images) ? images : [images];
      }

      const updatedProduct = await product.save();
      res.json(updatedProduct);
    } else {
      res.status(404);
      throw new Error('Product not found');
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a product (Admin only)
// @route   DELETE /api/products/:id
// @access  Private/Admin
const deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);

    if (product) {
      await product.deleteOne();
      res.json({ message: 'Product removed successfully' });
    } else {
      res.status(404);
      throw new Error('Product not found');
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Create new review for a product
// @route   POST /api/products/:id/reviews
// @access  Private (Customer)
const createProductReview = async (req, res, next) => {
  try {
    const { rating, comment } = req.body;

    if (!rating || !comment) {
      res.status(400);
      throw new Error('Please provide rating and comment');
    }

    const product = await Product.findById(req.params.id);

    if (product) {
      const alreadyReviewed = product.reviews.find(
        (r) => r.user.toString() === req.user._id.toString()
      );

      if (alreadyReviewed) {
        res.status(400);
        throw new Error('You have already reviewed this product');
      }

      const review = {
        name: req.user.name,
        rating: Number(rating),
        comment,
        user: req.user._id
      };

      product.reviews.push(review);
      product.numReviews = product.reviews.length;
      product.ratings =
        product.reviews.reduce((acc, item) => item.rating + acc, 0) /
        product.reviews.length;

      await product.save();
      res.status(201).json({ message: 'Review added successfully' });
    } else {
      res.status(404);
      throw new Error('Product not found');
    }
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  createProductReview
};
