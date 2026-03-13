const Doctor = require("../models/Doctor");
const User = require("../models/User");

// Get all doctors
exports.getAllDoctors = async (req, res) => {
  try {
    const { specialization } = req.query;
    
    let query = { available: true };
    if (specialization && specialization !== 'All') {
      query.specialization = specialization;
    }

    const doctors = await Doctor.find(query).populate('user', 'name email');
    
    // Format response for frontend
    const formattedDoctors = doctors.map(doc => ({
      _id: doc._id,
      name: doc.user?.name || 'Unknown',
      email: doc.user?.email,
      specialization: doc.specialization,
      experience: doc.experience,
      hospital: doc.hospital,
      rating: doc.rating || 4.5,
      languages: doc.languages || ['Hindi', 'English'],
      availableSlots: doc.availableSlots || 6,
      available: doc.available,
      avatar: doc.user?.name?.charAt(0).toUpperCase() || 'D'
    }));

    res.json(formattedDoctors);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get doctor by ID
exports.getDoctorById = async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id).populate('user', 'name email');
    
    if (!doctor) {
      return res.status(404).json({ message: "Doctor not found" });
    }

    const formattedDoctor = {
      _id: doctor._id,
      name: doctor.user?.name || 'Unknown',
      email: doctor.user?.email,
      specialization: doctor.specialization,
      experience: doctor.experience,
      hospital: doctor.hospital,
      rating: doctor.rating || 4.5,
      languages: doctor.languages || ['Hindi', 'English'],
      availableSlots: doctor.availableSlots || 6,
      available: doctor.available
    };

    res.json(formattedDoctor);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get doctor's available slots
exports.getDoctorSlots = async (req, res) => {
  try {
    const { doctorId } = req.params;
    const { date } = req.query;

    // Mock time slots - in production, fetch from database
    const timeSlots = [
      { id: '1', time: '09:00 AM', available: true },
      { id: '2', time: '10:00 AM', available: true },
      { id: '3', time: '11:00 AM', available: false },
      { id: '4', time: '02:00 PM', available: true },
      { id: '5', time: '03:00 PM', available: true },
      { id: '6', time: '04:00 PM', available: true },
      { id: '7', time: '05:00 PM', available: true }
    ];

    res.json(timeSlots);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create doctor profile
exports.createDoctor = async (req, res) => {
  try {
    const { userId, specialization, experience, hospital, languages, rating } = req.body;

    const doctor = await Doctor.create({
      user: userId,
      specialization,
      experience,
      hospital,
      languages: languages || ['Hindi', 'English'],
      rating: rating || 4.5,
      availableSlots: 6,
      available: true
    });

    res.status(201).json(doctor);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update doctor profile
exports.updateDoctor = async (req, res) => {
  try {
    const doctor = await Doctor.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    ).populate('user', 'name email');

    if (!doctor) {
      return res.status(404).json({ message: "Doctor not found" });
    }

    res.json(doctor);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get doctor's appointments
exports.getDoctorAppointments = async (req, res) => {
  try {
    const Appointment = require("../models/Appointment");
    const { doctorId } = req.params;

    const appointments = await Appointment.find({ doctor: doctorId })
      .populate('patient', 'name email')
      .sort({ date: 1 });

    res.json(appointments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
