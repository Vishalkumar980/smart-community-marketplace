import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { MapPin, MessageCircle, Bell, LayoutDashboard, LogOut, Menu, X } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="sticky top-0 z-40 bg-base/80 backdrop-blur-xl border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-extrabold text-xl text-ink">
          <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-300 to-primary-600 text-[#14161c] flex items-center justify-center shadow-glow">
            <MapPin size={18} />
          </span>
          <span className="font-display">NearBy</span>
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-300">
          <Link to="/products" className="hover:text-primary-300">Marketplace</Link>
          <Link to="/services" className="hover:text-primary-300">Services</Link>
          {user && <Link to="/bookings" className="hover:text-primary-300">Bookings</Link>}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          {user ? (
            <>
              <Link to="/messages" className="p-2 rounded-lg hover:bg-white/[0.06] text-gray-300">
                <MessageCircle size={20} />
              </Link>
              <Link to="/notifications" className="p-2 rounded-lg hover:bg-white/[0.06] text-gray-300">
                <Bell size={20} />
              </Link>
              <Link to="/dashboard" className="p-2 rounded-lg hover:bg-white/[0.06] text-gray-300">
                <LayoutDashboard size={20} />
              </Link>
              {user.role === "admin" && (
                <Link to="/admin" className="text-sm font-semibold text-primary-400">Admin</Link>
              )}
              <Link to={`/profile/${user.id || user._id}`}>
                <img
                  src={user.profilePicture || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.fullName)}&background=d4af37&color=14161c`}
                  alt={user.fullName}
                  className="w-9 h-9 rounded-full object-cover border border-white/10"
                />
              </Link>
              <button onClick={handleLogout} className="p-2 rounded-lg hover:bg-white/[0.06] text-gray-300">
                <LogOut size={20} />
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn-outline">Log in</Link>
              <Link to="/register" className="btn-primary">Sign up</Link>
            </>
          )}
        </div>

        <button className="md:hidden p-2" onClick={() => setOpen(!open)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-white/10 px-4 py-3 flex flex-col gap-3 bg-surface/95 backdrop-blur-xl">
          <Link to="/products" onClick={() => setOpen(false)}>Marketplace</Link>
          <Link to="/services" onClick={() => setOpen(false)}>Services</Link>
          {user ? (
            <>
              <Link to="/bookings" onClick={() => setOpen(false)}>Bookings</Link>
              <Link to="/messages" onClick={() => setOpen(false)}>Messages</Link>
              <Link to="/dashboard" onClick={() => setOpen(false)}>Dashboard</Link>
              {user.role === "admin" && <Link to="/admin" onClick={() => setOpen(false)}>Admin</Link>}
              <button onClick={handleLogout} className="text-left text-red-500">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" onClick={() => setOpen(false)}>Log in</Link>
              <Link to="/register" onClick={() => setOpen(false)}>Sign up</Link>
            </>
          )}
        </div>
      )}
    </header>
  );
};

export default Navbar;
