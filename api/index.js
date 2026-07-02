import dotenv from 'dotenv';
import app from '../backend/src/app.js';
import connectDB from '../backend/src/config/db.js';

// Load environment variables
dotenv.config();

// Connect to MongoDB
connectDB();

// Export the Express app for Vercel Serverless Functions
export default app;
