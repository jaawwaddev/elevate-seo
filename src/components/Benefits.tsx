import React from 'react';
import { motion } from 'framer-motion';

const tags = [
  { text: "Traffic Growth", color: "bg-[#4ADE80]", rotate: "rotate-2", textColor: "text-black" },
  { text: "High ROI", color: "bg-[#FACC15]", rotate: "-rotate-3", textColor: "text-black" },
  { text: "Page 1 Rankings", color: "bg-[#A06CD5]", rotate: "rotate-6" },
  { text: "Qualified Leads", color: "bg-[#F97316]", rotate: "-rotate-2" },
  { text: "Brand Authority", color: "bg-blue-500", rotate: "rotate-3" },
  { text: "Tech Audits", color: "bg-gray-100", rotate: "-rotate-6", textColor: "text-black" },
  { text: "Content Marketing", color: "bg-pink-500", rotate: "rotate-1" },
  { text: "Local SEO", color: "bg-indigo-500", rotate: "-rotate-4" },
];

const Benefits: React.FC = () => {
  return (
    <section className="bg-[#050505] py-32 px-4 relative overflow-hidden">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-white text-4xl md:text-5xl font-bold mb-16 tracking-tight">
          Why businesses scale with Elevate
        </h2>
        
        <div className="flex flex-wrap justify-center items-center gap-6 max-w-3xl mx-auto">
          {tags.map((tag, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.1, rotate: 0 }}
              className={`${tag.color} ${tag.textColor || 'text-white'} ${tag.rotate} px-8 py-3 rounded-full font-bold text-lg md:text-xl cursor-default shadow-lg transform transition-all duration-300 border border-white/10`}
            >
              {tag.text}
            </motion.div>
          ))}
        </div>

        {/* Decorative ambient glow */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-green-900/10 rounded-full blur-[100px] pointer-events-none -z-10" />
      </div>
    </section>
  );
};

export default Benefits;