import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";

mongoose.set("bufferCommands", false);

const connectDB = async () => {
  const primaryURI = process.env.MONGO_URI;

  if (primaryURI) {
    try {
      const connection = await mongoose.connect(primaryURI, {
        dbName: "todolist",
      });

      console.log(`MongoDB connected: ${connection.connection.host}`);
      return;
    } catch (error) {
      console.warn(`Primary MongoDB connection failed: ${error.message}`);
      await mongoose.disconnect().catch(() => {});
    }
  }

  try {
    const memoryServer = await MongoMemoryServer.create();
    const uri = memoryServer.getUri();
    const connection = await mongoose.connect(uri);

    console.log(
      `MongoDB connected in-memory: ${connection.connection.host}`
    );
  } catch (error) {
    console.error("MongoDB connection error:", error.message);
    process.exit(1);
  }
};

export default connectDB;