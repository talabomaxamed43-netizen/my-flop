import { Sidebar } from "@/components/Sidebar";
import { HeroSection } from "@/components/HeroSection";
import { Features } from "@/components/Features";
import { TechStack } from "@/components/TechStack";
import { Projects } from "@/components/Projects";
import { Contact } from "@/components/Contact";

export default function Home() {
  return (
    <div className="flex w-full bg-black min-h-screen text-white relative">
      <Sidebar />
      <main className="flex-1 md:ml-64 w-full h-full relative z-0 overflow-x-hidden pt-16 md:pt-0">
        <HeroSection />
        <Features />
        <TechStack />
        <Projects />
        <Contact />
        <footer className="border-t border-glass-border py-8 px-6 md:px-20 text-center md:text-left flex flex-col md:flex-row justify-between items-center text-zinc-600 text-[10px] sm:text-xs uppercase tracking-widest font-bold z-10 relative bg-black/50 backdrop-blur-md">
          <p>© {new Date().getFullYear()} Nasir. Built with precision.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="https://github.com/talabomaxamed43-netizen" className="hover:text-neon-green transition-colors">GitHub</a>
            <a href="#" className="hover:text-neon-green transition-colors">LinkedIn</a>
            <a href="#" className="hover:text-neon-green transition-colors">Twitter</a>
          </div>
        </footer>
      </main>
    </div>
  );
}
