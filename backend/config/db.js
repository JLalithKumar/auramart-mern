const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/ecommerce-mern');
    console.log(`MongoDB Connected: ${conn.connection.host}`);
    
    // Auto seed default catalog if database is empty
    const seedProducts = require('../seed');
    await seedProducts();

    return conn;
  } catch (error) {
    console.error(`MongoDB Connection Error: ${error.message}`);
    throw error;
  }
};

module.exports = connectDB;
