import { motion } from "framer-motion";
import React from "react";
import { servicesData } from "../utils/config";

const Services = ({ servicesRef }: { servicesRef: React.RefObject<HTMLInputElement> }) => {
  return (
    <section
      ref={servicesRef}
      id="services"
      className="w-full bg-black py-24 md:py-32 px-4 md:px-12 relative overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto z-10 relative">
        
        {/* Header matching WhyAura/OurWorks style */}
        <div className="flex flex-col items-center text-center mb-20 md:mb-32 w-full">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-white font-league font-bold text-5xl md:text-8xl tracking-tighter leading-[0.8]"
          >
            OUR <span className="text-neutral-600">SERVICES.</span>
          </motion.h2>
          <p className="mt-8 text-neutral-500 font-barlow text-sm md:text-xl max-w-3xl leading-relaxed uppercase tracking-widest text-center mx-auto">
             Deploying high-velocity marketing protocols designed for market dominance.
          </p>
        </div>

        {/* Services Grid - Sharp Industrial Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[1px] bg-neutral-900">
          {servicesData.map((service, index) => (
            <ServiceBlock key={index} index={index} {...service} />
          ))}
        </div>

      </div>

      {/* Background Decorative Element */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-white/[0.02] rounded-full blur-[120px] pointer-events-none" />
    </section>
  );
};

const ServiceBlock = ({ title, paragraph, index }: any) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05, duration: 0.5 }}
      className="group relative h-[360px] bg-black p-10 flex flex-col justify-between hover:bg-neutral-950 transition-all duration-500 overflow-hidden"
    >
      {/* Background Kinetic Texture */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-700 pointer-events-none">
          <div className="absolute inset-0 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:20px_20px]" />
      </div>

      {/* Top: Header Info */}
      <div className="relative z-10">
        <div className="flex justify-between items-start">
            <span className="font-mono text-xs text-white/40 tracking-widest uppercase">
              SERVICE {index + 1}
            </span>
            <div className="w-1.5 h-1.5 rounded-full bg-white opacity-20 group-hover:opacity-100 group-hover:scale-125 transition-all duration-500" />
        </div>
        <h3 className="mt-8 text-white font-league text-3xl font-bold tracking-tight uppercase leading-none group-hover:translate-x-2 transition-transform duration-500">
          {title}
        </h3>
      </div>

      {/* Bottom: Description & Interactive Element */}
      <div className="relative z-10 flex flex-col gap-6">
        <p className="text-neutral-500 font-barlow text-sm leading-relaxed max-w-[90%] group-hover:text-neutral-400 transition-colors duration-500">
          {paragraph}
        </p>
        
        {/* Technical Corner Marker */}
        <div className="absolute -bottom-2 -right-2 w-12 h-12 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
            <div className="w-4 h-[1px] bg-white absolute bottom-0 right-0" />
            <div className="h-4 w-[1px] bg-white absolute bottom-0 right-0" />
        </div>
      </div>

      {/* Hover Edge Highlight */}
      <div className="absolute left-0 top-0 w-[2px] h-0 bg-white group-hover:h-full transition-all duration-700 ease-in-out" />
    </motion.div>
  );
};

export default Services;