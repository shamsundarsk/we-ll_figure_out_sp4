import React from 'react';

export const WhyChooseUs: React.FC = () => {
  return (
    <section className="bg-acid py-0 border-y-4 border-void overflow-hidden relative z-20">
        {/* Marquee 1 */}
        <div className="bg-void py-6 transform -rotate-1 scale-105 border-y border-white/20">
            <div className="flex whitespace-nowrap animate-marquee">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                    <div key={i} className="flex items-center gap-12 mx-8">
                        <span className="text-white font-display font-black text-6xl md:text-8xl uppercase tracking-tighter italic">
                            Strictly Academic
                        </span>
                        <div className="w-12 h-12 border-4 border-acid"></div>
                    </div>
                ))}
            </div>
        </div>
        
        {/* Marquee 2 */}
        <div className="bg-acid py-6 transform rotate-2 scale-105 border-y-4 border-void mt-[-1rem]">
             <div className="flex whitespace-nowrap animate-marquee-reverse">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                    <div key={i} className="flex items-center gap-12 mx-8">
                        <span className="text-void font-display font-black text-6xl md:text-8xl uppercase tracking-tighter">
                            Elite Execution
                        </span>
                        <div className="w-12 h-12 bg-void rotate-45"></div>
                    </div>
                ))}
            </div>
        </div>
    </section>
  );
};