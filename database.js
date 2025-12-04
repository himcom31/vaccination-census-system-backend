const mongoose = require("mongoose");

const mongoURI ="mongodb+srv://Himanshu9771:Himanshu1234@cluster0.o7f64zm.mongodb.net/?appName=Cluster0"
 "mongodb://localhost:27017/censusDB"; // database name added

const connectDB = async () => {
    try {
        if (mongoose.connection.readyState === 0) {
            await mongoose.connect(mongoURI); // options removed for Mongoose 7+
            console.log("MongoDB connected successfully");
        }
    } catch (error) {
        console.error("MongoDB connection error:", error);
        process.exit(1);
    }
};

module.exports = connectDB;
