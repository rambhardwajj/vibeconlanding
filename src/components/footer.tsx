"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Sparkles, Linkedin, Twitter, Github, ArrowUpRight, ShieldCheck, Camera, Flame, Trophy } from "lucide-react";

// --- ANIMATED LINK COMPONENTS ---

const UnderlineLink = ({ children, href, className }: { children: React.ReactNode; href: string; className?: string }) => {
  return (
    <Link
      href={href}
      className={cn(
        "group relative flex items-center w-fit transition-colors hover:text-[#C2F84F]",
        "before:pointer-events-none before:absolute before:left-0 before:top-[1.2em] before:h-[1px] before:w-full before:bg-[#C2F84F] before:content-['']",
        "before:origin-right before:scale-x-0 before:transition-transform before:duration-300 before:ease-[cubic-bezier(0.4,0,0.2,1)]",
        "hover:before:origin-left hover:before:scale-x-100",
        className
      )}
    >
      {children}
      <svg
        className="ml-[0.3em] size-[0.6em] translate-y-1 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
        fill="none"
        viewBox="0 0 10 10"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M1.004 9.166 9.337.833m0 0v8.333m0-8.333H1.004" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </Link>
  );
};

const SocialLink = ({ children, href, icon: Icon }: { children: React.ReactNode; href: string; icon: any }) => {
  return (
    <Link
      href={href}
      className={cn(
        "group relative flex items-center w-full px-2 py-1",
        "before:pointer-events-none before:absolute before:left-0 before:w-full before:bg-[#C2F84F] before:content-['']",
        "before:scale-x-1 before:transition-all before:duration-300 before:ease-[cubic-bezier(0.4,0,0.2,1)]",
        "before:origin-left before:top-0 before:z-[-1]",
        "before:h-full before:scale-x-0 hover:before:scale-x-100",
        "text-neutral-600 dark:text-neutral-400 hover:text-[#C2F84F] transition-colors duration-300"
      )}
    >
      <Icon size={16} className="mr-2" />
      {children}
      <svg
        className="ml-auto size-[0.6em] -translate-x-2 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
        fill="none"
        viewBox="0 0 10 10"
      >
        <path d="M1.004 9.166 9.337.833m0 0v8.333m0-8.333H1.004" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </Link>
  );
};

// --- MAIN FOOTER ---

