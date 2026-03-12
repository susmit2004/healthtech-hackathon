const express = require("express");

const router = express.Router();

const {symptomCheck} = require("../controllers/symptomController");

router.post("/check",symptomCheck);

module.exports = router;