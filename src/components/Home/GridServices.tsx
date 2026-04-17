"use client";
import React, { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";
import {
  Terminal, MousePointer2, Rocket, Cpu, ShieldCheck,
  Zap, ArrowRightLeft, Globe, Bot, Layers
} from "lucide-react";

// --- 1. THE SMOOTH SPOTLIGHT CARD WRAPPER ---
const LiveServiceCard = ({ title, description, className, icon: Icon, children }: any) => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 30, stiffness: 200 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  function onMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <motion.div
      onMouseMove={onMouseMove}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={cn(
        "group relative overflow-hidden rounded-[2.5rem] border border-neutral-200 dark:border-white/5 bg-white dark:bg-[#080808] p-8 transition-all duration-500 hover:border-[#615CF6]/40 shadow-sm hover:shadow-2xl",
        className
      )}
    >
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-[2.5rem] opacity-0 transition duration-300 group-hover:opacity-100"
        style={{
          background: useTransform(
            [smoothX, smoothY],
            ([x, y]) => `radial-gradient(600px circle at ${x}px ${y}px, rgba(97,92,246,0.1), transparent)`
          ),
        }}
      />

      <div className="relative z-10 flex flex-col h-full">
        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#615CF6]/10 text-[#615CF6] group-hover:scale-110 group-hover:bg-[#615CF6]/20 transition-all duration-500">
          <Icon size={28} strokeWidth={1.5} />
        </div>
        <h3 className="font-jakarta-sans text-2xl font-bold tracking-tight text-[#1F3A4B] dark:text-white">
          {title}
        </h3>
        <p className="mt-2 font-jakarta-sans text-sm leading-relaxed text-neutral-500 dark:text-neutral-400 max-w-[320px]">
          {description}
        </p>

        <div className="relative mt-8 h-[220px] w-full overflow-hidden rounded-3xl bg-neutral-50/50 dark:bg-white/[0.01] border border-neutral-100 dark:border-white/5 shadow-inner">
          {children}
        </div>
      </div>
    </motion.div>
  );
};

// --- 2. MICRO-ANIMATION COMPONENTS ---

const LandingPageLife = () => (
  <div className="absolute inset-0 p-6 flex gap-4">
    <motion.div
      animate={{ y: [0, -40, 0] }}
      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      className="w-1/2 h-[200%] bg-white dark:bg-neutral-900 rounded-xl border border-neutral-200 dark:border-white/10 p-4"
    >
      <div className="h-2 w-12 bg-[#615CF6]/40 rounded mb-4" />
      {[...Array(6)].map((_, i) => (
        <div key={i} className="h-3 w-full bg-neutral-100 dark:bg-white/5 rounded mb-3" />
      ))}
    </motion.div>
    <div className="w-1/2 grid grid-cols-1 gap-3">
      {[...Array(3)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ delay: i * 0.2 }}
          className="h-12 bg-[#C2F84F]/10 border border-[#C2F84F]/20 rounded-lg flex items-center justify-center"
        >
          <div className="h-1 w-12 bg-[#C2F84F]/40 rounded" />
        </motion.div>
      ))}
    </div>
  </div>
);

const TeamCursors = () => (
  <div className="absolute inset-0 overflow-hidden">
    {[
      { color: "#615CF6", name: "Designer", x: [40, 220, 80], y: [60, 140, 80] },
      { color: "#C2F84F", name: "Mistercom", x: [220, 80, 180], y: [140, 60, 120] }
    ].map((cursor, i) => (
      <motion.div
        key={i}
        animate={{ x: cursor.x, y: cursor.y }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute flex items-center gap-2 z-20"
      >
        <MousePointer2 size={16} fill={cursor.color} color={cursor.color} />
        <span style={{ backgroundColor: cursor.color }} className="text-[8px] px-1.5 py-0.5 rounded-full text-black font-bold uppercase shadow-lg">
          {cursor.name}
        </span>
      </motion.div>
    ))}
    <div className="absolute inset-0 grid grid-cols-6 gap-2 p-4 opacity-10">
      {[...Array(24)].map((_, i) => (
        <div key={i} className="aspect-square border border-white/40 rounded-md" />
      ))}
    </div>
  </div>
);

const DataFlow = () => (
  <div className="absolute inset-0 flex items-center justify-center">
    <svg width="100%" height="100%" className="absolute inset-0 opacity-30">
      <motion.path
        d="M -20 110 Q 150 20 320 110 T 650 110"
        fill="none"
        stroke="#615CF6"
        strokeWidth="2"
        strokeDasharray="5 5"
        animate={{ strokeDashoffset: [0, -20] }}
        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
      />
    </svg>
    <div className="flex gap-6 z-10">
      {[...Array(3)].map((_, i) => (
        <motion.div
          key={i}
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 3, delay: i * 0.4, repeat: Infinity }}
          className="h-14 w-14 bg-white dark:bg-[#111] border border-[#615CF6]/30 rounded-2xl flex items-center justify-center text-[#C2F84F] shadow-xl"
        >
          <ShieldCheck size={24} />
        </motion.div>
      ))}
    </div>
  </div>
);

const AINodes = () => (
  <div className="absolute inset-0 flex items-center justify-center p-8">
    <div className="flex flex-col gap-3 w-full max-w-[240px]">
      {["Context Analysis", "Agent Reasoning", "Action Deployment"].map((text, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, x: -10 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.2 }}
          className="flex items-center gap-3 p-3 bg-white dark:bg-white/5 border border-white/10 rounded-xl"
        >
          <div className="h-2 w-2 rounded-full bg-[#C2F84F] animate-pulse" />
          <span className="text-[10px] font-mono text-neutral-400 uppercase tracking-widest">{text}</span>
          <motion.div 
            animate={{ opacity: [0, 1, 0] }} 
            transition={{ duration: 1.5, repeat: Infinity }}
            className="ml-auto h-1 w-8 bg-[#615CF6]/30 rounded" 
          />
        </motion.div>
      ))}
    </div>
  </div>
);

