import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../api/axios";

const categories = ["Graphic Designing", "Web Development", "Photography", "Home Services", "Tutoring", "Content Writing", "Digital Marketing", "Video Editing"];

const CreateService = () => {
  const [form, setForm] = useState({ title: "", description: "", price: "", category: categories[0], deliveryTime: "" });
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = new FormData();
      Object.entries(form).forEach(([k, v]) => data.append(k, v));
      images.forEach((img) => data.append("portfolioImages", img));
      const res = await api.post("/services", data);
      toast.success("Service listed");
      navigate(`/services/${res.data.service._id}`);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to create service");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-6 py-10">
      <h1 className="text-2xl font-bold mb-6">Offer a service</h1>
      <form onSubmit={handleSubmit} className="card p-6 space-y-4">
        <input
          required
          placeholder="Service title"
          className="input-field"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />
        <textarea
          required
          rows={4}
          placeholder="Describe your service"
          className="input-field"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />
        <div className="grid grid-cols-2 gap-4">
          <input
            type="number"
            required
            placeholder="Price ($)"
            className="input-field"
            value={form.price}
            onChange={(e) => setForm({ ...form, price: e.target.value })}
          />
          <select
            className="input-field"
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
          >
            {categories.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <input
          required
          placeholder="Delivery time (e.g. 2-3 days)"
          className="input-field"
          value={form.deliveryTime}
          onChange={(e) => setForm({ ...form, deliveryTime: e.target.value })}
        />
        <input
          type="file"
          accept="image/*"
          multiple
          onChange={(e) => setImages(Array.from(e.target.files))}
          className="text-sm"
        />
        <button disabled={loading} className="btn-primary w-full">
          {loading ? "Publishing..." : "Publish service"}
        </button>
      </form>
    </div>
  );
};

export default CreateService;
