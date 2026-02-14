"use client";

import { motion } from "framer-motion";
import Footer from "../../assets/sections/Footer";
import NavBar from "../../assets/ui/NavBar";
import { allVideos } from "../../assets/utils/resources";

export default function PortfolioPage() {
  return (
    <main className="min-h-screen bg-black text-white selection:bg-white/20">
      
      {/* Dynamic Background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-white/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-white/5 blur-[120px] rounded-full" />
      </div>

      <NavBar />

      {/* Hero Section */}
      <section className="pt-40 pb-20 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 px-4 py-1.5 rounded-full border border-white/10 bg-neutral-900/50 text-neutral-400 font-barlow text-xs uppercase tracking-[0.3em]"
          >
            Digital Gallery
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-6xl md:text-8xl font-league font-bold tracking-tighter leading-none"
          >
            THE <span className="text-neutral-600">PROJECTS.</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-8 text-neutral-500 font-barlow text-lg md:text-xl max-w-2xl leading-relaxed"
          >
            Explore our curated collection of digital deployments, meticulously engineered to dominate the digital landscape.
          </motion.p>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="pb-32 px-4 md:px-12 max-w-[1600px] mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {allVideos.map((video, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (index % 3) * 0.1 }}
              className="group relative aspect-[9/16] bg-neutral-900 rounded-3xl overflow-hidden border border-white/10 hover:border-white/30 transition-all duration-700"
            >
              <video
                className="w-full h-full object-cover grayscale md:grayscale-[50%] group-hover:grayscale-0 transition-all duration-700 ease-out"
                muted
                loop
                autoPlay
                playsInline
              >
                <source src={video} type="video/mp4" />
              </video>
              
              {/* Info Overlay */}
              <div className="absolute inset-x-0 bottom-0 p-8 flex flex-col justify-end bg-gradient-to-t from-black via-black/40 to-transparent translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  <span className="font-mono text-xs text-white/40 mb-2 tracking-widest">PROJECT.0{index + 1}</span>
                  <h3 className="text-2xl font-league font-bold text-white tracking-tight">Digital Presence</h3>
                  <div className="flex gap-2 mt-4 text-[10px] font-mono uppercase tracking-[0.2em] text-neutral-400">
                    <span className="px-2 py-1 border border-white/10 rounded">Marketing</span>
                    <span className="px-2 py-1 border border-white/10 rounded">Strategy</span>
                  </div>
              </div>

              {/* View Icon */}
              <div className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 flex items-center justify-center opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 transition-all duration-500">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                    <polyline points="15 3 21 3 21 9" />
                    <line x1="10" y1="14" x2="21" y2="3" />
                  </svg>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <Footer />

    </main>
  );
}
