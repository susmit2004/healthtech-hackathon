require("dotenv").config();
const mongoose = require("mongoose");

const resetPrescriptions = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected");

    // Drop the entire prescriptions collection to reset schema
    try {
      await mongoose.connection.db.dropCollection('prescriptions');
      console.log("✅ Dropped prescriptions collection");
    } catch (error) {
      if (error.message.includes('ns not found')) {
        console.log("ℹ️  Prescriptions collection doesn't exist (that's ok)");
      } else {
        throw error;
      }
    }

    console.log("\n✅ Prescriptions collection reset successfully!");
    console.log("The collection will be recreated with the correct schema on first insert.");
    console.log("\nYou can now:");
    console.log("1. Restart the backend server");
    console.log("2. Create a new prescription");
    console.log("3. It should work without errors");
    
    process.exit(0);
  } catch (error) {
    console.error("❌ Error:", error);
    process.exit(1);
  }
};

resetPrescriptions();
