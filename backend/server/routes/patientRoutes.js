const express = require("express");
const router = express.Router();
const {
  getAllPatients,
  getPatientById,
  getPatientByUserId,
  createPatient,
  updatePatient,
  getPatientAppointments,
  getPatientPrescriptions
} = require("../controllers/patientController");

// Get all patients
router.get("/", getAllPatients);

// Get patient by ID
router.get("/:id", getPatientById);

// Get patient by user ID
router.get("/user/:userId", getPatientByUserId);

// Get patient's appointments
router.get("/:patientId/appointments", getPatientAppointments);

// Get patient's prescriptions
router.get("/:patientId/prescriptions", getPatientPrescriptions);

// Create patient profile
router.post("/", createPatient);

// Update patient profile
router.put("/:id", updatePatient);

module.exports = router;
