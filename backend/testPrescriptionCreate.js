require("dotenv").config();
const mongoose = require("mongoose");
const Prescription = require("./server/models/Prescription");
const User = require("./server/models/User");

const testPrescriptionCreate = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected\n");

    // Find a doctor and patient
    const doctor = await User.findOne({ role: 'doctor' });
    const patient = await User.findOne({ role: 'patient' });

    if (!doctor || !patient) {
      console.log("❌ Need at least one doctor and one patient in database");
      console.log("Run: node testData.js first");
      process.exit(1);
    }

    console.log("✅ Found doctor:", doctor.name, `(${doctor._id})`);
    console.log("✅ Found patient:", patient.name, `(${patient._id})`);

    // Create test prescription with exact structure
    const testPrescription = {
      doctor: doctor._id,
      patient: patient._id,
      diagnosis: "Test Diagnosis - Common Cold with Fever",
      medicines: [
        {
          name: "Paracetamol",
          dosage: "500mg",
          frequency: "3 times daily",
          duration: "5 days"
        },
        {
          name: "Amoxicillin",
          dosage: "250mg",
          frequency: "2 times daily",
          duration: "7 days"
        }
      ],
      notes: "Test prescription - Take after meals. Drink plenty of water."
    };

    console.log("\n📝 Creating test prescription...");
    console.log("Data structure:");
    console.log(JSON.stringify(testPrescription, null, 2));

    const prescription = await Prescription.create(testPrescription);

    console.log("\n✅ Prescription created successfully!");
    console.log("ID:", prescription._id);
    console.log("Diagnosis:", prescription.diagnosis);
    console.log("Medicines count:", prescription.medicines.length);
    console.log("Status:", prescription.status);

    // Fetch and display
    const populated = await Prescription.findById(prescription._id)
      .populate('doctor', 'name email')
      .populate('patient', 'name email');

    console.log("\n📋 Full Prescription Details:");
    console.log("─".repeat(60));
    console.log("Doctor:", populated.doctor.name, `(${populated.doctor.email})`);
    console.log("Patient:", populated.patient.name, `(${populated.patient.email})`);
    console.log("Diagnosis:", populated.diagnosis);
    console.log("\nMedicines:");
    populated.medicines.forEach((med, index) => {
      console.log(`  ${index + 1}. ${med.name}`);
      console.log(`     Dosage: ${med.dosage}`);
      console.log(`     Frequency: ${med.frequency}`);
      console.log(`     Duration: ${med.duration}`);
    });
    console.log("\nNotes:", populated.notes);
    console.log("Status:", populated.status);
    console.log("─".repeat(60));

    console.log("\n🎉 Test passed! Prescription schema is working correctly.");
    console.log("\n💡 You can now create prescriptions from the frontend!");
    console.log(`   Patient ID to use: ${patient._id}`);
    
    process.exit(0);
  } catch (error) {
    console.error("\n❌ Error:", error.message);
    if (error.errors) {
      console.error("\nValidation errors:");
      Object.keys(error.errors).forEach(key => {
        console.error(`  - ${key}: ${error.errors[key].message}`);
      });
    }
    console.error("\nFull error:", error);
    process.exit(1);
  }
};

testPrescriptionCreate();
