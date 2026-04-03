"use client";

import { motion } from "framer-motion";
import { ArrowRight, ExternalLink } from "lucide-react";
import Image from "next/image";

const projects = [
  {
    title: "Art Gallery Concept",
    description: "A virtual exhibition space designed for digital artists. Features high-fidelity renders, interactive 3D navigation, and secure NFT wallet integration.",
    image: "/project-1.jpg", 
    tags: ["Next.js", "Three.js", "Tailwind"],
    link: "#"
  },
  {
    title: "E-commerce Platform",
    description: "A high-performance marketplace engine supporting multi-vendor stores, real-time inventory tracking, and seamless global payment processing.",
    image: "/project-2.jpg",
    tags: ["React", "Node.js", "Stripe API"],
    link: "#"
  }
];

export function Projects() {
  return (
    <section id="projects" className="min-h-screen py-20 px-6 md:px-20 relative overflow-hidden">
      <div className="max-w-6xl mx-auto z-10 relative">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-5xl font-black mb-24 tracking-tighter"
        >
          Featured <span className="text-neon-green">Projects</span>
          <span className="block text-xs uppercase tracking-widest text-zinc-500 font-bold mt-4">Crafting digital experiences</span>
        </motion.h2>

        <div className="space-y-40">
          {projects.map((project, i) => (
            <div
              key={project.title}
              className={`flex flex-col gap-12 lg:gap-24 items-center ${
                i % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
              }`}
            >
              <motion.div
                initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                className="w-full lg:w-3/5 group"
              >
                <div className="relative aspect-[16/10] glass-card overflow-hidden rounded-2xl flex items-center justify-center p-8 bg-zinc-900/50 group-hover:bg-zinc-800/50 transition-colors">
                   {/* Placeholder for project image */}
                   <div className="w-full h-full border border-dashed border-zinc-700/50 rounded-lg flex flex-col items-center justify-center text-zinc-600 group-hover:text-neon-green/50 transition-colors">
                      <LayoutTemplate className="w-16 h-16 mb-4 opacity-50" />
                      <span className="text-sm font-bold tracking-widest uppercase opacity-50">Project Visual</span>
                   </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: i % 2 === 0 ? 50 : -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="w-full lg:w-2/5 flex flex-col items-start"
              >
                <div className="flex gap-3 mb-6 flex-wrap">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-xs font-bold uppercase tracking-widest text-soft-purple bg-soft-purple/10 px-3 py-1 rounded-full border border-soft-purple/20">
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="text-3xl font-bold mb-6 tracking-tight">{project.title}</h3>
                <p className="text-zinc-400 text-lg mb-8 leading-relaxed font-light">
                  {project.description}
                </p>
                <a
                  href={project.link}
                  className="flex items-center gap-2 text-white hover:text-neon-green font-bold tracking-widest text-sm uppercase group transition-colors"
                >
                  View Case Study
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Just importing LayoutTemplate for the placeholder
import { LayoutTemplate } from "lucide-react";
