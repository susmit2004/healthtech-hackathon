const Patient = require("../models/Patient");
const User = require("../models/User");
const Prescription = require("../models/Prescription");

// Get all patients
exports.getAllPatients = async (req, res) => {
  try {
    const patients = await Patient.find().populate('user', 'name email');
    
    const formattedPatients = patients.map(patient => ({
      _id: patient._id,
      userId: patient.user?._id,
      name: patient.user?.name,
      email: patient.user?.email,
      age: patient.age,
      gender: patient.gender,
      phone: patient.phone,
      address: patient.address,
      bloodGroup: patient.bloodGroup,
      allergies: patient.allergies,
      medicalHistory: patient.medicalHistory
    }));

    res.json(formattedPatients);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get patient by ID
exports.getPatientById = async (req, res) => {
  try {
    const patient = await Patient.findById(req.params.id).populate('user', 'name email');
    
    if (!patient) {
      return res.status(404).json({ message: "Patient not found" });
    }

    const formattedPatient = {
      _id: patient._id,
      userId: patient.user?._id,
      name: patient.user?.name,
      email: patient.user?.email,
      age: patient.age,
      gender: patient.gender,
      phone: patient.phone,
      address: patient.address,
      bloodGroup: patient.bloodGroup,
      allergies: patient.allergies,
      medicalHistory: patient.medicalHistory
    };

    res.json(formattedPatient);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get patient by user ID
exports.getPatientByUserId = async (req, res) => {
  try {
    const patient = await Patient.findOne({ user: req.params.userId }).populate('user', 'name email');
    
    if (!patient) {
      return res.status(404).json({ message: "Patient not found" });
    }

    res.json(patient);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create patient profile
exports.createPatient = async (req, res) => {
  try {
    const { userId, age, gender, phone, address, bloodGroup, allergies, medicalHistory } = req.body;

    // Check if patient profile already exists
    const existingPatient = await Patient.findOne({ user: userId });
    if (existingPatient) {
      return res.status(400).json({ message: "Patient profile already exists" });
    }

    const patient = await Patient.create({
      user: userId,
      age,
      gender,
      phone,
      address,
      bloodGroup,
      allergies: allergies || [],
      medicalHistory: medicalHistory || []
    });

    const populatedPatient = await Patient.findById(patient._id).populate('user', 'name email');

    res.status(201).json(populatedPatient);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update patient profile
exports.updatePatient = async (req, res) => {
  try {
    const patient = await Patient.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    ).populate('user', 'name email');

    if (!patient) {
      return res.status(404).json({ message: "Patient not found" });
    }

    res.json(patient);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get patient's appointments
exports.getPatientAppointments = async (req, res) => {
  try {
    const Appointment = require("../models/Appointment");
    const { patientId } = req.params;

    const appointments = await Appointment.find({ patient: patientId })
      .populate('doctor', 'name email')
      .sort({ date: 1 });

    res.json(appointments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get patient's prescriptions
exports.getPatientPrescriptions = async (req, res) => {
  try {
    const { patientId } = req.params;

    const prescriptions = await Prescription.find({ patient: patientId })
      .populate('doctor', 'name email')
      .populate('patient', 'name email')
      .sort({ createdAt: -1 });

    res.json(prescriptions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
