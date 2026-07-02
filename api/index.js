import dotenv from 'dotenv';
import mongoose from 'mongoose';
import app from '../backend/src/app.js';

// Load environment variables
dotenv.config();

let isConnected = false;

const connectDB = async () => {
  if (isConnected || mongoose.connection.readyState >= 1) {
    isConnected = true;
    return;
  }

  if (!process.env.MONGODB_URI) {
    throw new Error('MONGODB_URI is not defined in environment variables. Please check your Vercel project settings.');
  }

  const conn = await mongoose.connect(process.env.MONGODB_URI);
  isConnected = true;
  console.log(`MongoDB Connected: ${conn.connection.host}`);
};

// Middleware to ensure database connection is established for every request
app.use(async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (error) {
    console.error(`Database connection middleware error: ${error.message}`);
    res.status(500).json({
      message: 'Failed to connect to the database.',
      error: error.message
    });
  }
});

// Export the Express app for Vercel Serverless Functions
export default app;
