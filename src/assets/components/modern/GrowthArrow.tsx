import { motion } from "framer-motion";

const GrowthArrow = () => {
    return (
        <div className="flex flex-col items-center justify-center opacity-80 mix-blend-difference">
             {/* The Arrow */}
            <motion.svg 
                width="40" 
                height="120" 
                viewBox="0 0 40 120" 
                fill="none" 
                xmlns="http://www.w3.org/2000/svg"
                className="overflow-visible"
            >
                {/* Trail line */}
                <motion.path 
                    d="M20 120 L20 0" 
                    stroke="white" 
                    strokeWidth="1" 
                    strokeDasharray="4 4"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 0.5 }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                />

                {/* Arrow Head */}
                <motion.path 
                    d="M10 20 L20 0 L30 20" 
                    stroke="white" 
                    strokeWidth="2"
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 1, delay: 1, ease: "easeOut" }}
                />
                 
                 {/* Glowing Orb at tip */}
                <motion.circle 
                    cx="20" 
                    cy="0" 
                    r="2" 
                    fill="white"
                    initial={{ scale: 0 }}
                    animate={{ scale: [1, 1.5, 1] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                />
            </motion.svg>
            
            <motion.p 
                className="text-white text-xs uppercase tracking-[0.4em] mt-4 font-barlow"
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.6 }}
                transition={{ delay: 1.5 }}
            >
                Growth
            </motion.p>
        </div>
    );
};

export default GrowthArrow;
