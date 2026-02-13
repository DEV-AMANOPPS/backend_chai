import dotenv from "dotenv";
import connectDB from "./db/index.js";



dotenv.config(
  {
    path: "./.env",
  }
);

connectDB();


//first approach to connect to database

// dotenv.config();

// const connectDB = async () => {
//   try {
//     const connectionInstance = await mongoose.connect(
//       `${process.env.MONGO_URI}/${DB_Name}`
//     );

//     console.log(`MongoDB connected: ${connectionInstance.connection.host}`);
//   } catch (error) {
//     console.error("MongoDB connection error:", error);
//     process.exit(1);
//   }
// };

// export default connectDB;

