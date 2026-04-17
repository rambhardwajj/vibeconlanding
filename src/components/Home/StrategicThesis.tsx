"use client";
import { motion, easeOut } from "framer-motion";

const StrategicThesis = () => {
  const fadeUp = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.8, ease: easeOut }
  };

  return (
    <section className="pt-20 pb-8 md:pt-40 md:pb-8 max-w-7xl mx-auto px-4 md:px-0 z-30 dark:border-neutral-800">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24">
        
        {/* LEFT: The Big Statement */}
        <div className="lg:col-span-7">
          <motion.h2
            {...fadeUp}
            className="font-jakarta-sans z-40 text-4xl md:text-6xl lg:text-7xl font-medium tracking-[-0.05em] leading-[0.95] text-[#1F3A4B] dark:text-white"
          >
            Most fitness apps track progress. <br />
            <span className="text-neutral-400 dark:text-neutral-500">
              We make you prove it.
            </span>
          </motion.h2>
        </div>

        {/* RIGHT: The Core Mechanisms */}
        <div className="lg:col-span-5 bg-[#0e1b23] z-40 flex flex-col gap-12 justify-end p-6 md:p-12 rounded-lg">
          <motion.div 
            {...fadeUp}
            transition={{ delay: 0.2 }}
            className="space-y-4"
          >
            <h3 className="text-[#C2F84F] text-xs font-bold tracking-widest uppercase">01 / Verification</h3>
            <p className="text-lg text-neutral-300 dark:text-neutral-400 leading-relaxed">
              We eliminate fake progress. Every workout must be backed by 
              <span className="text-[#C2F84F] dark:text-white font-medium"> real video proof</span> 
              and verified by AI before it counts toward your streak.
            </p>
          </motion.div>

          <motion.div 
            {...fadeUp}
            transition={{ delay: 0.3 }}
            className="space-y-4"
          >
            <h3 className="text-[#C2F84F] text-xs font-bold tracking-widest uppercase">02 / Discipline</h3>
            <p className="text-lg text-neutral-300 dark:text-neutral-400 leading-relaxed">
              Consistency isn't optional. Miss a day and your 
              <span className="text-[#C2F84F] dark:text-white font-medium"> streak resets to zero</span>. 
              No shortcuts. No excuses. Just real commitment.
            </p>
          </motion.div>

          <motion.div 
            {...fadeUp}
            transition={{ delay: 0.4 }}
            className="space-y-4"
          >
            <h3 className="text-[#C2F84F] text-xs font-bold tracking-widest uppercase">03 / Accountability</h3>
            <p className="text-lg text-neutral-300 dark:text-neutral-400 leading-relaxed">
              Only verified workouts go public. Your progress is visible, real, 
              and <span className="text-[#C2F84F] dark:text-white font-medium"> impossible to fake</span>. 
              Your community sees exactly what you've earned.
            </p>
          </motion.div>
        </div>

      </div>
    </section>
  );
};

export default StrategicThesis;