import { motion } from "framer-motion";

const FounderSection = () => {
  return (
    <section className="w-full bg-black py-16 md:py-20 px-4 md:px-12 relative overflow-hidden">
      <div className="max-w-6xl mx-auto z-10 relative">
        <div className="flex flex-col md:flex-row items-center gap-12 md:gap-16">
          
          {/* Image Container - Reduced Scale */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full md:w-[40%] relative group"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-neutral-900 border border-white/5 shadow-2xl">
                {/* Placeholder for the founder image */}

                
                <img 
                    src="/prabhu.PNG" 
                    alt="AURA Founder" 
                    className="w-full h-full object-cover opacity-0 transition-opacity duration-1000 group-hover:scale-105 transition-transform duration-700" 
                    onLoad={(e) => (e.currentTarget.style.opacity = "1")}
                />

                <div className="absolute bottom-0 left-0 p-4 md:p-6 border-t border-r border-white/10 bg-black/60 backdrop-blur-md z-20">
                    <p className="font-league font-bold text-white text-lg md:text-2xl uppercase tracking-tighter">
                       PRABHU<span className="text-neutral-500">.</span>
                    </p>
                    <p className="font-mono text-[10px] text-neutral-400 uppercase tracking-widest mt-1">
                        FOUNDER & STRATEGIST
                    </p>
                </div>

                {/* Scanline Effect on Hover */}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/5 to-transparent h-1/2 w-full -translate-y-full group-hover:animate-[scan_2s_linear_infinite] pointer-events-none" />
                
                <div className="absolute top-4 left-4 w-4 h-4 border-t border-l border-white/20" />
                <div className="absolute bottom-4 right-4 w-4 h-4 border-b border-r border-white/20" />
            </div>
          </motion.div>

          {/* Description Content - Refined Scale */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full md:w-[60%] space-y-6 md:space-y-8"
          >
            <div className="space-y-2">
                <span className="font-mono text-[10px] text-white/20 uppercase tracking-[0.5em]">DIRECTORATE.STRATEGY</span>
                <h2 className="text-white font-league font-bold text-4xl md:text-6xl tracking-tighter leading-[0.9] uppercase">
                   GROWTH <br />
                   <span className="text-neutral-700">ARCHITECT.</span>
                </h2>
            </div>

            <div className="space-y-4">
                <p className="text-neutral-400 font-barlow text-lg md:text-xl leading-relaxed uppercase tracking-widest font-light">
                   Aura was built to decode the algorithms of attention. We believe that true marketing is the bridge between silent potential and digital authority.
                </p>
                <p className="text-neutral-500 font-barlow text-sm md:text-base leading-relaxed uppercase tracking-widest">
                   As the founder, my mission is to deploy high-velocity campaigns that do more than just reach audiences—they dominate them. We don't just chase trends; we engineer the momentum that scales brands to market leadership.
                </p>
            </div>

            <div className="pt-8 border-t border-white/5 flex items-center gap-6">
                <div className="flex gap-2">
                    <div className="w-1 h-1 bg-white animate-pulse" />
                    <div className="w-1 h-1 bg-white/40" />
                    <div className="w-1 h-1 bg-white/20" />
                </div>
                <span className="font-mono text-[10px] text-white/40 uppercase tracking-[0.4em]">DEPLOYING VISUAL AUTHORITY SINCE 2023</span>
            </div>
          </motion.div>

        </div>
      </div>

      {/* Background Ambience */}
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-white/[0.01] rounded-full blur-[120px] pointer-events-none translate-y-1/2 -translate-x-1/2" />
    </section>
  );
};

export default FounderSection;
