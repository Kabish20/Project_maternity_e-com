# SHARA WEAR - Maternity Ecommerce 🤰✨

**Tagline**: *Comfort for Every Mother*

A beautiful, modern full-stack MERN ecommerce application for maternity products with the SHARA WEAR brand identity.

![Brand Colors](https://via.placeholder.com/800x100/F6BFA6/9C4A2F?text=SHARA+WEAR+-+Comfort+for+Every+Mother)

## 🎨 Brand Identity

### Color Palette
- **Primary Peach**: `#F6BFA6` - Warm, welcoming primary color
- **Soft Nude**: `#FCEFE6` - Gentle background
- **Warm Orange**: `#E68A5C` - Vibrant accent for CTAs
- **Dark Accent**: `#9C4A2F` - Rich text and footer

### Typography
- **Heading**: Playfair Display (elegant serif)
- **Body**: Poppins (clean sans-serif)

## ✨ Features

### Current Implementation
- ✅ **Beautiful UI** with SHARA WEAR brand colors
- ✅ **Smooth Animations** using Framer Motion
- ✅ **User Authentication** (JWT-based)
- ✅ **Product Browsing** with category filtering
- ✅ **Shopping Cart** with local storage
- ✅ **Checkout Process** with shipping details
- ✅ **Responsive Design** with Tailwind CSS
- ✅ **Modern Backend** with ES modules

### Animations
- Navbar slide-down on load
- Hero section fade + zoom
- Product cards hover scale
- Staggered product grid animations
- Newsletter scroll-triggered animation
- Button micro-interactions

## 📁 Project Structure

```
maternity-ecommerce/
├── frontend/                 # React frontend
│   ├── src/
│   │   ├── components/      # Reusable components
│   │   │   ├── Navbar.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── ProductCard.jsx
│   │   │   ├── Hero.jsx
│   │   │   └── Newsletter.jsx
│   │   ├── pages/           # Page components
│   │   │   ├── Home.jsx
│   │   │   ├── Shop.jsx
│   │   │   ├── ProductDetail.jsx
│   │   │   ├── Cart.jsx
│   │   │   ├── Checkout.jsx
│   │   │   └── Profile.jsx
│   │   ├── context/         # React Context
│   │   │   ├── AuthContext.jsx
│   │   │   └── CartContext.jsx
│   │   ├── services/        # API services
│   │   │   └── api.js
│   │   └── utils/           # Helper functions
│   │       └── helpers.js
│   └── tailwind.config.js   # SHARA WEAR theme
│
└── backend/                  # Node.js backend
    ├── config/
    │   └── db.js            # MongoDB connection
    ├── models/              # Mongoose models
    │   ├── User.js
    │   ├── Product.js
    │   ├── Order.js
    │   └── Category.js
    ├── controllers/         # Route controllers
    │   ├── authController.js
    │   ├── userController.js
    │   ├── productController.js
    │   └── orderController.js
    ├── routes/              # API routes
    │   ├── authRoutes.js
    │   ├── userRoutes.js
    │   ├── productRoutes.js
    │   └── orderRoutes.js
    ├── middleware/          # Custom middleware
    │   ├── auth.js
    │   └── errorHandler.js
    └── server.js            # Express server
```

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ installed
- MongoDB installed or MongoDB Atlas account
- Cloudinary account (for image uploads)

### Installation

#### 1. Clone & Install Backend
```bash
cd backend
npm install
```

#### 2. Configure Environment Variables
Create a `.env` file in the `backend` directory:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/shara-wear
JWT_SECRET=your_super_secret_jwt_key_here
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

#### 3. Install Frontend
```bash
cd frontend
npm install
```

### Running the Application

#### Start Backend Server
```bash
cd backend
npm run dev
```
Server runs on `http://localhost:5000`

#### Start Frontend
```bash
cd frontend
npm start
```
Frontend runs on `http://localhost:3000`

## 🛠️ Technologies Used

### Frontend
- **React 18** - UI library
- **React Router v6** - Navigation
- **Tailwind CSS** - Styling with custom SHARA WEAR theme
- **Framer Motion** - Smooth animations
- **Axios** - HTTP client
- **Context API** - State management

### Backend
- **Node.js** - Runtime
- **Express** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **Bcrypt** - Password hashing
- **Cloudinary** - Image management
- **ES Modules** - Modern JavaScript

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Users
- `GET /api/users/me` - Get current user (protected)

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product

### Orders
- `POST /api/orders` - Create new order (protected)

## 🎯 Next Steps (Planned)

### 1️⃣ Next.js Conversion (SEO Boost)
- Server-side rendering
- Image optimization
- Better SEO with metadata
- Faster page loads

### 2️⃣ Admin Panel
- Product management (CRUD)
- Order management
- User management
- Dashboard analytics
- Image upload interface

### 3️⃣ Mobile-Perfect Version
- Responsive navigation
- Touch-optimized interactions
- PWA capabilities
- Mobile payment integration

See [implementation_plan.md](./implementation_plan.md) for detailed roadmap.

## 📸 Screenshots

### Home Page
- Hero section with "New Arrivals"
- Featured products grid
- Newsletter subscription

### Shop Page
- Category filtering
- Product grid with animations
- Hover effects

### Product Detail
- Large product image
- Add to cart functionality
- Quantity selector

### Cart & Checkout
- Cart summary
- Shipping information form
- Order placement

## 🤝 Contributing

This is a personal project for SHARA WEAR maternity ecommerce. For major changes, please open an issue first.

## 📄 License

MIT License - feel free to use this project for learning purposes.

## 👤 Author

**SHARA WEAR Team**
- Website: Coming Soon
- Email: hello@sharawear.com

---

**Built with ❤️ for mothers everywhere** 🤰✨
