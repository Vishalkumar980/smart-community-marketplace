import { Link } from "react-router-dom";
import { Search, ShoppingBag, Wrench, ShieldCheck, MessageCircle } from "lucide-react";

const Home = () => (
  <div className="relative overflow-hidden">
    <div className="glow-orb w-[420px] h-[420px] bg-primary-500/20 -top-32 -left-32 animate-float-slow" />
    <div className="glow-orb w-[380px] h-[380px] bg-accent-500/20 top-40 -right-40 animate-float-slower" />

    <section className="relative max-w-7xl mx-auto px-6 pt-16 pb-20 grid md:grid-cols-2 gap-10 items-center">
      <div>
        <span className="inline-block text-xs font-bold tracking-wide text-primary-300 bg-primary-500/10 border border-primary-500/20 px-3 py-1 rounded-full mb-4">
          YOUR COMMUNITY, ONLINE
        </span>
        <h1 className="font-display text-4xl md:text-5xl font-bold text-ink leading-tight">
          Hire trusted neighbors.<br />
          <span className="bg-gradient-to-r from-primary-300 via-primary-500 to-accent-400 bg-clip-text text-transparent">
            Buy and sell locally.
          </span>
        </h1>
        <p className="text-gray-400 mt-5 text-lg">
          NearBy connects you with verified local service providers and a marketplace
          for your community — with secure bookings, real-time chat, and honest reviews.
        </p>
        <div className="flex flex-wrap gap-3 mt-8">
          <Link to="/services" className="btn-primary">Find a service</Link>
          <Link to="/products" className="btn-outline">Browse marketplace</Link>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="card card-interactive p-6">
          <Wrench className="text-primary-500 mb-3" />
          <p className="font-semibold">Verified providers</p>
          <p className="text-sm text-gray-400 mt-1">Rated by real customers</p>
        </div>
        <div className="card card-interactive p-6 mt-8">
          <ShoppingBag className="text-primary-500 mb-3" />
          <p className="font-semibold">Local marketplace</p>
          <p className="text-sm text-gray-400 mt-1">Buy & sell near you</p>
        </div>
        <div className="card card-interactive p-6">
          <MessageCircle className="text-primary-500 mb-3" />
          <p className="font-semibold">Real-time chat</p>
          <p className="text-sm text-gray-400 mt-1">Message before you book</p>
        </div>
        <div className="card card-interactive p-6 mt-8">
          <ShieldCheck className="text-primary-500 mb-3" />
          <p className="font-semibold">Secure by design</p>
          <p className="text-sm text-gray-400 mt-1">JWT auth & protected APIs</p>
        </div>
      </div>
    </section>

    <section className="max-w-7xl mx-auto px-6 pb-24">
      <div className="card p-8 flex flex-col sm:flex-row items-center gap-4 justify-between">
        <div className="flex items-center gap-3 text-gray-400">
          <Search size={20} />
          <p>Search thousands of services and products near you.</p>
        </div>
        <Link to="/services" className="btn-primary whitespace-nowrap">Start exploring</Link>
      </div>
    </section>
  </div>
);

export default Home;
