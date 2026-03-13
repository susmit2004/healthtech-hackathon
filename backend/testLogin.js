require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("./server/models/User");
const connectDB = require("./server/config/db");

async function testLogin() {
  try {
    await connectDB();

    console.log("\n🔐 Testing Login Functionality...\n");

    // Find the doctor user
    const user = await User.findOne({ email: "doctor@test.com" });
    
    if (!user) {
      console.log("❌ User not found!");
      process.exit(1);
    }

    console.log("✅ User found:", user.name);
    console.log("   Email:", user.email);
    console.log("   Role:", user.role);

    // Test password
    const testPassword = "doctor123";
    const match = await bcrypt.compare(testPassword, user.password);
    
    console.log("\n🔑 Password Test:");
    console.log("   Testing password:", testPassword);
    console.log("   Match:", match ? "✅ YES" : "❌ NO");

    if (match) {
      // Generate token
      const token = jwt.sign(
        { id: user._id, role: user.role },
        process.env.JWT_SECRET,
        { expiresIn: "7d" }
      );
      
      console.log("\n✅ Token generated successfully!");
      console.log("   Token:", token.substring(0, 50) + "...");
      
      console.log("\n✅ Login should work with:");
      console.log("   Email: doctor@test.com");
      console.log("   Password: doctor123");
    } else {
      console.log("\n❌ Password does not match!");
      console.log("   The stored password hash might be incorrect.");
    }

    process.exit(0);
  } catch (error) {
    console.error("❌ Error:", error);
    process.exit(1);
  }
}

testLogin();
