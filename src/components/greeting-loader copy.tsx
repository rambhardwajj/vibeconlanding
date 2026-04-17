"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const words = ["Hello", "Bonjour", "Ciao", "Olà", "やあ", "नमस्ते", "Vibefit"];

export default function GreetingLoader({ onComplete }: { onComplete: () => void }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index === words.length - 1) {
      setTimeout(onComplete, 1000);
      return;
    }
    const timeout = setTimeout(() => setIndex(index + 1), index === 0 ? 1000 : 150);
    return () => clearTimeout(timeout);
  }, [index, onComplete]);

  return (
    <motion.div 
      exit={{ y: "-100%" }} 
      transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 z-[999] flex items-center justify-center bg-[#ffffff] dark:bg-black dark:text-white"
    >
      <div className="flex items-center gap-4">
        <span className="h-2 w-2 rounded-full bg-[#615CF6] animate-pulse" />
        <motion.p
          key={words[index]}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-6xl font-medium tracking-tight"
        >
          {words[index]}
        </motion.p>
      </div>
    </motion.div>
  );
}