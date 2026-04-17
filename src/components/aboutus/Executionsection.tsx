"use client";

import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import React, { MouseEvent } from "react";
import { cn } from "@/lib/utils";

// --- 1. SPOTLIGHT CARD COMPONENT ---
// This card tracks the mouse to create a "flashlight" effect on the dark blue background
const BattleCard = ({ title, desc, index }: { title: string; desc: string; index: number }) => {
  let mouseX = useMotionValue(0);
  let mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }: MouseEvent) {
    let { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      onMouseMove={handleMouseMove}
      className="group relative rounded-[2rem] border border-white/10 bg-[#1F3A4B] p-8 overflow-hidden"
    >
      {/* Spotlight Overlay */}
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-[2rem] opacity-0 transition duration-300 group-hover:opacity-100"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              450px circle at ${mouseX}px ${mouseY}px,
              rgba(194, 248, 79, 0.15),
              transparent 80%
            )
          `,
        }}
      />

      {/* Decorative Corner (Tactical feel) */}
      <div className="absolute top-0 right-0 p-4 opacity-20 group-hover:opacity-100 transition-opacity">
        <div className="text-[10px] font-mono text-[#C2F84F]">00{index + 1}</div>
      </div>

      <div className="relative z-10">
        <h4 className="text-[#C2F84F] font-jakarta-sans font-bold text-lg mb-3 tracking-tight">
          {title}
        </h4>
        <p className="text-neutral-300/80 text-sm leading-relaxed font-medium">
          {desc}
        </p>
      </div>

      {/* Bottom Border Glow */}
      <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#C2F84F] transition-all duration-500 group-hover:w-full" />
    </motion.div>
  );
};

// --- 2. MAIN SECTION ---
export default function ExecutionAboutPage() {
  const historyItems = [
    { title: "Enterprise & MNC", desc: "Rigorous discipline in large-scale codebase maintenance." },
    { title: "Early-stage Builds", desc: "Moving from 0 to 1 without accumulating fatal technical debt." },
    { title: "Funded Startups", desc: "Executing roadmap velocity under VC growth pressure." },
    { title: "Scaling Architecture", desc: "Refactoring monoliths into resilient, distributed systems." },
    { title: "Internal Products", desc: "Founder-level empathy from building and shipping our own IP." },
    { title: "Revenue Systems", desc: "Mission-critical payment and billing infrastructure." }
  ];

  return (
    <section className="relative py-32 px-6 bg-[#1F3A4B] rounded-[3rem] md:rounded-[5rem] mx-4 md:mx-10 overflow-hidden border-4 border-[#070707]">
      
      {/* A. BACKGROUND DECORATION */}
      {/* Subtle Scanlines */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03] bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[size:100%_2px,3px_100%]" />
      
      {/* Radial Center Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#C2F84F]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto">
        
        {/* B. HEADER */}
        <div className="mb-24 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="max-w-2xl">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="flex items-center gap-3 mb-6"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C2F84F] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#C2F84F]"></span>
              </span>
              <span className="text-[#C2F84F] text-[10px] font-bold uppercase tracking-[0.5em]">Battle History // Live Feed</span>
            </motion.div>

            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-white text-5xl w-full md:text-8xl font-bold tracking-[-0.04em] leading-[0.9]"
            >
              Real environments.<br /> 
              <span className="text-white/30">Real stakes.</span>
            </motion.h2>
          </div>

        </div>

        {/* C. GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {historyItems.map((item, i) => (
            <BattleCard 
              key={i} 
              index={i} 
              title={item.title} 
              desc={item.desc} 
            />
          ))}
        </div>

     
      </div>
    </section>
  );
}