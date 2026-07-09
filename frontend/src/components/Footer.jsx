import { MapPin } from "lucide-react";

const Footer = () => (
  <footer className="border-t border-white/10 bg-surface/60 backdrop-blur-xl mt-20">
    <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-400">
      <div className="flex items-center gap-2 font-semibold text-ink">
        <MapPin size={16} className="text-primary-500" /> NearBy
      </div>
      <p>Built for local communities to trade, hire, and connect.</p>
      <p>&copy; {new Date().getFullYear()} NearBy Marketplace</p>
    </div>
  </footer>
);

export default Footer;
