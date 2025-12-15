import mongoose from "mongoose";
const connectDB = async () => {
  const client = await mongoose.connect(process.env.MONGO_URL);
  console.log("MongoDB successfully connected with:", client.connection.host);
};

export default connectDB;
