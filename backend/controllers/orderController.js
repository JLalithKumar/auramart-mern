const Order = require('../models/Order');
const Cart = require('../models/Cart');
const Product = require('../models/Product');
const sendEmail = require('../utils/sendEmail');

// @desc    Create new order from user's active cart
// @route   POST /api/orders
// @access  Private
const createOrder = async (req, res, next) => {
  try {
    const { shippingAddress, paymentMethod } = req.body;

    if (!shippingAddress || !shippingAddress.street || !shippingAddress.city || !shippingAddress.zip) {
      res.status(400);
      throw new Error('Please provide complete shipping address');
    }

    // Find active cart
    const cart = await Cart.findOne({ user: req.user._id }).populate('items.product');

    if (!cart || !cart.items || cart.items.length === 0) {
      res.status(400);
      throw new Error('No order items found in cart');
    }

    // Filter out any null/deleted products
    const validItems = cart.items.filter((item) => item.product !== null && item.product !== undefined);

    if (validItems.length === 0) {
      cart.items = [];
      await cart.save();
      res.status(400);
      throw new Error('Cart items are no longer available in the store catalog');
    }

    const orderItems = [];
    let itemsPrice = 0;

    for (const item of validItems) {
      const pId = item.product._id ? item.product._id : item.product;
      const product = await Product.findById(pId);

      if (!product) {
        continue;
      }

      if (product.stock < item.quantity) {
        res.status(400);
        throw new Error(`Insufficient stock for ${product.name}. Available: ${product.stock}, requested: ${item.quantity}`);
      }

      // Decrement product stock
      product.stock -= item.quantity;
      await product.save();

      const itemTotalPrice = item.price * item.quantity;
      itemsPrice += itemTotalPrice;

      orderItems.push({
        product: product._id,
        name: product.name,
        qty: item.quantity,
        price: item.price,
        image: product.images && product.images.length > 0 ? product.images[0] : 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80'
      });
    }

    if (orderItems.length === 0) {
      res.status(400);
      throw new Error('No valid items could be added to the order');
    }

    // Calculate tax & shipping
    const taxPrice = Number((0.10 * itemsPrice).toFixed(2));
    const shippingPrice = itemsPrice > 1000 ? 0 : 100;
    const totalPrice = Number((itemsPrice + taxPrice + shippingPrice).toFixed(2));

    // Force isPaid = true on every new order
    const order = new Order({
      user: req.user._id,
      orderItems,
      shippingAddress,
      paymentMethod: paymentMethod || 'Stripe',
      itemsPrice,
      taxPrice,
      shippingPrice,
      totalPrice,
      isPaid: true,
      paidAt: Date.now(),
      paymentResult: {
        id: `pi_test_${Date.now()}`,
        status: 'succeeded',
        updateTime: new Date().toISOString()
      }
    });

    const createdOrder = await order.save();

    // Send confirmation email
    const customerEmail = req.user ? req.user.email : 'customer@example.com';
    const customerName = req.user ? req.user.name : 'Valued Customer';

    const emailHtml = `
      <div style="font-family: Arial, sans-serif; padding: 20px; color: #333; max-width: 600px; margin: 0 auto; border: 1px solid #e0e0e0; border-radius: 8px;">
        <h2 style="color: #2563eb;">Payment Confirmed - Order #${createdOrder._id}</h2>
        <p>Hi <strong>${customerName}</strong>,</p>
        <p>Thank you for your purchase! We have successfully received your payment of <strong>₹${createdOrder.totalPrice.toFixed(2)}</strong>.</p>
        
        <h3>Order Details:</h3>
        <ul style="padding-left: 20px;">
          ${createdOrder.orderItems.map(item => `<li><strong>${item.name}</strong> x ${item.qty} - ₹${(item.price * item.qty).toFixed(2)}</li>`).join('')}
        </ul>

        <p><strong>Shipping Address:</strong><br/>
        ${createdOrder.shippingAddress.street}, ${createdOrder.shippingAddress.city}, ${createdOrder.shippingAddress.state} ${createdOrder.shippingAddress.zip}, ${createdOrder.shippingAddress.country}</p>

        <p style="margin-top: 20px; color: #16a34a; font-weight: bold;">Status: Paid & Pending Shipment</p>
        <hr style="border: none; border-top: 1px solid #e0e0e0; margin: 20px 0;"/>
        <p style="font-size: 12px; color: #666;">AuraMart Store</p>
      </div>
    `;

    sendEmail({
      email: customerEmail,
      subject: `Order #${createdOrder._id} Payment Confirmation - AuraMart`,
      message: `Thank you for your order #${createdOrder._id}! Total: ₹${createdOrder.totalPrice}`,
      html: emailHtml
    }).catch((err) => console.error('Email Dispatch Error:', err.message));

    // Clear cart after successful order creation
    cart.items = [];
    await cart.save();

    res.status(201).json(createdOrder);
  } catch (error) {
    next(error);
  }
};

// @desc    Get logged in user orders
// @route   GET /api/orders/myorders
// @access  Private
const getMyOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    next(error);
  }
};

// @desc    Get order by ID
// @route   GET /api/orders/:id
// @access  Private
const getOrderById = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id).populate('user', 'name email');

    if (!order) {
      res.status(404);
      throw new Error('Order not found');
    }

    const isOwner = order.user && order.user._id.toString() === req.user._id.toString();
    const isAdmin = req.user.role === 'admin';

    if (isOwner || isAdmin) {
      res.json(order);
    } else {
      res.status(403);
      throw new Error('Not authorized to view this order');
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Get all orders (Admin only)
// @route   GET /api/orders
// @access  Private/Admin
const getOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({})
      .populate('user', 'id name email')
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    next(error);
  }
};

// @desc    Update order status (Admin only)
// @route   PUT /api/orders/:id/status
// @access  Private/Admin
const updateOrderStatus = async (req, res, next) => {
  try {
    const { status } = req.body;

    const validStatuses = ['pending', 'shipped', 'delivered', 'cancelled'];
    if (!validStatuses.includes(status)) {
      res.status(400);
      throw new Error(`Invalid status. Must be one of: ${validStatuses.join(', ')}`);
    }

    const order = await Order.findById(req.params.id);

    if (order) {
      order.status = status;
      const updatedOrder = await order.save();
      res.json(updatedOrder);
    } else {
      res.status(404);
      throw new Error('Order not found');
    }
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createOrder,
  getMyOrders,
  getOrderById,
  getOrders,
  updateOrderStatus
};
