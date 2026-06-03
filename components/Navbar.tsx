"use client";

import { useState, useEffect } from "react";
import { Terminal, Menu, X, Cpu } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
  { label: "ABOUT", href: "#about" },
  { label: "SKILLS", href: "#skills" },
  { label: "PROJECTS", href: "#projects" },
  { label: "EXPERIENCE", href: "#experience" },
  { label: "CONTACT", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-cyber-dark/85 backdrop-blur-md border-b border-white/5 py-3 shadow-[0_4px_30px_rgba(0,0,0,0.5)]"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center select-none">
        
        {/* Logo Link */}
        <a
          href="#hero"
          className="flex items-center gap-2 group font-mono text-sm tracking-widest text-white hover:text-cyber-cyan transition-colors"
        >
          <Terminal size={16} className="text-cyber-cyan group-hover:animate-pulse" />
          <span className="font-bold">
            KESHAV<span className="text-cyber-purple">.dev</span>
          </span>
        </a>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-6 font-mono text-xs">
          {navItems.map((item, idx) => (
            <a
              key={idx}
              href={item.href}
              className="text-slate-400 hover:text-cyber-cyan transition-all duration-300 relative py-1 hover:text-glow-cyan"
            >
              <span>--{item.label.toLowerCase()}</span>
            </a>
          ))}
          
          <a
            href="#contact"
            className="px-3 py-1.5 border border-cyber-cyan/30 rounded bg-cyber-cyan/5 text-cyber-cyan hover:bg-cyber-cyan hover:text-black hover:shadow-[0_0_10px_rgba(0,240,255,0.4)] transition-all duration-300"
          >
            EXECUTE()
          </a>
        </div>

        {/* Mobile Toggle Trigger */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-1 text-slate-400 hover:text-cyber-cyan hover:border-cyber-cyan/30 rounded transition-colors cursor-pointer"
            aria-label="Toggle Navigation Menu"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

      </div>

      {/* Mobile Drawer Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden w-full border-b border-white/10 bg-cyber-black/95 backdrop-blur-lg overflow-hidden font-mono text-xs"
          >
            <div className="flex flex-col gap-4 p-6">
              {navItems.map((item, idx) => (
                <a
                  key={idx}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="text-slate-400 hover:text-cyber-cyan py-2 transition-colors border-b border-white/5 last:border-0"
                >
                  --{item.label.toLowerCase()}
                </a>
              ))}
              
              <a
                href="#contact"
                onClick={() => setIsOpen(false)}
                className="mt-2 py-2 text-center border border-cyber-cyan rounded bg-cyber-cyan/5 text-cyber-cyan hover:bg-cyber-cyan hover:text-black transition-colors"
              >
                EXECUTE()
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
