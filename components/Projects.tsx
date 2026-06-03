"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FileCode2, ExternalLink, Terminal, ChevronRight, Folder } from "lucide-react";

// Local brand icon component to avoid Lucide-React v1 brand icon deprecation
function GithubIcon({ size = 16, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      stroke="currentColor"
      strokeWidth="2"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

interface Project {
  filename: string;
  language: "typescript" | "rust" | "glsl";
  title: string;
  description: string;
  techStack: string[];
  githubUrl: string;
  demoUrl: string;
  codeSnippet: string;
}

const projects: Project[] = [
  {
    filename: "AegisGuard.ts",
    language: "typescript",
    title: "AegisGuard AI",
    description: "An AI-powered cybersecurity platform that analyzes network telemetry logs in real time. Deploys custom machine learning pipelines to flag anomalous node traffic, reducing false alarms by 74% in production trials.",
    techStack: ["TypeScript", "Next.js", "Python (PyTorch)", "Redis", "Kafka"],
    githubUrl: "https://github.com",
    demoUrl: "https://example.com",
    codeSnippet: `import { KafkaConsumer, MLModel } from "./aegis";
import { logger } from "./logger";

export async function initializeGuard() {
  const model = await MLModel.load("threat-v4.bin");
  const stream = new KafkaConsumer("net-telemetry");

  logger.info("AegisGuard model loaded [SECURE]");

  stream.on("data", async (packet) => {
    const score = await model.evaluate(packet.vector);
    if (score > 0.88) {
      await stream.dispatchAlert({
        level: "CRITICAL",
        target: packet.ip,
        factor: score,
        timestamp: Date.now()
      });
    }
  });
}`
  },
  {
    filename: "KubeSync.rs",
    language: "rust",
    title: "KubeSync Daemon",
    description: "A high-performance system daemon designed in Rust that bridges network routing policies between disconnected Kubernetes namespaces. Leverages asynchronous event loops for minimal memory foot-print.",
    techStack: ["Rust", "Tokio", "gRPC", "Kubernetes", "Docker"],
    githubUrl: "https://github.com",
    demoUrl: "https://example.com",
    codeSnippet: `use std::sync::Arc;
use tokio::net::TcpListener;
use kubesync::{Client, RouteTable};

#[tokio::main]
async fn main() -> Result<(), Box<dyn std::error::Error>> {
    let client = Arc::new(Client::from_env().await?);
    let mut listener = TcpListener::bind("0.0.0.0:8080").await?;
    
    println!("KubeSync Daemon listening on port 8080");

    loop {
        let (socket, _) = listener.accept().await?;
        let client_ref = Arc::clone(&client);
        
        tokio::spawn(async move {
            if let Err(e) = RouteTable::sync(socket, client_ref).await {
                eprintln!("Error syncing routes: {:?}", e);
            }
        });
    }
}`
  },
  {
    filename: "NovaRay.glsl",
    language: "glsl",
    title: "NovaRay 3D Engine",
    description: "A browser-based GPU rendering engine that simulates volumetric light scattering and realistic metallic refractions using fragment shader kernels. Built for real-time portfolio centerpieces.",
    techStack: ["GLSL Shaders", "WebGL 2", "Three.js", "Vite", "Math.js"],
    githubUrl: "https://github.com",
    demoUrl: "https://example.com",
    codeSnippet: `#version 300 es
precision highp float;
out vec4 fragColor;
in vec2 vUv;
uniform float uTime;
uniform vec2 uMouse;

float sdfSphere(vec3 p, float r) {
    return length(p) - r;
}

void main() {
    vec3 ro = vec3(0.0, 0.0, -3.0);
    vec3 rd = normalize(vec3(vUv * 2.0 - 1.0, 1.0));
    
    float t = 0.0;
    for(int i = 0; i < 64; ++i) {
        vec3 p = ro + rd * t;
        float d = sdfSphere(p, 1.0 + sin(uTime + p.y * 3.0) * 0.1);
        if(d < 0.001) {
            vec3 n = normalize(p);
            float diff = max(dot(n, normalize(vec3(1.0, 1.0, -1.0))), 0.0);
            fragColor = vec4(n * 0.5 + 0.5 * diff, 1.0);
            return;
        }
        t += d;
    }
    fragColor = vec4(0.02, 0.02, 0.05, 1.0);
}`
  }
];

export default function Projects() {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const activeProj = projects[activeIndex];

  // Colors based on language syntax
  const getKeywordColor = (lang: string) => {
    switch (lang) {
      case "typescript": return "text-cyber-purple";
      case "rust": return "text-red-400";
      case "glsl": return "text-amber-400";
      default: return "text-cyber-cyan";
    }
  };

  return (
    <section id="projects" className="relative py-24 bg-cyber-black/20 overflow-hidden">
      <div className="absolute inset-0 cyber-grid-dots opacity-10 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyber-cyan/15 to-transparent" />

      <div className="max-w-7xl w-full mx-auto px-6 relative z-10">
        {/* Section Heading */}
        <div className="flex flex-col gap-2 mb-12 select-none">
          <div className="font-mono text-xs text-cyber-purple tracking-widest uppercase flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-cyber-purple animate-ping" />
            <span>sys.log // select_repositories</span>
          </div>
          <h2 className="text-3xl font-mono font-bold text-white tracking-tight">
            PROJECTS<span className="text-cyber-cyan">.log</span>
          </h2>
        </div>

        {/* IDE UI Layout Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 rounded-lg border border-white/10 bg-cyber-black/80 shadow-2xl overflow-hidden corner-decor corner-decor-top-left border-glow-cyan">
          
          {/* 1. IDE Sidebar (Hidden on small screens) */}
          <div className="hidden md:flex md:col-span-3 flex-col border-r border-white/5 bg-cyber-gray font-mono text-xs select-none">
            <div className="flex items-center gap-1 px-4 py-3 border-b border-white/5 text-slate-400 font-bold uppercase tracking-wider">
              <Folder size={12} className="text-cyber-purple" />
              <span>Workspace</span>
            </div>
            
            <div className="flex flex-col gap-1 p-3">
              <span className="text-[10px] text-slate-500 font-semibold pl-2 uppercase tracking-widest">
                Source Files
              </span>
              {projects.map((proj, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={idx}
                    onClick={() => setActiveIndex(idx)}
                    className={`flex items-center gap-2 px-3 py-2 rounded text-left transition-colors cursor-pointer ${
                      isActive
                        ? "bg-white/5 text-cyber-cyan font-semibold border-l-2 border-cyber-cyan pl-[10px]"
                        : "text-slate-400 hover:bg-white/2 hover:text-white"
                    }`}
                  >
                    <FileCode2 size={13} className={isActive ? "text-cyber-cyan" : "text-slate-500"} />
                    <span>{proj.filename}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. IDE Editor Workspace */}
          <div className="col-span-12 lg:col-span-9 flex flex-col items-stretch">
            
            {/* Editor Workspace Tabs */}
            <div className="flex flex-wrap border-b border-white/5 bg-cyber-gray/50">
              {projects.map((proj, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={idx}
                    onClick={() => setActiveIndex(idx)}
                    className={`flex items-center gap-2 px-4 py-3 font-mono text-xs border-r border-white/5 transition-colors cursor-pointer ${
                      isActive
                        ? "bg-cyber-black text-cyber-cyan border-t-2 border-t-cyber-cyan font-semibold"
                        : "bg-cyber-gray/30 text-slate-500 hover:bg-cyber-gray/60 hover:text-slate-300"
                    }`}
                  >
                    <FileCode2 size={12} />
                    <span>{proj.filename}</span>
                  </button>
                );
              })}
            </div>

            {/* Split Screen Panel (Code on left, Details on right) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch min-h-[350px]">
              
              {/* Left Pane: Code Editor */}
              <div className="lg:col-span-6 p-6 border-b lg:border-b-0 lg:border-r border-white/5 font-mono text-xs overflow-auto bg-cyber-black/30 select-text">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeIndex}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="flex gap-4"
                  >
                    {/* Line Numbers */}
                    <div className="text-slate-600 text-right select-none pr-2 border-r border-white/5">
                      {activeProj.codeSnippet.split("\n").map((_, i) => (
                        <div key={i}>{String(i + 1).padStart(2, "0")}</div>
                      ))}
                    </div>

                    {/* Source Code */}
                    <pre className="text-slate-300 overflow-x-auto whitespace-pre">
                      <code>{activeProj.codeSnippet}</code>
                    </pre>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Right Pane: Project Documentation */}
              <div className="lg:col-span-6 p-6 flex flex-col justify-between gap-6 bg-cyber-black/10 select-none">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeIndex}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.25 }}
                    className="flex flex-col gap-4"
                  >
                    <div className="flex items-center gap-2">
                      <Terminal size={14} className="text-cyber-cyan" />
                      <span className="font-mono text-[9px] text-cyber-cyan tracking-wider uppercase">
                        Active Module Docs
                      </span>
                    </div>

                    <h3 className="text-2xl font-mono font-bold text-white tracking-tight">
                      {activeProj.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-sans">
                      {activeProj.description}
                    </p>

                    {/* Tech Stack Tags */}
                    <div className="flex flex-wrap gap-2 mt-2">
                      {activeProj.techStack.map((tech, i) => (
                        <span
                          key={i}
                          className="px-2 py-0.5 rounded border border-white/5 bg-white/5 font-mono text-[10px] text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* Footer Action Links */}
                <div className="flex flex-wrap gap-4 pt-4 border-t border-white/5 font-mono text-xs">
                  <a
                    href={activeProj.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 px-3 py-1.5 border border-white/10 rounded hover:border-cyber-purple hover:text-cyber-purple text-slate-400 transition-all duration-300"
                  >
                    <GithubIcon size={13} />
                    <span>[SOURCE_CODE]</span>
                  </a>

                  <a
                    href={activeProj.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-cyber-cyan/10 hover:bg-cyber-cyan hover:text-black border border-cyber-cyan/20 rounded text-cyber-cyan transition-all duration-300 hover:shadow-[0_0_15px_rgba(0,240,255,0.4)]"
                  >
                    <ExternalLink size={13} />
                    <span>[RUN_SANDBOX]</span>
                  </a>
                </div>

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
