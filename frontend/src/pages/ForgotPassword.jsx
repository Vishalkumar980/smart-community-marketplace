import { useState } from "react";
import toast from "react-hot-toast";
import api from "../api/axios";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [token, setToken] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await api.post("/auth/forgot-password", { email });
      setToken(res.data.resetToken);
      toast.success("Reset token generated");
    } catch (err) {
      toast.error(err.response?.data?.message || "Request failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="w-full max-w-md card p-8">
        <h1 className="text-xl font-bold mb-1">Reset your password</h1>
        <p className="text-sm text-gray-400 mb-6">Enter your email to receive a reset token.</p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email"
            required
            placeholder="Email address"
            className="input-field"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <button disabled={loading} className="btn-primary w-full">
            {loading ? "Sending..." : "Send reset token"}
          </button>
        </form>
        {token && (
          <p className="text-xs text-gray-400 mt-4 break-all">
            Dev token (email delivery not configured): {token}
          </p>
        )}
      </div>
    </div>
  );
};

export default ForgotPassword;
