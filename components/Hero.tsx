import React from 'react';
import { motion } from 'framer-motion';

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen w-full flex flex-col justify-center items-center overflow-hidden bg-void pt-32 pb-20">
      
      {/* Background Kinetic Elements */}
      <div className="absolute inset-0 pointer-events-none">
         {/* Rotating Star */}
         <div className="absolute top-[-10%] right-[-10%] w-[50vw] h-[50vw] opacity-10 animate-spin-slow">
            <svg viewBox="0 0 100 100" className="w-full h-full fill-current text-acid">
               <polygon points="50,0 63,38 100,50 63,62 50,100 37,62 0,50 37,38" />
            </svg>
         </div>
         {/* Vertical Lines */}
         <div className="absolute left-[10%] top-0 bottom-0 w-[1px] bg-white/5"></div>
         <div className="absolute right-[10%] top-0 bottom-0 w-[1px] bg-white/5"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10 flex flex-col items-center">
        
        <motion.div 
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="mb-8 border border-acid px-4 py-1 rounded-full bg-acid/10 backdrop-blur-sm"
        >
            <span className="font-mono text-acid text-xs md:text-sm tracking-[0.2em] uppercase font-bold">
                /// System Online
            </span>
        </motion.div>

        <div className="relative">
            {/* Main Headline with Glitch Effect Layers */}
            <motion.h1 
                initial={{ y: 100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, ease: "circOut" }}
                className="font-display font-black text-[12vw] leading-[0.8] text-center uppercase tracking-tighter text-paper mix-blend-difference relative z-20"
            >
                Intellectual <br/>
                <span className="text-acid">Combat</span>
            </motion.h1>

            {/* Echo Layer */}
            <h1 className="absolute top-2 left-2 font-display font-black text-[12vw] leading-[0.8] text-center uppercase tracking-tighter text-transparent stroke-white stroke-2 opacity-30 select-none z-10" style={{ WebkitTextStroke: '1px #CCFF00' }}>
                Intellectual <br/>
                Combat
            </h1>
        </div>

        <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-12 text-center max-w-xl font-mono text-sm md:text-base text-gray-400 uppercase leading-relaxed tracking-wide border-l-2 border-acid pl-6"
        >
            We engineer high-stakes symposiums and hackathons. 
            <br/>
            Strictly Academic. <span className="text-acid font-bold">Pure Adrenaline.</span>
        </motion.p>

        <motion.div 
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-16 flex flex-col md:flex-row gap-6"
        >
            <button className="px-12 py-6 bg-acid text-void font-display font-black text-xl uppercase tracking-wider hover:bg-white hover:scale-105 transition-all shadow-[6px_6px_0px_#fff]">
                Initiate Project
            </button>
        </motion.div>

      </div>

      {/* Bottom Marquee Strip */}
      <div className="absolute bottom-12 w-full bg-concrete border-y border-white/10 py-3 rotate-1 scale-105 overflow-hidden">
         <div className="flex animate-marquee whitespace-nowrap gap-8">
            {[...Array(10)].map((_, i) => (
                <span key={i} className="font-mono text-xs text-acid font-bold uppercase tracking-[0.3em]">
                    // Elite Execution // Global Reach // Precision 
                </span>
            ))}
         </div>
      </div>
    </section>
  );
};