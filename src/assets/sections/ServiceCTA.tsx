import { motion } from "framer-motion";

const ServiceCTA = () => {
  return (
    <section className="w-full bg-black py-20 md:py-32 px-4 md:px-12 relative overflow-hidden">
      <div className="max-w-[1400px] mx-auto z-10 relative">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12 bg-neutral-950 border border-white/5 p-8 md:p-16 rounded-2xl relative overflow-hidden">
          
          {/* Industrial Decorative Corners */}
          <div className="absolute top-0 left-0 w-8 h-8 border-t border-l border-white/10" />
          <div className="absolute bottom-0 right-0 w-8 h-8 border-b border-r border-white/10" />

          <div className="flex flex-col items-center md:items-start gap-6 max-w-2xl text-center md:text-left">
            <h2 className="text-white font-league font-bold text-4xl md:text-6xl tracking-tighter leading-none uppercase">
              Ready to <span className="text-neutral-500">Amplify?</span>
            </h2>
            <p className="text-neutral-500 font-barlow text-sm md:text-lg uppercase tracking-widest leading-relaxed">
              Initialize your growth protocol today. Our digital marketing foundries are ready to scale your brand to market dominance.
            </p>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="group relative px-12 py-5 bg-white text-black font-league font-bold text-xl uppercase tracking-[0.2em] overflow-hidden whitespace-nowrap transition-all shadow-[0_0_30px_rgba(255,255,255,0.1)] hover:shadow-[0_0_50px_rgba(255,255,255,0.2)]"
          >
            <span className="relative z-10 group-hover:text-white transition-colors duration-300">Amplify Today</span>
            <div className="absolute inset-0 bg-black translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
          </motion.button>
        </div>
      </div>

      {/* Background Atmosphere */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-white/[0.03] rounded-full blur-[100px] pointer-events-none" />
    </section>
  );
};

export default ServiceCTA;
