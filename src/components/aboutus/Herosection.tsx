"use client";

import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import ReactLenis from "lenis/react";
import React, { useRef } from "react";
import { cn } from "@/lib/utils";
import { ChevronDown } from "lucide-react";
import ThemedBackground from "../Home/ThemedBackground";

// --- 1. ENHANCED CHARACTER ANIMATION (Theme Adaptive) ---
type CharacterProps = {
  char: string;
  index: number;
  centerIndex: number;
  scrollYProgress: any;
  isLine2?: boolean;
};

const CharacterV1 = ({ char, index, centerIndex, scrollYProgress, isLine2 }: CharacterProps) => {
  const isSpace = char === " ";
  const distanceFromCenter = index - centerIndex;

  const x = useTransform(scrollYProgress, [0.1, 0.4], [distanceFromCenter * 60, 0]);
  const y = useTransform(scrollYProgress, [0.1, 0.4], [isLine2 ? 100 : -100, 0]);
  const opacity = useTransform(scrollYProgress, [0.1, 0.3], [0, 1]);
  const rotate = useTransform(scrollYProgress, [0.1, 0.4], [distanceFromCenter * 15, 0]);
  const scale = useTransform(scrollYProgress, [0.1, 0.4], [2, 1]);

  return (
    <motion.span
      className={cn(
        "inline-block transform-gpu  will-change-transform",
        isSpace && "w-4 md:w-8",
        // Line 1 Colors: Dark Blue in Light mode / White in Dark mode
        !isLine2 ? "text-[#1F3A4B] dark:text-white" : "text-[#c3f84fab] dark:text-[#c3f84fab]"
      )}
      style={{ x, y, opacity, rotate, scale }}
    >
      {char}
    </motion.span>
  );
};

const CharacterV2 = ({ char, index, centerIndex, scrollYProgress }: CharacterProps) => {
  const distanceFromCenter = index - centerIndex;
  const x = useTransform(scrollYProgress, [0, 0.5], [distanceFromCenter * 80, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [0, 1]);
  const opacity = useTransform(scrollYProgress, [0.2, 0.5], [0, 1]);

  return (
    <motion.div
      className="inline-block p-4 mx-2 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 backdrop-blur-sm shadow-xl dark:shadow-2xl"
      style={{ x, scale, opacity }}
    >
      <img src={char} className="w-12 h-12 md:w-16 md:h-16 object-contain" alt="tech-icon" />
    </motion.div>
  );
};

// --- 2. MAIN COMPONENT ---
export default function AboutHero() {
  const targetRef = useRef<HTMLDivElement | null>(null);


  const { scrollYProgress } = useScroll({ target: targetRef });


  const smoothProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  const line1 = "Built By Operators.";
  const line2 = "Not Spectators.";

  const logoScale = useTransform(smoothProgress, [0, 0.2], [1, 0.8]);
  const logoOpacity = useTransform(smoothProgress, [0, 0.1], [1, 0]);
  const logoBlur = useTransform(smoothProgress, [0, 0.1], ["blur(0px)", "blur(10px)"]);

  const techStack = [
    "/icons/react.png", "/icons/nextjs.png", "/icons/typescript.png",
    "/icons/tailwind.png", "/icons/framer.png", "/icons/node.png",
  ];

  return (
    <ReactLenis root>
      {/* Background adapts to system/theme settings */}
      <main className="bg-white dark:bg-[#070707] transition-colors duration-500 selection:bg-[#615CF6] selection:text-white">

        <section ref={targetRef} className="relative h-[350vh]">
          <div className="sticky top-0 flex h-screen flex-col items-center justify-center overflow-hidden">

            {/* DYNAMIC GRID BACKGROUND */}
            <div className="absolute inset-0 z-0">
              {/* Light Mode Grid */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000008_1px,transparent_1px),linear-gradient(to_bottom,#00000008_1px,transparent_1px)] bg-[size:40px_40px] dark:hidden" />
              {/* Dark Mode Grid */}
              <div className="hidden dark:block absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:40px_40px]" />
              <ThemedBackground />
            </div>
            {/* INTRO LOGO (MISTERCOM.) */}
            <motion.div
              style={{ scale: logoScale, opacity: logoOpacity, filter: logoBlur }}
              className="absolute z-50 flex flex-col items-center"
            >
              <h2 className="text-7xl md:text-9xl font-bold tracking-[-0.05em] text-[#1F3A4B] dark:text-white">
                MISTERCOM<span className="text-[#615CF6]">.</span>
              </h2>
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="mt-10 flex flex-col items-center gap-2"
              >
                <span className="text-[10px] uppercase tracking-[0.4em] text-neutral-400 dark:text-neutral-500 font-bold">Scroll to build</span>
                <ChevronDown className="w-5 h-5 text-neutral-400 dark:text-neutral-600" />
              </motion.div>
            </motion.div>

            {/* MAIN ANIMATED HEADLINE */}
            <div className="relative z-10 w-full max-w-7xl px-6 text-center">
              <div
                className="font-jakarta-sans text-5xl md:text-[110px]  tracking-tighter leading-[0.85]"
                style={{ perspective: "1000px" }}
              >
                <div className="mb-4">
                  {line1.split("").map((char, i) => (
                    <CharacterV1 key={i} char={char} index={i} centerIndex={Math.floor(line1.length / 2)} scrollYProgress={scrollYProgress} />
                  ))}
                </div>
                <div>
                  {line2.split("").map((char, i) => (
                    <CharacterV1 key={i} char={char} index={i} centerIndex={Math.floor(line2.length / 2)} scrollYProgress={scrollYProgress} isLine2 />
                  ))}
                </div>
              </div>

              {/* DESCRIPTION SUBTEXT */}
              <motion.p
                style={{
                  opacity: useTransform(scrollYProgress, [0.4, 0.55], [0, 1]),
                  y: useTransform(scrollYProgress, [0.4, 0.55], [40, 0])
                }}
                className="mt-12 mx-auto max-w-2xl text-xl md:text-2xl text-neutral-500 dark:text-neutral-400 leading-relaxed font-jakarta-sans"
              >
                Founded by engineers who have scaled real systems—across startups, agencies, and enterprise environments.
              </motion.p>
            </div>

          </div>
        </section>
      </main>
    </ReactLenis>
  );
}