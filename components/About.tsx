"use client";

import { motion } from "framer-motion";
import { Terminal, Shield, Cpu, RefreshCw, Layers } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="relative py-24 bg-cyber-black/40 overflow-hidden">
      <div className="absolute inset-0 cyber-grid-dots opacity-20 pointer-events-none" />
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyber-cyan/20 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyber-purple/20 to-transparent" />

      <div className="max-w-7xl w-full mx-auto px-6 relative z-10">
        {/* Section Heading */}
        <div className="flex flex-col gap-2 mb-16 select-none">
          <div className="font-mono text-xs text-cyber-purple tracking-widest uppercase flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-cyber-purple animate-ping" />
            <span>sys.log // user_profile</span>
          </div>
          <h2 className="text-3xl font-mono font-bold text-white tracking-tight">
            ABOUT_ME<span className="text-cyber-cyan">.sh</span>
          </h2>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Left Column: Code Window */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 flex flex-col rounded-lg border border-white/10 bg-cyber-black/80 shadow-2xl overflow-hidden corner-decor corner-decor-top-left border-glow-purple"
          >
            {/* Window Header */}
            <div className="flex items-center justify-between px-4 py-3 bg-cyber-gray border-b border-white/5 font-mono text-xs text-slate-500">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
                <div className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
                <span className="ml-2 text-slate-400">bio_compiler.json</span>
              </div>
              <span>JSON / UTF-8</span>
            </div>

            {/* Code Body */}
            <div className="p-6 font-mono text-sm leading-relaxed overflow-x-auto text-slate-300">
              <div className="flex gap-4">
                <span className="text-slate-600 select-none text-right w-5">01</span>
                <span><span className="text-cyber-purple">{"{"}</span></span>
              </div>
              <div className="flex gap-4">
                <span className="text-slate-600 select-none text-right w-5">02</span>
                <span className="pl-4">
                  <span className="text-cyber-cyan">"name"</span>: <span className="text-cyber-green">"Keshav"</span>,
                </span>
              </div>
              <div className="flex gap-4">
                <span className="text-slate-600 select-none text-right w-5">03</span>
                <span className="pl-4">
                  <span className="text-cyber-cyan">"title"</span>: <span className="text-cyber-green">"Lead Developer & Technical Architect"</span>,
                </span>
              </div>
              <div className="flex gap-4">
                <span className="text-slate-600 select-none text-right w-5">04</span>
                <span className="pl-4">
                  <span className="text-cyber-cyan">"passions"</span>: <span className="text-cyber-purple">{"["}</span>
                </span>
              </div>
              <div className="flex gap-4">
                <span className="text-slate-600 select-none text-right w-5">05</span>
                <span className="pl-8">
                  <span className="text-cyber-green">"Immersive 3D UI"</span>,
                </span>
              </div>
              <div className="flex gap-4">
                <span className="text-slate-600 select-none text-right w-5">06</span>
                <span className="pl-8">
                  <span className="text-cyber-green">"Cloud Architectures"</span>,
                </span>
              </div>
              <div className="flex gap-4">
                <span className="text-slate-600 select-none text-right w-5">07</span>
                <span className="pl-8">
                  <span className="text-cyber-green">"High-Performance Web Engines"</span>
                </span>
              </div>
              <div className="flex gap-4">
                <span className="text-slate-600 select-none text-right w-5">08</span>
                <span className="pl-4">
                  <span className="text-cyber-purple">{"]"}</span>,
                </span>
              </div>
              <div className="flex gap-4">
                <span className="text-slate-600 select-none text-right w-5">09</span>
                <span className="pl-4">
                  <span className="text-cyber-cyan">"mission"</span>: <span className="text-cyber-green">"Bridging complex backend logic with beautiful, hardware-accelerated frontend interactions."</span>,
                </span>
              </div>
              <div className="flex gap-4">
                <span className="text-slate-600 select-none text-right w-5">10</span>
                <span className="pl-4">
                  <span className="text-cyber-cyan">"currentFocus"</span>: <span className="text-cyber-green">"Next.js Server Actions, Micro-frontends, and Custom WebGL shaders."</span>
                </span>
              </div>
              <div className="flex gap-4">
                <span className="text-slate-600 select-none text-right w-5">11</span>
                <span><span className="text-cyber-purple">{"}"}</span></span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Tech Diagnostics Dashboard */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex flex-col gap-6"
          >
            {/* Panel 1: Tech Spec Telemetry */}
            <div className="p-6 rounded-lg border border-white/5 bg-cyber-black/60 backdrop-blur-sm flex flex-col gap-4">
              <div className="flex items-center gap-2 pb-3 border-b border-white/5 select-none">
                <Cpu size={16} className="text-cyber-cyan" />
                <h3 className="font-mono text-xs font-bold text-white tracking-widest uppercase">
                  Telemetry Diagnostics
                </h3>
              </div>
              
              <div className="flex flex-col gap-3 font-mono text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-500">OPERATING_SYSTEM</span>
                  <span className="text-slate-300">LINUX_DEBIAN_X64</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">V8_GARBAGE_COLLECTOR</span>
                  <span className="text-cyber-green">ACTIVE_STABLE</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">MEMORY_ALLOCATION</span>
                  <span className="text-slate-300">128MB / 512MB MAX</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">DATABASE_POOLS</span>
                  <span className="text-cyber-cyan">REDIS_READY (9ms)</span>
                </div>
              </div>
            </div>

            {/* Panel 2: Interactive Radar Grid Decors */}
            <div className="p-6 rounded-lg border border-white/5 bg-cyber-black/60 backdrop-blur-sm flex-1 flex flex-col gap-4 relative overflow-hidden group">
              <div className="absolute -right-16 -bottom-16 w-48 h-48 border border-cyber-cyan/15 rounded-full pointer-events-none flex items-center justify-center">
                <div className="w-32 h-32 border border-cyber-cyan/10 rounded-full animate-ping duration-3000" />
                <div className="w-16 h-16 border border-cyber-cyan/20 rounded-full" />
                {/* Simulated Radar Sweep Line */}
                <div className="absolute inset-0 border-r border-cyber-cyan/30 rounded-full animate-spin duration-5000" />
              </div>

              <div className="flex items-center gap-2 pb-3 border-b border-white/5 select-none z-10">
                <Shield size={16} className="text-cyber-purple" />
                <h3 className="font-mono text-xs font-bold text-white tracking-widest uppercase">
                  Defensive Paradigm
                </h3>
              </div>

              <div className="flex flex-col gap-4 z-10">
                <p className="text-xs text-slate-400 leading-relaxed font-sans">
                  "I approach application design with a security-first, high-availability mindset. Clean abstraction layers, comprehensive type safety, and atomic mutation flows keep bugs low and systems scalable."
                </p>
                <div className="flex gap-2">
                  <span className="px-2 py-1 rounded bg-cyber-purple/10 border border-cyber-purple/20 text-[10px] font-mono text-cyber-purple uppercase">
                    TypeSafe
                  </span>
                  <span className="px-2 py-1 rounded bg-cyber-cyan/10 border border-cyber-cyan/20 text-[10px] font-mono text-cyber-cyan uppercase">
                    Atomic-State
                  </span>
                  <span className="px-2 py-1 rounded bg-cyber-green/10 border border-cyber-green/20 text-[10px] font-mono text-cyber-green uppercase">
                    CDN-Cached
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
