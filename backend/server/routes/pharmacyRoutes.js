const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMiddleware");

const {
  getPharmacyStats,
  getAllPharmacies,
  getPharmacyById,
  createPharmacy,
  updatePharmacy,
  deletePharmacy,
  getPharmacyInventory,
  updateMedicineStock,
  getLowStockMedicines,
  fulfillPrescription
} = require("../controllers/pharmacyController");

// Protect all routes
router.use(protect);

// Pharmacy stats
router.get("/stats", getPharmacyStats);

// Pharmacy CRUD
router.get("/", getAllPharmacies);
router.get("/:id", getPharmacyById);
router.post("/", createPharmacy);
router.put("/:id", updatePharmacy);
router.delete("/:id", deletePharmacy);

// Inventory management
router.get("/:pharmacyId/inventory", getPharmacyInventory);
router.get("/:pharmacyId/low-stock", getLowStockMedicines);
router.patch("/medicines/:medicineId/stock", updateMedicineStock);

// Prescription fulfillment
router.patch("/prescriptions/:prescriptionId/fulfill", fulfillPrescription);

module.exports = router;
