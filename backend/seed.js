require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');

const products = [
  {
    name: 'Wireless Noise-Cancelling Headphones',
    description: 'Premium over-ear headphones with active noise cancellation, 30-hour battery life, and studio-quality sound. Perfect for work and travel.',
    price: 89.99,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80',
    category: 'Electronics',
    stock: 15
  },
  {
    name: 'Classic Oxford Shirt',
    description: 'Slim-fit 100% cotton Oxford shirt with a button-down collar. Versatile enough for both office and casual wear.',
    price: 42.00,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80',
    category: 'Clothing',
    stock: 25
  },
  {
    name: 'Minimalist Leather Watch',
    description: 'Elegant Japanese quartz movement watch with genuine leather strap and scratch-resistant sapphire crystal glass.',
    price: 129.00,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80',
    category: 'Accessories',
    stock: 10
  },
  {
    name: 'Portable Bluetooth Speaker',
    description: 'Compact waterproof speaker with 360° surround sound, 12-hour playtime, and built-in mic for hands-free calls.',
    price: 59.99,
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&q=80',
    category: 'Electronics',
    stock: 20
  },
  {
    name: 'Running Sneakers',
    description: 'Lightweight, breathable running shoes with responsive cushioning and durable rubber outsole. Available in multiple colors.',
    price: 78.50,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80',
    category: 'Footwear',
    stock: 12
  },
  {
    name: 'Stainless Steel Water Bottle',
    description: 'Double-walled vacuum insulated 750ml bottle. Keeps drinks cold for 24 hours or hot for 12 hours. BPA-free.',
    price: 28.00,
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600&q=80',
    category: 'Home & Kitchen',
    stock: 30
  },
  {
    name: 'Slim Laptop Backpack',
    description: 'Anti-theft 15.6" laptop backpack with USB charging port, waterproof fabric, and ergonomic padded shoulder straps.',
    price: 54.99,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80',
    category: 'Accessories',
    stock: 18
  },
  {
    name: 'Smart Fitness Tracker',
    description: 'Track steps, heart rate, sleep, and calories. Water-resistant with a 7-day battery and companion app for iOS & Android.',
    price: 49.99,
    image: 'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=600&q=80',
    category: 'Electronics',
    stock: 15
  },
  {
    name: 'Ceramic Coffee Mug',
    description: 'Hand-crafted ceramic mug with a matte finish. Dishwasher and microwave safe. 12oz capacity.',
    price: 15.00,
    image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=600&q=80',
    category: 'Home & Kitchen',
    stock: 40
  },
  {
    name: 'Cotton Baseball Cap',
    description: 'Classic 6-panel baseball cap made from 100% organic cotton. Adjustable strap for a perfect fit.',
    price: 19.99,
    image: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=600&q=80',
    category: 'Accessories',
    stock: 50
  },
  {
    name: 'Mechanical Gaming Keyboard',
    description: 'RGB backlit mechanical keyboard with brown switches. Durable build with tactile feedback and anti-ghosting keys.',
    price: 75.00,
    image: 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=600&q=80',
    category: 'Electronics',
    stock: 8
  },
  {
    name: 'Yoga Mat',
    description: 'Non-slip eco-friendly yoga mat with 6mm thickness. Provides excellent cushioning and support for your workouts.',
    price: 35.00,
    image: 'https://images.unsplash.com/photo-1592432676556-269e8020b70d?w=600&q=80',
    category: 'Fitness',
    stock: 22
  },
  {
    name: 'Polarized Sunglasses',
    description: 'Classic aviator sunglasses with polarized lenses. 100% UV protection and lightweight metal frame.',
    price: 45.00,
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&q=80',
    category: 'Accessories',
    stock: 15
  },
  {
    name: 'Duffle Bag',
    description: 'Large water-resistant duffle bag for travel or gym. Multiple pockets and detachable shoulder strap.',
    price: 65.00,
    image: 'https://images.unsplash.com/photo-1547949003-9792a18a2601?w=600&q=80',
    category: 'Accessories',
    stock: 14
  },
  {
    name: 'Leather Journal',
    description: 'Handmade leather-bound journal with premium unlined paper. Perfect for sketching, writing, or as a daily planner.',
    price: 32.00,
    image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?w=600&q=80',
    category: 'Office',
    stock: 0
  }
];

const MONGO_URI = process.env.MONGO_URI;

mongoose.connect(MONGO_URI)
  .then(async () => {
    console.log('✅ Connected to MongoDB Atlas for Seeding');
    await Product.deleteMany({});
    console.log('🗑️  Cleared existing products');
    const inserted = await Product.insertMany(products);
    console.log(`✅ Inserted ${inserted.length} products successfully!`);
    mongoose.connection.close();
  })
  .catch(err => {
    console.error('❌ Seeding failed:', err.message);
    mongoose.connection.close();
  });
