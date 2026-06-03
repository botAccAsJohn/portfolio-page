"use client";

import dynamic from "next/dynamic";

// Dynamic import with SSR disabled to prevent Node.js from running WebGL/Canvas APIs
const Scene3D = dynamic(() => import("./Scene3D"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center">
      <div className="flex flex-col items-center gap-3">
        {/* Futuristic tech-spinner */}
        <div className="relative w-12 h-12 border-2 border-cyber-cyan/20 border-t-cyber-cyan rounded-full animate-spin">
          <div className="absolute inset-2 border-2 border-cyber-purple/20 border-b-cyber-purple rounded-full animate-spin reverse-spin"></div>
        </div>
        <span className="text-[10px] font-mono tracking-widest text-cyber-cyan/60 uppercase">
          Initializing WebGL...
        </span>
      </div>
    </div>
  ),
});

export default function Hero3D() {
  return (
    <div className="w-full h-full">
      <Scene3D />
    </div>
  );
}
