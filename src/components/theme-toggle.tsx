"use client";

import { Moon, Sun } from "lucide-react";
import React, { useEffect, useState } from "react";
import { useThemeToggle } from "./ui/skiper-ui/skiper26";

const CustomToggle = () => {
  const { isDark, toggleTheme } = useThemeToggle({
    variant: "rectangle",
    blur: true,
    start: "right-left",
  });

  // Prevent hydration mismatch by only rendering icons after mount
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted) return <div className="p-5" />;

  return (
    <button
      onClick={toggleTheme}
      className="relative flex h-10  md:w-10 items-center justify-center rounded-xl  transition-all  active:scale-90"
      title="Toggle Theme"
    >
      <div className="relative h-5 w-5">
        {/* SUN ICON */}
        <Sun 
          className={`h-5 w-5 text-white transition-all duration-500 ease-in-out dark:text-black 
            ${isDark ? "rotate-90 scale-0 opacity-0" : "rotate-0 scale-100 opacity-100"}`} 
        />
        
        {/* MOON ICON */}
        <Moon 
          className={`absolute inset-0 h-5 w-5 text-white transition-all duration-500 ease-in-out dark:text-black 
            ${isDark ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-0 opacity-0"}`} 
        />
      </div>
      <span className="sr-only">Toggle theme</span>
    </button>
  );
};

export default CustomToggle;