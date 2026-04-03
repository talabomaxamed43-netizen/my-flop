"use client";

import { motion } from "framer-motion";
import { ArrowRight, Terminal } from "lucide-react";
import Image from "next/image";

export function HeroSection() {
  return (
    <section id="home" className="min-h-screen flex flex-col justify-center px-6 md:px-20 py-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto w-full relative z-10">
        
        {/* Left Content */}
        <div className="space-y-8 max-w-2xl mx-auto lg:mx-0 w-full text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex items-center justify-center lg:justify-start gap-3 text-neon-green text-sm md:text-base tracking-widest uppercase font-bold"
          >
            <div className="w-8 h-[2px] bg-neon-green"></div>
            Available for new opportunities
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter leading-[1.1]"
          >
            Nas<span className="text-zinc-500">ir</span>
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-green via-white to-soft-purple pb-2 block">
              Fullstack 
              <br className="hidden lg:block"/> Architect
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-zinc-400 text-base md:text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed font-light"
          >
            Engineering high-performance digital ecosystems with elegant code and brutalist aesthetics.
            Specializing in scalable web architectures and immersive interfaces.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-6 pt-4 justify-center lg:justify-start"
          >
            <button className="bg-neon-green text-black px-8 py-4 rounded-xl font-bold uppercase tracking-widest text-sm hover:scale-105 active:scale-95 transition-transform flex items-center justify-center gap-3 group">
              View Projects
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="glass-card text-white px-8 py-4 rounded-xl font-bold uppercase tracking-widest text-sm hover:bg-white/10 active:scale-95 transition-all">
              Get in Touch
            </button>
          </motion.div>
        </div>

        {/* Right Content - Large Image & Code Snippet */}
        <div className="relative w-full aspect-square md:aspect-[4/3] lg:aspect-square flex items-center justify-center mt-12 lg:mt-0">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="relative w-full h-full max-w-[500px] max-h-[500px] rounded-3xl overflow-hidden glass-card p-2 shadow-2xl shadow-neon-green/10"
          >
            <div className="w-full h-full rounded-2xl overflow-hidden relative">
              <img 
                src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=1000" 
                alt="Coding Setup" 
                className="w-full h-full object-cover rounded-2xl opacity-80 mix-blend-luminosity hover:mix-blend-normal transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
              
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 1.2 }}
                className="absolute bottom-6 left-6 right-6 p-4 glass-card font-mono text-xs md:text-sm"
              >
                <div className="flex items-center gap-2 mb-3 text-zinc-500 border-b border-white/10 pb-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500/50"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-green-500/50"></div>
                  <Terminal className="w-3 h-3 ml-2" />
                </div>
                <div className="text-zinc-300">
                  <span className="text-soft-purple">const</span> <span className="text-white">profile</span> = {"{"} <br/>
                  <span className="ml-4">name: <span className="text-neon-green">"Nasir"</span>,</span> <br/>
                  <span className="ml-4">role: <span className="text-neon-green">"Fullstack"</span>,</span> <br/>
                  {"};"}
                </div>
              </motion.div>
            </div>
          </motion.div>

          <div className="absolute -z-10 bg-neon-green/10 blur-[120px] w-full h-full rounded-full animate-pulse top-0 right-0"></div>
        </div>

      </div>
    </section>
  );
}
