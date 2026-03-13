const express = require("express");
const router = express.Router();
const { protect, authorize } = require("../middleware/authMiddleware");

const {
  getAdminStats,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
  getSystemOverview,
  updateDoctorStatus,
  getAllAppointments,
  updateAppointmentStatus
} = require("../controllers/adminController");

// Protect all admin routes and authorize only admin role
router.use(protect);
router.use(authorize('admin'));

// Dashboard stats
router.get("/stats", getAdminStats);
router.get("/overview", getSystemOverview);

// User management
router.get("/users", getAllUsers);
router.get("/users/:id", getUserById);
router.put("/users/:id", updateUser);
router.delete("/users/:id", deleteUser);

// Doctor management
router.patch("/doctors/:doctorId/status", updateDoctorStatus);

// Appointment management
router.get("/appointments", getAllAppointments);
router.patch("/appointments/:appointmentId/status", updateAppointmentStatus);

module.exports = router;
