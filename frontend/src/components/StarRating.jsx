import { Star } from "lucide-react";

const StarRating = ({ value = 0, count }) => (
  <div className="flex items-center gap-1 text-amber-500">
    {[1, 2, 3, 4, 5].map((n) => (
      <Star key={n} size={14} fill={n <= Math.round(value) ? "currentColor" : "none"} />
    ))}
    {count !== undefined && <span className="text-xs text-gray-400 ml-1">({count})</span>}
  </div>
);

export default StarRating;
