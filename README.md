# Full-Stack Product Management Application

A complete CRUD application built with Next.js, Node.js, Express.js, and MongoDB featuring JWT authentication, rate limiting, and Node.js clustering.

## 🚀 Features

- **Authentication & Authorization**
  - JWT-based authentication
  - User registration and login
  - Protected routes with auth guards
  - Secure password hashing with bcrypt

- **Product Management**
  - Create, Read, Update, Delete (CRUD) operations
  - Category-based organization
  - Product search and filtering
  - Responsive UI with Tailwind CSS

- **Backend Features**
  - RESTful API with Express.js
  - MongoDB database with Mongoose ODM
  - Rate limiting on API endpoints
  - Node.js clustering for better performance
  - Input validation and error handling

- **Frontend Features**
  - Next.js 14+ with App Router
  - TypeScript for type safety
  - Tailwind CSS for styling
  - Axios for API calls
  - Cookie-based token storage

## 📋 Prerequisites

- Node.js (v18 or higher)
- MongoDB (running locally or connection string)
- npm or yarn

## 🛠️ Installation

### 1. Clone the repository

```bash
cd /home/vedsharma/Desktop/Playground/Next_Node_JC
```

### 2. Setup Backend

```bash
cd backend
npm install
```

Create a `.env` file in the backend directory:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/products_db
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRE=7d
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

### 3. Setup Frontend

```bash
cd ../frontend
npm install
```

Create a `.env.local` file in the frontend directory:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

## 🚀 Running the Application

### Start MongoDB

Make sure MongoDB is running on your system:

```bash
# Linux/macOS
sudo systemctl start mongod
# or
sudo service mongodb start

# Windows
net start MongoDB
```

### Start Backend Server

**Development mode (single instance):**

```bash
cd backend
npm run dev
```

**Production mode with clustering:**

```bash
cd backend
npm run build
npm run start:cluster
```

The backend server will run on `http://localhost:5000`

### Start Frontend

```bash
cd frontend
npm run dev
```

The frontend will run on `http://localhost:3000`

## 📁 Project Structure

```
Next_Node_JC/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── database.ts       # MongoDB connection
│   │   ├── middleware/
│   │   │   ├── auth.ts           # JWT authentication middleware
│   │   │   └── rateLimiter.ts    # Rate limiting middleware
│   │   ├── models/
│   │   │   ├── Product.ts        # Product schema
│   │   │   └── User.ts           # User schema
│   │   ├── routes/
│   │   │   ├── auth.ts           # Authentication routes
│   │   │   └── products.ts       # Product CRUD routes
│   │   ├── cluster.ts            # Node.js clustering
│   │   └── server.ts             # Express app setup
│   ├── .env                      # Environment variables
│   ├── package.json
│   └── tsconfig.json
│
└── frontend/
    ├── app/
    │   ├── login/
    │   │   └── page.tsx          # Login page
    │   ├── register/
    │   │   └── page.tsx          # Registration page
    │   ├── products/
    │   │   └── page.tsx          # Products page
    │   ├── layout.tsx            # Root layout with providers
    │   └── page.tsx              # Home page
    ├── components/
    │   ├── AuthGuard.tsx         # Route protection
    │   ├── ProductForm.tsx       # Product create/edit form
    │   └── ProductList.tsx       # Product list display
    ├── context/
    │   └── AuthContext.tsx       # Authentication context
    ├── lib/
    │   ├── auth.ts               # Auth utilities
    │   └── axios.ts              # Axios instance
    ├── types/
    │   └── product.ts            # TypeScript types
    ├── .env.local                # Environment variables
    ├── package.json
    └── tsconfig.json
```

## 🔌 API Endpoints

### Authentication

- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Products (Protected routes require Bearer token)

- `POST /api/products` - Create product (Protected)
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product
- `PUT /api/products/:id` - Update product (Protected)
- `DELETE /api/products/:id` - Delete product (Protected)

### Rate Limits

- Authentication endpoints: 5 requests per 15 minutes
- Product create/update: 30 requests per 15 minutes
- General API: 100 requests per 15 minutes

## 🔒 Security Features

- JWT tokens for authentication
- Password hashing with bcrypt
- Rate limiting on all endpoints
- CORS protection
- Input validation
- Protected routes

## 🎨 Product Categories

- Electronics
- Clothing
- Food
- Books
- Home
- Sports
- Other

## 📝 Usage

1. **Register**: Create a new account at `/register`
2. **Login**: Sign in at `/login`
3. **View Products**: Browse products at `/products`
4. **Add Product**: Click "Add Product" button (requires authentication)
5. **Edit Product**: Click "Edit" on any product card (requires authentication)
6. **Delete Product**: Click "Delete" on any product card (requires authentication)

## 🧪 Testing the API

You can test the API using curl or Postman:

```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"testuser","password":"password123"}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"testuser","password":"password123"}'

# Create Product (use token from login)
curl -X POST http://localhost:5000/api/products \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "name":"Laptop",
    "description":"High-performance laptop",
    "price":999.99,
    "category":"Electronics"
  }'

# Get all products
curl http://localhost:5000/api/products
```

## 🛡️ Node.js Clustering

The application supports clustering to utilize multiple CPU cores:

```bash
npm run start:cluster
```

This will spawn worker processes equal to the number of CPU cores, improving performance and reliability.

## 🔧 Technologies Used

### Backend

- Node.js
- Express.js
- TypeScript
- MongoDB
- Mongoose
- JWT (jsonwebtoken)
- bcryptjs
- express-rate-limit
- CORS

### Frontend

- Next.js 14+
- React
- TypeScript
- Tailwind CSS
- Axios
- js-cookie

## 👨‍💻 Author

Created as a full-stack development demonstration project.
