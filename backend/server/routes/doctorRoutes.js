const express = require("express");
const router = express.Router();
const {
  getAllDoctors,
  getDoctorById,
  getDoctorSlots,
  createDoctor,
  updateDoctor,
  getDoctorAppointments
} = require("../controllers/doctorController");

// Get all doctors (with optional specialization filter)
router.get("/", getAllDoctors);

// Get doctor by ID
router.get("/:id", getDoctorById);

// Get doctor's available slots
router.get("/:doctorId/slots", getDoctorSlots);

// Get doctor's appointments
router.get("/:doctorId/appointments", getDoctorAppointments);

// Create doctor profile
router.post("/", createDoctor);

// Update doctor profile
router.put("/:id", updateDoctor);

module.exports = router;
