require("dotenv").config({ path: require("path").resolve(__dirname, ".env") });

const mongoose = require("mongoose");
const argon2 = require("argon2");
const connectDB = require("./config/db");
const User = require("./models/User");

async function createAdmin() {
  try {
    console.log("Mongo URI exists:", !!process.env.MONGO_URI);

    await connectDB();

    const passwordHash = await argon2.hash(
      process.env.ADMIN_PASSWORD
    );

    const existing = await User.findOne({
      email: process.env.ADMIN_EMAIL
    });

    if (existing) {
      console.log("Admin already exists");
      return;
    }

    await User.create({
      name: process.env.ADMIN_NAME,
      email: process.env.ADMIN_EMAIL,
      passwordHash,
      role: "admin"
    });

    console.log("Admin created");
  } finally {
    await mongoose.disconnect();
  }
}

createAdmin().catch(console.error);