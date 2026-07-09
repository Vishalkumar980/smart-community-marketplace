import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../api/axios";
import Loader from "../components/Loader";
import StarRating from "../components/StarRating";
import { useAuth } from "../context/AuthContext";

const ServiceDetail = () => {
  const { id } = useParams();
  const [service, setService] = useState(null);
  const [showBooking, setShowBooking] = useState(false);
  const [booking, setBooking] = useState({ date: "", time: "", notes: "" });
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    api.get(`/services/${id}`).then((res) => setService(res.data.service));
  }, [id]);

  const startChat = async () => {
    if (!user) return navigate("/login");
    const res = await api.post("/messages/conversation", { userId: service.provider._id });
    navigate(`/messages/${res.data.conversation._id}`);
  };

  const submitBooking = async (e) => {
    e.preventDefault();
    if (!user) return navigate("/login");
    try {
      await api.post("/bookings", { serviceId: id, ...booking });
      toast.success("Booking request sent");
      setShowBooking(false);
      navigate("/bookings");
    } catch (err) {
      toast.error(err.response?.data?.message || "Booking failed");
    }
  };

  if (!service) return <Loader />;

  return (
    <div className="max-w-6xl mx-auto px-6 py-10 grid md:grid-cols-2 gap-10">
      <div>
        <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-white/[0.06]">
          <img
            src={service.portfolioImages?.[0] || "https://placehold.co/600x450?text=Service"}
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      <div>
        <span className="text-xs font-semibold text-primary-400 uppercase">{service.category}</span>
        <h1 className="text-2xl font-bold mt-1">{service.title}</h1>
        <p className="text-3xl font-extrabold mt-3">${service.price}</p>
        <p className="text-sm text-gray-400 mt-1">Delivery: {service.deliveryTime}</p>
        <p className="text-gray-300 mt-4 leading-relaxed">{service.description}</p>

        <div className="card p-4 mt-6 flex items-center gap-3">
          <img
            src={service.provider?.profilePicture || `https://ui-avatars.com/api/?name=${service.provider?.fullName}`}
            className="w-12 h-12 rounded-full object-cover"
          />
          <div className="flex-1">
            <p className="font-semibold">{service.provider?.fullName}</p>
            <StarRating value={service.provider?.ratingAverage} count={service.provider?.ratingCount} />
          </div>
        </div>

        <div className="flex gap-3 mt-6">
          <button onClick={() => setShowBooking(true)} className="btn-primary flex-1">Book service</button>
          <button onClick={startChat} className="btn-outline flex-1">Message</button>
        </div>

        {showBooking && (
          <form onSubmit={submitBooking} className="card p-5 mt-5 space-y-3">
            <p className="font-semibold">Request a booking</p>
            <input
              type="date"
              required
              className="input-field"
              value={booking.date}
              onChange={(e) => setBooking({ ...booking, date: e.target.value })}
            />
            <input
              type="time"
              required
              className="input-field"
              value={booking.time}
              onChange={(e) => setBooking({ ...booking, time: e.target.value })}
            />
            <textarea
              placeholder="Notes for the provider"
              className="input-field"
              value={booking.notes}
              onChange={(e) => setBooking({ ...booking, notes: e.target.value })}
            />
            <button className="btn-primary w-full">Send request</button>
          </form>
        )}
      </div>
    </div>
  );
};

export default ServiceDetail;
