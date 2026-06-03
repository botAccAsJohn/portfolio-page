"use client";

import { motion } from "framer-motion";
import { GitCommit, GitBranch, Calendar, User } from "lucide-react";

interface Position {
  hash: string;
  branch: string;
  role: string;
  company: string;
  period: string;
  achievements: string[];
  branchColor: string;
  lineOffset: number; // offset for rendering git tree branches
}

const history: Position[] = [
  {
    hash: "commit e29f104",
    branch: "main",
    role: "Lead Software Architect",
    company: "NexusLabs AI",
    period: "2024 - PRESENT",
    achievements: [
      "Architected modular micro-frontends using Next.js 15 Server Components, improving First Contentful Paint by 42%.",
      "Directed the integration of WebGL-based Three.js modules into core SaaS client boards, driving 2.4x user session times.",
      "Established strict type definitions and ESLint configurations across three core repositories, cutting production runtime bugs by 68%."
    ],
    branchColor: "text-cyber-cyan",
    lineOffset: 0
  },
  {
    hash: "commit d78b409",
    branch: "feature/realtime",
    role: "Senior Full-Stack Engineer",
    company: "CloudPulse Systems",
    period: "2022 - 2024",
    achievements: [
      "Refactored heavy PostgreSQL queries into optimized multi-row Redis cached pools, dropping average API response latency to 32ms.",
      "Designed and deployed a fully autonomous GitHub Actions CI-CD pipeline for serverless deployment on AWS Lambda.",
      "Built interactive websocket-driven metrics dashboards showing node status and traffic trends."
    ],
    branchColor: "text-cyber-purple",
    lineOffset: 12
  },
  {
    hash: "commit c23a187",
    branch: "hotfix/bundle-size",
    role: "Software Engineer",
    company: "ByteForge Technologies",
    period: "2020 - 2022",
    achievements: [
      "Identified and purged massive package redundancies, shaving 410KB off standard JS client bundle chunks.",
      "Collaborated closely with visual designers to implement pixel-perfect responsive templates using Tailwind CSS.",
      "Designed and optimized mock mockups for end-user landing portals, accelerating client signups by 15%."
    ],
    branchColor: "text-cyber-green",
    lineOffset: 24
  }
];

export default function Experience() {
  return (
    <section id="experience" className="relative py-24 bg-cyber-black/40 overflow-hidden">
      <div className="absolute inset-0 cyber-grid-dots opacity-20 pointer-events-none" />
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyber-purple/20 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyber-cyan/20 to-transparent" />

      <div className="max-w-5xl w-full mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="flex flex-col gap-2 mb-16 select-none">
          <div className="font-mono text-xs text-cyber-purple tracking-widest uppercase flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-cyber-purple animate-ping" />
            <span>sys.log // deployment_history</span>
          </div>
          <h2 className="text-3xl font-mono font-bold text-white tracking-tight">
            GIT_LOG<span className="text-cyber-cyan"> --oneline</span>
          </h2>
        </div>

        {/* Git Log Commit Timeline */}
        <div className="flex flex-col gap-12 relative pl-8 sm:pl-16">
          
          {/* Vertical Branch Spine Line */}
          <div className="absolute left-[23px] sm:left-[39px] top-4 bottom-4 w-[2px] bg-gradient-to-b from-cyber-cyan via-cyber-purple to-cyber-green/40 opacity-30" />

          {history.map((job, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="relative flex flex-col gap-4 group"
            >
              {/* Timeline Git Commit Node */}
              <div className="absolute -left-[23px] sm:-left-[39px] top-1.5 -translate-x-[7px] z-10 bg-cyber-dark p-1 rounded-full border border-white/10 group-hover:border-cyber-cyan group-hover:shadow-[0_0_15px_rgba(0,240,255,0.6)] transition-all duration-300">
                <GitCommit size={14} className={`text-white transition-colors duration-300 group-hover:${job.branchColor}`} />
              </div>

              {/* Commit Details Card */}
              <div className="p-6 rounded-lg border border-white/5 bg-cyber-black/75 backdrop-blur-sm group-hover:border-white/10 transition-colors duration-300 relative corner-decor corner-decor-top-left">
                
                {/* Header: Commit Hash & Branch info */}
                <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-[10px] pb-3 border-b border-white/5 mb-4 select-none">
                  <div className="flex items-center gap-2">
                    <span className="text-slate-500 font-bold">{job.hash}</span>
                    <span className="text-slate-600">|</span>
                    <span className="text-slate-400 flex items-center gap-1">
                      <User size={10} /> Authorized: keshav@dev.node
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-white/5 border border-white/5">
                    <GitBranch size={10} className={job.branchColor} />
                    <span className={job.branchColor}>{job.branch}</span>
                  </div>
                </div>

                {/* Job Details */}
                <div className="flex flex-col gap-2 mb-4">
                  <h3 className="text-lg font-mono font-bold text-white tracking-wide">
                    {job.role}
                  </h3>
                  <div className="flex items-center gap-3 font-mono text-xs text-cyber-cyan">
                    <span className="font-semibold">{job.company}</span>
                    <span className="text-slate-600">|</span>
                    <span className="text-slate-400 flex items-center gap-1">
                      <Calendar size={12} /> {job.period}
                    </span>
                  </div>
                </div>

                {/* Achievements List */}
                <ul className="flex flex-col gap-2 text-xs sm:text-sm text-slate-400 list-none pl-0">
                  {job.achievements.map((ach, i) => (
                    <li key={i} className="flex gap-2 items-start">
                      <span className="font-mono text-cyber-purple select-none mt-1">➜</span>
                      <span>{ach}</span>
                    </li>
                  ))}
                </ul>

              </div>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}
