const mongoose = require("mongoose");
require("dotenv").config();

const MONGO_URI = process.env.MONGO_URI;

const connectDB = async () => {
  console.log("inside Connect DB");

  try {
    if (!MONGO_URI) {
      throw new Error("Mongo URI not defined!");
    }
    await mongoose.connect(MONGO_URI);
    console.log("DB Connected...");
  } catch (error) {
    console.log(error);
    process.exit(1);
  }
};

module.exports = connectDB;
