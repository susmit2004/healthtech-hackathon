const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/authMiddleware");

const { 
  generateToken,
  createRoom,
  joinRoom,
  endCall,
  getCallHistory,
  getCallDetails,
  addCallNotes
} = require("../controllers/videoController");

router.post("/generate-token", protect, generateToken);
router.post("/create-room", protect, createRoom);
router.post("/join-room", protect, joinRoom);
router.post("/end-call", protect, endCall);
router.get("/call-history", protect, getCallHistory);
router.get("/call/:callId", protect, getCallDetails);
router.post("/call/:callId/notes", protect, addCallNotes);

module.exports = router;
