import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Users, Package, Wrench, CalendarClock, Flag } from "lucide-react";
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

const Admin = () => {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [reported, setReported] = useState([]);
  const [tab, setTab] = useState("users");

  const load = async () => {
    const [statsRes, usersRes, reportedRes] = await Promise.all([
      api.get("/admin/stats"),
      api.get("/admin/users"),
      api.get("/admin/reviews/reported")
    ]);
    setStats(statsRes.data.stats);
    setUsers(usersRes.data.users);
    setReported(reportedRes.data.reviews);
  };

  useEffect(() => {
    load();
  }, []);

  const toggleSuspend = async (user) => {
    await api.put(`/admin/users/${user._id}/suspend`, { isSuspended: !user.isSuspended });
    toast.success(user.isSuspended ? "User reinstated" : "User suspended");
    load();
  };

  if (!stats) return <Loader />;

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <h1 className="text-2xl font-bold mb-6">Admin panel</h1>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-10">
        <StatCard icon={Users} label="Users" value={stats.users} />
        <StatCard icon={Package} label="Products" value={stats.products} />
        <StatCard icon={Wrench} label="Services" value={stats.services} />
        <StatCard icon={CalendarClock} label="Bookings" value={stats.bookings} />
        <StatCard icon={Flag} label="Reported reviews" value={stats.reportedReviews} />
      </div>

      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setTab("users")}
          className={`px-4 py-2 rounded-lg text-sm font-medium ${tab === "users" ? "bg-primary-500 text-[#14161c]" : "bg-white/[0.04] border border-white/10 hover:bg-white/[0.07]"}`}
        >
          Manage users
        </button>
        <button
          onClick={() => setTab("reported")}
          className={`px-4 py-2 rounded-lg text-sm font-medium ${tab === "reported" ? "bg-primary-500 text-[#14161c]" : "bg-white/[0.04] border border-white/10 hover:bg-white/[0.07]"}`}
        >
          Reported reviews
        </button>
      </div>

      {tab === "users" ? (
        <div className="card overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-white/[0.04] text-left text-gray-400">
              <tr>
                <th className="p-3">Name</th>
                <th className="p-3">Email</th>
                <th className="p-3">Role</th>
                <th className="p-3">Status</th>
                <th className="p-3"></th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u._id} className="border-t border-white/[0.06]">
                  <td className="p-3">{u.fullName}</td>
                  <td className="p-3">{u.email}</td>
                  <td className="p-3">{u.role}</td>
                  <td className="p-3">
                    <span className={`text-xs px-2 py-1 rounded-full ${u.isSuspended ? "bg-red-500/15 text-red-400 border border-red-500/20" : "bg-primary-500/15 text-primary-300 border border-primary-500/20"}`}>
                      {u.isSuspended ? "Suspended" : "Active"}
                    </span>
                  </td>
                  <td className="p-3">
                    <button onClick={() => toggleSuspend(u)} className="text-xs font-medium text-primary-400">
                      {u.isSuspended ? "Reinstate" : "Suspend"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="space-y-3">
          {reported.length === 0 ? (
            <p className="text-gray-400">No reported reviews.</p>
          ) : (
            reported.map((r) => (
              <div key={r._id} className="card p-4">
                <p className="text-sm font-medium">{r.reviewer?.fullName} reviewed {r.targetUser?.fullName}</p>
                <p className="text-sm text-gray-300 mt-1">{r.comment}</p>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default Admin;
