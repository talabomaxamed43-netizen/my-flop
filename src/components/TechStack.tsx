"use client";

import { motion } from "framer-motion";
import { Database, LayoutTemplate, Braces, Layers, Blocks, Terminal, Hash, Coffee } from "lucide-react";

const stack = [
  { name: "React", icon: LayoutTemplate },
  { name: "Next.js", icon: Layers },
  { name: "Tailwind", icon: Blocks },
  { name: "TypeScript", icon: Braces },
  { name: "Node.js", icon: Terminal },
  { name: "SQL DB", icon: Database },
  { name: "API Arch", icon: Hash },
  { name: "UI/UX", icon: Coffee },
];

export function TechStack() {
  return (
    <section id="stack" className="min-h-screen py-20 px-6 md:px-20 relative">
      <div className="max-w-6xl mx-auto z-10 relative">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-5xl font-black mb-16 tracking-tighter"
        >
          Tech <span className="text-soft-purple">Stack</span>
          <span className="block text-xs uppercase tracking-widest text-zinc-500 font-bold mt-4">Core competencies</span>
        </motion.h2>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stack.map((tech, i) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -5 }}
              className="glass-card hover:bg-glass/10 transition-colors p-8 flex flex-col items-center justify-center gap-6 group cursor-pointer"
            >
              <tech.icon className="w-12 h-12 text-zinc-600 group-hover:text-neon-green transition-colors drop-shadow-lg" />
              <span className="text-sm font-bold uppercase tracking-widest text-zinc-400 group-hover:text-white transition-colors">
                {tech.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
      <div className="absolute right-1/4 top-1/4 w-[400px] h-[400px] bg-soft-purple/5 blur-[120px] rounded-full pointer-events-none"></div>
    </section>
  );
}
