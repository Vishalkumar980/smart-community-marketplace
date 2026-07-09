import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Plus, Wallet, Package, Wrench, CalendarClock } from "lucide-react";
import api from "../api/axios";
import Loader from "../components/Loader";

const StatCard = ({ icon: Icon, label, value }) => (
  <div className="card p-5 flex items-center gap-4">
    <span className="w-11 h-11 rounded-xl bg-primary-500/10 text-primary-400 flex items-center justify-center">
      <Icon size={20} />
    </span>
    <div>
      <p className="text-xs text-gray-400">{label}</p>
      <p className="text-xl font-bold">{value}</p>
    </div>
  </div>
);

const Dashboard = () => {
  const [data, setData] = useState(null);

  useEffect(() => {
    api.get("/users/dashboard").then((res) => setData(res.data));
  }, []);

  if (!data) return <Loader />;

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <div className="flex gap-3">
          <Link to="/products/new" className="btn-outline flex items-center gap-2"><Plus size={16} /> Product</Link>
          <Link to="/services/new" className="btn-primary flex items-center gap-2"><Plus size={16} /> Service</Link>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        <StatCard icon={Package} label="Listings" value={data.listings.length} />
        <StatCard icon={Wrench} label="Services" value={data.services.length} />
        <StatCard icon={CalendarClock} label="Bookings received" value={data.bookingsAsProvider.length} />
        <StatCard icon={Wallet} label="Earnings" value={`$${data.earnings}`} />
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <div>
          <h2 className="font-semibold mb-3">Your listings</h2>
          {data.listings.length === 0 ? (
            <p className="text-gray-400 text-sm">No product listings yet.</p>
          ) : (
            <div className="space-y-2">
              {data.listings.map((p) => (
                <Link to={`/products/${p._id}`} key={p._id} className="card card-interactive p-3 flex items-center justify-between">
                  <span className="text-sm font-medium">{p.title}</span>
                  <span className="text-sm text-primary-400 font-semibold">${p.price}</span>
                </Link>
              ))}
            </div>
          )}
        </div>
        <div>
          <h2 className="font-semibold mb-3">Your services</h2>
          {data.services.length === 0 ? (
            <p className="text-gray-400 text-sm">No services listed yet.</p>
          ) : (
            <div className="space-y-2">
              {data.services.map((s) => (
                <Link to={`/services/${s._id}`} key={s._id} className="card card-interactive p-3 flex items-center justify-between">
                  <span className="text-sm font-medium">{s.title}</span>
                  <span className="text-sm text-primary-400 font-semibold">${s.price}</span>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
