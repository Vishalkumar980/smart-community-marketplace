import { Link } from "react-router-dom";
import StarRating from "./StarRating";

const ProductCard = ({ product }) => (
  <Link to={`/products/${product._id}`} className="card card-interactive overflow-hidden group">
    <div className="aspect-[4/3] bg-white/[0.06] overflow-hidden">
      <img
        src={product.images?.[0] || "https://placehold.co/400x300?text=No+Image"}
        alt={product.title}
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
      />
    </div>
    <div className="p-4">
      <h3 className="font-semibold text-ink truncate">{product.title}</h3>
      <p className="text-primary-400 font-bold mt-1">${product.price}</p>
      <div className="flex items-center justify-between mt-2 text-xs text-gray-400">
        <span>{product.category}</span>
        {product.seller && <StarRating value={product.seller.ratingAverage} />}
      </div>
    </div>
  </Link>
);

export default ProductCard;
