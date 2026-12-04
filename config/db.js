
const mongoose = require("mongoose");

const connectdb = async () => {
    try {
        await mongoose.connect(process.env.Mongo_url);
        console.log("Database connected successfully");
    } catch (err) {
        console.log("MongoDB connection error:", err.message);
        process.exit(1);
    }
};

module.exports = connectdb;
