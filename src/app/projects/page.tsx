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
                className="w-full h-full object-contain bg-black"
                controls
                playsInline
                controlsList="nodownload"
              >
                <source src={video} type="video/mp4" />
              </video>
            </motion.div>
          ))}
        </div>
      </section>

      <Footer />

    </main>
  );
}
