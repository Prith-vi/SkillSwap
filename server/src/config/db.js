import mongoose from "mongoose";

const connectDB = async () => {
    if(!process.env.MONGODB_URI){
        throw new Error("MONGODB_URI is not defined");
    }
    
    const connection = await mongoose.connect(
        process.env.MONGODB_URI,
        {
            serverSelectionTimeoutMS: 10000,
        }
    );

    console.log(`MongoDB connected: ${connection.connection.host}`);
    console.log(`Database: ${connection.connection.name}`);

    return  connection;
};

export default connectDB;