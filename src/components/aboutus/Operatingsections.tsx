"use client";

import React, { useEffect, useState } from "react";
import NumberFlow from "@number-flow/react";
import { useInView } from "react-intersection-observer";

// Small utility to animate the number part of your stats
const AnimatedNumber = ({ value }: { value: number }) => {
  const [num, setNum] = useState(0);
  const { ref, inView } = useInView({ triggerOnce: false, threshold: 0.5 });

  useEffect(() => {
    setNum(inView ? value : 0);
  }, [inView, value]);

  return (
    <span ref={ref} className="inline-block">
      <NumberFlow value={num} />
    </span>
  );
};

const StatBlock = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <div className="py-8 border-b border-neutral-200 dark:border-white/10 group">
    <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#615CF6] mb-2">
      {label}
    </div>
    <div className="text-4xl md:text-5xl font-jakarta-sans font-medium tracking-tighter text-[#1F3A4B] dark:text-white group-hover:text-[#C2F84F] transition-colors">
      {children}
    </div>
  </div>
);

export default function OPERATINGAboutPage() {
  return (
    <section className="py-24 px-6 max-w-7xl mx-auto border-t border-neutral-100 dark:border-white/5">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
        {/* LEFT COLUMN - Layout exactly as before */}
        <div className="lg:col-span-5">
          <h2 className="text-4xl font-medium tracking-tight text-[#1F3A4B] dark:text-white mb-6">
            Experience across <br /> scale and complexity.
          </h2>
          <p className="text-neutral-500 dark:text-neutral-400 leading-relaxed">
            We don’t rely on theory. Our pattern recognition comes from
            shipping production code in high-stakes environments where
            downtime equals revenue loss.
          </p>
        </div>

        {/* RIGHT COLUMN - Layout exactly as before */}
        <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-0">
          <StatBlock label="Systems Experience">
            <AnimatedNumber value={5} />+ Years Combined
          </StatBlock>

          <StatBlock label="Production Systems">
            <AnimatedNumber value={3} />+ Years Build-time
          </StatBlock>

          <StatBlock label="Product Lifecycle">
            0 → <AnimatedNumber value={10} />+ Launches
          </StatBlock>

          <StatBlock label="Scale Exposure">
            <AnimatedNumber value={1} />M+ User Infra
          </StatBlock>
        </div>
      </div>
    </section>
  );
}