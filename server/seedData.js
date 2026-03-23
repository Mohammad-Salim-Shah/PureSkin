const mongoose = require('mongoose');
const Product = require('./models/Product');
const User = require('./models/User');
const bcrypt = require('bcryptjs');

// Sample skincare products data
const sampleProducts = [
  {
    name: "Vitamin C Brightening Serum",
    category: "Face Care",
    price: 45.99,
    rating: 4.5,
    description: "A powerful vitamin C serum that brightens and evens skin tone while providing antioxidant protection.",
    ingredients: ["Vitamin C", "Hyaluronic Acid", "Vitamin E", "Ferulic Acid"],
    imageUrl: "https://images.unsplash.com/photo-1570172619644-dfd40ed5a9c8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
    stock: 25,
    reviews: []
  },
  {
    name: "Hydrating Face Moisturizer",
    category: "Face Care",
    price: 32.99,
    rating: 4.7,
    description: "A lightweight, non-greasy moisturizer that provides 24-hour hydration and protects the skin barrier.",
    ingredients: ["Hyaluronic Acid", "Ceramides", "Niacinamide", "Squalane"],
    imageUrl: "https://images.unsplash.com/photo-1556228720-195a624e8973?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
    stock: 30,
    reviews: []
  },
  {
    name: "Gentle Cleansing Gel",
    category: "Face Care",
    price: 24.99,
    rating: 4.3,
    description: "A gentle, pH-balanced cleanser that removes impurities without stripping the skin's natural moisture.",
    ingredients: ["Glycerin", "Green Tea Extract", "Aloe Vera", "Chamomile"],
    imageUrl: "https://images.unsplash.com/photo-1571781926291-c4772678351d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
    stock: 40,
    reviews: []
  },
  {
    name: "Retinol Anti-Aging Cream",
    category: "Face Care",
    price: 58.99,
    rating: 4.6,
    description: "Advanced retinol formula that reduces fine lines, wrinkles, and improves skin texture.",
    ingredients: ["Retinol", "Peptides", "Shea Butter", "Vitamin E"],
    imageUrl: "https://images.unsplash.com/photo-1570172619644-dfd40ed5a9c8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
    stock: 20,
    reviews: []
  },
  {
    name: "Nourishing Hair Oil",
    category: "Hair Care",
    price: 28.99,
    rating: 4.4,
    description: "A luxurious blend of natural oils that nourish, strengthen, and add shine to your hair.",
    ingredients: ["Argan Oil", "Coconut Oil", "Jojoba Oil", "Vitamin E"],
    imageUrl: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
    stock: 35,
    reviews: []
  },
  {
    name: "Repairing Hair Mask",
    category: "Hair Care",
    price: 22.99,
    rating: 4.8,
    description: "Deep conditioning treatment that repairs damaged hair and restores natural shine and softness.",
    ingredients: ["Keratin", "Coconut Oil", "Shea Butter", "Protein Complex"],
    imageUrl: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
    stock: 25,
    reviews: []
  },
  {
    name: "Volumizing Shampoo",
    category: "Hair Care",
    price: 18.99,
    rating: 4.2,
    description: "Gentle cleansing shampoo that adds volume and body to fine, limp hair.",
    ingredients: ["Biotin", "Keratin", "Wheat Protein", "Aloe Vera"],
    imageUrl: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
    stock: 45,
    reviews: []
  },
  {
    name: "Anti-Frizz Conditioner",
    category: "Hair Care",
    price: 19.99,
    rating: 4.5,
    description: "Smoothing conditioner that tames frizz and leaves hair soft and manageable.",
    ingredients: ["Argan Oil", "Silk Proteins", "Coconut Oil", "Panthenol"],
    imageUrl: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
    stock: 38,
    reviews: []
  },
  {
    name: "Exfoliating Body Scrub",
    category: "Body Care",
    price: 26.99,
    rating: 4.6,
    description: "Gentle yet effective body scrub that removes dead skin cells and leaves skin smooth and radiant.",
    ingredients: ["Sugar Crystals", "Coconut Oil", "Vitamin E", "Essential Oils"],
    imageUrl: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
    stock: 22,
    reviews: []
  },
  {
    name: "Moisturizing Body Lotion",
    category: "Body Care",
    price: 21.99,
    rating: 4.7,
    description: "Rich, creamy lotion that provides long-lasting hydration for soft, smooth skin.",
    ingredients: ["Shea Butter", "Cocoa Butter", "Hyaluronic Acid", "Vitamin E"],
    imageUrl: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
    stock: 50,
    reviews: []
  },
  {
    name: "Relaxing Bath Bombs",
    category: "Body Care",
    price: 16.99,
    rating: 4.4,
    description: "Luxurious bath bombs infused with essential oils for a relaxing spa experience at home.",
    ingredients: ["Epsom Salt", "Essential Oils", "Coconut Oil", "Natural Colorants"],
    imageUrl: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
    stock: 60,
    reviews: []
  },
  {
    name: "Firming Body Cream",
    category: "Body Care",
    price: 34.99,
    rating: 4.3,
    description: "Advanced formula that helps improve skin firmness and elasticity for a more toned appearance.",
    ingredients: ["Collagen", "Elastin", "Caffeine", "Retinol"],
    imageUrl: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
    stock: 18,
    reviews: []
  },
  {
    name: "Men's Face Wash",
    category: "Men's Grooming",
    price: 19.99,
    rating: 4.5,
    description: "Deep cleansing face wash formulated specifically for men's skin, removing oil and impurities.",
    ingredients: ["Charcoal", "Tea Tree Oil", "Aloe Vera", "Vitamin E"],
    imageUrl: "https://images.unsplash.com/photo-1596462502278-27d695588a55?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
    stock: 40,
    reviews: []
  },
  {
    name: "Beard Oil",
    category: "Men's Grooming",
    price: 24.99,
    rating: 4.6,
    description: "Nourishing beard oil that softens facial hair and conditions the skin beneath.",
    ingredients: ["Jojoba Oil", "Argan Oil", "Sandalwood Oil", "Vitamin E"],
    imageUrl: "https://images.unsplash.com/photo-1596462502278-27d695588a55?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
    stock: 30,
    reviews: []
  },
  {
    name: "After Shave Balm",
    category: "Men's Grooming",
    price: 22.99,
    rating: 4.4,
    description: "Soothing after shave balm that reduces irritation and moisturizes the skin.",
    ingredients: ["Aloe Vera", "Witch Hazel", "Chamomile", "Vitamin E"],
    imageUrl: "https://images.unsplash.com/photo-1596462502278-27d695588a55?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
    stock: 25,
    reviews: []
  },
  {
    name: "Men's Moisturizer SPF 30",
    category: "Men's Grooming",
    price: 28.99,
    rating: 4.7,
    description: "Daily moisturizer with SPF 30 protection that hydrates without feeling greasy.",
    ingredients: ["SPF 30", "Hyaluronic Acid", "Vitamin C", "Green Tea Extract"],
    imageUrl: "https://images.unsplash.com/photo-1596462502278-27d695588a55?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
    stock: 35,
    reviews: []
  },
  {
    name: "Eye Cream",
    category: "Face Care",
    price: 38.99,
    rating: 4.5,
    description: "Targeted eye cream that reduces dark circles, puffiness, and fine lines around the eyes.",
    ingredients: ["Peptides", "Caffeine", "Vitamin K", "Hyaluronic Acid"],
    imageUrl: "https://images.unsplash.com/photo-1570172619644-dfd40ed5a9c8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
    stock: 20,
    reviews: []
  },
  {
    name: "Acne Treatment Gel",
    category: "Face Care",
    price: 26.99,
    rating: 4.3,
    description: "Fast-acting acne treatment that reduces breakouts and prevents future ones.",
    ingredients: ["Salicylic Acid", "Tea Tree Oil", "Niacinamide", "Zinc"],
    imageUrl: "https://images.unsplash.com/photo-1571781926291-c4772678351d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
    stock: 28,
    reviews: []
  },
  {
    name: "Lip Plumper",
    category: "Face Care",
    price: 24.99,
    rating: 4.2,
    description: "Natural lip plumper that enhances lip fullness and provides a subtle tint.",
    ingredients: ["Peptides", "Hyaluronic Acid", "Peppermint Oil", "Vitamin E"],
    imageUrl: "https://images.unsplash.com/photo-1571781926291-c4772678351d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
    stock: 32,
    reviews: []
  },
  {
    name: "Hair Growth Serum",
    category: "Hair Care",
    price: 42.99,
    rating: 4.4,
    description: "Clinically proven serum that promotes hair growth and reduces hair loss.",
    ingredients: ["Biotin", "Saw Palmetto", "Caffeine", "Rosemary Oil"],
    imageUrl: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
    stock: 15,
    reviews: []
  },
  {
    name: "Body Butter",
    category: "Body Care",
    price: 29.99,
    rating: 4.8,
    description: "Ultra-rich body butter that provides intense hydration for dry, rough skin.",
    ingredients: ["Mango Butter", "Shea Butter", "Coconut Oil", "Vitamin E"],
    imageUrl: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
    stock: 22,
    reviews: []
  },
  {
    name: "Pre-Shave Oil",
    category: "Men's Grooming",
    price: 18.99,
    rating: 4.3,
    description: "Luxurious pre-shave oil that prepares the skin for a closer, more comfortable shave.",
    ingredients: ["Olive Oil", "Jojoba Oil", "Sandalwood Oil", "Vitamin E"],
    imageUrl: "https://images.unsplash.com/photo-1596462502278-27d695588a55?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
    stock: 26,
    reviews: []
  }
];

// Seed function
async function seedDatabase() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/pureskin');
    console.log('Connected to MongoDB');

    // Clear existing products
    await Product.deleteMany({});
    console.log('Cleared existing products');

    // Insert sample products
    await Product.insertMany(sampleProducts);
    console.log(`Inserted ${sampleProducts.length} sample products`);

    // Create admin user
    const existingAdmin = await User.findOne({ email: 'admin@pureskin.com' });
    if (!existingAdmin) {
      const hashedPassword = await bcrypt.hash('admin123', 12);
      const adminUser = new User({
        name: 'Admin User',
        email: 'admin@pureskin.com',
        password: hashedPassword,
        role: 'admin'
      });
      await adminUser.save();
      console.log('Created admin user: admin@pureskin.com / admin123');
    }

    // Create sample regular user
    const existingUser = await User.findOne({ email: 'user@example.com' });
    if (!existingUser) {
      const hashedPassword = await bcrypt.hash('password123', 12);
      const regularUser = new User({
        name: 'John Doe',
        email: 'user@example.com',
        password: hashedPassword,
        role: 'user'
      });
      await regularUser.save();
      console.log('Created sample user: user@example.com / password123');
    }

    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

// Run the seed function
seedDatabase();
