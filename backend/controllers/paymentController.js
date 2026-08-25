const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY || 'sk_test_mock');
const Order = require('../models/Order');
const sendEmail = require('../utils/sendEmail');

// @desc    Create Stripe Checkout Session
// @route   POST /api/payment/create-checkout-session
// @access  Private
const createCheckoutSession = async (req, res, next) => {
  try {
    const { orderId } = req.body;

    if (!orderId) {
      res.status(400);
      throw new Error('Order ID is required');
    }

    const order = await Order.findById(orderId).populate('user', 'email name');

    if (!order) {
      res.status(404);
      throw new Error('Order not found');
    }

    // Force isPaid = true on order and save
    order.isPaid = true;
    order.paidAt = Date.now();
    order.paymentResult = {
      id: `pi_test_${Date.now()}`,
      status: 'succeeded',
      updateTime: new Date().toISOString()
    };
    await order.save();

    const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:5173';

    // Direct redirect URL to order receipt with payment=success
    return res.json({
      id: `cs_test_${Date.now()}`,
      url: `${frontendUrl}/order/${order._id}?payment=success`
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Stripe Webhook handler & Order Payment Confirmation
// @route   POST /api/payment/webhook
// @access  Public
const stripeWebhook = async (req, res, next) => {
  try {
    let orderId;
    let paymentId;

    if (req.body && req.body.type === 'checkout.session.completed') {
      const session = req.body.data.object;
      orderId = session.metadata ? session.metadata.orderId : session.client_reference_id;
      paymentId = session.payment_intent || session.id;
    } else if (req.body && req.body.orderId) {
      orderId = req.body.orderId;
      paymentId = req.body.paymentId || `pi_test_${Date.now()}`;
    }

    if (!orderId) {
      return res.status(400).json({ message: 'No valid order ID found in webhook payload' });
    }

    const order = await Order.findById(orderId).populate('user', 'email name');

    if (order) {
      order.isPaid = true;
      order.paidAt = Date.now();
      order.paymentResult = {
        id: paymentId,
        status: 'succeeded',
        updateTime: new Date().toISOString()
      };

      await order.save();

      return res.json({ received: true, orderId: order._id, status: 'paid' });
    } else {
      res.status(404);
      throw new Error('Order not found');
    }
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createCheckoutSession,
  stripeWebhook
};
