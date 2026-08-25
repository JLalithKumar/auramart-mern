const Cart = require('../models/Cart');
const Product = require('../models/Product');

// @desc    Get logged-in user's cart
// @route   GET /api/cart
// @access  Private
const getCart = async (req, res, next) => {
  try {
    let cart = await Cart.findOne({ user: req.user._id }).populate('items.product');

    if (!cart) {
      cart = await Cart.create({ user: req.user._id, items: [] });
    } else {
      // Filter out orphaned/null products if a test item was deleted from DB
      const initialLen = cart.items.length;
      cart.items = cart.items.filter((item) => item.product !== null && item.product !== undefined);
      if (cart.items.length !== initialLen) {
        await cart.save();
      }
    }

    res.json(cart);
  } catch (error) {
    next(error);
  }
};

// @desc    Add item to cart or update quantity if exists
// @route   POST /api/cart
// @access  Private
const addToCart = async (req, res, next) => {
  try {
    const { productId, quantity } = req.body;
    const qty = Number(quantity) || 1;

    if (!productId) {
      res.status(400);
      throw new Error('Product ID is required');
    }

    const product = await Product.findById(productId);
    if (!product) {
      res.status(404);
      throw new Error('Product not found');
    }

    if (product.stock < qty) {
      res.status(400);
      throw new Error(`Insufficient stock. Only ${product.stock} items available.`);
    }

    let cart = await Cart.findOne({ user: req.user._id });

    if (!cart) {
      cart = new Cart({ user: req.user._id, items: [] });
    }

    // Clean nulls
    cart.items = cart.items.filter((item) => item.product !== null && item.product !== undefined);

    const existingItemIndex = cart.items.findIndex(
      (item) => item.product.toString() === productId
    );

    if (existingItemIndex > -1) {
      cart.items[existingItemIndex].quantity += qty;
      cart.items[existingItemIndex].price = product.discountPrice > 0 ? product.discountPrice : product.price;
    } else {
      const itemPrice = product.discountPrice > 0 ? product.discountPrice : product.price;
      cart.items.push({
        product: productId,
        quantity: qty,
        price: itemPrice
      });
    }

    await cart.save();
    cart = await Cart.findById(cart._id).populate('items.product');
    res.status(200).json(cart);
  } catch (error) {
    next(error);
  }
};

// @desc    Update cart item quantity
// @route   PUT /api/cart/:itemId
// @access  Private
const updateCartItem = async (req, res, next) => {
  try {
    const { quantity } = req.body;
    const newQty = Number(quantity);

    let cart = await Cart.findOne({ user: req.user._id });

    if (!cart) {
      res.status(404);
      throw new Error('Cart not found');
    }

    const itemIndex = cart.items.findIndex(
      (item) => item._id.toString() === req.params.itemId
    );

    if (itemIndex > -1) {
      if (newQty <= 0) {
        cart.items.splice(itemIndex, 1);
      } else {
        const product = await Product.findById(cart.items[itemIndex].product);
        if (product && product.stock < newQty) {
          res.status(400);
          throw new Error(`Insufficient stock. Only ${product.stock} items available.`);
        }
        cart.items[itemIndex].quantity = newQty;
      }

      await cart.save();
      cart = await Cart.findById(cart._id).populate('items.product');
      res.json(cart);
    } else {
      res.status(404);
      throw new Error('Item not found in cart');
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Remove item from cart
// @route   DELETE /api/cart/:itemId
// @access  Private
const removeFromCart = async (req, res, next) => {
  try {
    let cart = await Cart.findOne({ user: req.user._id });

    if (!cart) {
      res.status(404);
      throw new Error('Cart not found');
    }

    cart.items = cart.items.filter(
      (item) => item._id.toString() !== req.params.itemId
    );

    await cart.save();
    cart = await Cart.findById(cart._id).populate('items.product');
    res.json(cart);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getCart,
  addToCart,
  updateCartItem,
  removeFromCart
};
