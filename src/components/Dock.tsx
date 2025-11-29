import React from 'react';
import { Link } from 'react-scroll';

const Dock: React.FC = () => {
  const items = [
    { name: 'About', to: 'mission' },
    { name: 'Services', to: 'features' },
    { name: 'Why Us', to: 'benefits' },
    { name: 'Results', to: 'testimonials' },
    { name: 'Start', to: 'pricing' },
  ];

  return (
    <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-50 w-[90%] md:w-auto">
      <div className="bg-black/80 backdrop-blur-xl border border-white/10 px-6 py-3 rounded-full shadow-2xl flex justify-between md:justify-center gap-4 md:gap-8 items-center overflow-x-auto no-scrollbar">
        {items.map((item) => (
          <Link
            key={item.name}
            to={item.to}
            smooth={true}
            duration={700}
            offset={-50}
            className="text-gray-400 hover:text-[#4ADE80] text-xs sm:text-sm font-medium cursor-pointer transition-all duration-300 hover:scale-110 whitespace-nowrap"
          >
            {item.name}
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Dock;