// --- 3. MAIN SECTION ---
const ModernServices = () => {
  return (
    <section className="py-32 px-4 max-w-7xl mx-auto relative overflow-hidden">
      
      {/* Background Studio Ambience */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-20%] w-[50%] h-[80%] bg-[#615CF6]/10 blur-[140px] rounded-full animate-pulse" />
        <div className="absolute bottom-0 right-[-10%] w-[40%] h-[60%] bg-[#C2F84F]/10 blur-[120px] rounded-full" />
      </div>

      <div className="mb-24">
        <motion.span
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-[#615CF6] font-bold tracking-[0.4em] uppercase text-[10px]"
        >
          Studio Capabilities
        </motion.span>
        <h2 className="font-jakarta-sans text-6xl md:text-8xl font-medium tracking-[-0.07em] text-[#1F3A4B] dark:text-white mt-4 leading-[1]">
          Engineered for <br />
          <span className="text-neutral-400 dark:text-neutral-600">unfair advantage.</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        
        {/* ROW 1: Design & Infra */}
        <LiveServiceCard
          title="Conversion Landing Pages"
          description="High-fidelity, motion-rich pages built to turn traffic into measurable revenue."
          icon={MousePointer2}
          className="md:col-span-8"
        >
          <LandingPageLife />
        </LiveServiceCard>

        <LiveServiceCard
          title="Global Infrastructure"
          description="Hardened cloud backends and edge-native APIs for global latency."
          icon={Globe}
          className="md:col-span-4"
        >
          <DataFlow />
        </LiveServiceCard>

        {/* ROW 2: Experience & Performance */}
        <LiveServiceCard
          title="Elite UI/UX Squads"
          description="Interfaces that feel like physics. We focus on cognitive load and material-feel design."
          icon={Layers}
          className="md:col-span-4"
        >
          <TeamCursors />
        </LiveServiceCard>

        <LiveServiceCard
          title="100x Scaling Systems"
          description="Architecture that breathes. Built to handle million-user spikes without friction."
          icon={Zap}
          className="md:col-span-8"
        >
          <div className="absolute inset-x-0 bottom-0 h-[80%] flex items-end justify-center px-12 gap-2">
            {[40, 90, 60, 100, 75, 95, 50, 85].map((h, i) => (
              <motion.div
                key={i}
                animate={{ height: [`${h}%`, `${h - 25}%`, `${h}%`] }}
                transition={{ duration: 3, delay: i * 0.15, repeat: Infinity }}
                className="w-full bg-gradient-to-t from-[#615CF6] to-[#C2F84F] rounded-t-2xl shadow-[0_0_20px_rgba(97,92,246,0.2)]"
              />
            ))}
          </div>
        </LiveServiceCard>

        {/* ROW 3: AI & Intelligence */}
        <LiveServiceCard
          title="Agentic AI Workflows"
          description="Autonomous AI agents that replace manual operations and drive recursive growth."
          icon={Bot}
          className="md:col-span-7"
        >
          <AINodes />
        </LiveServiceCard>

        <LiveServiceCard
          title="Secure API Hubs"
          description="Hardened, SOC2-ready integration layers for critical enterprise connectivity."
          icon={ShieldCheck}
          className="md:col-span-5"
        >
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative">
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                className="w-32 h-32 border border-dashed border-[#C2F84F]/40 rounded-full" 
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <ShieldCheck className="text-[#C2F84F]" size={40} />
              </div>
            </div>
          </div>
        </LiveServiceCard>

        {/* ROW 4: Modernization & DevOps */}
        <LiveServiceCard
          title="Cloud Migrations"
          description="Seamlessly refactoring legacy backends to edge-native, serverless stacks."
          icon={ArrowRightLeft}
          className="md:col-span-6"
        >
          <div className="p-8 flex items-center justify-between h-full w-full">
            <div className="h-16 w-16 bg-neutral-100 dark:bg-white/5 rounded-2xl flex items-center justify-center border border-white/10"><Cpu size={24} /></div>
            <motion.div 
              animate={{ x: [-20, 20], opacity: [0, 1, 0] }} 
              transition={{ duration: 2, repeat: Infinity }}
              className="text-[#615CF6]"
            >
              <ArrowRightLeft size={32} />
            </motion.div>
            <div className="h-16 w-16 bg-[#615CF6]/10 rounded-2xl flex items-center justify-center text-[#615CF6] border border-[#615CF6]/20 shadow-lg shadow-[#615CF6]/20"><Globe size={24} /></div>
          </div>
        </LiveServiceCard>

        <LiveServiceCard
          title="Performance Mandate"
          description="Automated CI/CD pipelines and real-time maintenance for 99.9% uptime."
          icon={Rocket}
          className="md:col-span-6"
        >
          <div className="p-6 font-mono text-[11px] text-[#C2F84F]/80 space-y-2">
            <motion.div
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              {`> Initializing mistercom_deploy_v4...`} <br />
              {`> Checking infrastructure health [OK]`} <br />
              {`> Optimizing edge nodes... done`} <br />
              <span className="text-white">{`> Status: PRODUCTION_LIVE`}</span>
            </motion.div>
          </div>
        </LiveServiceCard>

      </div>
    </section>
  );
};

export default ModernServices;