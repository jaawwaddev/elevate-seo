import React from 'react';
import { TrendingUp } from 'lucide-react';

const Navbar: React.FC = () => {
  return (
    <nav className="absolute top-0 left-0 w-full z-50 px-6 py-6 flex justify-between items-center max-w-7xl mx-auto left-0 right-0">
      <div className="flex items-center gap-2 group cursor-pointer">
        <div className="w-8 h-8 bg-[#4ADE80] rounded-lg flex items-center justify-center text-black shadow-lg shadow-green-500/30 group-hover:scale-105 transition-transform duration-300">
          <TrendingUp size={18} strokeWidth={3} />
        </div>
        <span className="text-white font-bold text-xl tracking-tight">Elevate</span>
      </div>
      
      <div className="flex items-center gap-6">
        <button className="text-white/80 hover:text-white font-medium text-sm transition-colors">
          Case Studies
        </button>
        <button className="bg-white text-black px-5 py-2.5 rounded-full font-bold text-sm hover:bg-gray-100 transition-colors shadow-lg hover:shadow-xl hover:-translate-y-0.5 transform duration-200">
          Free Audit
        </button>
      </div>
    </nav>
  );
};

export default Navbar;