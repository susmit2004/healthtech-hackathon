require('dotenv').config();
const mongoose = require('mongoose');
const Appointment = require('./server/models/Appointment');

async function fixAppointmentTimes() {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/telemedicine');
    console.log('MongoDB Connected\n');

    // Get all appointments without time
    const appointments = await Appointment.find({ time: { $exists: false } });
    console.log(`Found ${appointments.length} appointments without time\n`);

    const times = ['09:00 AM', '10:00 AM', '11:00 AM', '02:00 PM', '03:00 PM', '04:00 PM'];
    
    for (let i = 0; i < appointments.length; i++) {
      const apt = appointments[i];
      apt.time = times[i % times.length];
      await apt.save();
      console.log(`✅ Updated appointment ${apt._id} with time: ${apt.time}`);
    }

    console.log('\n✅ All appointments updated!');
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

fixAppointmentTimes();
