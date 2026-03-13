const Prescription = require("../models/Prescription");
const User = require("../models/User");

// Get all prescriptions (filtered by user role)
exports.getAllPrescriptions = async (req, res) => {
  try {
    let query = {};
    
    // Filter based on user role
    if (req.user.role === 'patient') {
      query.patient = req.user.id;
    } else if (req.user.role === 'doctor') {
      query.doctor = req.user.id;
    }
    // Admin and Pharmacy can see all prescriptions (no filter)

    const prescriptions = await Prescription.find(query)
      .populate('patient', 'name email')
      .populate('doctor', 'name email')
      .sort({ createdAt: -1 });

    res.json(prescriptions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get prescription by ID
exports.getPrescriptionById = async (req, res) => {
  try {
    const prescription = await Prescription.findById(req.params.id)
      .populate('patient', 'name email')
      .populate('doctor', 'name email');

    if (!prescription) {
      return res.status(404).json({ message: "Prescription not found" });
    }

    // Check authorization
    if (req.user.role === 'patient' && prescription.patient._id.toString() !== req.user.id) {
      return res.status(403).json({ message: "Not authorized" });
    }
    if (req.user.role === 'doctor' && prescription.doctor._id.toString() !== req.user.id) {
      return res.status(403).json({ message: "Not authorized" });
    }

    res.json(prescription);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create prescription (doctors only)
exports.createPrescription = async (req, res) => {
  try {
    if (req.user.role !== 'doctor') {
      return res.status(403).json({ message: "Only doctors can create prescriptions" });
    }

    console.log('=== CREATE PRESCRIPTION REQUEST ===');
    console.log('Request body:', JSON.stringify(req.body, null, 2));
    console.log('Content-Type:', req.headers['content-type']);

    const { patientId, diagnosis, medicines, notes } = req.body;

    // Validate required fields
    if (!patientId) {
      return res.status(400).json({ message: "Patient ID is required" });
    }

    if (!diagnosis) {
      return res.status(400).json({ message: "Diagnosis is required" });
    }

    // Validate medicines array
    console.log('Medicines received:', medicines);
    console.log('Medicines type:', typeof medicines);
    console.log('Is array:', Array.isArray(medicines));

    if (!medicines) {
      return res.status(400).json({ message: "Medicines are required" });
    }

    if (!Array.isArray(medicines)) {
      console.error('Medicines is not an array:', medicines);
      return res.status(400).json({ 
        message: "Medicines must be an array",
        received: typeof medicines,
        value: medicines
      });
    }

    if (medicines.length === 0) {
      return res.status(400).json({ message: "At least one medicine is required" });
    }

    // Validate each medicine has required fields
    for (let i = 0; i < medicines.length; i++) {
      const medicine = medicines[i];
      console.log(`Validating medicine ${i}:`, medicine);
      
      if (typeof medicine !== 'object' || medicine === null) {
        return res.status(400).json({ 
          message: `Medicine at index ${i} must be an object`,
          received: typeof medicine
        });
      }

      if (!medicine.name || !medicine.dosage || !medicine.frequency || !medicine.duration) {
        return res.status(400).json({ 
          message: `Medicine at index ${i} is missing required fields`,
          required: ['name', 'dosage', 'frequency', 'duration'],
          received: Object.keys(medicine)
        });
      }
    }

    // Verify patient exists
    const patient = await User.findById(patientId);
    if (!patient || patient.role !== 'patient') {
      return res.status(404).json({ message: "Patient not found" });
    }

    console.log('Creating prescription with validated data...');

    const prescription = await Prescription.create({
      patient: patientId,
      doctor: req.user.id,
      diagnosis,
      medicines,
      notes
    });

    console.log('Prescription created successfully:', prescription._id);

    const populatedPrescription = await Prescription.findById(prescription._id)
      .populate('patient', 'name email')
      .populate('doctor', 'name email');

    res.status(201).json(populatedPrescription);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update prescription status
exports.updatePrescriptionStatus = async (req, res) => {
  try {
    const { status } = req.body;
    
    const prescription = await Prescription.findById(req.params.id);
    if (!prescription) {
      return res.status(404).json({ message: "Prescription not found" });
    }

    prescription.status = status;
    if (status === 'fulfilled') {
      prescription.fulfilledAt = new Date();
    }
    
    await prescription.save();
    
    const updatedPrescription = await Prescription.findById(prescription._id)
      .populate('patient', 'name email')
      .populate('doctor', 'name email');

    res.json(updatedPrescription);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get patient's prescriptions (for doctors)
exports.getPatientPrescriptions = async (req, res) => {
  try {
    const prescriptions = await Prescription.find({ patient: req.params.patientId })
      .populate('patient', 'name email')
      .populate('doctor', 'name email')
      .sort({ createdAt: -1 });

    res.json(prescriptions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
