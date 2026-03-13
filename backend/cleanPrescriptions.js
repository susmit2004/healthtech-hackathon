require("dotenv").config();
const mongoose = require("mongoose");
const Prescription = require("./server/models/Prescription");

const cleanPrescriptions = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected");

    // Delete all existing prescriptions (they have old schema)
    const result = await Prescription.deleteMany({});
    console.log(`Deleted ${result.deletedCount} old prescriptions`);

    console.log("✅ Database cleaned successfully!");
    console.log("You can now create new prescriptions with the updated schema.");
    
    process.exit(0);
  } catch (error) {
    console.error("Error:", error);
    process.exit(1);
  }
};

cleanPrescriptions();
