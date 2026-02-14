import { motion } from "framer-motion";
import { cardData } from "../utils/config";

const WhyAura = ({
  whySecRef,
  projectsRef,
}: {
  whySecRef: React.RefObject<HTMLInputElement>;
  projectsRef: React.RefObject<HTMLInputElement>;
}) => {
  return (
    <section
      id="whySection"
      ref={whySecRef}
      className="w-full bg-black py-24 md:py-32 px-4 md:px-12 relative overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto z-10 relative">
        
        {/* Strict Minimal Header */}
        <div className="flex flex-col items-center text-center mb-24 w-full">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-white font-league font-bold text-5xl md:text-8xl tracking-tighter leading-[0.8]"
          >
            THE AURA <span className="text-neutral-600">STANDARD.</span>
          </motion.h2>
          <p className="mt-8 text-white font-barlow text-sm md:text-xl max-w-4xl leading-relaxed uppercase tracking-widest text-center mx-auto">
             Precision engineering for digital dominance. Six pillars of our operating system.
          </p>
        </div>

        {/* The Grid - Sharp, Industrial, High Contrast */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[1px] bg-neutral-900 border border-neutral-900">
          {cardData.map((card, index) => (
            <BlueprintCard key={index} index={index} {...card} />
          ))}
        </div>

      </div>
    </section>
  );
};

const BlueprintCard = ({ title, paragraph, index }: any) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="group relative h-[400px] bg-black p-8 flex flex-col justify-between hover:bg-neutral-950 transition-colors duration-500"
    >
        {/* Top: Interaction Zone */}
        <div className="w-full h-[180px] border border-white/10 rounded-lg flex items-center justify-center relative overflow-hidden bg-[radial-gradient(#ffffff1a_1px,transparent_1px)] [background-size:16px_16px]">
            {/* Minimalist White Kinetic UI */}
            <div className="relative z-10 text-white">
                {index === 0 && <KineticPulse />}
                {index === 1 && <KineticChart />}
                {index === 2 && <KineticOrbit />}
                {index === 3 && <KineticTarget />}
                {index === 4 && <KineticCube />}
                {index === 5 && <KineticNodes />}
            </div>

            {/* Hover Highlight */}
            <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            
            {/* Corner Markers */}
            <div className="absolute top-2 left-2 w-2 h-2 border-t border-l border-white/30" />
            <div className="absolute top-2 right-2 w-2 h-2 border-t border-r border-white/30" />
            <div className="absolute bottom-2 left-2 w-2 h-2 border-b border-l border-white/30" />
            <div className="absolute bottom-2 right-2 w-2 h-2 border-b border-r border-white/30" />
        </div>

        {/* Bottom: Typography */}
        <div className="flex flex-col gap-4 mt-8">
            <div className="flex items-center gap-3">
                <span className="font-mono text-xs text-white/40 border border-white/10 px-2 py-1 rounded">
                    SYS.0{index + 1}
                </span>
                <div className="h-px w-10 bg-white/20" />
            </div>

            <h3 className="text-white font-league text-3xl font-bold tracking-tight uppercase group-hover:text-white transition-colors">
                {title}
            </h3>
            
            <p className="text-neutral-500 font-barlow text-sm leading-relaxed max-w-[90%] group-hover:text-neutral-400 transition-colors">
                {paragraph}
            </p>
        </div>
    </motion.div>
  );
};

// --- KINETIC ANIMATIONS : Strict White on Black ---

const KineticPulse = () => (
    <div className="relative flex items-center justify-center">
        <motion.div 
            className="w-16 h-16 border border-white rounded-full"
            animate={{ scale: [1, 1.5], opacity: [1, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
        />
        <motion.div 
            className="w-16 h-16 border border-white rounded-full absolute"
            animate={{ scale: [1, 1.5], opacity: [1, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeOut", delay: 0.5 }}
        />
        <div className="w-2 h-2 bg-white rounded-full z-10" />
    </div>
)

const KineticChart = () => (
    <div className="flex items-end gap-2 h-16 w-32 border-b border-l border-white/20 p-2">
         {[60, 40, 80, 50, 90].map((h, i) => (
             <motion.div 
                 key={i}
                 className="flex-1 bg-white hover:bg-neutral-300"
                 initial={{ height: 0 }}
                 animate={{ height: `${h}%` }}
                 transition={{ duration: 1.5, repeat: Infinity, repeatType: "reverse", delay: i * 0.1, ease: "easeInOut" }}
             />
         ))}
    </div>
)

const KineticOrbit = () => (
    <div className="relative w-32 h-32 flex items-center justify-center">
        <motion.div 
            className="absolute w-24 h-24 border border-white/20 rounded-full"
            animate={{ rotate: 360 }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        >
            <div className="w-3 h-3 bg-white rounded-full absolute top-0 left-1/2 -translate-x-1/2" />
        </motion.div>
        <div className="w-8 h-8 bg-white/10 border border-white rounded-full" />
    </div>
)

const KineticTarget = () => (
    <div className="relative w-24 h-24">
        <div className="absolute inset-0 border border-white/20" />
        <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-[1px] h-full bg-white/20" />
            <div className="h-[1px] w-full bg-white/20 absolute" />
        </div>
        <motion.div 
            className="absolute w-3 h-3 border border-white"
            animate={{ x: [-30, 30, -30], y: [-20, 20, -20] }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
        />
    </div>
)

const KineticCube = () => (
    <div className="relative w-24 h-24 flex items-center justify-center perspective-500">
        <motion.div 
            className="w-12 h-12 border border-white"
            animate={{ rotateX: 180, rotateY: 180 }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />
    </div>
)

const KineticNodes = () => (
    <div className="flex gap-1 items-center">
        <div className="w-3 h-3 bg-white rounded-full" />
        <motion.div 
            className="h-[1px] bg-white"
            animate={{ width: [10, 40, 10] }}
            transition={{ duration: 2, repeat: Infinity }}
        />
        <div className="w-3 h-3 border border-white rounded-full" />
        <motion.div 
            className="h-[1px] bg-white"
            animate={{ width: [40, 10, 40] }}
            transition={{ duration: 2, repeat: Infinity }}
        />
        <div className="w-3 h-3 bg-white rounded-full" />
    </div>
)

export default WhyAura;
