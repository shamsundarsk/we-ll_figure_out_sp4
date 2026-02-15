import React, { useRef } from 'react';
import { motion, useTransform, useScroll } from 'framer-motion';

const projects = [
  {
    title: "MIT Open",
    category: "Robotics",
    img: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=2070&auto=format&fit=crop"
  },
  {
    title: "Bio Summit",
    category: "Symposium",
    img: "https://images.unsplash.com/photo-1576091160550-2187d80a02ff?q=80&w=2070&auto=format&fit=crop"
  },
  {
    title: "Tech Week",
    category: "Hackathon",
    img: "https://images.unsplash.com/photo-1504384308090-c54be3855833?q=80&w=1974&auto=format&fit=crop"
  },
  {
    title: "Debate",
    category: "Global",
    img: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=2070&auto=format&fit=crop"
  },
];

export const Portfolio: React.FC = () => {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: targetRef });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-60%"]);
  
  // Velocity skew effect
  const skew = useTransform(scrollYProgress, [0, 1], [0, -20]);

  return (
    <section ref={targetRef} id="work" className="relative h-[300vh] bg-void">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden bg-void">
        
        <div className="absolute top-8 left-8 z-20 mix-blend-difference text-paper pointer-events-none">
             <h2 className="font-display font-black text-4xl uppercase">Selected Works</h2>
             <p className="font-mono text-xs mt-2 text-acid">// ARCHIVE_2024</p>
        </div>

        <motion.div 
            style={{ x }} 
            className="flex gap-24 px-12 md:px-32 items-center"
        >
          {projects.map((project, i) => (
            <motion.div 
                key={i} 
                style={{ skewX: skew }}
                className="relative h-[70vh] w-[80vw] md:w-[50vw] flex-shrink-0 group bg-concrete border border-white/10 hover:border-acid transition-colors duration-500"
            >
               <div className="absolute inset-0 overflow-hidden">
                 <img 
                    src={project.img} 
                    alt={project.title} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-110 group-hover:scale-100"
                 />
                 {/* Acid Overlay */}
                 <div className="absolute inset-0 bg-acid/20 mix-blend-multiply opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
               </div>

               <div className="absolute -bottom-8 -left-8 bg-void border border-acid p-6 min-w-[300px] shadow-[8px_8px_0px_#ccff00] group-hover:translate-x-4 group-hover:-translate-y-4 transition-transform duration-300 z-20">
                  <span className="font-mono text-acid text-xs uppercase tracking-widest mb-2 block">// {project.category}</span>
                  <h3 className="font-display font-black text-4xl text-paper uppercase">{project.title}</h3>
               </div>
               
               {/* Decorative Crosshairs */}
               <div className="absolute top-4 right-4 w-4 h-4 border-t border-r border-acid"></div>
               <div className="absolute bottom-4 left-4 w-4 h-4 border-b border-l border-acid"></div>
            </motion.div>
          ))}
        </motion.div>
        
        {/* Progress Bar */}
        <div className="absolute bottom-0 left-0 w-full h-2 bg-white/10">
            <motion.div style={{ scaleX: scrollYProgress }} className="h-full bg-acid origin-left" />
        </div>
      </div>
    </section>
  );
};