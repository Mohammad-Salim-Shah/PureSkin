import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { FiShoppingCart, FiStar, FiArrowRight, FiSparkles } from 'react-icons/fi';
import { getProducts, getCategories } from '../redux/slices/productSlice';
import { addToCart } from '../redux/slices/cartSlice';
import { toast } from 'react-toastify';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

const Home = () => {
  const dispatch = useDispatch();
  const { products, categories, isLoading } = useSelector((state) => state.products);

  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [categoryProducts, setCategoryProducts] = useState({});

  useEffect(() => {
    // Fetch featured products
    dispatch(getProducts({ limit: 8, sortBy: 'rating', sortOrder: 'desc' }));
    
    // Fetch categories
    dispatch(getCategories());
  }, [dispatch]);

  useEffect(() => {
    if (products.length > 0) {
      setFeaturedProducts(products.slice(0, 6));
    }
  }, [products]);

  useEffect(() => {
    // Fetch products for each category
    categories.forEach(category => {
      dispatch(getProducts({ category, limit: 4 })).then((action) => {
        if (action.meta.requestStatus === 'fulfilled') {
          setCategoryProducts(prev => ({
            ...prev,
            [category]: action.payload.products
          }));
        }
      });
    });
  }, [categories, dispatch]);

  const handleAddToCart = (productId, e) => {
    e.preventDefault();
    e.stopPropagation();
    
    dispatch(addToCart({ productId, quantity: 1 }))
      .unwrap()
      .then(() => {
        toast.success('Product added to cart!');
      })
      .catch((error) => {
        toast.error(error || 'Failed to add to cart');
      });
  };

  const ProductCard = ({ product }) => (
    <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group">
      <Link to={`/product/${product._id}`} className="block">
        <div className="relative overflow-hidden">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
          />
          {product.stock < 5 && (
            <span className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 text-xs rounded-md">
              Low Stock
            </span>
          )}
        </div>
        <div className="p-4">
          <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 group-hover:text-purple-600 transition-colors">
            {product.name}
          </h3>
          <div className="flex items-center mb-2">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <FiStar
                  key={i}
                  className={`w-4 h-4 ${
                    i < Math.floor(product.rating)
                      ? 'text-yellow-400 fill-current'
                      : 'text-gray-300'
                  }`}
                />
              ))}
            </div>
            <span className="text-sm text-gray-600 ml-2">({product.rating.toFixed(1)})</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-xl font-bold text-gray-900">${product.price}</span>
            <button
              onClick={(e) => handleAddToCart(product._id, e)}
              className="p-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition-colors"
              disabled={product.stock === 0}
            >
              <FiShoppingCart className="w-4 h-4" />
            </button>
          </div>
        </div>
      </Link>
    </div>
  );

  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    arrows: false,
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-purple-600 to-purple-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="flex items-center space-x-2">
                <FiSparkles className="w-6 h-6" />
                <span className="text-purple-200">Premium Skincare</span>
              </div>
              <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                Discover Your
                <span className="block text-purple-200">Natural Beauty</span>
              </h1>
              <p className="text-lg text-purple-100">
                Transform your skincare routine with our carefully curated collection of premium products. 
                Pure, effective, and designed for radiant, healthy skin.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/products"
                  className="px-8 py-3 bg-white text-purple-600 rounded-md hover:bg-purple-50 transition-colors font-semibold flex items-center justify-center space-x-2"
                >
                  <span>Shop Now</span>
                  <FiArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/products?category=Face Care"
                  className="px-8 py-3 border-2 border-white text-white rounded-md hover:bg-white hover:text-purple-600 transition-colors font-semibold"
                >
                  Explore Collections
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-purple-400 rounded-full blur-3xl opacity-20"></div>
              <img
                src="https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
                alt="Skincare Products"
                className="relative rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Featured Products
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Discover our best-selling skincare essentials loved by thousands
            </p>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="animate-pulse">
                  <div className="bg-gray-200 h-48 rounded-lg mb-4"></div>
                  <div className="h-4 bg-gray-200 rounded mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredProducts.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}

          <div className="text-center mt-12">
            <Link
              to="/products"
              className="inline-flex items-center space-x-2 px-6 py-3 border border-purple-600 text-purple-600 rounded-md hover:bg-purple-600 hover:text-white transition-colors font-medium"
            >
              <span>View All Products</span>
              <FiArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Shop by Category
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Find exactly what you need from our carefully organized categories
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {[
              { name: 'Face Care', icon: '🧴', color: 'from-purple-500 to-purple-700' },
              { name: 'Hair Care', icon: '💇', color: 'from-blue-500 to-blue-700' },
              { name: 'Body Care', icon: '🌿', color: 'from-green-500 to-green-700' },
              { name: 'Men\'s Grooming', icon: '👨', color: 'from-gray-600 to-gray-800' },
            ].map((category) => (
              <Link
                key={category.name}
                to={`/products?category=${encodeURIComponent(category.name)}`}
                className="group"
              >
                <div className={`bg-gradient-to-br ${category.color} p-8 rounded-lg text-white text-center hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2`}>
                  <div className="text-4xl mb-4">{category.icon}</div>
                  <h3 className="text-xl font-semibold">{category.name}</h3>
                  <p className="text-sm opacity-90 mt-2">Shop Now →</p>
                </div>
              </Link>
            ))}
          </div>

          {/* Category Products */}
          {Object.entries(categoryProducts).map(([category, products]) => (
            products && products.length > 0 && (
              <div key={category} className="mb-16">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-2xl font-bold text-gray-900">{category}</h3>
                  <Link
                    to={`/products?category=${encodeURIComponent(category)}`}
                    className="text-purple-600 hover:text-purple-700 font-medium flex items-center space-x-1"
                  >
                    <span>View All</span>
                    <FiArrowRight className="w-4 h-4" />
                  </Link>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {products.map((product) => (
                    <ProductCard key={product._id} product={product} />
                  ))}
                </div>
              </div>
            )
          ))}
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 bg-purple-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Get 10% Off Your First Order
          </h2>
          <p className="text-lg text-purple-100 mb-8">
            Subscribe to our newsletter and receive exclusive offers, skincare tips, and be the first to know about new products.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 px-4 py-3 rounded-md text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-300"
            />
            <button className="px-6 py-3 bg-white text-purple-600 rounded-md hover:bg-purple-50 transition-colors font-semibold">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
