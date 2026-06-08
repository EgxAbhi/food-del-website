import mongoose from "mongoose";

export const connectDB = async () => {
    const dbURI = process.env.MONGODB_URI || "mongodb://localhost:27017/first_project";
    await mongoose.connect(dbURI).then(() => console.log("DB CONNECTED"));
}
