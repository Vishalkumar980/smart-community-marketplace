import { useEffect, useRef, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Send, ImagePlus } from "lucide-react";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import { useSocket } from "../context/SocketContext";

const Messages = () => {
  const { conversationId } = useParams();
  const { user } = useAuth();
  const { socket, onlineUsers } = useSocket();
  const navigate = useNavigate();
  const [conversations, setConversations] = useState([]);
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [typingUser, setTypingUser] = useState(null);
  const bottomRef = useRef(null);
  const userId = user?.id || user?._id;

  useEffect(() => {
    api.get("/messages/conversations").then((res) => setConversations(res.data.conversations));
  }, []);

  useEffect(() => {
    if (!conversationId) return;
    api.get(`/messages/${conversationId}`).then((res) => setMessages(res.data.messages));
  }, [conversationId]);

  useEffect(() => {
    if (!socket) return;
    socket.on("receive-message", (msg) => {
      if (msg.conversation === conversationId) setMessages((prev) => [...prev, msg]);
    });
    socket.on("typing", ({ conversationId: cid, isTyping }) => {
      if (cid === conversationId) setTypingUser(isTyping);
    });
    return () => {
      socket.off("receive-message");
      socket.off("typing");
    };
  }, [socket, conversationId]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    socket.emit("send-message", { conversationId, senderId: userId, text });
    setMessages((prev) => [...prev, { conversation: conversationId, sender: { _id: userId, fullName: user.fullName }, text, createdAt: new Date() }]);
    setText("");
  };

  const handleTyping = () => {
    socket?.emit("typing", { conversationId, userId, isTyping: true });
    setTimeout(() => socket?.emit("typing", { conversationId, userId, isTyping: false }), 1500);
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-8 grid md:grid-cols-3 gap-6 h-[75vh]">
      <div className="card overflow-y-auto">
        {conversations.map((c) => {
          const other = c.participants.find((p) => p._id !== userId);
          const isOnline = onlineUsers.includes(other?._id);
          return (
            <button
              key={c._id}
              onClick={() => navigate(`/messages/${c._id}`)}
              className={`w-full flex items-center gap-3 p-4 border-b border-white/[0.06] hover:bg-white/[0.04] text-left ${conversationId === c._id ? "bg-primary-500/10" : ""}`}
            >
              <div className="relative">
                <img
                  src={other?.profilePicture || `https://ui-avatars.com/api/?name=${other?.fullName}`}
                  className="w-10 h-10 rounded-full object-cover"
                />
                {isOnline && <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-primary-500 rounded-full border-2 border-white" />}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium truncate">{other?.fullName}</p>
                <p className="text-xs text-gray-400 truncate">{c.lastMessage}</p>
              </div>
            </button>
          );
        })}
      </div>

      <div className="md:col-span-2 card flex flex-col">
        {conversationId ? (
          <>
            <div className="flex-1 overflow-y-auto p-5 space-y-3">
              {messages.map((m, i) => {
                const mine = (m.sender._id || m.sender) === userId;
                return (
                  <div key={i} className={`flex ${mine ? "justify-end" : "justify-start"}`}>
                    <div className={`max-w-[70%] px-4 py-2 rounded-2xl text-sm ${mine ? "bg-primary-500 text-[#14161c]" : "bg-white/[0.06] text-ink"}`}>
                      {m.text}
                    </div>
                  </div>
                );
              })}
              {typingUser && <p className="text-xs text-gray-400">Typing...</p>}
              <div ref={bottomRef} />
            </div>
            <form onSubmit={sendMessage} className="border-t border-white/10 p-3 flex items-center gap-2">
              <button type="button" className="p-2 text-gray-400"><ImagePlus size={20} /></button>
              <input
                className="flex-1 input-field"
                placeholder="Type a message..."
                value={text}
                onChange={(e) => { setText(e.target.value); handleTyping(); }}
              />
              <button className="btn-primary p-3"><Send size={16} /></button>
            </form>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center text-gray-400">Select a conversation</div>
        )}
      </div>
    </div>
  );
};

export default Messages;
