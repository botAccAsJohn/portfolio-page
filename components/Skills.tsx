"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Laptop, Database, ShieldAlert, Cpu, CheckCircle } from "lucide-react";

interface Skill {
  name: string;
  level: number; // 0 to 100
  status: "EXPERT" | "ADVANCED" | "STABLE";
  experience: string;
}

interface SkillCategory {
  title: string;
  icon: any;
  skills: Skill[];
}

const skillCategories: SkillCategory[] = [
  {
    title: "Frontend Core",
    icon: Laptop,
    skills: [
      { name: "Next.js (v14/15/16)", level: 95, status: "EXPERT", experience: "4+ Years" },
      { name: "React / React Native", level: 95, status: "EXPERT", experience: "5+ Years" },
      { name: "TypeScript", level: 90, status: "EXPERT", experience: "4+ Years" },
      { name: "Tailwind CSS", level: 95, status: "EXPERT", experience: "5+ Years" },
      { name: "Three.js / WebGL", level: 80, status: "ADVANCED", experience: "2+ Years" },
    ],
  },
  {
    title: "Backend & Systems",
    icon: Database,
    skills: [
      { name: "Node.js (Express/Nest)", level: 88, status: "EXPERT", experience: "4+ Years" },
      { name: "PostgreSQL & Prisma", level: 85, status: "ADVANCED", experience: "3+ Years" },
      { name: "Redis Caching", level: 80, status: "STABLE", experience: "2+ Years" },
      { name: "GraphQL / tRPC", level: 82, status: "ADVANCED", experience: "3+ Years" },
      { name: "Go (Golang)", level: 70, status: "STABLE", experience: "1.5 Years" },
    ],
  },
  {
    title: "DevOps & Pipelines",
    icon: Cpu,
    skills: [
      { name: "Docker Containers", level: 85, status: "ADVANCED", experience: "3+ Years" },
      { name: "AWS (S3/EC2/RDS)", level: 80, status: "ADVANCED", experience: "2.5 Years" },
      { name: "GitHub Actions / CI-CD", level: 88, status: "EXPERT", experience: "3+ Years" },
      { name: "Linux / Bash Shell", level: 82, status: "ADVANCED", experience: "4+ Years" },
      { name: "Kubernetes", level: 68, status: "STABLE", experience: "1 Year" },
    ],
  },
];

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<number>(0);

  // Generate ASCII segmented progress indicator
  const getProgressBlocks = (level: number) => {
    const totalBlocks = 12;
    const filledBlocks = Math.round((level / 100) * totalBlocks);
    const emptyBlocks = totalBlocks - filledBlocks;
    return {
      filled: "▮".repeat(filledBlocks),
      empty: "▯".repeat(emptyBlocks),
    };
  };

  return (
    <section id="skills" className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 cyber-grid opacity-25 pointer-events-none" />
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyber-cyan/10 to-transparent" />

      <div className="max-w-7xl w-full mx-auto px-6 relative z-10">
        {/* Section Heading */}
        <div className="flex flex-col gap-2 mb-12 select-none">
          <div className="font-mono text-xs text-cyber-cyan tracking-widest uppercase flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-cyber-cyan animate-ping" />
            <span>sys.log // tech_capabilities</span>
          </div>
          <h2 className="text-3xl font-mono font-bold text-white tracking-tight">
            TECH_STACK<span className="text-cyber-purple">.exe</span>
          </h2>
        </div>

        {/* Categories Tab Selector */}
        <div className="flex flex-wrap gap-3 mb-12 border-b border-white/5 pb-6">
          {skillCategories.map((category, idx) => {
            const Icon = category.icon;
            const isActive = activeCategory === idx;
            return (
              <button
                key={idx}
                onClick={() => setActiveCategory(idx)}
                className={`flex items-center gap-2 px-4 py-2 font-mono text-xs tracking-wider uppercase border transition-all duration-300 rounded cursor-pointer ${
                  isActive
                    ? "bg-cyber-cyan/10 text-cyber-cyan border-cyber-cyan hover:shadow-[0_0_15px_rgba(0,240,255,0.4)]"
                    : "bg-transparent text-slate-400 border-white/10 hover:text-white hover:border-white/20"
                }`}
              >
                <Icon size={14} />
                <span>{category.title}</span>
              </button>
            );
          })}
        </div>

        {/* Skills Display Panel */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Active Skills List */}
          <div className="md:col-span-8 flex flex-col gap-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col gap-4"
              >
                {skillCategories[activeCategory].skills.map((skill, index) => {
                  const blocks = getProgressBlocks(skill.level);
                  return (
                    <div
                      key={index}
                      className="group p-4 rounded border border-white/5 bg-cyber-black/60 hover:bg-cyber-black/90 hover:border-cyber-cyan/30 hover:shadow-[0_0_15px_rgba(0,240,255,0.1)] transition-all duration-300 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 cursor-default select-none"
                    >
                      {/* Skill Info */}
                      <div className="flex flex-col gap-1">
                        <span className="font-mono text-sm font-semibold text-white tracking-wide flex items-center gap-2">
                          <CheckCircle size={12} className="text-cyber-cyan opacity-40 group-hover:opacity-100 transition-opacity" />
                          {skill.name}
                        </span>
                        <div className="flex gap-2 font-mono text-[9px] text-slate-500">
                          <span>EXP: {skill.experience}</span>
                          <span>|</span>
                          <span className="text-cyber-purple">{skill.status}</span>
                        </div>
                      </div>

                      {/* Progress Bar Display */}
                      <div className="flex items-center gap-4 w-full sm:w-auto font-mono text-xs">
                        {/* ASCII Segmented Bar */}
                        <div className="flex select-none">
                          <span className="text-cyber-cyan text-glow-cyan font-bold tracking-tight">
                            {blocks.filled}
                          </span>
                          <span className="text-slate-700 tracking-tight">
                            {blocks.empty}
                          </span>
                        </div>
                        {/* Numerical Value */}
                        <span className="text-cyber-cyan font-semibold text-right min-w-[35px]">
                          {skill.level}%
                        </span>
                      </div>
                    </div>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Diagnostic Stats Widget */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="md:col-span-4 p-5 rounded border border-white/10 bg-cyber-black/80 corner-decor corner-decor-bottom-right border-glow-cyan"
          >
            <div className="flex items-center gap-2 pb-3 border-b border-white/5 mb-4 select-none">
              <ShieldAlert size={14} className="text-cyber-cyan animate-pulse" />
              <h3 className="font-mono text-xs font-bold text-white uppercase tracking-widest">
                Stack Summary
              </h3>
            </div>

            <p className="font-mono text-[10px] text-slate-500 leading-relaxed uppercase mb-4">
              COMPILE STATUS: SUCCESSFUL<br />
              MODULES LOADED: 15 / 15<br />
              OPTIMIZATION RATE: 98.4%<br />
              DEPRECATION WARNINGS: 0
            </p>

            <p className="text-xs text-slate-400 leading-relaxed font-sans mb-4">
              The stack is curated to prioritize speed, robust types, and smooth transitions. Server actions and edge endpoints are optimized for sub-100ms response cycles.
            </p>

            <div className="border border-white/5 bg-cyber-gray p-3 rounded font-mono text-[10px] text-cyber-purple/90 flex flex-col gap-1.5">
              <div>// INJECTED CONFIG</div>
              <div>REACT_COMPILER: ENABLED</div>
              <div>SWC_MINIFIER: ACTIVE</div>
              <div>HOT_RELOADER: ACTIVE</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
