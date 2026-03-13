const express = require("express");
const router = express.Router();
const {
  getConversations,
  getMessages,
  sendMessage,
  markAsRead,
  getUnreadCount,
  searchUsers
} = require("../controllers/messageController");
const { protect } = require("../middleware/authMiddleware");

// All routes require authentication
router.use(protect);

// Get all conversations
router.get("/conversations", getConversations);

// Get unread count
router.get("/unread-count", getUnreadCount);

// Search users
router.get("/search-users", searchUsers);

// Get messages with specific user
router.get("/:otherUserId", getMessages);

// Send message
router.post("/", sendMessage);

// Mark message as read
router.patch("/:messageId/read", markAsRead);

module.exports = router;
