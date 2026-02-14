import { motion } from "framer-motion";
import VideoCarousel from "../components/VideoCarousel";

const OurWorks = ({ projectsRef }: { projectsRef: React.RefObject<HTMLInputElement> }) => {
  return (
    <section 
        id="ourWorks" 
        ref={projectsRef} 
        className="w-full bg-black py-24 md:py-32 px-4 md:px-12 relative overflow-hidden"
    >
        <div className="max-w-[1400px] mx-auto z-10 relative">
            
            {/* Header matching WhyAura style exactly */}
            <div className="flex flex-col items-center text-center mb-24 w-full">
                <motion.h2 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-white font-league font-bold text-5xl md:text-8xl tracking-tighter leading-[0.8]"
                >
                    SELECTED <span className="text-neutral-600">WORKS.</span>
                </motion.h2>
                <p className="mt-8 text-white font-barlow text-sm md:text-xl max-w-4xl leading-relaxed uppercase tracking-widest text-center mx-auto">
                    Visual dominance. Strategic impact. A gallery of our recent deployments.
                </p>
            </div>

            {/* Video Display Area - Revamped for 'More Videos' look */}
            <div className="w-full relative">
                
                {/* We can use the carousel but maybe double it up for 'more' feeling or just make it cleaner */}
                <div className="py-12 bg-neutral-900/10">
                    <VideoCarousel />
                </div>

                {/* View More Button */}
                <div className="flex justify-center mt-12">
                    <a 
                        href="/projects" 
                        className="group relative px-10 py-4 bg-white text-black font-league font-bold text-lg rounded-full overflow-hidden hover:scale-105 active:scale-95 transition-all shadow-xl"
                    >
                        <span className="relative z-10 uppercase tracking-[0.2em]">View Full Portfolio</span>
                    </a>
                </div>
            </div>

        </div>
    </section>
  );
};

export default OurWorks;
