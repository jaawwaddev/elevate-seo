import React from 'react';
import { ArrowRight } from 'lucide-react';

const CTA: React.FC = () => {
  return (
    <section className="bg-[#050505] min-h-[80vh] flex flex-col items-center justify-center relative overflow-hidden py-20">
      
      {/* 3D Star Decor - Right Side */}
      <div className="absolute right-10 top-1/3 w-32 h-32 md:w-48 md:h-48 bg-gradient-to-br from-[#4ADE80] to-green-800 rounded-lg transform rotate-45 animate-pulse shadow-[0_0_50px_rgba(74,222,128,0.5)] hidden lg:block" style={{ animationDuration: '4s' }} />
      
      {/* Abstract Blur - Left Side */}
      <div className="absolute left-[-100px] bottom-[-100px] w-96 h-96 bg-purple-600/20 rounded-full blur-[100px]" />

      <div className="max-w-4xl mx-auto text-center z-10 px-6">
        <h2 className="text-5xl md:text-7xl font-extrabold text-white mb-10 tracking-tight leading-tight">
          Ready to rank <br />
          number one 
          <span className="relative inline-block ml-4 px-2">
            today?
            {/* Hand-drawn Circle SVG */}
            <svg className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[150%] pointer-events-none" viewBox="0 0 200 100" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M10 50C20 20 60 5 100 10C150 15 190 40 180 70C170 100 130 95 90 90C50 85 10 70 10 50Z" stroke="#FACC15" strokeWidth="3" strokeLinecap="round" strokeDasharray="10 5"/>
            </svg>
          </span>
        </h2>

        <p className="text-gray-400 text-xl mb-12 max-w-2xl mx-auto">
          Get your free comprehensive SEO audit and competitor analysis. See exactly how to beat them.
        </p>

        <button className="group bg-white text-black px-10 py-5 rounded-full font-bold text-lg flex items-center gap-3 mx-auto hover:bg-gray-100 transition-all hover:scale-105 active:scale-95 shadow-[0_0_30px_rgba(255,255,255,0.3)]">
          Get my free audit
          <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
        </button>
      </div>

      <div className="absolute bottom-40 left-20 w-8 h-8 rounded-full border-2 border-gray-700 opacity-50" />
      <div className="absolute top-20 right-1/4 w-4 h-4 bg-gray-700 rounded-full opacity-50" />
    </section>
  );
};

export default CTA;