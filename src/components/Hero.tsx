import React from 'react';
import { motion } from 'framer-motion';
import { BarChart2, Search, Zap } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative w-full min-h-screen bg-[#050505] flex items-center justify-center overflow-hidden pt-20">
      
      {/* Background Ambience */}
      <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-[#4ADE80]/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[120px]" />

      {/* 3D Shapes Placeholders */}
      <motion.div 
        animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-10 w-24 h-24 rounded-full bg-gradient-to-br from-[#4ADE80] to-green-600 shadow-[0_0_40px_rgba(74,222,128,0.4)] opacity-80 hidden md:block"
      />
      <motion.div 
        animate={{ y: [0, 30, 0], rotate: [0, -10, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-1/3 right-20 w-32 h-32 rounded-2xl bg-gradient-to-tr from-purple-500 to-indigo-600 shadow-[0_0_40px_rgba(160,108,213,0.3)] opacity-80 rotate-12 hidden md:block"
      />

      <div className="relative z-10 text-center max-w-5xl px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm mb-6"
        >
          <span className="w-2 h-2 rounded-full bg-[#4ADE80] animate-pulse"/>
          <span className="text-gray-300 text-xs font-semibold tracking-wide uppercase">Accepting New Clients for Q4</span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-6xl md:text-8xl font-extrabold text-white tracking-tight leading-[1.1] mb-6"
        >
          Dominate search. <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-300 to-gray-500">
            Drive revenue.
          </span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto font-medium"
        >
          We blend technical precision with creative content strategies to rank your brand #1. Stop guessing and start growing.
        </motion.p>
      </div>

      {/* Floating Glass Card 1: Specialist Profile */}
      <motion.div 
        animate={{ y: [0, -15, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        className="absolute top-32 left-8 md:left-32 bg-white/5 backdrop-blur-md border border-white/10 p-4 rounded-2xl w-64 shadow-2xl hidden lg:flex items-center gap-3 z-20"
      >
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-400 to-indigo-500 flex items-center justify-center shrink-0">
           <Search className="text-white" size={24} />
        </div>
        <div>
          <p className="text-white font-bold text-sm">SEO Audit Ready</p>
          <p className="text-[#4ADE80] text-xs font-mono">+124% Opportunity</p>
        </div>
      </motion.div>

      {/* Floating Glass Card 2: Traffic Graph */}
      <motion.div 
        animate={{ y: [0, 20, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
        className="absolute bottom-40 right-8 md:right-32 bg-white/5 backdrop-blur-md border border-white/10 p-4 rounded-2xl w-64 shadow-2xl hidden lg:block z-20"
      >
        <div className="flex items-center justify-between mb-3">
          <p className="text-gray-400 text-xs font-bold uppercase">Organic Traffic</p>
          <div className="flex items-center text-[#4ADE80] text-xs font-bold gap-1">
            <Zap size={12} fill="currentColor" />
            +420%
          </div>
        </div>
        {/* Mock Graph */}
        <div className="flex items-end gap-1 h-16 w-full">
            <div className="w-1/6 bg-white/10 h-[30%] rounded-t-sm"></div>
            <div className="w-1/6 bg-white/10 h-[45%] rounded-t-sm"></div>
            <div className="w-1/6 bg-white/20 h-[40%] rounded-t-sm"></div>
            <div className="w-1/6 bg-white/20 h-[60%] rounded-t-sm"></div>
            <div className="w-1/6 bg-[#4ADE80]/80 h-[85%] rounded-t-sm"></div>
            <div className="w-1/6 bg-[#4ADE80] h-[100%] rounded-t-sm shadow-[0_0_10px_rgba(74,222,128,0.5)]"></div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;