const Pharmacy = require("../models/Pharmacy");
const Medicine = require("../models/Medicine");
const Prescription = require("../models/Prescription");
const User = require("../models/User");

// Get pharmacy dashboard stats
exports.getPharmacyStats = async (req, res) => {
  try {
    const pharmacyUser = await User.findById(req.user.id);
    
    // For now, get all prescriptions (later filter by pharmacy)
    const totalPrescriptions = await Prescription.countDocuments();
    const pendingPrescriptions = await Prescription.countDocuments({ status: 'pending' });
    const fulfilledToday = await Prescription.countDocuments({
      status: 'fulfilled',
      updatedAt: { $gte: new Date(new Date().setHours(0, 0, 0, 0)) }
    });
    
    const totalMedicines = await Medicine.countDocuments();
    const lowStockMedicines = await Medicine.countDocuments({ stock: { $lt: 10 } });
    
    res.json({
      totalPrescriptions,
      pendingPrescriptions,
      fulfilledToday,
      totalMedicines,
      lowStockMedicines
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all pharmacies
exports.getAllPharmacies = async (req, res) => {
  try {
    const pharmacies = await Pharmacy.find();
    res.json(pharmacies);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get pharmacy by ID
exports.getPharmacyById = async (req, res) => {
  try {
    const pharmacy = await Pharmacy.findById(req.params.id);
    
    if (!pharmacy) {
      return res.status(404).json({ message: "Pharmacy not found" });
    }
    
    res.json(pharmacy);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create pharmacy
exports.createPharmacy = async (req, res) => {
  try {
    const { name, location, phone } = req.body;
    
    const pharmacy = new Pharmacy({
      name,
      location,
      phone
    });
    
    await pharmacy.save();
    res.status(201).json(pharmacy);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update pharmacy
exports.updatePharmacy = async (req, res) => {
  try {
    const { name, location, phone } = req.body;
    
    const pharmacy = await Pharmacy.findByIdAndUpdate(
      req.params.id,
      { name, location, phone },
      { new: true }
    );
    
    if (!pharmacy) {
      return res.status(404).json({ message: "Pharmacy not found" });
    }
    
    res.json(pharmacy);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete pharmacy
exports.deletePharmacy = async (req, res) => {
  try {
    const pharmacy = await Pharmacy.findByIdAndDelete(req.params.id);
    
    if (!pharmacy) {
      return res.status(404).json({ message: "Pharmacy not found" });
    }
    
    // Delete associated medicines
    await Medicine.deleteMany({ pharmacy: req.params.id });
    
    res.json({ message: "Pharmacy deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get pharmacy inventory
exports.getPharmacyInventory = async (req, res) => {
  try {
    const { pharmacyId } = req.params;
    
    const medicines = await Medicine.find({ pharmacy: pharmacyId })
      .populate('pharmacy', 'name location');
    
    res.json(medicines);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update medicine stock
exports.updateMedicineStock = async (req, res) => {
  try {
    const { medicineId } = req.params;
    const { stock } = req.body;
    
    const medicine = await Medicine.findByIdAndUpdate(
      medicineId,
      { stock },
      { new: true }
    ).populate('pharmacy', 'name location');
    
    if (!medicine) {
      return res.status(404).json({ message: "Medicine not found" });
    }
    
    res.json(medicine);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get low stock medicines
exports.getLowStockMedicines = async (req, res) => {
  try {
    const { pharmacyId } = req.params;
    const threshold = req.query.threshold || 10;
    
    const query = { stock: { $lt: parseInt(threshold) } };
    if (pharmacyId) {
      query.pharmacy = pharmacyId;
    }
    
    const medicines = await Medicine.find(query)
      .populate('pharmacy', 'name location')
      .sort({ stock: 1 });
    
    res.json(medicines);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Fulfill prescription
exports.fulfillPrescription = async (req, res) => {
  try {
    const { prescriptionId } = req.params;
    
    const prescription = await Prescription.findByIdAndUpdate(
      prescriptionId,
      { status: 'fulfilled', fulfilledAt: new Date() },
      { new: true }
    ).populate('patient', 'name email')
     .populate('doctor', 'name email');
    
    if (!prescription) {
      return res.status(404).json({ message: "Prescription not found" });
    }
    
    res.json(prescription);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
