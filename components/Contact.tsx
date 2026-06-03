"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Terminal, Send, CheckCircle2, ChevronRight, AlertTriangle } from "lucide-react";

interface FormState {
  name: string;
  email: string;
  message: string;
}

export default function Contact() {
  const [form, setForm] = useState<FormState>({ name: "", email: "", message: "" });
  const [step, setStep] = useState<"form" | "sending" | "success">("form");
  const [logs, setLogs] = useState<string[]>([]);
  const [errors, setErrors] = useState<string | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const simulateSending = () => {
    setStep("sending");
    setLogs([]);

    const logMessages = [
      "sys.handshake // establishing TLS_v1.3 connection...",
      "sys.resolve // mapping destination SMTP mail server...",
      "sys.encrypt // packing payload with AES-256 cipher...",
      "sys.dispatch // dispatching payload packets to gateway...",
      "sys.verify // validating remote checksum key...",
      "sys.success // transmission accepted by mail daemon. [STATUS 200 OK]"
    ];

    logMessages.forEach((msg, idx) => {
      setTimeout(() => {
        setLogs((prev) => [...prev, msg]);
        if (idx === logMessages.length - 1) {
          setTimeout(() => {
            setStep("success");
          }, 800);
        }
      }, (idx + 1) * 600);
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrors(null);

    // Validate inputs
    if (!form.name.trim()) {
      setErrors("Error: Name buffer cannot be blank.");
      return;
    }
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      setErrors("Error: Invalid email structure detected.");
      return;
    }
    if (!form.message.trim()) {
      setErrors("Error: Message payload is empty.");
      return;
    }

    simulateSending();
  };

  const resetForm = () => {
    setForm({ name: "", email: "", message: "" });
    setStep("form");
    setLogs([]);
    setErrors(null);
  };

  return (
    <section id="contact" className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 cyber-grid opacity-25 pointer-events-none" />
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyber-cyan/10 to-transparent" />

      <div className="max-w-4xl w-full mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="flex flex-col gap-2 mb-12 select-none">
          <div className="font-mono text-xs text-cyber-cyan tracking-widest uppercase flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-cyber-cyan animate-ping" />
            <span>sys.log // contact_channel</span>
          </div>
          <h2 className="text-3xl font-mono font-bold text-white tracking-tight">
            CONTACT<span className="text-cyber-purple">.exe</span>
          </h2>
        </div>

        {/* Terminal Window */}
        <div className="rounded-lg border border-white/10 bg-cyber-black/85 shadow-2xl overflow-hidden corner-decor corner-decor-top-left border-glow-cyan">
          
          {/* Terminal Window Header */}
          <div className="flex items-center justify-between px-4 py-3 bg-cyber-gray border-b border-white/5 font-mono text-xs text-slate-500 select-none">
            <div className="flex items-center gap-2">
              <Terminal size={12} className="text-cyber-cyan" />
              <span>guest@keshav-node: ~/communications</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-cyber-green animate-pulse" />
              <span>TTL: 56ms</span>
            </div>
          </div>

          {/* Terminal Window Body */}
          <div className="p-6 font-mono text-sm leading-relaxed text-slate-300">
            
            {/* Step 1: Form Inputs */}
            {step === "form" && (
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <div>
                  <span className="text-cyber-purple font-semibold">guest@keshav-node</span>
                  <span className="text-slate-500">:</span>
                  <span className="text-cyber-cyan font-semibold">~</span>
                  <span className="text-slate-400 font-semibold">$</span>
                  <span className="text-white ml-2">./send_message.sh --initialize</span>
                </div>

                <div className="flex flex-col gap-4">
                  {/* Name Input */}
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                    <label htmlFor="name" className="text-slate-500 font-semibold min-w-[120px] flex items-center">
                      <ChevronRight size={14} className="text-cyber-cyan" />
                      <span>SENDER_NAME:</span>
                    </label>
                    <input
                      id="name"
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleInputChange}
                      placeholder="e.g. John Doe"
                      autoComplete="off"
                      className="bg-white/5 border border-white/5 rounded px-3 py-1.5 w-full max-w-md focus:border-cyber-cyan focus:outline-none text-white transition-all font-mono placeholder:text-slate-600"
                    />
                  </div>

                  {/* Email Input */}
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                    <label htmlFor="email" className="text-slate-500 font-semibold min-w-[120px] flex items-center">
                      <ChevronRight size={14} className="text-cyber-cyan" />
                      <span>SENDER_EMAIL:</span>
                    </label>
                    <input
                      id="email"
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleInputChange}
                      placeholder="e.g. user@domain.com"
                      autoComplete="off"
                      className="bg-white/5 border border-white/5 rounded px-3 py-1.5 w-full max-w-md focus:border-cyber-cyan focus:outline-none text-white transition-all font-mono placeholder:text-slate-600"
                    />
                  </div>

                  {/* Message Input */}
                  <div className="flex flex-col gap-2">
                    <label htmlFor="message" className="text-slate-500 font-semibold flex items-center">
                      <ChevronRight size={14} className="text-cyber-cyan" />
                      <span>MESSAGE_BODY_BUFFER:</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={form.message}
                      onChange={handleInputChange}
                      placeholder="Write your packet payload here..."
                      rows={5}
                      className="bg-white/5 border border-white/5 rounded px-3 py-2 w-full focus:border-cyber-cyan focus:outline-none text-white transition-all font-mono placeholder:text-slate-600 resize-y"
                    />
                  </div>
                </div>

                {/* Error Banner */}
                {errors && (
                  <div className="flex items-center gap-2 p-3 rounded border border-red-500/20 bg-red-950/20 text-red-400 font-mono text-xs select-none">
                    <AlertTriangle size={14} className="animate-bounce" />
                    <span>{errors}</span>
                  </div>
                )}

                {/* Submit Trigger */}
                <div className="flex justify-end pt-2">
                  <button
                    type="submit"
                    className="group flex items-center gap-2 px-6 py-2.5 bg-cyber-cyan hover:bg-cyber-cyan/90 border border-cyber-cyan text-black font-semibold rounded cursor-pointer transition-all duration-300 hover:shadow-[0_0_15px_rgba(0,240,255,0.5)] font-mono text-xs"
                  >
                    <span>[COMPILE_AND_SEND]</span>
                    <Send size={12} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </button>
                </div>
              </form>
            )}

            {/* Step 2: Transmission Log Console */}
            {step === "sending" && (
              <div className="flex flex-col gap-3 font-mono text-xs select-none py-4">
                <div className="text-cyber-cyan font-bold animate-pulse">
                  COMPILING PAYLOAD... INJECTING GATEWAY DATAGRAMS...
                </div>
                <div className="flex flex-col gap-1.5 mt-2">
                  {logs.map((log, i) => (
                    <div key={i} className="flex gap-2">
                      <span className="text-slate-500 font-bold">[{i + 1}]</span>
                      <span className={log.includes("success") ? "text-cyber-green" : "text-slate-300"}>
                        {log}
                      </span>
                    </div>
                  ))}
                </div>
                {/* Micro spinner inside console */}
                {logs.length < 6 && (
                  <div className="flex items-center gap-2 text-slate-500 mt-2">
                    <span className="w-2.5 h-2.5 rounded-full border border-slate-500 border-t-white animate-spin" />
                    <span>Processing transaction stream...</span>
                  </div>
                )}
              </div>
            )}

            {/* Step 3: Success Screen */}
            {step === "success" && (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center text-center gap-6 py-8 select-none"
              >
                <CheckCircle2 size={48} className="text-cyber-green text-glow-green animate-bounce" />
                
                <div className="flex flex-col gap-2">
                  <h3 className="text-xl font-bold text-white uppercase tracking-wider">
                    Payload Transmitted!
                  </h3>
                  <p className="text-xs text-slate-400 max-w-sm">
                    Thank you! Your message packet has successfully cleared validation. I will respond to your endpoint within 24 operational hours.
                  </p>
                </div>

                <div className="border border-white/5 bg-cyber-gray p-3 rounded font-mono text-[10px] text-cyber-cyan max-w-sm w-full text-left">
                  <div>// SESSION RECEIPT</div>
                  <div>TX_HASH: 0x{Math.random().toString(16).substring(2, 10).toUpperCase()}</div>
                  <div>SERVER_STAMP: {new Date().toISOString()}</div>
                  <div>DELIVERY_METHOD: SECURE_SMTP</div>
                </div>

                <button
                  onClick={resetForm}
                  className="px-4 py-2 border border-white/10 hover:border-cyber-cyan hover:text-cyber-cyan text-slate-400 font-mono text-xs rounded transition-all cursor-pointer mt-2"
                >
                  <span>[DISMISS_SESSION]</span>
                </button>
              </motion.div>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}
