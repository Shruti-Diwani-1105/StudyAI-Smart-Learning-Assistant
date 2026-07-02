import dotenv from 'dotenv';
import app from '../backend/src/app.js';

// Load environment variables
dotenv.config();

// Export the Express app for Vercel Serverless Functions
export default app;
