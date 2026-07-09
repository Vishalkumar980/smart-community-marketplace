import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../api/axios";
import Loader from "../components/Loader";
import StarRating from "../components/StarRating";
import { useAuth } from "../context/AuthContext";

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [activeImage, setActiveImage] = useState(0);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    api.get(`/products/${id}`).then((res) => setProduct(res.data.product));
  }, [id]);

  const startChat = async () => {
    if (!user) return navigate("/login");
    const res = await api.post("/messages/conversation", { userId: product.seller._id });
    navigate(`/messages/${res.data.conversation._id}`);
  };

  const deleteProduct = async () => {
    if (!confirm("Delete this listing?")) return;
    await api.delete(`/products/${id}`);
    toast.success("Listing deleted");
    navigate("/products");
  };

  if (!product) return <Loader />;

  return (
    <div className="max-w-6xl mx-auto px-6 py-10 grid md:grid-cols-2 gap-10">
      <div>
        <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-white/[0.06]">
          <img
            src={product.images?.[activeImage] || "https://placehold.co/600x450"}
            className="w-full h-full object-cover"
            alt={product.title}
          />
        </div>
        {product.images?.length > 1 && (
          <div className="flex gap-2 mt-3">
            {product.images.map((img, i) => (
              <button
                key={i}
                onClick={() => setActiveImage(i)}
                className={`w-16 h-16 rounded-lg overflow-hidden border-2 ${activeImage === i ? "border-primary-500" : "border-transparent"}`}
              >
                <img src={img} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>

      <div>
        <span className="text-xs font-semibold text-primary-400 uppercase">{product.category}</span>
        <h1 className="text-2xl font-bold mt-1">{product.title}</h1>
        <p className="text-3xl font-extrabold text-ink mt-3">${product.price}</p>
        <p className="text-gray-300 mt-4 leading-relaxed">{product.description}</p>

        <div className="card p-4 mt-6 flex items-center gap-3">
          <img
            src={product.seller?.profilePicture || `https://ui-avatars.com/api/?name=${product.seller?.fullName}`}
            className="w-12 h-12 rounded-full object-cover"
          />
          <div className="flex-1">
            <p className="font-semibold">{product.seller?.fullName}</p>
            <StarRating value={product.seller?.ratingAverage} count={product.seller?.ratingCount} />
          </div>
        </div>

        <div className="flex gap-3 mt-6">
          {user?._id !== product.seller?._id && user?.id !== product.seller?._id && (
            <button onClick={startChat} className="btn-primary flex-1">Message seller</button>
          )}
          {(user?._id === product.seller?._id || user?.id === product.seller?._id) && (
            <button onClick={deleteProduct} className="btn-outline flex-1 border-red-500/30 text-red-400 hover:border-red-500/60">
              Delete listing
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
