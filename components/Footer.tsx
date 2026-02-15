import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-void pt-40 pb-12 relative overflow-hidden border-t-4 border-acid">
        
        {/* Massive Text */}
        <div className="w-full overflow-hidden leading-none">
            <h1 className="font-display font-black text-[22vw] text-paper tracking-tighter uppercase text-center hover:text-acid transition-colors duration-500 select-none cursor-crosshair">
                We'll Figureout
            </h1>
        </div>

        <div className="container mx-auto px-6 mt-12 flex flex-col md:flex-row justify-between items-end gap-8 font-mono text-sm uppercase">
            <div className="flex flex-col gap-2">
                <span className="text-acid font-bold">// Contact Link</span>
                <a href="mailto:hello@wellfigureout.edu" className="text-paper hover:text-white border-b border-white/20 pb-1">hello@wellfigureout.edu</a>
            </div>

            <div className="text-gray-500">
                © 2024 / Elite Academic Management / SF_CA
            </div>

            <div className="flex gap-8">
                {['Twitter', 'Instagram', 'LinkedIn'].map(social => (
                    <a key={social} href="#" className="text-paper hover:text-acid transition-colors font-bold">
                        {social}
                    </a>
                ))}
            </div>
        </div>
    </footer>
  );
};