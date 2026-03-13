const express = require("express");
const router = express.Router();
const {
  getAllPrescriptions,
  getPrescriptionById,
  createPrescription,
  updatePrescriptionStatus,
  getPatientPrescriptions
} = require("../controllers/prescriptionController");
const { protect } = require("../middleware/authMiddleware");

// All routes require authentication
router.use(protect);

// Get all prescriptions (filtered by role)
router.get("/", getAllPrescriptions);

// Get patient's prescriptions
router.get("/patient/:patientId", getPatientPrescriptions);

// Get prescription by ID
router.get("/:id", getPrescriptionById);

// Create prescription
router.post("/", createPrescription);

// Update prescription status
router.patch("/:id/status", updatePrescriptionStatus);

module.exports = router;
