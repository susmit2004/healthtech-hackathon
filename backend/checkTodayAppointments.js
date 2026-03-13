require('dotenv').config();
const mongoose = require('mongoose');
const Appointment = require('./server/models/Appointment');
const User = require('./server/models/User');
const Doctor = require('./server/models/Doctor');
const Patient = require('./server/models/Patient');

async function checkTodayAppointments() {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/telemedicine');
    console.log('MongoDB Connected\n');

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const appointments = await Appointment.find({
      date: { $gte: today, $lt: tomorrow },
      status: 'confirmed'
    }).populate('patient doctor');

    console.log(`📅 Today's Confirmed Appointments: ${appointments.length}\n`);

    if (appointments.length > 0) {
      appointments.forEach((apt, index) => {
        console.log(`${index + 1}. Patient: ${apt.patient?.name || 'Unknown'}`);
        console.log(`   Doctor: ${apt.doctor?.name || 'Unknown'}`);
        console.log(`   Time: ${apt.time || 'Not set'}`);
        console.log(`   Status: ${apt.status}`);
        console.log('');
      });
    } else {
      console.log('❌ No confirmed appointments for today');
      console.log('💡 The video consultation feature needs confirmed appointments for today to show up');
    }

    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

checkTodayAppointments();
