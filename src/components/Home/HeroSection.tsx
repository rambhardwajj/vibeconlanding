"use client";
import { motion, useScroll, useTransform } from "framer-motion";

// Replace with real user testimonials or community stats
const socialProof = [
  { name: "2,847", label: "Verified Workouts" },
  { name: "1,203", label: "Active Streaks" },
  { name: "94%", label: "Retention Rate" },
];

const HeroSection = ({scrollYProgress}: {scrollYProgress: ReturnType<typeof useScroll>['scrollYProgress']}) => {
  return (
    <div className="mt-28 md:mt-42 max-w-7xl relative flex w-full flex-col items-start justify-start gap-4 sm:gap-5 text-start px-4 sm:px-0">
      
      {/* Subtle Label - Changed to fitness accountability */}
      <motion.div
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
        className="flex items-center gap-2 -mb-1 sm:-mb-2"
      >
        <span className="h-[1px] w-8 sm:w-12 bg-[#C2F84F]" />
        <span className="text-[8px] sm:text-[10px] font-bold tracking-[0.2em] uppercase text-neutral-500 dark:text-neutral-400">
          AI-Powered Fitness Accountability
        </span>
      </motion.div>

      {/* Main Heading - The core promise */}
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="font-jakarta-sans leading-[0.85] relative z-10 text-4xl sm:text-6xl lg:text-8xl font-medium tracking-[-0.04em] sm:tracking-[-0.06em] text-[#1F3A4B] dark:text-white"
      >
        Prove your <br /> workouts. Or <br />
        <span className="text-neutral-400 dark:text-neutral-300">they don't count.</span>
      </motion.h1>

      {/* Sub-headline - The mechanism */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.15 }}
        className="text-neutral-500 dark:text-neutral-400 z-10 text-base sm:text-lg md:text-xl max-w-[540px] leading-relaxed"
      >
        Stop tracking workouts you didn't do. Upload video proof, get <span className="text-black dark:text-white font-medium">AI-verified in seconds</span>, build streaks, and stay accountable — <span className="text-black dark:text-white font-medium">for real this time</span>.
      </motion.p>

      {/* SOCIAL PROOF SECTION - Replaces logos */}
      <div className="w-full overflow-hidden z-10 mt-4 sm:mt-0">
        <p className="text-[8px] sm:text-[10px] uppercase text-neutral-400 mb-3 sm:mb-2 font-bold flex items-center gap-3">
          Built for disciplined people who don't cheat their goals
        </p>
        
        <div className="flex flex-wrap items-center gap-x-8 sm:gap-x-12 gap-y-4 sm:gap-y-8">
          {socialProof.map((stat) => (
            <div key={stat.name} className="flex items-baseline gap-2 group cursor-default">
              <span className="text-xl sm:text-2xl font-bold tracking-tighter text-[#1F3A4B] dark:text-white">
                {stat.name}
              </span>
              <span className="text-[10px] sm:text-xs font-medium text-neutral-400 uppercase tracking-wide">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* LinePath component - Keep as is, it's beautiful */}
      <LinePath
        className="absolute hidden md:flex right-0 top-14 z-0 opacity-50 sm:opacity-100 scale-50 sm:scale-75 lg:scale-90 origin-top-right"
        scrollYProgress={scrollYProgress}
      />
    </div>
  );
};

const LinePath = ({
  className,
  scrollYProgress,
}: {
  className: string;
  scrollYProgress: any;
}) => {
  const pathLength = useTransform(scrollYProgress, [0, 1], [0.5, 1]);

  return (
    <svg
      width="1278"
      height="2019"
      viewBox="0 0 1278 2319"
      fill="none"
      overflow="visible"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <motion.path
        d="M876.605 394.131C788.982 335.917 696.198 358.139 691.836 416.303C685.453 501.424 853.722 498.43 941.95 409.714C1016.1 335.156 1008.64 186.907 906.167 142.846C807.014 100.212 712.699 198.494 789.049 245.127C889.053 306.207 986.062 116.979 840.548 43.3233C743.932 -5.58141 678.027 57.1682 672.279 112.188C666.53 167.208 712.538 172.943 736.353 163.088C760.167 153.234 764.14 120.924 746.651 93.3868C717.461 47.4252 638.894 77.8642 601.018 116.979C568.164 150.908 557 201.079 576.467 246.924C593.342 286.664 630.24 310.55 671.68 302.614C756.114 286.446 729.747 206.546 681.86 186.442C630.54 164.898 492 209.318 495.026 287.644C496.837 334.494 518.402 366.466 582.455 367.287C680.013 368.538 771.538 299.456 898.634 292.434C1007.02 286.446 1192.67 309.384 1242.36 382.258C1266.99 418.39 1273.65 443.108 1247.75 474.477C1217.32 511.33 1149.4 511.259 1096.84 466.093C1044.29 420.928 1029.14 380.576 1033.97 324.172C1038.31 273.428 1069.55 228.986 1117.2 216.384C1152.2 207.128 1188.29 213.629 1194.45 245.127C1201.49 281.062 1132.22 280.104 1100.44 272.673C1065.32 264.464 1044.22 234.837 1032.77 201.413C1019.29 162.061 1029.71 131.126 1056.44 100.965C1086.19 67.4032 1143.96 54.5526 1175.78 86.1513C1207.02 117.17 1186.81 143.379 1156.22 166.691C1112.57 199.959 1052.57 186.238 999.784 155.164C957.312 130.164 899.171 63.7054 931.284 26.3214C952.068 2.12513 996.288 3.87363 1007.22 43.58C1018.15 83.2749 1003.56 122.644 975.969 163.376C948.377 204.107 907.272 255.122 913.558 321.045C919.727 385.734 990.968 497.068 1063.84 503.35C1111.46 507.456 1166.79 511.984 1175.68 464.527C1191.52 379.956 1101.26 334.985 1030.29 377.017C971.109 412.064 956.297 483.647 953.797 561.655C947.587 755.413 1197.56 941.828 936.039 1140.66C745.771 1285.32 321.926 950.737 134.536 1202.19C-6.68295 1391.68 -53.4837 1655.38 131.935 1760.5C478.381 1956.91 1124.19 1515 1201.28 1997.83C1273.66 2451.23 100.805 1864.7 303.794 2668.89"
        stroke="#C2F84F"
        strokeWidth="20"
        style={{
          pathLength,
          strokeDashoffset: useTransform(pathLength, (value) => 1 - value),
        }}
      />
    </svg>
  );
};

export default HeroSection;