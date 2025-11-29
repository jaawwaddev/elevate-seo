import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

const featuresData = [
  {
    title: "Technical Audits",
    description: "We crawl your site to identify and fix crawl errors, broken links, and speed issues that hold you back.",
    image: "https://picsum.photos/id/0/800/600",
    color: "bg-blue-50"
  },
  {
    title: "Content Strategy",
    description: "Data-backed content plans that target low-difficulty, high-volume keywords to capture market share fast.",
    image: "https://picsum.photos/id/60/800/600",
    color: "bg-purple-50"
  },
  {
    title: "Authority Building",
    description: "High-quality backlink acquisition from reputable industry sources to boost your domain authority.",
    image: "https://picsum.photos/id/20/800/600",
    color: "bg-green-50"
  }
];

const Features: React.FC = () => {
  const [activeFeature, setActiveFeature] = useState(0);
  const sectionRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight / 2;
      
      sectionRefs.current.forEach((ref, index) => {
        if (ref && ref.offsetTop <= scrollPosition && (ref.offsetTop + ref.offsetHeight) > scrollPosition) {
          setActiveFeature(index);
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="bg-white pb-32 relative overflow-hidden">
        {/* Decoration */}
        <div className="absolute top-0 right-[-10%] w-[40vw] h-[40vw] border-[2px] border-gray-100 rounded-full opacity-50 pointer-events-none" />
        
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row">
        
        {/* Text Side */}
        <div className="w-full md:w-1/2 py-20 pr-10">
            <h2 className="text-5xl font-extrabold mb-16 tracking-tight">Full-stack SEO services.</h2>
            <div className="space-y-32">
              {featuresData.map((feature, index) => (
                <div 
                  key={index} 
                  ref={(el) => (sectionRefs.current[index] = el)}
                  className={`transition-opacity duration-500 ${activeFeature === index ? 'opacity-100' : 'opacity-30'}`}
                >
                  <h3 className="text-3xl font-bold mb-4">{feature.title}</h3>
                  <p className="text-xl text-gray-500 font-medium leading-relaxed">{feature.description}</p>
                </div>
              ))}
            </div>
        </div>

        {/* Sticky Visual Side */}
        <div className="hidden md:block w-1/2 relative">
           <div className="sticky top-24 h-[calc(100vh-6rem)] w-full flex items-center justify-center p-8">
              <div className="relative w-full h-full max-h-[600px] rounded-3xl overflow-hidden shadow-2xl transition-all duration-700 ease-in-out bg-gray-900 border border-gray-800">
                  {/* Image Background */}
                  <img 
                    src={featuresData[activeFeature].image} 
                    alt={featuresData[activeFeature].title} 
                    className="w-full h-full object-cover opacity-30 mix-blend-overlay"
                  />
                  
                  {/* Overlay UI Mockups based on active feature */}
                  {activeFeature === 0 && (
                      <motion.div 
                        initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                        className="absolute inset-0 flex items-center justify-center"
                      >
                         <div className="w-64 h-64 rounded-full border-[12px] border-white/5 relative flex items-center justify-center">
                            <div className="absolute inset-0 border-[12px] border-[#4ADE80] rounded-full" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 85%, 0 85%)' }}></div>
                            <div className="text-center">
                                <span className="text-6xl font-bold text-white block">92</span>
                                <span className="text-gray-400 text-sm uppercase tracking-widest">Health Score</span>
                            </div>
                         </div>
                      </motion.div>
                  )}

                  {activeFeature === 1 && (
                      <motion.div 
                        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                        className="absolute top-1/4 left-10 right-10 bg-white/10 backdrop-blur-md p-6 rounded-xl border border-white/20"
                      >
                          <div className="flex justify-between text-gray-400 text-xs mb-4 uppercase font-bold">
                              <span>Keyword</span>
                              <span>Vol</span>
                              <span>Diff</span>
                          </div>
                          <div className="space-y-3">
                              <div className="flex justify-between items-center text-white">
                                  <span>best crm software</span>
                                  <span className="text-white/60">12k</span>
                                  <span className="text-green-400">Easy</span>
                              </div>
                              <div className="h-[1px] bg-white/10"></div>
                              <div className="flex justify-between items-center text-white">
                                  <span>crm integration</span>
                                  <span className="text-white/60">5.4k</span>
                                  <span className="text-yellow-400">Med</span>
                              </div>
                              <div className="h-[1px] bg-white/10"></div>
                              <div className="flex justify-between items-center text-white">
                                  <span>sales automation</span>
                                  <span className="text-white/60">8.1k</span>
                                  <span className="text-green-400">Easy</span>
                              </div>
                          </div>
                      </motion.div>
                  )}
                  
                  {activeFeature === 2 && (
                      <motion.div 
                         initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                         className="absolute inset-0 flex items-center justify-center"
                      >
                          <div className="relative w-64 h-64">
                              {/* Network Nodes Visualization */}
                              <div className="absolute top-1/2 left-1/2 w-16 h-16 bg-[#A06CD5] rounded-full blur-[20px] -translate-x-1/2 -translate-y-1/2"></div>
                              <div className="absolute top-1/2 left-1/2 w-4 h-4 bg-white rounded-full -translate-x-1/2 -translate-y-1/2 z-10 shadow-[0_0_20px_white]"></div>
                              
                              <div className="absolute top-10 left-10 w-2 h-2 bg-gray-400 rounded-full"></div>
                              <div className="absolute bottom-20 right-10 w-3 h-3 bg-gray-300 rounded-full"></div>
                              <div className="absolute top-20 right-0 w-2 h-2 bg-gray-400 rounded-full"></div>
                              
                              <svg className="absolute inset-0 w-full h-full" style={{ overflow: 'visible' }}>
                                  <line x1="50%" y1="50%" x2="15%" y2="15%" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
                                  <line x1="50%" y1="50%" x2="85%" y2="70%" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
                                  <line x1="50%" y1="50%" x2="100%" y2="30%" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
                              </svg>
                          </div>
                      </motion.div>
                  )}

              </div>
           </div>
        </div>

      </div>
    </section>
  );
};

export default Features;