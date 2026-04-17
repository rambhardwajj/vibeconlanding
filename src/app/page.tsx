"use client";

import { useScroll } from "framer-motion";
import { useRef } from "react";
import BrandingSection from "@/components/Home/BrandingSection";
import HeroSection from "@/components/Home/HeroSection";
import StrategicThesis from "@/components/Home/StrategicThesis";
import InfrastructureStack from "@/components/Home/InfrastructureStack";
import TechStackSection from "@/components/Home/TechStack";
import GridServices from "@/components/Home/GridServices";
import Footer from "@/components/footer";
import ThemedBackground from "@/components/Home/ThemedBackground";

export default function LandingPage() {

  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
  });

  return (
    <div className="min-h-screen bg-white dark:bg-black transition-colors duration-500">
      <ThemedBackground />
      <section
        ref={ref}
        className="mx-auto flex md:min-h-[1900px] flex-col items-center w-full overflow-hidden bg-white dark:bg-black px-4 text-[#1F3A4B] dark:text-neutral-100 transition-colors duration-500"
      >

        <HeroSection scrollYProgress={scrollYProgress} />
        <StrategicThesis />
        <InfrastructureStack />
      </section>
      
      <Footer />
    </div>

  );
}
