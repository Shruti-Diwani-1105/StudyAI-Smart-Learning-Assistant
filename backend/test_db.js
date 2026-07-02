import mongoose from 'mongoose';

const MONGODB_URI = "mongodb+srv://Shruti11:1105@shruti.fcawcxf.mongodb.net/?appName=Shruti";

const testConnect = async () => {
  try {
    console.log("Attempting to connect to MongoDB...");
    const conn = await mongoose.connect(MONGODB_URI);
    console.log(`MongoDB Connected successfully: ${conn.connection.host}`);
    process.exit(0);
  } catch (error) {
    console.error(`Connection failed: ${error.message}`);
    process.exit(1);
  }
};

testConnect();
