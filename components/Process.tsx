import React from 'react';
import { motion } from 'framer-motion';

const steps = [
  { title: "Audit", desc: "System Analysis" },
  { title: "Blueprint", desc: "Architecture" },
  { title: "Execute", desc: "Deployment" },
  { title: "Review", desc: "Data Feedback" }
];

export const Process: React.FC = () => {
  return (
    <section id="protocol" className="py-32 bg-concrete relative overflow-hidden border-t border-white/10">
      
      {/* Background Grid */}
      <div 
        className="absolute inset-0 opacity-5 pointer-events-none" 
        style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '40px 40px' }} 
      />

      <div className="container mx-auto px-6 relative z-10">
         <div className="mb-20">
             <h2 className="font-display font-black text-6xl text-paper uppercase">
                The <span className="text-acid">Protocol</span>
             </h2>
         </div>

         <div className="relative">
             {/* Central Circuit Line */}
             <div className="absolute left-[15px] md:left-1/2 top-0 bottom-0 w-[4px] bg-void border-l border-r border-white/20 md:-translate-x-1/2"></div>

             <div className="flex flex-col gap-24">
                {steps.map((step, i) => (
                    <div key={i} className={`flex flex-col md:flex-row items-center w-full ${i % 2 === 0 ? '' : 'md:flex-row-reverse'}`}>
                        
                        {/* Text Content */}
                        <div className={`w-full md:w-1/2 pl-16 md:px-16 ${i % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                            <div className="inline-block bg-void border border-white/10 p-8 hover:border-acid hover:shadow-[8px_8px_0px_#ccff00] transition-all duration-300 group cursor-default">
                                <span className="font-mono text-acid text-xs uppercase tracking-widest mb-2 block">Phase 0{i+1}</span>
                                <h3 className="font-display font-black text-4xl text-paper uppercase mb-2 group-hover:text-acid transition-colors">{step.title}</h3>
                                <p className="font-mono text-gray-500 uppercase text-sm">{step.desc}</p>
                            </div>
                        </div>

                        {/* Center Node */}
                        <div className="absolute left-[8px] md:left-1/2 w-5 h-5 bg-acid border-4 border-void rounded-none transform rotate-45 md:-translate-x-1/2 z-10 shadow-[0_0_20px_#ccff00]"></div>
                        
                        {/* Empty Side */}
                        <div className="w-1/2 hidden md:block"></div>
                    </div>
                ))}
             </div>
         </div>
      </div>
    </section>
  );
};