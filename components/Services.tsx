import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const services = [
  {
    num: "01",
    title: "Symposiums",
    desc: "Large-scale gatherings. No boring lectures. Only fire.",
    tags: ["Logistics", "Keynote", "Flow"]
  },
  {
    num: "02",
    title: "Hackathons",
    desc: "48 hours of pure code. Red Bull not included.",
    tags: ["Infra", "Support", "Judge"]
  },
  {
    num: "03",
    title: "Tournaments",
    desc: "Structured intellectual combat. Winner takes all.",
    tags: ["Debate", "Science", "Math"]
  },
  {
    num: "04",
    title: "Exhibitions",
    desc: "Showcase the future. Make it look expensive.",
    tags: ["Booths", "Interaction", "Tech"]
  }
];

export const Services: React.FC = () => {
  return (
    <section id="expertise" className="bg-void py-32 px-4 md:px-12 relative">
      <div className="flex flex-col md:flex-row justify-between items-end mb-20 border-b border-white/10 pb-8">
         <h2 className="font-display font-black text-6xl md:text-8xl uppercase text-paper leading-none">
            Domain <br/> <span className="text-transparent stroke-white" style={{ WebkitTextStroke: '2px #CCFF00', color: 'transparent' }}>Expertise</span>
         </h2>
         <div className="font-mono text-acid text-sm uppercase tracking-widest mt-8 md:mt-0">
            // Full Spectrum Service
         </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {services.map((s, i) => (
            <div key={i} className="group relative bg-concrete border border-white/5 hover:border-acid hover:bg-acid transition-all duration-300 min-h-[400px] flex flex-col justify-between p-8 md:p-12 overflow-hidden">
                
                {/* Background Number */}
                <div className="absolute top-0 right-0 font-display font-black text-[10rem] leading-none text-void opacity-20 group-hover:opacity-10 transition-opacity">
                    {s.num}
                </div>

                <div className="relative z-10 flex justify-between items-start">
                    <span className="font-mono text-xs border border-white/20 px-2 py-1 rounded text-gray-400 group-hover:text-void group-hover:border-void uppercase">
                        Service_Type_{s.num}
                    </span>
                    <ArrowUpRight className="text-white group-hover:text-void w-12 h-12 group-hover:rotate-45 transition-transform duration-300" />
                </div>

                <div className="relative z-10">
                    <h3 className="font-display font-black text-5xl uppercase text-paper mb-6 group-hover:text-void transition-colors">
                        {s.title}
                    </h3>
                    <p className="font-mono text-gray-400 text-sm mb-8 max-w-xs group-hover:text-void/80 border-l border-white/20 pl-4 group-hover:border-void">
                        {s.desc}
                    </p>
                    <div className="flex gap-2">
                        {s.tags.map(t => (
                            <span key={t} className="text-[10px] font-mono uppercase bg-void text-paper px-2 py-1 group-hover:bg-void/10 group-hover:text-void transition-colors">
                                {t}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        ))}
      </div>
    </section>
  );
};