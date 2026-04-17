"use client";

export default function PHILOSOPHYAboutPage() {
    return (
        <div className="bg-white dark:bg-[#070707] selection:bg-[#C2F84F]">
            {/* 4. PHILOSOPHY & APPROACH */}
            <section className="py-32 px-6 max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
                    <div className="lg:col-span-6">
                        <h2 className="text-5xl md:text-7xl font-medium tracking-tighter text-[#1F3A4B] dark:text-white leading-[0.9]">
                            Why Mistercom <br /> exists.
                        </h2>
                    </div>
                    <div className="lg:col-span-6 space-y-12">
                        <div className="space-y-4">
                            <h3 className="text-2xl font-bold text-[#615CF6]">Most agencies build features. We build systems.</h3>
                            <p className="text-neutral-500 leading-relaxed text-lg">
                                Architecture decisions made in the first month determine the rewrite costs in the twelfth month. We optimize for the latter.
                            </p>
                        </div>
                        <div className="space-y-4">
                            <h3 className="text-2xl font-bold text-[#1F3A4B] dark:text-white">Performance is a strategy.</h3>
                            <p className="text-neutral-500 leading-relaxed text-lg">
                                Engineering isn't an isolated cost center. It is the primary vehicle for your business direction and market speed.
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}