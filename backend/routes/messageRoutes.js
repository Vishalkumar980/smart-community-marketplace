const express = require("express");
const {
  getOrCreateConversation,
  getConversations,
  getMessages,
  sendMessage
} = require("../controllers/messageController");
const { protect } = require("../middleware/auth");
const { upload } = require("../config/cloudinary");

const router = express.Router();

router.post("/conversation", protect, getOrCreateConversation);
router.get("/conversations", protect, getConversations);
router.get("/:conversationId", protect, getMessages);
router.post("/", protect, upload.single("image"), sendMessage);

module.exports = router;
