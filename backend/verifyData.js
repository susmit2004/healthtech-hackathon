require("dotenv").config();
const mongoose = require("mongoose");
const User = require("./server/models/User");
const Appointment = require("./server/models/Appointment");
const connectDB = require("./server/config/db");

async function verifyData() {
  try {
    await connectDB();

    console.log("\n📊 Checking Database Contents...\n");

    const users = await User.find();
    console.log(`✅ Users in database: ${users.length}`);
    users.forEach(user => {
      console.log(`   - ${user.name} (${user.email}) - Role: ${user.role}`);
    });

    const appointments = await Appointment.find()
      .populate("patient")
      .populate("doctor");
    
    console.log(`\n✅ Appointments in database: ${appointments.length}`);
    appointments.forEach(apt => {
      console.log(`   - ${apt.patient?.name || 'Unknown'} with ${apt.doctor?.name || 'Unknown'}`);
      console.log(`     Date: ${new Date(apt.date).toLocaleString()}`);
      console.log(`     Status: ${apt.status}`);
    });

    console.log("\n✅ Database verification complete!\n");
    process.exit(0);
  } catch (error) {
    console.error("❌ Error verifying data:", error);
    process.exit(1);
  }
}

verifyData();
