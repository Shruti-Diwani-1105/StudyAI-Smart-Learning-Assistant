import dotenv from 'dotenv';
import mongoose from 'mongoose';
import app from '../backend/src/app.js';

// Load environment variables
dotenv.config();

// Globally cache the mongoose connection across serverless invocations
let cached = global.mongoose;

if (!cached) {
  cached = global.mongoose = { conn: null, promise: null };
}

const connectDB = async () => {
  if (cached.conn) {
    return cached.conn;
  }

  if (!process.env.MONGODB_URI) {
    throw new Error('MONGODB_URI is not defined in environment variables. Please check your Vercel project settings.');
  }

  if (!cached.promise) {
    // Disable command buffering so queries fail fast rather than hanging when disconnected
    mongoose.set('bufferCommands', false);

    const opts = {
      bufferCommands: false,
      serverSelectionTimeoutMS: 5000, // Timeout after 5 seconds instead of 30
    };

    cached.promise = mongoose.connect(process.env.MONGODB_URI, opts).then((mongooseInstance) => {
      console.log('MongoDB Connected successfully in Serverless container!');
      return mongooseInstance;
    });
  }

  try {
    cached.conn = await cached.promise;
  } catch (error) {
    cached.promise = null; // Clear connection promise on failure so next request retries
    throw error;
  }

  return cached.conn;
};

// Diagnostic route to check database connection status in production
app.get('/api/db-status', async (req, res) => {
  try {
    const status = {
      readyState: mongoose.connection.readyState,
      state: ['disconnected', 'connected', 'connecting', 'disconnecting'][mongoose.connection.readyState],
      hasEnvUri: !!process.env.MONGODB_URI,
    };

    if (mongoose.connection.readyState === 1) {
      // Run a database ping to verify connection is actually active and healthy
      await mongoose.connection.db.admin().ping();
      status.ping = 'success';
    } else {
      status.ping = 'skipped (not connected)';
    }

    res.json(status);
  } catch (err) {
    res.status(500).json({
      error: err.message,
      stack: err.stack,
      readyState: mongoose.connection.readyState,
      state: ['disconnected', 'connected', 'connecting', 'disconnecting'][mongoose.connection.readyState]
    });
  }
});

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
