import { Link } from "react-router-dom";
import StarRating from "./StarRating";

const ServiceCard = ({ service }) => (
  <Link to={`/services/${service._id}`} className="card card-interactive overflow-hidden group">
    <div className="aspect-[4/3] bg-white/[0.06] overflow-hidden">
      <img
        src={service.portfolioImages?.[0] || "https://placehold.co/400x300?text=Service"}
        alt={service.title}
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
      />
    </div>
    <div className="p-4">
      <span className="text-xs font-semibold text-primary-400 uppercase tracking-wide">{service.category}</span>
      <h3 className="font-semibold text-ink truncate mt-1">{service.title}</h3>
      <div className="flex items-center justify-between mt-2">
        <p className="text-ink font-bold">${service.price}</p>
        {service.provider && <StarRating value={service.provider.ratingAverage} />}
      </div>
    </div>
  </Link>
);

export default ServiceCard;
