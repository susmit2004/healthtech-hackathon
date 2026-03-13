require("dotenv").config();
const mongoose = require("mongoose");
const User = require("./server/models/User");

const getPatientIds = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected\n");

    const patients = await User.find({ role: 'patient' }).select('_id name email');

    if (patients.length === 0) {
      console.log("❌ No patients found in database");
      console.log("Run: node testData.js to create test patients");
      process.exit(1);
    }

    console.log("📋 PATIENT IDs FOR PRESCRIPTION CREATION:\n");
    console.log("Copy any of these IDs to use in the prescription form:\n");

    patients.forEach((patient, index) => {
      console.log(`${index + 1}. ${patient.name}`);
      console.log(`   Email: ${patient.email}`);
      console.log(`   ID: ${patient._id}`);
      console.log(`   ✂️  Copy this: ${patient._id}\n`);
    });

    console.log("─".repeat(60));
    console.log(`Total patients: ${patients.length}`);
    console.log("\n💡 How to use:");
    console.log("1. Copy one of the IDs above");
    console.log("2. Go to Prescriptions page");
    console.log("3. Click '+ New Prescription'");
    console.log("4. Paste the ID in 'Patient ID' field");
    console.log("5. Fill other fields and submit");
    
    process.exit(0);
  } catch (error) {
    console.error("❌ Error:", error.message);
    process.exit(1);
  }
};

getPatientIds();
