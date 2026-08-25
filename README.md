# Full-Stack MERN E-Commerce Platform (`ecommerce-mern`)

A full-stack, production-grade E-Commerce web application built with the MERN stack (MongoDB, Express.js, React, Node.js), Redux Toolkit, TailwindCSS, JWT Authentication, Stripe Checkout, Cloudinary Image Uploads, and Nodemailer notifications.

---

## 🚀 Features

- **Authentication & Security**: JWT Access Tokens, `bcryptjs` password hashing (minimum 10 salt rounds), route protection middleware, role authorization (`customer` vs `admin`).
- **Product Catalog**: Full CRUD management, regex search, category filtering, min/max price range filtering, sorting (price, ratings, latest), pagination, and customer star rating & reviews system.
- **Cart & Order System**: Real-time shopping cart synchronization, stock availability validation, automatic stock deduction upon order placement, tax calculation, and free shipping progress tracker.
- **Payments & Email Notifications**: Integrated test mode Stripe Checkout Sessions with Webhook listener for payment status updates, plus Nodemailer HTML order confirmation receipts.
- **Admin Portal**: Interactive analytics dashboard powered by `Recharts` (revenue & order trends), product catalog management with Cloudinary image uploads, order fulfillment status updater, and user management.
- **Responsive UI/UX**: Built with TailwindCSS, glassmorphic dark/light aesthetics, smooth micro-animations, loading spinners, toast notifications (`react-hot-toast`), and React error boundaries.

---

## 📁 Monorepo Folder Structure

```text
ecommerce-mern/
├── backend/
│   ├── config/          # Database (db.js) & Cloudinary setup
│   ├── controllers/     # Auth, Product, Cart, Order, Payment logic
│   ├── middleware/      # Protect JWT, Admin authorization, Error Handler
│   ├── models/          # User, Product, Cart, Order Mongoose schemas
│   ├── routes/          # Express REST API endpoints
│   ├── utils/           # JWT generator, Nodemailer sendEmail
│   ├── server.js        # Main Express server entry point
│   └── .env.example     # Backend environment configuration template
└── frontend/
    ├── src/
    │   ├── components/  # Navbar, Footer, ProductCard, CartItem, Loader, etc.
    │   ├── pages/       # Home, ProductDetail, Cart, Checkout, Login, Register, Orders, OrderDetail
    │   │   └── admin/   # AdminDashboard, AdminProducts, AdminOrders, AdminUsers
    │   ├── redux/       # Redux store & slices (auth, cart, product)
    │   ├── services/    # Axios client with JWT request/response interceptors
    │   ├── App.jsx      # React router & layout
    │   └── index.css    # Design tokens & glassmorphic styling
    └── .env.example     # Frontend environment configuration template
```

---

## 🛠️ Local Installation & Setup

### Prerequisites
- Node.js (v16+ recommended)
- MongoDB instance (Local running daemon `mongodb://127.0.0.1:27017` or MongoDB Atlas URI)

### 1. Backend Setup
```bash
cd backend
npm install
```

Create a `.env` file inside `backend/`:
```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://127.0.0.1:27017/ecommerce-mern
JWT_SECRET=supersecretjwtkey_ecommerce_mern_2026

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key
STRIPE_WEBHOOK_SECRET=whsec_your_stripe_webhook_secret

EMAIL_HOST=smtp.ethereal.email
EMAIL_PORT=587
EMAIL_USER=your_ethereal_user
EMAIL_PASS=your_ethereal_pass
EMAIL_FROM="Ecommerce MERN <noreply@ecommerce-mern.com>"

FRONTEND_URL=http://localhost:5173
```

Start backend development server:
```bash
npm start
```

### 2. Frontend Setup
```bash
cd ../frontend
npm install
```

Create a `.env` file inside `frontend/`:
```env
VITE_API_URL=http://localhost:5000/api
```

Start frontend development server:
```bash
npm run dev
```

---

## 📡 REST API Reference

### Auth Endpoints
- `POST /api/auth/register` - Create user account & return JWT.
- `POST /api/auth/login` - Authenticate user & return JWT.
- `GET /api/auth/me` - Protected endpoint returning current user profile.
- `GET /api/auth/users` - Admin endpoint returning user directory.

### Product Endpoints
- `GET /api/products` - Supports query params: `keyword`, `category`, `minPrice`, `maxPrice`, `sort`, `page`, `limit`.
- `GET /api/products/:id` - Get single product by ID.
- `POST /api/products` - Admin restricted product creation with Cloudinary image upload.
- `PUT /api/products/:id` - Admin restricted product update.
- `DELETE /api/products/:id` - Admin restricted product deletion.
- `POST /api/products/:id/reviews` - Protected customer endpoint to submit product rating and comment.

### Cart & Orders Endpoints
- `GET /api/cart` - Get user shopping cart.
- `POST /api/cart` - Add item to cart or increment quantity.
- `PUT /api/cart/:itemId` - Update item quantity in cart.
- `DELETE /api/cart/:itemId` - Remove item from cart.
- `POST /api/orders` - Place new order from active cart & deduct stock.
- `GET /api/orders/myorders` - Get customer purchase history.
- `GET /api/orders/:id` - Get order receipt by ID.
- `GET /api/orders` - Admin endpoint to list all customer orders.
- `PUT /api/orders/:id/status` - Admin endpoint to update fulfillment status (`pending`, `shipped`, `delivered`, `cancelled`).

### Payment Endpoints
- `POST /api/payment/create-checkout-session` - Create Stripe Checkout Session.
- `POST /api/payment/webhook` - Stripe Webhook handler to mark orders paid & send confirmation email.

---

## 🧪 Automated Verification Scripts
Run verification scripts directly from `backend/`:
- `node test_phase1.js` - Tests auth registration, login, and protected routes.
- `node test_phase2.js` - Tests product catalog CRUD, filtering, and review calculations.
- `node test_phase3.js` - Tests cart management, order creation, and stock deductions.
- `node test_phase4.js` - Tests Stripe payment session, webhook, and email dispatch.
