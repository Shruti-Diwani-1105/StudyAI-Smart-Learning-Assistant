import mongoose from 'mongoose';

// Globally cache the mongoose connection across serverless invocations
let cached = global.mongoose;

if (!cached) {
  cached = global.mongoose = { conn: null, promise: null };
}

const connectDB = async () => {
  // If already connected (readyState === 1), return immediately
  if (mongoose.connection.readyState === 1) {
    return mongoose;
  }

  // If currently connecting (readyState === 2), wait for the existing connection promise
  if (mongoose.connection.readyState === 2 && cached.promise) {
    await cached.promise;
    return mongoose;
  }

  // If disconnected (readyState === 0), clear the cache and force a new connection
  console.log('Mongoose is disconnected. Re-establishing connection...');
  cached.conn = null;
  cached.promise = null;

  if (!process.env.MONGODB_URI) {
    throw new Error('MONGODB_URI is not defined in environment variables. Please check your Vercel project settings.');
  }

  // Disable command buffering so queries fail fast rather than hanging
  mongoose.set('bufferCommands', false);

  const opts = {
    bufferCommands: false,
    serverSelectionTimeoutMS: 5000, // Timeout after 5 seconds instead of 30
  };

  cached.promise = mongoose.connect(process.env.MONGODB_URI, opts).then((mongooseInstance) => {
    console.log('MongoDB Connected successfully!');
    return mongooseInstance;
  });

  try {
    cached.conn = await cached.promise;
  } catch (error) {
    cached.promise = null; // Clear connection promise on failure so next request retries
    throw error;
  }

  return cached.conn;
};

export default connectDB;
