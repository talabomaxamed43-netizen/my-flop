"use client";

import { motion } from "framer-motion";
import { Zap, Shield, Smartphone } from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "High Performance",
    description: "Built with speed in mind. Applications that load blazingly fast and provide a liquid-smooth user experience."
  },
  {
    icon: Smartphone,
    title: "Responsive Design",
    description: "Flawless aesthetics across all devices. Your platform will look beautiful on mobile, tablet, and laptop."
  },
  {
    icon: Shield,
    title: "Secure & Scalable",
    description: "Enterprise-grade security and architecture designed to scale seamlessly as your user base grows."
  }
];

export function Features() {
  return (
    <section id="features" className="py-20 px-6 md:px-20 relative z-10">
      <div className="max-w-6xl mx-auto space-y-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h2 className="text-3xl md:text-5xl font-black tracking-tighter mb-4">
            Core <span className="text-neon-green">Features</span>
          </h2>
          <p className="text-zinc-400 max-w-2xl mx-auto">
            Delivering robust, scalable, and responsive digital solutions tailored for the modern web.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="glass-card p-8 flex flex-col items-center text-center group hover:border-neon-green/30 transition-colors"
            >
              <div className="w-16 h-16 bg-neon-green/10 text-neon-green rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <feature.icon className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
