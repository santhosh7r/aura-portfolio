import { motion } from "framer-motion";
import { Camerah, Graphh, Instagramh } from "../svg/Icons";

const FloatingIcons = () => {
  return (
    <div className="absolute inset-0 pointer-events-none overlow-hidden">
      {/* Instagram - Floating Left */}
      <motion.div
        className="absolute top-[20%] left-[8%] md:top-[25%] md:left-[15%] opacity-60 hover:opacity-100 transition-opacity"
        initial={{ y: 0 }}
        animate={{ y: [-10, 10, -10] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <Instagramh classNames="h-12 w-12 md:h-16 md:w-16 grayscale hover:grayscale-0 transition-all duration-300" />
      </motion.div>

      {/* Facebook - Floating Right/Bottom */}
      <motion.div
        className="absolute bottom-[25%] right-[8%] md:bottom-[20%] md:right-[15%] opacity-60 hover:opacity-100 transition-opacity"
        initial={{ y: 0 }}
        animate={{ y: [10, -10, 10] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      >
        <Graphh classNames="h-10 w-10 md:h-14 md:w-14 grayscale hover:grayscale-0 transition-all duration-300"/>
      </motion.div>

      {/* Youtube (Camera) - Floating Top/Right */}
      <motion.div
        className="absolute top-[18%] right-[10%] md:top-[22%] md:right-[18%] opacity-60 hover:opacity-100 transition-opacity"
        initial={{ y: 0 }}
        animate={{ y: [-8, 8, -8] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
      >
        <Camerah classNames="h-12 w-12 md:h-16 md:w-16 grayscale hover:grayscale-0 transition-all duration-300"/>
      </motion.div>
    </div>
  );
};

export default FloatingIcons;
