"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import {
    Calendar,
    Mail,
    ArrowRight,
    MessageSquare,
    Globe2,
    Sparkles,
    Loader2,
    CheckCircle2
} from "lucide-react";
import Image from "next/image";

// The Greeting words from your logic
const greetings = [
    "Hello",
    "Bonjour",
    "Ciao",
    "Hola",
    "こんにちは",
    "नमस्ते",
    "ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ ਜੀ",
    "안녕하세요",
    "你好",
    "Mistercom"
];

const ContactPage = () => {
    const [index, setIndex] = useState(0);
    const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
    // Infinite loop for the greetings on the left side
    useEffect(() => {
        const timer = setInterval(() => {
            setIndex((prev) => (prev + 1) % greetings.length);
        }, 2000); // 2 seconds per word for readability on a contact page
        return () => clearInterval(timer);
    }, []);
    const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setStatus("loading");

        const formData = new FormData(event.currentTarget);
        formData.append("access_key", "YOUR_ACCESS_KEY_HERE"); // PASTE YOUR WEB3FORMS KEY HERE

        const object = Object.fromEntries(formData);
        const json = JSON.stringify(object);

        const res = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Accept: "application/json"
            },
            body: json
        }).then((res) => res.json());

        if (res.success) {
            setStatus("success");
        } else {
            setStatus("error");
        }
    };
    return (
        <div className="flex flex-col lg:flex-row min-h-screen w-full bg-white dark:bg-[#070707] p-4 lg:p-6 overflow-hidden">

            {/* LEFT PANEL: The "Greeting Studio" */}
            <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                className="relative hidden lg:flex w-1/2 rounded-[3rem] overflow-hidden bg-[#1F3A4B] shadow-2xl"
            >
                {/* Animated Mesh Gradient Background */}
                <div className="absolute inset-0 z-0 overflow-hidden rounded-[3rem]">
                    <img

                        src="https://images.unsplash.com/photo-1547623641-d2c56c03e2a7?q=80&w=1000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                        alt="background"
                        className="w-full h-full object-cover "
                    />
                </div>

                {/* The Dynamic Greeting Text */}
                <div className="relative z-10 flex flex-col items-center justify-center w-full h-full text-[#FAFDEE]">
                    <div className="h-32 flex items-center justify-center">
                        <AnimatePresence mode="wait">
                            <motion.h1
                                key={greetings[index]}
                                initial={{ y: 20, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                exit={{ y: -20, opacity: 0 }}
                                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                                className="font-jakarta-sans text-3xl xl:text-4xl font-bold tracking-tighter text-center"
                            >
                                {greetings[index]}
                            </motion.h1>
                        </AnimatePresence>
                    </div>
                </div>
                {/* Footer */}
                <div className="text-center absolute bottom-4 w-full">
                    <div className="inline-flex items-center gap-3 px-4 py-2 bg-neutral-950 rounded-full">
                        <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-[0.2em]">
                            🇮🇳 Crafted with Care. For World, from India
                        </span>
                    </div>
                </div>
            </motion.div>

            {/* RIGHT PANEL: Conversion Interface */}
            <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="flex-1 flex flex-col justify-center items-center p-8 lg:p-12 bg-white dark:bg-[#0A0A0A] rounded-[3rem] lg:rounded-none lg:rounded-r-[3rem] border border-neutral-100 dark:border-white/5 overflow-y-auto"
            >
                <div className="w-full max-w-md space-y-10 py-10">

                    {/* Brand Mark */}
                    <div className="flex flex-col items-center gap-2">
                        <h2 className="font-jakarta-sans text-xl font-bold tracking-tighter dark:text-white mt-2">
                            MISTERCOM<span className="text-[#615CF6]">.</span>
                        </h2>
                    </div>

                    {/* Value Prop Heading */}
                    <div className="text-center space-y-4">
                        <h3 className="font-jakarta-sans text-4xl md:text-5xl font-medium tracking-tight text-[#1F3A4B] dark:text-white leading-[0.95]">
                            Bring your ideas <br />
                            <span className="text-neutral-400 dark:text-neutral-600">to life.</span>
                        </h3>
                    </div>

                    <div className="space-y-6">
                        {/* Primary Action: Booking */}
                        <a href="https://cal.com/mistercom" target="_blank" className="w-full group hover:text-white relative flex items-center justify-center gap-4 py-5 bg-black dark:bg-white dark:text-black text-white rounded-[1.5rem] font-bold transition-all hover:scale-[1.02] active:scale-95 overflow-hidden">
                            <Calendar size={20} className="z-10" />
                            <span className=" z-10">Book a Discovery Session</span>
                            <ArrowRight size={18} className="z-10 opacity-0 group-hover:opacity-100 transition-all -translate-x-4 group-hover:translate-x-0" />
                            <div className="absolute inset-0 bg-[#615CF6] translate-y-full  group-hover:translate-y-0 transition-transform duration-500" />
                        </a>

                        <div className="flex items-center gap-4 text-neutral-300 dark:text-neutral-600">
                            <div className="h-px flex-1 bg-neutral-100 dark:bg-white/5" />
                            <span className="text-[10px] font-bold uppercase tracking-widest">Or Message Us</span>
                            <div className="h-px flex-1 bg-neutral-100 dark:bg-white/5" />
                        </div>

                        {/* WEB3FORMS INTEGRATION */}
                        <AnimatePresence mode="wait">
                            {status === "success" ? (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="text-center py-10 bg-[#C2F84F]/10 rounded-3xl border border-[#C2F84F]/20"
                                >
                                    <CheckCircle2 className="mx-auto text-[#C2F84F] mb-4" size={48} />
                                    <h4 className="text-white font-bold text-lg">Message Sent Successfully</h4>
                                    <p className="text-neutral-400 text-sm mt-2">We will get back to you within 24 hours.</p>
                                    <button onClick={() => setStatus("idle")} className="mt-6 text-[#C2F84F] text-xs font-bold uppercase tracking-widest">Send Another</button>
                                </motion.div>
                            ) : (
                                <motion.form
                                    onSubmit={onSubmit}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="space-y-3"
                                >
                                    <input
                                        type="text"
                                        name="name"
                                        required
                                        placeholder="Your Name"
                                        className="w-full px-6 py-4 bg-neutral-50 dark:bg-white/5 border border-neutral-100 dark:border-white/10 rounded-2xl outline-none focus:border-[#615CF6] transition-colors dark:text-white text-sm"
                                    />
                                    <input
                                        type="email"
                                        name="email"
                                        required
                                        placeholder="Work Email"
                                        className="w-full px-6 py-4 bg-neutral-50 dark:bg-white/5 border border-neutral-100 dark:border-white/10 rounded-2xl outline-none focus:border-[#615CF6] transition-colors dark:text-white text-sm"
                                    />
                                    <textarea
                                        name="message"
                                        required
                                        placeholder="Briefly describe your project"
                                        rows={4}
                                        className="w-full px-6 py-4 bg-neutral-50 dark:bg-white/5 border border-neutral-100 dark:border-white/10 rounded-2xl outline-none focus:border-[#615CF6] transition-colors dark:text-white text-sm resize-none"
                                    />
                                    <button
                                        type="submit"
                                        disabled={status === "loading"}
                                        className="w-full py-4 bg-neutral-100 dark:bg-white/10 dark:text-white text-black rounded-2xl font-bold hover:bg-[#615CF6] hover:text-white transition-all flex items-center justify-center gap-2"
                                    >
                                        {status === "loading" ? (
                                            <Loader2 className="animate-spin" size={20} />
                                        ) : (
                                            "Submit Message"
                                        )}
                                    </button>
                                    {status === "error" && (
                                        <p className="text-red-500 text-[10px] text-center mt-2">Something went wrong. Please try again.</p>
                                    )}
                                </motion.form>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </motion.div>
        </div >
    );
};

export default ContactPage;