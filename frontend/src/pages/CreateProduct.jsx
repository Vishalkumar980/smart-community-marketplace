import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../api/axios";

const categories = ["Electronics", "Furniture", "Fashion", "Books", "Home & Garden", "Sports", "Other"];

const CreateProduct = () => {
  const [form, setForm] = useState({ title: "", description: "", price: "", category: categories[0], location: "" });
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = new FormData();
      Object.entries(form).forEach(([k, v]) => data.append(k, v));
      images.forEach((img) => data.append("images", img));
      const res = await api.post("/products", data);
      toast.success("Listing created");
      navigate(`/products/${res.data.product._id}`);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to create listing");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-6 py-10">
      <h1 className="text-2xl font-bold mb-6">List a product</h1>
      <form onSubmit={handleSubmit} className="card p-6 space-y-4">
        <input
          required
          placeholder="Title"
          className="input-field"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />
        <textarea
          required
          rows={4}
          placeholder="Description"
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
          placeholder="Location (city)"
          className="input-field"
          value={form.location}
          onChange={(e) => setForm({ ...form, location: e.target.value })}
        />
        <input
          type="file"
          accept="image/*"
          multiple
          onChange={(e) => setImages(Array.from(e.target.files))}
          className="text-sm"
        />
        <button disabled={loading} className="btn-primary w-full">
          {loading ? "Publishing..." : "Publish listing"}
        </button>
      </form>
    </div>
  );
};

export default CreateProduct;
