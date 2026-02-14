import { motion } from "framer-motion";

const CompactGrowthGraph = () => {
    return (
        <div className="flex flex-col items-center justify-center w-64 h-32 md:w-[480px] md:h-[240px]">
            <svg
                width="100%"
                height="100%"
                viewBox="0 0 320 160"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="overflow-visible"
            >
                <defs>
                    <linearGradient id="compactGraphGradient" x1="0" y1="0" x2="0" y2="160" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.4" />
                        <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
                    </linearGradient>
                </defs>

                {/* Area under the curve */}
                <motion.path
                    d="M0 160 L0 120 C 60 120, 100 80, 160 60 C 220 40, 260 80, 320 20 L 320 160 Z"
                    fill="url(#compactGraphGradient)"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1.5, delay: 0.5 }}
                />

                {/* The Line */}
                <motion.path
                    d="M0 120 C 60 120, 100 80, 160 60 C 220 40, 260 80, 320 20"
                    fill="none"
                    stroke="white"
                    strokeWidth="3"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 2, ease: "easeInOut" }}
                />

                {/* End Point Dot */}
                <motion.circle
                    cx="320"
                    cy="20"
                    r="4"
                    fill="white"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 2, duration: 0.3 }}
                />
                 {/* Pulse effect on dot */}
                <motion.circle
                    cx="320"
                    cy="20"
                    r="8"
                    stroke="white"
                    strokeWidth="1"
                    strokeOpacity="0.5"
                    fill="none"
                    initial={{ scale: 1, opacity: 1 }}
                    animate={{ scale: 2, opacity: 0 }}
                    transition={{ delay: 2.3, duration: 1.5, repeat: Infinity }}
                />

            </svg>
             <motion.p 
                className="text-gray-400 text-xs font-mono mt-6 md:mt-8 uppercase tracking-widest"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 0.8 }}
            >
                Exponential Growth
            </motion.p>
        </div>
    );
};

export default CompactGrowthGraph;
