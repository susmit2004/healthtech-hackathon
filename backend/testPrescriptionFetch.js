require("dotenv").config();
const mongoose = require("mongoose");
const Prescription = require("./server/models/Prescription");
const User = require("./server/models/User"); // Need this for population

const testPrescriptionFetch = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected\n");

    console.log("🔍 Testing prescription fetch with population...");

    // Test the exact query that was causing the error
    const prescriptions = await Prescription.find({})
      .populate('patient', 'name email')
      .populate('doctor', 'name email')
      .sort({ createdAt: -1 });

    console.log(`✅ Successfully fetched ${prescriptions.length} prescriptions`);

    if (prescriptions.length > 0) {
      console.log("\n📋 Sample prescription:");
      const sample = prescriptions[0];
      console.log(`   ID: ${sample._id}`);
      console.log(`   Doctor: ${sample.doctor?.name || 'Unknown'} (${sample.doctor?.email || 'N/A'})`);
      console.log(`   Patient: ${sample.patient?.name || 'Unknown'} (${sample.patient?.email || 'N/A'})`);
      console.log(`   Diagnosis: ${sample.diagnosis}`);
      console.log(`   Medicines: ${sample.medicines?.length || 0} items`);
      console.log(`   Status: ${sample.status}`);
      console.log(`   Created: ${sample.createdAt}`);
    }

    console.log("\n✅ Prescription population test passed!");
    console.log("The 'strictPopulate' error should be fixed now.");
    
    process.exit(0);
  } catch (error) {
    console.error("❌ Error:", error);
    process.exit(1);
  }
};

testPrescriptionFetch();