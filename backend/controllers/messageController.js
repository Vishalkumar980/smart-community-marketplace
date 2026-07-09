const Conversation = require("../models/Conversation");
const Message = require("../models/Message");
const Notification = require("../models/Notification");

const getOrCreateConversation = async (req, res, next) => {
  try {
    const { userId } = req.body;
    let conversation = await Conversation.findOne({
      participants: { $all: [req.user._id, userId], $size: 2 }
    });
    if (!conversation) {
      conversation = await Conversation.create({ participants: [req.user._id, userId] });
    }
    res.json({ success: true, conversation });
  } catch (err) {
    next(err);
  }
};

const getConversations = async (req, res, next) => {
  try {
    const conversations = await Conversation.find({ participants: req.user._id })
      .populate("participants", "fullName profilePicture")
      .sort({ lastMessageAt: -1 });
    res.json({ success: true, conversations });
  } catch (err) {
    next(err);
  }
};

const getMessages = async (req, res, next) => {
  try {
    const messages = await Message.find({ conversation: req.params.conversationId })
      .populate("sender", "fullName profilePicture")
      .sort({ createdAt: 1 });
    res.json({ success: true, messages });
  } catch (err) {
    next(err);
  }
};

const sendMessage = async (req, res, next) => {
  try {
    const { conversationId, text } = req.body;
    const image = req.file ? req.file.path : "";
    const message = await Message.create({
      conversation: conversationId,
      sender: req.user._id,
      text,
      image
    });
    const conversation = await Conversation.findByIdAndUpdate(conversationId, {
      lastMessage: text || "Image",
      lastMessageAt: Date.now()
    });
    const recipient = conversation.participants.find(
      (p) => p.toString() !== req.user._id.toString()
    );
    await Notification.create({
      user: recipient,
      type: "message",
      message: "You have a new message",
      link: `/messages/${conversationId}`
    });
    const populated = await message.populate("sender", "fullName profilePicture");
    res.status(201).json({ success: true, message: populated });
  } catch (err) {
    next(err);
  }
};

module.exports = { getOrCreateConversation, getConversations, getMessages, sendMessage };
