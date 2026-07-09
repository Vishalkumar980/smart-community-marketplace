const Message = require("../models/Message");
const Conversation = require("../models/Conversation");

const onlineUsers = new Map();

const initSocket = (io) => {
  io.on("connection", (socket) => {
    socket.on("join", (userId) => {
      onlineUsers.set(userId, socket.id);
      socket.userId = userId;
      io.emit("online-users", Array.from(onlineUsers.keys()));
    });

    socket.on("send-message", async ({ conversationId, senderId, text, image }) => {
      const message = await Message.create({ conversation: conversationId, sender: senderId, text, image });
      await Conversation.findByIdAndUpdate(conversationId, {
        lastMessage: text || "Image",
        lastMessageAt: Date.now()
      });
      const populated = await message.populate("sender", "fullName profilePicture");
      const conversation = await Conversation.findById(conversationId);
      conversation.participants.forEach((participantId) => {
        const socketId = onlineUsers.get(participantId.toString());
        if (socketId) io.to(socketId).emit("receive-message", populated);
      });
    });

    socket.on("typing", ({ conversationId, userId, isTyping }) => {
      socket.broadcast.emit("typing", { conversationId, userId, isTyping });
    });

    socket.on("mark-read", async ({ conversationId, userId }) => {
      await Message.updateMany(
        { conversation: conversationId, sender: { $ne: userId } },
        { isRead: true }
      );
      socket.broadcast.emit("messages-read", { conversationId });
    });

    socket.on("disconnect", () => {
      if (socket.userId) {
        onlineUsers.delete(socket.userId);
        io.emit("online-users", Array.from(onlineUsers.keys()));
      }
    });
  });
};

module.exports = initSocket;
