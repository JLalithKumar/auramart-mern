# Step-by-Step Deployment Guide for `ecommerce-mern`

This guide covers deploying:
1. **Database**: MongoDB Atlas (Cloud NoSQL Database)
2. **Backend**: Render (Node.js/Express REST API)
3. **Frontend**: Vercel (Vite React Single Page Application)

---

## 1. MongoDB Atlas Setup (Database)

1. Sign up or log into [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
2. Create a new Free Tier Cluster (e.g. `Cluster0`).
3. Under **Database Access**, create a database user:
   - Username: e.g. `db_admin`
   - Password: `YourStrongPassword123`
   - Role: `Read and write to any database`
4. Under **Network Access**, add an IP access entry:
   - Select **Allow Access from Anywhere** (`0.0.0.0/0`) so Render web services can connect securely.
5. Click **Connect** -> **Drivers** -> Copy your Mongoose connection string:
   ```text
   mongodb+srv://db_admin:<password>@cluster0.abcde.mongodb.net/ecommerce-mern?retryWrites=true&w=majority
   ```
   *(Replace `<password>` with your actual password).*

---

## 2. Render Deployment (Backend API)

1. Push your monorepo repository to GitHub.
2. Sign in to [Render](https://render.com/) and click **New +** -> **Web Service**.
3. Connect your GitHub repository.
4. Configure the service settings:
   - **Name**: `ecommerce-mern-api`
   - **Root Directory**: `backend`
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `node server.js`
5. Scroll down to **Environment Variables** and add:

| Key | Value Example |
| :--- | :--- |
| `NODE_ENV` | `production` |
| `MONGO_URI` | `mongodb+srv://db_admin:password@cluster0.abc.mongodb.net/ecommerce-mern` |
| `JWT_SECRET` | `prod_jwt_supersecret_key_2026` |
| `CLOUDINARY_CLOUD_NAME` | `your_cloudinary_cloud_name` |
| `CLOUDINARY_API_KEY` | `your_cloudinary_api_key` |
| `CLOUDINARY_API_SECRET` | `your_cloudinary_api_secret` |
| `STRIPE_SECRET_KEY` | `sk_live_...` or `sk_test_...` |
| `STRIPE_WEBHOOK_SECRET` | `whsec_...` |
| `EMAIL_HOST` | `smtp.gmail.com` (or Ethereal/SendGrid) |
| `EMAIL_PORT` | `587` |
| `EMAIL_USER` | `your_email@gmail.com` |
| `EMAIL_PASS` | `your_app_password` |
| `EMAIL_FROM` | `"Ecommerce MERN" <noreply@yourdomain.com>` |
| `FRONTEND_URL` | `https://ecommerce-mern.vercel.app` *(Your Vercel URL)* |

6. Click **Deploy Web Service**. Copy your backend live URL (e.g. `https://ecommerce-mern-api.onrender.com`).

---

## 3. Vercel Deployment (Frontend React App)

1. Sign in to [Vercel](https://vercel.com/) and click **Add New** -> **Project**.
2. Select your `ecommerce-mern` GitHub repository.
3. In the project setup screen:
   - **Framework Preset**: `Vite`
   - **Root Directory**: Click edit and select `frontend`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Expand **Environment Variables** and add:

| Key | Value Example |
| :--- | :--- |
| `VITE_API_URL` | `https://ecommerce-mern-api.onrender.com/api` |

5. Click **Deploy**. Vercel will build and host your production React frontend.

---

## 4. Stripe Production Webhook Pairing

1. Log into your [Stripe Dashboard](https://dashboard.stripe.com/webhooks).
2. Click **Add Endpoint**.
3. Set **Endpoint URL** to:
   ```text
   https://ecommerce-mern-api.onrender.com/api/payment/webhook
   ```
4. Select Event: `checkout.session.completed`.
5. Copy the **Signing Secret** (`whsec_...`) and update `STRIPE_WEBHOOK_SECRET` on Render.

---

## 5. Verification Checklist

- [x] Backend connects to MongoDB Atlas.
- [x] CORS allows requests from `FRONTEND_URL`.
- [x] JWT token is returned on login/register and stored securely in client.
- [x] Products can be searched, filtered, and reviewed.
- [x] Cart converts to order and decrements product stock.
- [x] Stripe Checkout session redirects customer and updates order payment status upon webhook callback.
