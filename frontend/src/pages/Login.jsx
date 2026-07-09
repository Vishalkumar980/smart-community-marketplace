import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { MapPin } from "lucide-react";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await api.post("/auth/login", form);
      login(res.data.user, res.data.token);
      toast.success("Welcome back");
      navigate("/dashboard");
    } catch (err) {
      toast.error(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="flex items-center justify-center gap-2 mb-8">
          <span className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary-300 to-primary-600 text-[#14161c] flex items-center justify-center shadow-glow">
            <MapPin size={20} />
          </span>
          <span className="text-2xl font-extrabold font-display">NearBy</span>
        </div>
        <div className="card p-8">
          <h1 className="text-xl font-bold mb-1">Log in to your account</h1>
          <p className="text-sm text-gray-400 mb-6">Find services and list what you offer.</p>
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="email"
              required
              placeholder="Email address"
              className="input-field"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
            <input
              type="password"
              required
              placeholder="Password"
              className="input-field"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />
            <div className="text-right">
              <Link to="/forgot-password" className="text-sm text-primary-400 font-medium">
                Forgot password?
              </Link>
            </div>
            <button disabled={loading} className="btn-primary w-full">
              {loading ? "Logging in..." : "Log in"}
            </button>
          </form>
          <p className="text-sm text-center text-gray-400 mt-6">
            Don't have an account?{" "}
            <Link to="/register" className="text-primary-400 font-semibold">Sign up</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
// Selling my iPhone 13 Pro Max, 256GB, Sierra Blue. Used for 8 months, always kept in a case with a tempered glass screen protector — no scratches or dents. Battery health is at 91%. Comes with the original box, charging cable, and unused earphones. Selling because I'm upgrading to a newer model. Genuine buyers only, price is slightly negotiable on pickup.

// I design clean, modern logos and complete brand identity kits for startups and small businesses. Package includes 3 initial logo concepts, unlimited revisions on your chosen design, and final files in PNG, SVG, and PDF formats — plus a basic brand color palette and font guide. I've worked with local businesses across retail, food, and tech niches. Message me with your business name and style preference (minimal, bold, playful, etc.) before booking so I can prepare relevant concepts.