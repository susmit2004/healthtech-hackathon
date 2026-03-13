const express = require("express");
const router = express.Router();

const {
  bookAppointment,
  getAppointments,
  getAppointmentById,
  updateAppointment,
  cancelAppointment,
  deleteAppointment
} = require("../controllers/appointmentController");

// Get all appointments (with optional filters)
router.get("/", getAppointments);

// Get appointment by ID
router.get("/:id", getAppointmentById);

// Book new appointment
router.post("/", bookAppointment);
router.post("/book", bookAppointment); // Keep for backward compatibility

// Update appointment
router.put("/:id", updateAppointment);

// Cancel appointment
router.patch("/:id/cancel", cancelAppointment);

// Delete appointment
router.delete("/:id", deleteAppointment);

module.exports = router;