import { useEffect, useState } from "react";
import { Bell, MessageCircle, Calendar, Star, ListChecks } from "lucide-react";
import api from "../api/axios";
import Loader from "../components/Loader";

const icons = {
  booking: Calendar,
  message: MessageCircle,
  review: Star,
  listing: ListChecks,
  system: Bell
};

const Notifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    const res = await api.get("/notifications");
    setNotifications(res.data.notifications);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const markAllRead = async () => {
    await api.put("/notifications/read-all");
    load();
  };

  if (loading) return <Loader />;

  return (
    <div className="max-w-2xl mx-auto px-6 py-10">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Notifications</h1>
        <button onClick={markAllRead} className="text-sm text-primary-400 font-medium">Mark all as read</button>
      </div>
      {notifications.length === 0 ? (
        <p className="text-gray-400 text-center py-20">No notifications yet.</p>
      ) : (
        <div className="space-y-2">
          {notifications.map((n) => {
            const Icon = icons[n.type] || Bell;
            return (
              <div key={n._id} className={`card p-4 flex items-start gap-3 ${!n.isRead ? "border-primary-200" : ""}`}>
                <span className="w-9 h-9 rounded-lg bg-primary-500/10 text-primary-400 flex items-center justify-center shrink-0">
                  <Icon size={16} />
                </span>
                <div>
                  <p className="text-sm">{n.message}</p>
                  <p className="text-xs text-gray-400 mt-1">{new Date(n.createdAt).toLocaleString()}</p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Notifications;
