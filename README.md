# PureSkin - Premium Skincare E-Commerce Platform

A complete full-stack e-commerce web application for skincare products built with the MERN stack.

## 🌟 Features

### Customer Features
- **Authentication System**: User registration, login, and JWT-based authentication
- **Product Browsing**: Browse, search, filter, and sort skincare products
- **Product Details**: Detailed product pages with image galleries and reviews
- **Shopping Cart**: Add/remove products, update quantities
- **Checkout Process**: Complete order with shipping information
- **Order Management**: View order history and track order status
- **Product Reviews**: Rate and review purchased products

### Admin Features
- **Dashboard**: Overview of sales, users, and products
- **Product Management**: Add, edit, delete products
- **Order Management**: View all orders and update order status
- **User Management**: View and manage user accounts
- **Low Stock Alerts**: Monitor product inventory

### Technical Features
- **Responsive Design**: Mobile-friendly interface
- **Modern UI**: Lavender and black color scheme
- **State Management**: Redux Toolkit for efficient state handling
- **Real-time Updates**: Live cart and order updates
- **Form Validation**: Client-side and server-side validation
- **Error Handling**: Comprehensive error handling with toast notifications

## 🛠 Tech Stack

### Frontend
- **React.js** - UI framework
- **Redux Toolkit** - State management
- **React Router** - Client-side routing
- **Tailwind CSS** - Styling
- **Axios** - HTTP client
- **React Toastify** - Notifications
- **React Icons** - Icon library

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **bcryptjs** - Password hashing

## 📦 Project Structure

```
PureSkin/
├── client/                 # React frontend
│   ├── public/
│   └── src/
│       ├── components/      # Reusable components
│       ├── pages/         # Page components
│       ├── redux/         # Redux store and slices
│       ├── assets/        # Static assets
│       └── App.js        # Main App component
├── server/                # Node.js backend
│   ├── controllers/       # Route controllers
│   ├── models/          # MongoDB models
│   ├── routes/          # API routes
│   ├── middleware/      # Custom middleware
│   └── server.js       # Server entry point
├── package.json          # Root package.json
└── README.md           # This file
```

## 🚀 Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- Git

### 1. Clone the Repository
```bash
git clone <repository-url>
cd PureSkin
```

### 2. Install Dependencies
```bash
# Install root dependencies
npm install

# Install all dependencies (client and server)
npm run install-all
```

### 3. Environment Setup

#### Backend Environment
Create a `.env` file in the `server/` directory:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/pureskin
JWT_SECRET=your_jwt_secret_key_here_change_in_production
NODE_ENV=development
```

#### Frontend Environment (Optional)
Create a `.env` file in the `client/` directory:
```env
REACT_APP_API_URL=http://localhost:5000
```

### 4. Database Setup

#### Option A: Local MongoDB
1. Install MongoDB on your system
2. Start MongoDB service
3. The database will be created automatically

#### Option B: MongoDB Atlas
1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster
3. Get your connection string
4. Update `MONGODB_URI` in the `.env` file

### 5. Seed Database with Sample Data
```bash
cd server
node seedData.js
```

This will populate the database with:
- 25+ skincare products
- Admin user: `admin@pureskin.com` / `admin123`
- Sample user: `user@example.com` / `password123`

### 6. Start the Application

#### Development Mode
```bash
# Start both client and server concurrently
npm run dev
```

This will start:
- Frontend at: http://localhost:3000
- Backend at: http://localhost:5000

#### Individual Services
```bash
# Start backend only
npm run server

# Start frontend only
npm run client
```

## 📱 Usage

### Customer Account
1. **Register**: Create a new account
2. **Login**: Sign in with your credentials
3. **Browse Products**: Explore the skincare collection
4. **Add to Cart**: Select products and add to cart
5. **Checkout**: Complete your purchase
6. **View Orders**: Track your order history

### Admin Account
1. **Login**: Use admin credentials
2. **Dashboard**: View overview statistics
3. **Manage Products**: Add, edit, or remove products
4. **Manage Orders**: View and update order status
5. **Manage Users**: View customer accounts

## 🎨 Design System

### Color Palette
- **Primary**: Lavender (#C8A2C8)
- **Secondary**: Black (#111111)
- **Background**: Soft white / light lavender gradient

### Typography
- **Font Family**: Inter, system-ui, sans-serif
- **Headings**: Bold weights
- **Body**: Regular weights

### Components
- **Buttons**: Rounded corners with hover effects
- **Cards**: Soft shadows and hover animations
- **Forms**: Clean, accessible inputs with focus states

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product
- `GET /api/products/categories/all` - Get categories
- `POST /api/products/:id/reviews` - Add product review

### Cart
- `GET /api/cart` - Get user cart
- `POST /api/cart/add` - Add item to cart
- `PUT /api/cart/update` - Update cart item
- `DELETE /api/cart/remove/:productId` - Remove item from cart
- `DELETE /api/cart/clear` - Clear cart

### Orders
- `POST /api/orders` - Create new order
- `GET /api/orders` - Get user orders
- `GET /api/orders/:id` - Get single order
- `PUT /api/orders/:id/cancel` - Cancel order

### Admin
- `GET /api/admin/dashboard` - Dashboard stats
- `GET /api/admin/users` - Get all users
- `DELETE /api/admin/users/:id` - Delete user
- `GET /api/admin/products` - Get all products
- `POST /api/admin/products` - Create product
- `PUT /api/admin/products/:id` - Update product
- `DELETE /api/admin/products/:id` - Delete product
- `GET /api/admin/orders` - Get all orders
- `PUT /api/admin/orders/:id/status` - Update order status

## 🧪 Testing

The application includes comprehensive error handling and validation. To test:

1. **Unit Tests**: Test individual components and functions
2. **Integration Tests**: Test API endpoints
3. **E2E Tests**: Test complete user flows

## 📦 Deployment

### Production Build
```bash
# Build frontend
cd client
npm run build

# Start server in production mode
cd ../server
npm start
```

### Environment Variables for Production
- `NODE_ENV=production`
- `MONGODB_URI` - Production MongoDB connection
- `JWT_SECRET` - Secure JWT secret key

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   - Ensure MongoDB is running
   - Check connection string in `.env`
   - Verify network connectivity

2. **Port Already in Use**
   - Kill processes using ports 3000 and 5000
   - Or change ports in configuration

3. **CORS Errors**
   - Ensure frontend proxy is configured
   - Check CORS settings in server

4. **Authentication Issues**
   - Clear browser cookies and localStorage
   - Verify JWT secret is set

### Getting Help
- Check the console for error messages
- Review the API response in browser dev tools
- Ensure all environment variables are set correctly

## 📞 Support

For support and questions:
- Create an issue in the repository
- Check existing documentation
- Review error messages carefully

---

**Happy Coding! 🎉**
