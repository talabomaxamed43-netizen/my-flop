"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Globe, MessageSquare, Home, Briefcase, Code2, User, Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const navItems = [
  { icon: Home, label: "Home", href: "#home" },
  { icon: Briefcase, label: "Projects", href: "#projects" },
  { icon: Code2, label: "Stack", href: "#stack" },
  { icon: User, label: "Connect", href: "#contact" },
];

export function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 left-0 w-full h-16 glass-card border-b border-glass-border border-r-0 rounded-none z-50 flex items-center justify-between px-6 bg-black/80 backdrop-blur-md">
        <Link href="#home" className="flex items-center gap-1 group z-50">
          <span className="text-xl font-bold tracking-tighter text-white group-hover:text-neon-green transition-colors">
            Nasir<span className="text-neon-green">.</span>dev
          </span>
        </Link>
        <button onClick={() => setIsOpen(!isOpen)} className="text-white hover:text-neon-green transition-colors z-50">
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden fixed inset-0 z-40 bg-black/95 backdrop-blur-xl flex flex-col pt-24 px-6 gap-8"
          >
            <nav className="flex flex-col gap-6 w-full">
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-4 text-zinc-400 hover:text-white transition-colors group"
                >
                  <item.icon className="w-6 h-6 group-hover:text-neon-green transition-colors" />
                  <span className="text-lg font-medium uppercase tracking-wider group-hover:text-neon-green transition-colors">
                    {item.label}
                  </span>
                </Link>
              ))}
            </nav>
            <div className="flex gap-6 mt-auto pb-12">
              <Link href="https://github.com/talabomaxamed43-netizen" target="_blank" className="text-zinc-400 hover:text-white transition-colors">
                <Code2 className="w-6 h-6" />
              </Link>
              <Link href="https://linkedin.com" target="_blank" className="text-zinc-400 hover:text-white transition-colors">
                <Globe className="w-6 h-6" />
              </Link>
              <Link href="https://twitter.com" target="_blank" className="text-zinc-400 hover:text-white transition-colors">
                <MessageSquare className="w-6 h-6" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Desktop Sidebar */}
      <motion.aside
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="hidden md:flex fixed left-0 top-0 h-screen w-64 glass-card border-r-0 rounded-none z-50 flex-col justify-between py-8"
      >
        <div className="flex flex-col items-start px-8 space-y-12">
          <Link href="#home" className="flex flex-col gap-1 items-start group">
            <span className="text-2xl font-bold tracking-tighter text-white group-hover:text-neon-green transition-colors">
              Nasir<span className="text-neon-green">.</span>dev
            </span>
            <span className="block text-xs text-zinc-400 font-medium tracking-widest uppercase">
              Fullstack Developer
            </span>
          </Link>
          <nav className="flex flex-col gap-6 w-full">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="flex items-center gap-4 text-zinc-400 hover:text-white transition-colors group px-0"
              >
                <item.icon className="w-6 h-6 group-hover:text-neon-green transition-colors" />
                <span className="block text-sm font-medium uppercase tracking-wider group-hover:text-neon-green transition-colors">
                  {item.label}
                </span>
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex flex-col items-center gap-6">
          <div className="flex flex-row gap-4 px-8">
            <Link href="https://github.com/talabomaxamed43-netizen" target="_blank" className="text-zinc-400 hover:text-white transition-colors">
              <Code2 className="w-5 h-5" />
            </Link>
            <Link href="https://linkedin.com" target="_blank" className="text-zinc-400 hover:text-white transition-colors">
              <Globe className="w-5 h-5" />
            </Link>
            <Link href="https://twitter.com" target="_blank" className="text-zinc-400 hover:text-white transition-colors">
              <MessageSquare className="w-5 h-5" />
            </Link>
          </div>
          <div className="block px-8 w-full mt-4">
            <button className="w-full py-3 rounded-lg bg-soft-purple/10 text-soft-purple border border-soft-purple/20 hover:bg-soft-purple/20 transition-colors uppercase tracking-widest text-xs font-bold">
              Hire Me
            </button>
          </div>
        </div>
      </motion.aside>
    </>
  );
}
