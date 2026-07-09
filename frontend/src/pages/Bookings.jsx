import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import api from "../api/axios";
import Loader from "../components/Loader";

const statusColors = {
  pending: "bg-amber-500/15 text-amber-400 border border-amber-500/20",
  accepted: "bg-blue-500/15 text-blue-400 border border-blue-500/20",
  completed: "bg-primary-500/15 text-primary-300 border border-primary-500/20",
  rejected: "bg-red-500/15 text-red-400 border border-red-500/20",
  cancelled: "bg-white/[0.06] text-gray-400 border border-white/10"
};

const BookingRow = ({ booking, isProvider, onUpdate }) => (
  <div className="card p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
    <div>
      <p className="font-semibold">{booking.service?.title}</p>
      <p className="text-sm text-gray-400">
        {isProvider ? `Client: ${booking.client?.fullName}` : `Provider: ${booking.provider?.fullName}`}
      </p>
      <p className="text-sm text-gray-400">{new Date(booking.date).toLocaleDateString()} at {booking.time}</p>
    </div>
    <div className="flex items-center gap-3">
      <span className={`text-xs font-semibold px-3 py-1 rounded-full ${statusColors[booking.status]}`}>
        {booking.status}
      </span>
      {isProvider && booking.status === "pending" && (
        <>
          <button onClick={() => onUpdate(booking._id, "accepted")} className="btn-primary px-3 py-1.5 text-xs">Accept</button>
          <button onClick={() => onUpdate(booking._id, "rejected")} className="btn-outline px-3 py-1.5 text-xs">Reject</button>
        </>
      )}
      {isProvider && booking.status === "accepted" && (
        <button onClick={() => onUpdate(booking._id, "completed")} className="btn-primary px-3 py-1.5 text-xs">Mark complete</button>
      )}
      {!isProvider && ["pending", "accepted"].includes(booking.status) && (
        <button onClick={() => onUpdate(booking._id, "cancelled")} className="btn-outline px-3 py-1.5 text-xs">Cancel</button>
      )}
    </div>
  </div>
);

const Bookings = () => {
  const [data, setData] = useState({ asClient: [], asProvider: [] });
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState("client");

  const fetchBookings = async () => {
    setLoading(true);
    const res = await api.get("/bookings/my");
    setData(res.data);
    setLoading(false);
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleUpdate = async (id, status) => {
    try {
      await api.put(`/bookings/${id}/status`, { status });
      toast.success("Booking updated");
      fetchBookings();
    } catch (err) {
      toast.error(err.response?.data?.message || "Update failed");
    }
  };

  if (loading) return <Loader />;

  const list = tab === "client" ? data.asClient : data.asProvider;

  return (
    <div className="max-w-4xl mx-auto px-6 py-10">
      <h1 className="text-2xl font-bold mb-6">Bookings</h1>
      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setTab("client")}
          className={`px-4 py-2 rounded-lg text-sm font-medium ${tab === "client" ? "bg-primary-500 text-[#14161c]" : "bg-white/[0.04] border border-white/10 hover:bg-white/[0.07]"}`}
        >
          My requests
        </button>
        <button
          onClick={() => setTab("provider")}
          className={`px-4 py-2 rounded-lg text-sm font-medium ${tab === "provider" ? "bg-primary-500 text-[#14161c]" : "bg-white/[0.04] border border-white/10 hover:bg-white/[0.07]"}`}
        >
          Requests I received
        </button>
      </div>
      {list.length === 0 ? (
        <p className="text-gray-400 text-center py-20">No bookings here yet.</p>
      ) : (
        <div className="space-y-3">
          {list.map((b) => (
            <BookingRow key={b._id} booking={b} isProvider={tab === "provider"} onUpdate={handleUpdate} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Bookings;
