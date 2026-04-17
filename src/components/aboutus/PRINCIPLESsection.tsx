"use client";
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

const PrincipleCard = ({ title, desc, icon: Icon }: any) => (
    <div className="p-8 rounded-[2rem] bg-neutral-50 dark:bg-white/5 border border-neutral-100 dark:border-white/5">
        <div className="mb-6 text-[#615CF6]"><Icon size={24} strokeWidth={1.5} /></div>
        <h3 className="text-xl font-bold mb-3 text-[#1F3A4B] dark:text-white">{title}</h3>
        <p className="text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed">{desc}</p>
    </div>
);

export default function PrinciplesAboutPage() {
    return (

        <section className="py-24 px-6 max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                <PrincipleCard icon={Layers} title="Systems over Shortcuts" desc="Avoiding local optima for global stability." />
                <PrincipleCard icon={Zap} title="Performance First" desc="Sub-100ms latency is not a luxury, it's the standard." />
                <PrincipleCard icon={Target} title="Clarity First" desc="Executing without a blueprint is just expensive guesswork." />
                <PrincipleCard icon={ShieldCheck} title="Ownership" desc="No invisible outsourcing. Senior engineers only." />
                <PrincipleCard icon={Activity} title="Scalability Mindset" desc="Building for 1,000 users like it's 1,000,000." />
            </div>
        </section>

    );
}