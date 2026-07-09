import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/axios";
import Loader from "../components/Loader";
import StarRating from "../components/StarRating";
import ProductCard from "../components/ProductCard";
import ServiceCard from "../components/ServiceCard";
import { useAuth } from "../context/AuthContext";

const Profile = () => {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({});
  const { user, setUser } = useAuth();
  const isOwn = user && (user.id === id || user._id === id);

  const load = async () => {
    const res = await api.get(`/users/${id}`);
    setData(res.data);
    setForm({
      fullName: res.data.user.fullName,
      bio: res.data.user.bio,
      phone: res.data.user.phone,
      skills: (res.data.user.skills || []).join(", ")
    });
    const reviewsRes = await api.get(`/reviews/user/${id}`);
    setReviews(reviewsRes.data.reviews);
  };

  useEffect(() => {
    load();
  }, [id]);

  const handleSave = async () => {
    const res = await api.put("/users/profile", { ...form, skills: form.skills.split(",").map((s) => s.trim()) });
    setUser(res.data.user);
    setEditing(false);
    load();
  };

  const handlePicture = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const data = new FormData();
    data.append("image", file);
    const res = await api.put("/users/profile/picture", data);
    setUser(res.data.user);
    load();
  };

  if (!data) return <Loader />;
  const { user: profileUser, activeListings, activeServices } = data;

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      <div className="card p-6 flex flex-col sm:flex-row items-center gap-6">
        <div className="relative">
          <img
            src={profileUser.profilePicture || `https://ui-avatars.com/api/?name=${profileUser.fullName}&size=128`}
            className="w-28 h-28 rounded-full object-cover"
          />
          {isOwn && (
            <label className="absolute bottom-0 right-0 bg-primary-500 text-[#14161c] text-xs px-2 py-1 rounded-full cursor-pointer">
              Edit
              <input type="file" accept="image/*" className="hidden" onChange={handlePicture} />
            </label>
          )}
        </div>
        <div className="flex-1 text-center sm:text-left">
          {editing ? (
            <input
              className="input-field mb-2"
              value={form.fullName}
              onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            />
          ) : (
            <h1 className="text-2xl font-bold">{profileUser.fullName}</h1>
          )}
          <StarRating value={profileUser.ratingAverage} count={profileUser.ratingCount} />
          <p className="text-gray-400 text-sm mt-2">{profileUser.location?.city}</p>
        </div>
        {isOwn && (
          <button onClick={() => (editing ? handleSave() : setEditing(true))} className="btn-outline">
            {editing ? "Save changes" : "Edit profile"}
          </button>
        )}
      </div>

      <div className="card p-6 mt-6">
        <h2 className="font-semibold mb-2">About</h2>
        {editing ? (
          <textarea
            className="input-field"
            rows={3}
            value={form.bio}
            onChange={(e) => setForm({ ...form, bio: e.target.value })}
          />
        ) : (
          <p className="text-gray-300 text-sm">{profileUser.bio || "No bio yet."}</p>
        )}
        <h2 className="font-semibold mt-4 mb-2">Skills</h2>
        {editing ? (
          <input
            className="input-field"
            placeholder="Comma-separated skills"
            value={form.skills}
            onChange={(e) => setForm({ ...form, skills: e.target.value })}
          />
        ) : (
          <div className="flex flex-wrap gap-2">
            {(profileUser.skills || []).map((s) => (
              <span key={s} className="text-xs bg-primary-500/10 text-primary-300 px-3 py-1 rounded-full">{s}</span>
            ))}
          </div>
        )}
      </div>

      {activeListings?.length > 0 && (
        <div className="mt-8">
          <h2 className="font-semibold mb-4">Active listings</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-5">
            {activeListings.map((p) => <ProductCard key={p._id} product={p} />)}
          </div>
        </div>
      )}

      {activeServices?.length > 0 && (
        <div className="mt-8">
          <h2 className="font-semibold mb-4">Services offered</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-5">
            {activeServices.map((s) => <ServiceCard key={s._id} service={s} />)}
          </div>
        </div>
      )}

      <div className="mt-8">
        <h2 className="font-semibold mb-4">Reviews</h2>
        {reviews.length === 0 ? (
          <p className="text-gray-400 text-sm">No reviews yet.</p>
        ) : (
          <div className="space-y-3">
            {reviews.map((r) => (
              <div key={r._id} className="card p-4">
                <div className="flex items-center gap-3 mb-1">
                  <img src={r.reviewer.profilePicture || `https://ui-avatars.com/api/?name=${r.reviewer.fullName}`} className="w-8 h-8 rounded-full" />
                  <p className="font-medium text-sm">{r.reviewer.fullName}</p>
                  <StarRating value={r.rating} />
                </div>
                <p className="text-sm text-gray-300">{r.comment}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;
