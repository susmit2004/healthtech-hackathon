const HealthRecord = require("../models/HealthRecord");
const Patient = require("../models/Patient");

// Get all health records for a patient
exports.getPatientRecords = async (req, res) => {
  try {
    const { patientId } = req.params;
    
    const records = await HealthRecord.find({ patient: patientId })
      .populate('patient', 'name email')
      .sort({ date: -1 });
    
    res.json(records);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get health records for logged-in patient
exports.getMyRecords = async (req, res) => {
  try {
    const records = await HealthRecord.find({ patient: req.user.id })
      .populate('patient', 'name email')
      .sort({ date: -1 });
    
    res.json(records);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get single health record
exports.getRecordById = async (req, res) => {
  try {
    const record = await HealthRecord.findById(req.params.id)
      .populate('patient', 'name email phone');
    
    if (!record) {
      return res.status(404).json({ message: "Health record not found" });
    }
    
    res.json(record);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create health record
exports.createRecord = async (req, res) => {
  try {
    const { patientId, diagnosis, reports, date } = req.body;
    
    // Use provided patientId or logged-in user's ID
    const targetPatientId = patientId || req.user.id;
    
    const record = new HealthRecord({
      patient: targetPatientId,
      diagnosis,
      reports: reports || [],
      date: date || new Date()
    });
    
    await record.save();
    
    const populatedRecord = await HealthRecord.findById(record._id)
      .populate('patient', 'name email');
    
    res.status(201).json(populatedRecord);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update health record
exports.updateRecord = async (req, res) => {
  try {
    const { diagnosis, reports, date } = req.body;
    
    const record = await HealthRecord.findByIdAndUpdate(
      req.params.id,
      { diagnosis, reports, date },
      { new: true }
    ).populate('patient', 'name email');
    
    if (!record) {
      return res.status(404).json({ message: "Health record not found" });
    }
    
    res.json(record);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete health record
exports.deleteRecord = async (req, res) => {
  try {
    const record = await HealthRecord.findByIdAndDelete(req.params.id);
    
    if (!record) {
      return res.status(404).json({ message: "Health record not found" });
    }
    
    res.json({ message: "Health record deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get patient statistics
exports.getPatientStats = async (req, res) => {
  try {
    const patientId = req.user.role === 'patient' ? req.user.id : req.params.patientId;
    
    const totalRecords = await HealthRecord.countDocuments({ patient: patientId });
    
    const patient = await Patient.findOne({ user: patientId });
    
    res.json({
      totalRecords,
      bloodGroup: patient?.bloodGroup || 'N/A',
      allergies: patient?.allergies || [],
      chronicConditions: patient?.chronicConditions || []
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
