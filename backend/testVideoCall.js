require("dotenv").config();
const mongoose = require("mongoose");
const Appointment = require("./server/models/Appointment");
const User = require("./server/models/User");

const testVideoCall = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected\n");

    // Check Agora credentials
    const appId = process.env.AGORA_APP_ID;
    const appCertificate = process.env.AGORA_APP_CERTIFICATE;

    console.log("🔧 Agora Configuration:");
    console.log(`   App ID: ${appId ? '✅ Set' : '❌ Missing'}`);
    console.log(`   Certificate: ${appCertificate ? '✅ Set' : '❌ Missing'}`);

    if (!appId || !appCertificate) {
      console.log("\n❌ Agora credentials missing in .env file");
      console.log("Add these to backend/.env:");
      console.log("AGORA_APP_ID=your_app_id");
      console.log("AGORA_APP_CERTIFICATE=your_certificate");
      process.exit(1);
    }

    // Find users
    const doctor = await User.findOne({ role: 'doctor' });
    const patient = await User.findOne({ role: 'patient' });

    if (!doctor || !patient) {
      console.log("❌ Need at least one doctor and one patient");
      console.log("Run: node testData.js first");
      process.exit(1);
    }

    console.log(`\n👨‍⚕️ Doctor: ${doctor.name} (${doctor.email})`);
    console.log(`👤 Patient: ${patient.name} (${patient.email})`);

    // Check for today's appointments
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    let appointment = await Appointment.findOne({
      doctor: doctor._id,
      patient: patient._id,
      date: { $gte: today, $lt: tomorrow }
    });

    if (!appointment) {
      console.log("\n📅 Creating test appointment for today...");
      appointment = await Appointment.create({
        doctor: doctor._id,
        patient: patient._id,
        date: new Date(),
        time: "10:00",
        status: "confirmed",
        reason: "Video Call Test"
      });
      console.log("✅ Test appointment created");
    } else {
      console.log("\n📅 Found existing appointment for today");
    }

    console.log(`   Appointment ID: ${appointment._id}`);
    console.log(`   Date: ${appointment.date.toDateString()}`);
    console.log(`   Time: ${appointment.time}`);
    console.log(`   Status: ${appointment.status}`);

    console.log("\n🎥 Video Call Test Instructions:");
    console.log("─".repeat(60));
    console.log("1. Start backend: npm start");
    console.log("2. Start frontend: npm run dev");
    console.log("3. Open browser: http://localhost:3002");
    console.log("\n👨‍⚕️ Test as Doctor:");
    console.log(`   - Login: ${doctor.email} / doctor123`);
    console.log("   - Go to: Consultations");
    console.log("   - Click: 'Start Consultation' button");
    console.log("   - Grant camera/microphone permissions");
    console.log("   - You should see your video");
    console.log("\n👤 Test as Patient (optional - open incognito window):");
    console.log(`   - Login: ${patient.email} / patient123`);
    console.log("   - Go to: Consultations");
    console.log("   - Join the same video call");
    console.log("   - Both should see each other's video");

    console.log("\n⚠️  Expected Behavior When Testing Alone:");
    console.log("   ✅ Your video appears");
    console.log("   ✅ Camera/microphone controls work");
    console.log("   ✅ Call duration timer works");
    console.log("   ⚠️  'can not find target user' error (NORMAL when alone)");
    console.log("   ⚠️  'websocket closed' messages (NORMAL when alone)");

    console.log("\n🎯 Success Criteria:");
    console.log("   - Can see your own video feed");
    console.log("   - No permission denied errors");
    console.log("   - Controls (mute/video) work");
    console.log("   - Can end call successfully");
    console.log("   - Call appears in Call History");

    console.log("\n💡 The 'can not find target user' error is NORMAL");
    console.log("   This happens when testing alone because Agora expects");
    console.log("   multiple participants. The video call is working correctly!");

    console.log("\n🚀 Ready to test video calls!");
    
    process.exit(0);
  } catch (error) {
    console.error("❌ Error:", error);
    process.exit(1);
  }
};

testVideoCall();