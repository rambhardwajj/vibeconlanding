"use client";
import { motion } from "framer-motion";
import React from "react";
import { cn } from "@/lib/utils";

// These are your PRODUCT FEATURES now, not tech stack
const features = [
    { name: "AI Verification", icon: "🎯", description: "Instant video analysis" },
    { name: "Video Proof", icon: "📹", description: "Record or upload" },
    { name: "Streak System", icon: "🔥", description: "Reset or maintain" },
    { name: "Daily Goals", icon: "✅", description: "1-10 tasks per day" },
    { name: "Social Feed", icon: "👥", description: "Verified only" },
    { name: "Credits", icon: "💰", description: "Earn rewards" },
    { name: "Leaderboards", icon: "🏆", description: "Real rankings" },
    { name: "Accountability", icon: "⚡", description: "No cheating" },
];

const InfrastructureStack = () => {
    return (
        <section className="md:py-24 py-12 overflow-hidden flex flex-col items-center justify-center">
            <div className="flex md:mt-28 flex-col items-center justify-center w-full max-w-7xl px-4">

                {/* Section Heading - Changed to features focus */}
                <div className="text-center z-10 rounded-xl md:px-12 bg-white dark:bg-black mb-16 pt-4 border-blur-sm max-w-4xl">
                    <h2 className="font-jakarta-sans text-5xl md:text-7xl font-medium tracking-[-0.06em] text-[#1F3A4B] dark:text-white leading-[0.9]">
                        Built for <br />
                        <span className="text-neutral-400 dark:text-neutral-500">real accountability.</span>
                    </h2>
                </div>

                {/* FEATURE GRID - Replaces tech stack */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 w-full max-w-5xl">
                    {features.map((feature, index) => (
                        <motion.div
                            key={feature.name}
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.05 }}
                            className="group relative flex flex-col items-center justify-center p-6 rounded-2xl bg-neutral-50 dark:bg-neutral-900 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-all duration-300 border border-neutral-200 dark:border-neutral-800"
                        >
                            <span className="text-3xl md:text-4xl mb-3 transition-transform duration-300 group-hover:scale-110">
                                {feature.icon}
                            </span>
                            <h3 className="font-bold text-sm md:text-base text-[#1F3A4B] dark:text-white mb-1">
                                {feature.name}
                            </h3>
                            <p className="text-[10px] md:text-xs text-neutral-500 dark:text-neutral-400 text-center">
                                {feature.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default InfrastructureStack;