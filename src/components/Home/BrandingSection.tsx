const BrandingSection = () => {
  return (
    <div className="max-w-7xl hidden md:block mx-auto">
      <div className="rounded-4xl font-jakarta-sans w-full bg-[#1F3A4B] pb-10 text-[#FAFDEE] shadow-2xl">

        <h1 className="text-center text-[15vw] font-bold leading-[0.9] tracking-tighter">
          VIBEFIT<span className="text-[#615CF6]">.</span>
        </h1>

        <div className="mt-20 flex flex-col gap-6 px-6 uppercase lg:flex-row lg:justify-between">
          
          <p className="text-sm">
            Built for <br /> Real Discipline
          </p>

          <p className="text-sm">
            AI Verified <br /> Fitness
          </p>

          <p className="text-sm">
            No Proof <br /> No Progress
          </p>

          <p className="text-sm">
            Consistency <br /> That Counts
          </p>

        </div>
      </div>
    </div>
  );
};

export default BrandingSection;