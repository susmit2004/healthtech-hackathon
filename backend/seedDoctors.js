const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./server/models/User');
const Doctor = require('./server/models/Doctor');
require('dotenv').config();

const seedDoctors = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    // Sample doctors data
    const doctorsData = [
      {
        name: 'Dr. Dev Sharma',
        email: 'dev.sharma@hospital.com',
        password: 'doctor123',
        specialization: 'General Physician',
        experience: 10,
        hospital: 'City General Hospital',
        languages: ['Hindi', 'Punjabi'],
        rating: 5.0
      },
      {
        name: 'Dr. Meena Kapoor',
        email: 'meena.kapoor@hospital.com',
        password: 'doctor123',
        specialization: 'Gynecologist',
        experience: 8,
        hospital: 'Women Care Hospital',
        languages: ['Hindi', 'English'],
        rating: 4.7
      },
      {
        name: 'Dr. Arjun Rao',
        email: 'arjun.rao@hospital.com',
        password: 'doctor123',
        specialization: 'Pulmonologist',
        experience: 12,
        hospital: 'Respiratory Care Center',
        languages: ['Hindi', 'English'],
        rating: 4.9
      },
      {
        name: 'Dr. Sunita Verma',
        email: 'sunita.verma@hospital.com',
        password: 'doctor123',
        specialization: 'Pediatrician',
        experience: 7,
        hospital: 'Children Hospital',
        languages: ['Hindi', 'Punjabi'],
        rating: 4.6
      },
      {
        name: 'Dr. Rajesh Kumar',
        email: 'rajesh.kumar@hospital.com',
        password: 'doctor123',
        specialization: 'Dermatologist',
        experience: 9,
        hospital: 'Skin Care Clinic',
        languages: ['Hindi', 'English'],
        rating: 4.8
      }
    ];

    console.log('Creating doctors...');

    for (const doctorData of doctorsData) {
      // Check if user already exists
      let user = await User.findOne({ email: doctorData.email });
      
      if (!user) {
        // Create user account
        const hashedPassword = await bcrypt.hash(doctorData.password, 10);
        user = await User.create({
          name: doctorData.name,
          email: doctorData.email,
          password: hashedPassword,
          role: 'doctor'
        });
        console.log(`✓ Created user: ${doctorData.name}`);
      } else {
        console.log(`- User already exists: ${doctorData.name}`);
      }

      // Check if doctor profile exists
      const existingDoctor = await Doctor.findOne({ user: user._id });
      
      if (!existingDoctor) {
        // Create doctor profile
        await Doctor.create({
          user: user._id,
          specialization: doctorData.specialization,
          experience: doctorData.experience,
          hospital: doctorData.hospital,
          languages: doctorData.languages,
          rating: doctorData.rating,
          availableSlots: 6,
          available: true
        });
        console.log(`✓ Created doctor profile: ${doctorData.name}`);
      } else {
        console.log(`- Doctor profile already exists: ${doctorData.name}`);
      }
    }

    console.log('\n✅ Doctors seeded successfully!');
    console.log('\nDoctor Credentials:');
    doctorsData.forEach(doc => {
      console.log(`- ${doc.name}: ${doc.email} / doctor123`);
    });

    process.exit(0);
  } catch (error) {
    console.error('Error seeding doctors:', error);
    process.exit(1);
  }
};

seedDoctors();
