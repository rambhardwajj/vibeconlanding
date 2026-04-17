"use client";
import { motion, easeOut } from "framer-motion";
import {
    ArrowRight,
    ShieldCheck,
    Zap,
    Cpu,
    BarChart3,
    Layers,
    Target,
    Activity,
    Hammer,
    Code2
} from "lucide-react";
// --- ANIMATION VARIANTS ---
const fadeUp = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.8, ease: easeOut }
};

export default function FooterSection() {
    return (
        <div className="bg-white dark:bg-[#070707] selection:bg-[#C2F84F]">

            {/* 7. SCALE EXPERIENCE (Dark Block) */}
            <section className="py-32 px-6 bg-neutral-900 rounded-[4rem] mx-4 md:mx-10 my-12">
                <div className="max-w-5xl mx-auto text-center">
                    <span className="text-[#C2F84F] text-[10px] font-bold uppercase tracking-[0.4em]">Battle Tested</span>
                    <h2 className="text-white text-5xl md:text-7xl font-medium tracking-tighter mt-6 mb-10">
                        We’ve seen scale <br /> break systems.
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-left mt-20">
                        <div className="space-y-4 border-l-2 border-[#C2F84F] pl-8">
                            <h4 className="text-white font-bold text-xl">Infrastructure Stress</h4>
                            <p className="text-neutral-400 text-sm">Managing sudden traffic spikes and database connection exhaustion in real-time.</p>
                        </div>
                        <div className="space-y-4 border-l-2 border-[#615CF6] pl-8">
                            <h4 className="text-white font-bold text-xl">Monitoring Discipline</h4>
                            <p className="text-neutral-400 text-sm">Implementing observability that tells you *why* something is slow before it fails.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* 8. BUILDER MENTALITY */}
            <section className="py-32 px-6 max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row items-center gap-16">
                    <div className="w-full md:w-1/2">
                        <h2 className="text-5xl font-medium tracking-tighter text-[#1F3A4B] dark:text-white leading-tight">
                            We don’t just build for founders. <br />
                            <span className="text-[#615CF6]">We’ve been founders.</span>
                        </h2>
                    </div>
                    <div className="w-full md:w-1/2 space-y-6">
                        <p className="text-lg text-neutral-500 leading-relaxed">
                            We have raised funding, dealt with user churn, and managed infrastructure costs from our own pockets. This empathy changes how we write code.
                        </p>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="text-sm font-bold text-[#1F3A4B] dark:text-white flex items-center gap-2">
                                <Hammer size={16} /> Product-Market Fit
                            </div>
                            <div className="text-sm font-bold text-[#1F3A4B] dark:text-white flex items-center gap-2">
                                <BarChart3 size={16} /> Infra Cost Control
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 9. CLOSING CTA */}
            <section className="py-32 px-6 text-center bg-white dark:bg-[#070707]">
                <motion.div {...fadeUp} className="max-w-4xl mx-auto">
                    <h2 className="text-5xl md:text-8xl font-medium tracking-tighter text-[#1F3A4B] dark:text-white mb-12">
                        Serious systems require serious thinking.
                    </h2>
                    <button className="px-10 py-5 bg-[#615CF6] text-white rounded-full font-bold text-xl hover:scale-105 transition-transform flex items-center gap-4 mx-auto">
                        Start With a Blueprint <ArrowRight />
                    </button>
                </motion.div>
            </section>

        </div>
    );
}