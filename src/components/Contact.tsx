"use client";

import { motion } from "framer-motion";
import { Mail, Send, Phone, MapPin } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="min-h-screen py-20 px-6 md:px-20 relative flex items-center">
      <div className="max-w-6xl mx-auto z-10 w-full">
        <div className="grid lg:grid-cols-2 gap-20">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="flex flex-col justify-center gap-12"
          >
            <div>
              <h2 className="text-4xl md:text-5xl font-black mb-6 tracking-tighter">
                Let's build the{" "}
                <span className="text-neon-green">next big thing.</span>
              </h2>
              <p className="text-zinc-400 text-lg leading-relaxed font-light">
                Ready to transform your vision into a digital masterpiece? Reach out
                through any of these channels.
              </p>
            </div>

            <div className="space-y-6">
              <div className="glass-card p-6 flex items-center gap-6 group hover:bg-glass/10 transition-colors">
                <div className="w-12 h-12 bg-neon-green/10 text-neon-green rounded-full flex items-center justify-center group-hover:bg-neon-green group-hover:text-black transition-colors">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-zinc-500 mb-1">Email Me</p>
                  <p className="text-white font-medium">talabomaxmed@gmail.com</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="glass-card p-6 flex flex-col items-center justify-center gap-4 text-center group hover:bg-soft-purple/5 transition-colors">
                  <div className="w-10 h-10 bg-soft-purple/10 text-soft-purple rounded-full flex items-center justify-center group-hover:bg-soft-purple group-hover:text-white transition-colors">
                    <Send className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 mb-1">Telegram</p>
                    <p className="text-xs text-white font-medium">@thenaasir5</p>
                  </div>
                </div>

                <div className="glass-card p-6 flex flex-col items-center justify-center gap-4 text-center group hover:bg-neon-green/5 transition-colors">
                  <div className="w-10 h-10 bg-neon-green/10 text-neon-green rounded-full flex items-center justify-center group-hover:bg-neon-green group-hover:text-black transition-colors">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 mb-1">WhatsApp/Phone</p>
                    <p className="text-xs text-white font-medium">+252 0663667016</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="glass-card p-8 md:p-12"
          >
            <form className="space-y-8 flex flex-col">
              <div className="space-y-2">
                <label className="text-[10px] uppercase font-bold tracking-widest text-zinc-500 ml-2">
                  Your Name
                </label>
                <input
                  type="text"
                  placeholder="John Doe"
                  className="w-full bg-black/40 border border-glass-border p-4 rounded-xl focus:outline-none focus:border-neon-green/50 text-white placeholder-zinc-700 transition-colors"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] uppercase font-bold tracking-widest text-zinc-500 ml-2">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="john@example.com"
                  className="w-full bg-black/40 border border-glass-border p-4 rounded-xl focus:outline-none focus:border-neon-green/50 text-white placeholder-zinc-700 transition-colors"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] uppercase font-bold tracking-widest text-zinc-500 ml-2">
                  Project Details
                </label>
                <textarea
                  rows={4}
                  placeholder="Briefly describe your project..."
                  className="w-full bg-black/40 border border-glass-border p-4 rounded-xl focus:outline-none focus:border-neon-green/50 text-white placeholder-zinc-700 transition-colors resize-none"
                />
              </div>

              <button
                type="button"
                className="w-full bg-soft-purple text-white font-bold uppercase tracking-widest text-sm py-5 rounded-xl hover:bg-soft-purple/90 active:scale-[0.98] transition-all mt-4"
              >
                Send Message
              </button>
            </form>
          </motion.div>
        </div>
      </div>

      <div className="absolute right-0 bottom-0 w-[800px] h-[400px] bg-neon-green/5 blur-[200px] rounded-t-full pointer-events-none translate-y-1/2"></div>
    </section>
  );
}
