import React from 'react';
import { Target, TrendingUp, Award, Users } from 'lucide-react';

const Mission: React.FC = () => {
  return (
    <section className="w-full bg-white py-24 px-6 md:px-12 rounded-t-[3rem] -mt-10 relative z-10">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-6xl font-bold leading-tight tracking-tight mb-20 max-w-4xl">
          <span className="text-gray-300">We reverse-engineer the </span>
          <span className="text-black">algorithms</span>
          <span className="text-gray-300"> to place your brand directly in front of </span>
          <span className="text-black">high-intent customers</span>
          <span className="text-gray-300"> exactly when they are searching.</span>
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-gray-100 pt-12">
          
          <div className="flex flex-col gap-2">
            <h3 className="text-4xl font-extrabold text-black flex items-center gap-2">
              <TrendingUp className="text-[#4ADE80]" size={32}/> 10M+
            </h3>
            <p className="text-gray-500 font-medium text-sm">Organic visits generated</p>
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="text-4xl font-extrabold text-black flex items-center gap-2">
              <Target className="text-[#F97316]" size={32}/> #1
            </h3>
            <p className="text-gray-500 font-medium text-sm">Rankings for 500+ keywords</p>
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="text-4xl font-extrabold text-black flex items-center gap-2">
              <Award className="text-[#A06CD5]" size={32}/> 50+
            </h3>
            <p className="text-gray-500 font-medium text-sm">Industry awards won</p>
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="text-4xl font-extrabold text-black flex items-center gap-2">
              300%
            </h3>
            <p className="text-gray-500 font-medium text-sm">Average Client ROI</p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Mission;