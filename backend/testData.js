require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./server/models/User");
const Appointment = require("./server/models/Appointment");

const connectDB = require("./server/config/db");

async function createTestData() {
  try {
    await connectDB();

    // Clear existing data
    await User.deleteMany({});
    await Appointment.deleteMany({});

    console.log("Creating test users...");

    // Create test doctor
    const doctorPassword = await bcrypt.hash("doctor123", 10);
    const doctor = await User.create({
      name: "Dr. Sharma",
      email: "doctor@test.com",
      password: doctorPassword,
      role: "doctor"
    });

    // Create test patients
    const patientPassword = await bcrypt.hash("patient123", 10);
    const patients = await User.insertMany([
      {
        name: "Rajesh Kumar",
        email: "rajesh@test.com",
        password: patientPassword,
        role: "patient"
      },
      {
        name: "Priya Sharma",
        email: "priya@test.com",
        password: patientPassword,
        role: "patient"
      },
      {
        name: "Mohan Lal",
        email: "mohan@test.com",
        password: patientPassword,
        role: "patient"
      },
      {
        name: "Sunita Devi",
        email: "sunita@test.com",
        password: patientPassword,
        role: "patient"
      }
    ]);

    console.log("Creating test appointments...");

    // Create appointments for today
    const today = new Date();
    const appointments = [];

    // Morning appointments
    appointments.push({
      patient: patients[0]._id,
      doctor: doctor._id,
      date: new Date(today.setHours(9, 0, 0, 0)),
      status: "confirmed"
    });

    appointments.push({
      patient: patients[1]._id,
      doctor: doctor._id,
      date: new Date(today.setHours(9, 30, 0, 0)),
      status: "pending"
    });

    appointments.push({
      patient: patients[2]._id,
      doctor: doctor._id,
      date: new Date(today.setHours(10, 0, 0, 0)),
      status: "confirmed"
    });

    appointments.push({
      patient: patients[3]._id,
      doctor: doctor._id,
      date: new Date(today.setHours(10, 30, 0, 0)),
      status: "confirmed"
    });

    // Future appointments
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    appointments.push({
      patient: patients[0]._id,
      doctor: doctor._id,
      date: new Date(tomorrow.setHours(14, 0, 0, 0)),
      status: "confirmed"
    });

    await Appointment.insertMany(appointments);

    console.log("\n✅ Test data created successfully!");
    console.log("\nTest Credentials:");
    console.log("Doctor Login:");
    console.log("  Email: doctor@test.com");
    console.log("  Password: doctor123");
    console.log("\nPatient Login:");
    console.log("  Email: rajesh@test.com");
    console.log("  Password: patient123");
    console.log("\n" + appointments.length + " appointments created");

    process.exit(0);
  } catch (error) {
    console.error("Error creating test data:", error);
    process.exit(1);
  }
}

createTestData();
