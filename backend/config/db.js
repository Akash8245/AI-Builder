const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    // For local development, default to localhost MongoDB
    const mongoURI = process.env.MONGO_URL || 'mongodb://localhost:27100/mydb';
    console.log('Connecting to MongoDB at:', mongoURI.replace(/\/\/.*@/, '//***@')); // Hide credentials in logs
    await mongoose.connect(mongoURI);
    console.log('✅ MongoDB connected successfully');
    return true;
  } catch (error) {
    console.error('❌ MongoDB connection error:', error.message);
    console.error('⚠️  Make sure MongoDB is running on localhost:27100 or set MONGO_URL environment variable');
    console.error('⚠️  Server will continue, but database operations will fail');
    return false;
  }
};

module.exports = connectDB;

