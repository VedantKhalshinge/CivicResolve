import mongoose from "mongoose";

// Cache the connection across warm serverless invocations on Vercel
const cached = (globalThis._civicaiMongoose ??= { conn: null, promise: null });

export const connectDB = async () => {
  const uri = process.env.MONGO_URI;
  if (!uri) {
    const err = new Error(
      "MONGO_URI is not configured. Set a MongoDB Atlas connection string in your Vercel environment variables."
    );
    err.statusCode = 503;
    throw err;
  }

  if (cached.conn && mongoose.connection.readyState === 1) {
    return cached.conn;
  }

  if (!cached.promise) {
    cached.promise = mongoose
      .connect(uri, {
        bufferCommands: false,
        serverSelectionTimeoutMS: 8000,
      })
      .then((m) => {
        console.log(`MongoDB connected: ${m.connection.host}`);
        return m;
      })
      .catch((err) => {
        cached.promise = null;
        console.error(`MongoDB connection error: ${err.message}`);
        throw err;
      });
  }

  cached.conn = await cached.promise;
  return cached.conn;
};
