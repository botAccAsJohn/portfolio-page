"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Terminal, Cpu, ShieldAlert, ArrowRight } from "lucide-react";
import Hero3D from "./Hero3D";

const roles = [
  "Full-Stack Engineer",
  "React & Next.js Expert",
  "Creative 3D Developer",
  "Systems Architect",
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(150);

  useEffect(() => {
    let timer: NodeJS.Timeout;

    const handleType = () => {
      const fullText = roles[roleIndex];
      
      if (!isDeleting) {
        // Typing characters
        setCurrentText(fullText.substring(0, currentText.length + 1));
        setTypingSpeed(100);

        if (currentText === fullText) {
          // Pause at the end of typing
          timer = setTimeout(() => setIsDeleting(true), 2000);
          return;
        }
      } else {
        // Deleting characters
        setCurrentText(fullText.substring(0, currentText.length - 1));
        setTypingSpeed(50);

        if (currentText === "") {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
          setTypingSpeed(200);
          return;
        }
      }

      timer = setTimeout(handleType, typingSpeed);
    };

    timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, roleIndex, typingSpeed]);

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background ambient video */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover opacity-15 mix-blend-screen scale-[1.05]"
        >
          <source
            src="https://player.vimeo.com/external/371433846.sd.mp4?s=236da2f3c0227e339d6b2c2807f6f59c869fb13c&profile_id=139&oauth2_token_id=57447761"
            type="video/mp4"
          />
        </video>
        {/* Subtle vignette + gradient overlay */}
        <div className="absolute inset-0 video-overlay" />
        <div className="absolute inset-0 cyber-grid opacity-30" />
      </div>

      <div className="max-w-7xl w-full mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center z-10 py-12">
        {/* Left Column: Title, Typewriter, Controls */}
        <div className="lg:col-span-7 flex flex-col gap-6 select-none">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-2 px-3 py-1.5 w-fit rounded border border-cyber-cyan/30 bg-cyber-cyan/5 font-mono text-xs text-cyber-cyan tracking-wider"
          >
            <Terminal size={14} className="animate-pulse" />
            <span>SYSTEM: ONLINE // PORT_6003</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-6xl font-bold tracking-tight text-white font-mono"
          >
            I BUILD
            <span className="block text-glow-cyan text-cyber-cyan mt-1 h-[1.2em]">
              {currentText}
              <span className="terminal-cursor" />
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-lg text-slate-400 max-w-lg leading-relaxed font-sans"
          >
            Specializing in high-performance Next.js architectures, modern 3D web graphics, and secure cloud platforms. Turning abstract logic into pixel-perfect interactive realities.
          </motion.p>

          {/* Terminal Console Details */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.7 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="hidden sm:flex flex-col gap-1.5 p-3 rounded border border-white/5 bg-cyber-black/40 font-mono text-[10px] text-slate-500 max-w-sm"
          >
            <div className="flex justify-between">
              <span className="flex items-center gap-1"><Cpu size={10} /> ENGINE</span>
              <span className="text-cyber-purple">NEXTJS.v16_REACT.v19</span>
            </div>
            <div className="flex justify-between">
              <span className="flex items-center gap-1"><ShieldAlert size={10} /> ACCESS</span>
              <span className="text-cyber-green">GRANTED_AUTHENTICATED</span>
            </div>
            <div className="flex justify-between">
              <span>LOCATION</span>
              <span>127.0.0.1 // DEV_NODE</span>
            </div>
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 mt-2"
          >
            <a
              href="#projects"
              className="group relative px-6 py-3 font-mono text-sm tracking-wider text-black bg-cyber-cyan hover:bg-cyber-cyan/90 border border-cyber-cyan rounded flex items-center justify-center gap-2 overflow-hidden transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,240,255,0.6)]"
            >
              <span>[EXECUTE: VIEW_PROJECTS]</span>
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </a>
            
            <a
              href="#contact"
              className="px-6 py-3 font-mono text-sm tracking-wider text-slate-300 hover:text-cyber-purple hover:border-cyber-purple/50 bg-transparent border border-white/10 rounded flex items-center justify-center gap-2 transition-all duration-300 hover:shadow-[0_0_20px_rgba(189,0,255,0.3)]"
            >
              <span>[INITIALIZE: CONTACT]</span>
            </a>
          </motion.div>
        </div>

        {/* Right Column: 3D Centerpiece */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="lg:col-span-5 h-[300px] sm:h-[450px] relative border border-white/5 bg-cyber-black/20 backdrop-blur-sm rounded-lg overflow-hidden corner-decor corner-decor-top-left corner-decor-bottom-right border-glow-cyan"
        >
          <div className="absolute top-2 left-2 z-10 font-mono text-[9px] text-cyber-cyan/40 select-none">
            TARGET_MESH_RENDERER v1.0
          </div>
          <div className="absolute top-2 right-2 z-10 font-mono text-[9px] text-slate-500 select-none">
            FPS: 60 / GL_BUFF_OK
          </div>
          <Hero3D />
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 opacity-40 hover:opacity-100 transition-opacity pointer-events-none select-none font-mono text-[9px] tracking-widest text-slate-500">
        <span>SCROLL TO INITIALIZE</span>
        <div className="w-1 h-3 rounded-full bg-cyber-cyan/50 animate-bounce" />
      </div>
    </section>
  );
}
