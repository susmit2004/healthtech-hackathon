const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMiddleware");

const {
  getPatientRecords,
  getMyRecords,
  getRecordById,
  createRecord,
  updateRecord,
  deleteRecord,
  getPatientStats
} = require("../controllers/healthRecordController");

// Protect all routes
router.use(protect);

// Patient routes - specific routes first
router.get("/my-records", getMyRecords);
router.get("/my-stats", getPatientStats);

// Create record - available to all authenticated users
router.post("/", createRecord);

// Doctor/Admin routes - specific routes before generic :id
router.get("/patient/:patientId", getPatientRecords);
router.get("/patient/:patientId/stats", getPatientStats);

// Generic routes - must be last
router.get("/:id", getRecordById);
router.put("/:id", updateRecord);
router.delete("/:id", deleteRecord);

module.exports = router;
