const express = require("express");

const router = express.Router();

const {
addMedicine,
searchMedicine
} = require("../controllers/medicineController");

router.post("/add",addMedicine);

router.get("/search",searchMedicine);

module.exports = router;