import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <nav className="fixed top-6 left-0 right-0 z-50 px-6 flex justify-center pointer-events-none">
        <div className="pointer-events-auto bg-concrete/80 backdrop-blur-md border border-white/10 px-6 py-4 rounded-none flex items-center justify-between gap-12 min-w-[300px] md:min-w-[600px] shadow-[8px_8px_0px_#ccff00]">
          
          <a href="#" className="font-display font-black text-2xl tracking-tighter uppercase text-paper hover:text-acid transition-colors">
            We'll Figureout<span className="text-acid">.</span>
          </a>

          <div className="hidden md:flex items-center gap-8">
            {['Expertise', 'Work', 'Protocol', 'Contact'].map((item) => (
              <a 
                key={item}
                href={`#${item.toLowerCase()}`}
                className="font-mono text-xs uppercase tracking-widest hover:text-acid transition-colors"
              >
                {item}
              </a>
            ))}
          </div>

          <button 
            onClick={() => setIsMenuOpen(true)}
            className="md:hidden text-paper hover:text-acid"
          >
            <Menu size={24} />
          </button>

           <button className="hidden md:flex items-center gap-2 bg-paper text-void px-4 py-2 font-bold uppercase text-xs hover:bg-acid transition-colors">
             Book <ArrowUpRight size={16} />
           </button>
        </div>
      </nav>

      {/* Fullscreen Brutalist Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ y: "-100%" }}
            animate={{ y: "0%" }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.5, ease: "circInOut" }}
            className="fixed inset-0 z-[60] bg-acid flex flex-col p-8 md:p-12 overflow-hidden"
          >
             <div className="flex justify-between items-center mb-12 border-b-4 border-void pb-6">
                <span className="font-display font-black text-4xl text-void uppercase">Navigation Protocol</span>
                <button onClick={() => setIsMenuOpen(false)} className="bg-void text-acid p-2 hover:rotate-90 transition-transform">
                   <X size={32} />
                </button>
             </div>

             <div className="flex flex-col gap-4">
               {['Expertise', 'Work', 'Protocol', 'Contact'].map((item, i) => (
                 <motion.a
                   key={item}
                   initial={{ x: -100, opacity: 0 }}
                   animate={{ x: 0, opacity: 1 }}
                   transition={{ delay: 0.2 + (i * 0.1) }}
                   href={`#${item.toLowerCase()}`}
                   onClick={() => setIsMenuOpen(false)}
                   className="font-display font-black text-6xl md:text-9xl text-void uppercase hover:text-white hover:translate-x-8 transition-all duration-300 leading-[0.85]"
                 >
                   {item}
                 </motion.a>
               ))}
             </div>

             <div className="mt-auto flex justify-between items-end border-t-4 border-void pt-6">
                <span className="font-mono text-void text-lg font-bold">EST // 2024</span>
                <span className="font-mono text-void text-lg font-bold">WE'LL FIGUREOUT</span>
             </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};