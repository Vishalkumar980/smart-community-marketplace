import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import api from "../api/axios";
import ProductCard from "../components/ProductCard";
import Loader from "../components/Loader";

const categories = ["Electronics", "Furniture", "Fashion", "Books", "Home & Garden", "Sports", "Other"];

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ keyword: "", category: "", minPrice: "", maxPrice: "", page: 1 });
  const [pages, setPages] = useState(1);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const params = Object.fromEntries(Object.entries(filters).filter(([, v]) => v !== ""));
      const res = await api.get("/products", { params });
      setProducts(res.data.products);
      setPages(res.data.pages);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [filters.category, filters.page]);

  const handleSearch = (e) => {
    e.preventDefault();
    setFilters({ ...filters, page: 1 });
    fetchProducts();
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <h1 className="text-2xl font-bold mb-6">Marketplace</h1>

      <form onSubmit={handleSearch} className="card p-4 flex flex-wrap gap-3 mb-8">
        <div className="flex-1 min-w-[200px] flex items-center gap-2 border border-white/15 rounded-xl px-3">
          <Search size={16} className="text-gray-400" />
          <input
            placeholder="Search products..."
            className="flex-1 py-2.5 outline-none text-sm"
            value={filters.keyword}
            onChange={(e) => setFilters({ ...filters, keyword: e.target.value })}
          />
        </div>
        <select
          className="input-field w-auto"
          value={filters.category}
          onChange={(e) => setFilters({ ...filters, category: e.target.value, page: 1 })}
        >
          <option value="">All categories</option>
          {categories.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        <input
          type="number"
          placeholder="Min price"
          className="input-field w-28"
          value={filters.minPrice}
          onChange={(e) => setFilters({ ...filters, minPrice: e.target.value })}
        />
        <input
          type="number"
          placeholder="Max price"
          className="input-field w-28"
          value={filters.maxPrice}
          onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })}
        />
        <button className="btn-primary">Search</button>
      </form>

      {loading ? (
        <Loader />
      ) : products.length === 0 ? (
        <p className="text-gray-400 text-center py-20">No products found.</p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((p) => (
            <ProductCard key={p._id} product={p} />
          ))}
        </div>
      )}

      {pages > 1 && (
        <div className="flex justify-center gap-2 mt-10">
          {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
            <button
              key={n}
              onClick={() => setFilters({ ...filters, page: n })}
              className={`w-9 h-9 rounded-lg text-sm ${filters.page === n ? "bg-primary-500 text-[#14161c]" : "bg-white/[0.04] border border-white/10 hover:bg-white/[0.07]"}`}
            >
              {n}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default Products;
