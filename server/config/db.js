const mongoose = require("mongoose");

const connectDB = async () => {
    console.log("4. Inside connectDB");

    try {
        console.log("5. Connecting to Atlas...");

        await mongoose.connect(process.env.MONGO_URI, {
            serverSelectionTimeoutMS: 10000,
        });

        console.log("6. MongoDB connected successfully");
    } catch (error) {
        console.error("MongoDB error:", error);
        throw error;
    }
};

module.exports = connectDB;