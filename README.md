# 🛍️ Full-Stack E-Commerce Website  

This is a **Full-Stack Mini E-Commerce Application** built as part of the Internship **Elite Challenge**.  
It provides a complete shopping experience including **product listing, cart, checkout, and payment integration**.  

---

## 🚀 Features  

- ✅ **User Authentication** – Signup/Login with JWT authentication  
- ✅ **Product Listing** – Dynamic products from backend API  
- ✅ **Advanced Filters & Search** – Filter by category, price range, and search by name  
- ✅ **Shopping Cart** – Add to cart, update quantity, and remove items  
- ✅ **Checkout Flow** – Order summary, shipping details, and payment  
- ✅ **Payment Integration** – Stripe (or Razorpay/PayPal) integration for secure payments  
- ✅ **Order Management** – Save orders in database  
- ✅ **Responsive Design** – Optimized for mobile, tablet, and desktop  
- ✅ **Admin Panel (Optional)** – Manage products, orders, and users  

---

## 🖥️ Tech Stack  

### Frontend  
- **React.js / Next.js** – UI framework  
- **TailwindCSS** – Styling and responsive design  
- **Axios / Fetch API** – API calls  
- **React Router** – Navigation  

### Backend  
- **Node.js + Express.js** – REST API  
- **MongoDB / PostgreSQL** – Database  
- **JWT Authentication** – Secure user login/signup  
- **Stripe API (or Razorpay)** – Payment Gateway  

---

## 📂 Project Structure  


---

## ⚙️ Installation & Setup  

### 1️⃣ Clone the Repository  
```bash
git clone https://github.com/your-username/ecommerce-site.git
cd ecommerce-site
cd backend
npm install
PORT=5000
MONGO_URI=your_mongo_connection_string
JWT_SECRET=your_secret_key
STRIPE_SECRET_KEY=your_stripe_secret
npm start
cd frontend
npm install
npm start
4️⃣ Open in Browser

Frontend → http://localhost:3000
Backend API → http://localhost:5000/api
📡 API Endpoints
Auth Routes

POST /api/auth/register → Register user

POST /api/auth/login → Login user

Product Routes

GET /api/products → Get all products

GET /api/products/:id → Get product by ID

Cart & Orders

POST /api/cart → Add item to cart

POST /api/orders → Place an order