const Footer = () => {
  return (
    <footer className="relative w-full bg-white dark:bg-[#070707] pt-0 overflow-hidden">
      
      {/* 1. THE FINAL CTA BOX */}
      <div className="max-w-7xl mx-auto px-4 mb-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative w-full rounded-[3.5rem] p-12 md:p-24 overflow-hidden text-center bg-[#1F3A4B] border border-white/10 shadow-2xl"
        >
          <div className="absolute inset-0 z-0">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_20%_30%,#C2F84F,transparent_50%),radial-gradient(circle_at_80%_70%,#615CF6,transparent_50%),radial-gradient(circle_at_50%_50%,#1F3A4B,transparent_50%)] animate-pulse opacity-60" />
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
          </div>
          
          <div className="relative z-10 flex flex-col items-center">
            <h2 className="font-jakarta-sans text-4xl md:text-6xl font-medium tracking-[-0.04em] text-white leading-[0.95] mb-8">
              Ready to stop lying <br /> 
              <span className="text-neutral-300">to yourself about your workouts?</span>
            </h2>
            <button className="group relative px-10 py-5 bg-[#C2F84F] text-black rounded-full font-bold text-lg transition-all hover:scale-105 active:scale-95">
              <span className="flex items-center gap-3">Start Your Free Trial <ArrowUpRight size={20} /></span>
              <div className="absolute -inset-1 bg-[#C2F84F]/40 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>
          </div>
        </motion.div>
      </div>

      {/* 2. MAIN FOOTER LINKS */}
      <div className="max-w-7xl mx-auto px-4 pb-20 grid grid-cols-1 md:grid-cols-12 gap-12 border-b border-neutral-100 dark:border-white/5">

        {/* Brand Column */}
        <div className="md:col-span-4 space-y-8">
          <div className="space-y-4">
            <h3 className="font-jakarta-sans text-3xl font-bold tracking-tighter text-[#1F3A4B] dark:text-white">
              VIBEFIT<span className="text-[#C2F84F]">.</span>
            </h3>
            <p className="text-neutral-500 dark:text-neutral-400 text-sm leading-relaxed max-w-xs font-medium">
              The AI accountability app that forces you to prove every workout. No proof. No progress. No exceptions.
            </p>
          </div>

          <div className="flex gap-4">
            <div className="h-14 w-14 rounded-2xl border border-neutral-200 dark:border-white/10 flex flex-col items-center justify-center bg-white dark:bg-transparent transition-all hover:border-[#C2F84F]/50">
              <Camera size={14} className="text-[#C2F84F] mb-1" />
              <span className="text-[8px] font-bold dark:text-white opacity-60 text-center leading-none uppercase">AI Verified</span>
            </div>
            <div className="h-14 w-14 rounded-2xl border border-neutral-200 dark:border-white/10 flex flex-col items-center justify-center bg-white dark:bg-transparent transition-all hover:border-[#C2F84F]/50">
              <Flame size={14} className="text-[#C2F84F] mb-1" />
              <span className="text-[8px] font-bold dark:text-white opacity-60 text-center leading-none uppercase">Streak System</span>
            </div>
            <div className="h-14 w-14 rounded-2xl border border-neutral-200 dark:border-white/10 flex flex-col items-center justify-center bg-white dark:bg-transparent transition-all hover:border-[#C2F84F]/50">
              <Trophy size={14} className="text-[#C2F84F] mb-1" />
              <span className="text-[8px] font-bold dark:text-white opacity-60 text-center leading-none uppercase">Leaderboards</span>
            </div>
          </div>
        </div>

        {/* Product Links */}
        <div className="md:col-span-2 space-y-6">
          <h4 className="text-[10px] uppercase tracking-[0.3em] font-black text-neutral-400 dark:text-neutral-500">Product</h4>
          <div className="flex flex-col gap-4 text-sm font-semibold">
            <UnderlineLink href="/features">AI Verification <span className="bg-[#C2F84F] text-black text-[8px] px-1.5 ml-1 py-0.5 rounded-full">Core</span></UnderlineLink>
            <UnderlineLink href="/streaks">Streak System</UnderlineLink>
            <UnderlineLink href="/video-proof">Video Proof</UnderlineLink>
            <UnderlineLink href="/credits">Credits & Rewards</UnderlineLink>
          </div>
        </div>

        {/* Company Links */}
        <div className="md:col-span-2 space-y-6">
          <h4 className="text-[10px] uppercase tracking-[0.3em] font-black text-neutral-400 dark:text-neutral-500">Company</h4>
          <div className="flex flex-col gap-4 text-sm font-semibold">
            <UnderlineLink href="/about">About Us</UnderlineLink>
            <UnderlineLink href="/blog">Blog</UnderlineLink>
            <UnderlineLink href="/contact">Contact</UnderlineLink>
            <Link href="/careers" className="flex items-center gap-2 group w-fit text-neutral-600 dark:text-neutral-400 hover:text-[#C2F84F] transition-colors">
              Careers 
            </Link>
          </div>
        </div>

        {/* Legal Links */}
        <div className="md:col-span-2 space-y-6">
          <h4 className="text-[10px] uppercase tracking-[0.3em] font-black text-neutral-400 dark:text-neutral-500">Legal</h4>
          <div className="flex flex-col gap-4 text-sm font-semibold">
            <UnderlineLink href="/privacy">Privacy Policy</UnderlineLink>
            <UnderlineLink href="/terms">Terms of Service</UnderlineLink>
            <UnderlineLink href="/cookies">Cookie Policy</UnderlineLink>
          </div>
        </div>

        {/* Socials */}
        <div className="md:col-span-2 space-y-6">
          <h4 className="text-[10px] uppercase tracking-[0.3em] font-black text-neutral-400 dark:text-neutral-500">Community</h4>
          <div className="flex flex-col gap-2 font-semibold">
            <SocialLink href="#" icon={Twitter}>Twitter</SocialLink>
            <SocialLink href="#" icon={Linkedin}>Discord</SocialLink>
            <SocialLink href="#" icon={Github}>Instagram</SocialLink>
          </div>
        </div>
      </div>

      {/* 3. BOTTOM BAR */}
      <div className="relative py-12 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center text-[10px] font-bold uppercase tracking-[0.25em] text-neutral-400 dark:text-neutral-500 gap-4">
          <p>© 2026 VIBEFIT. ALL RIGHTS RESERVED.</p>
          <div className="flex items-center gap-2">
             <span className="h-1 w-1 rounded-full bg-[#C2F84F] animate-pulse" />
             <p>ACTIVE STREAKS • 1,203 PEOPLE ON FIRE</p>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 w-full h-[400px] -z-10 pointer-events-none">
          <div className="absolute bottom-[-200px] left-[10%] w-[45%] h-full bg-[#C2F84F]/15 blur-[120px] rounded-full" />
          <div className="absolute bottom-[-200px] right-[10%] w-[45%] h-full bg-[#615CF6]/15 blur-[120px] rounded-full" />
        </div>
      </div>
    </footer>
  );
};

export default Footer;