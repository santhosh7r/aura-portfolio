import { motion } from "framer-motion";

const MinimalGrowthGraph = () => {
    // Elegant, smooth curve representing sustainable digital growth
    // Starting low/middle left, curving up, ending high right
    return (
        <svg
            className="w-full h-full absolute inset-0 pointer-events-none"
            viewBox="0 0 1440 600"
            preserveAspectRatio="none"
            xmlns="http://www.w3.org/2000/svg"
        >
            <defs>
                 <linearGradient id="line-gradient" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#888888" stopOpacity="0.2" />
                    <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#888888" stopOpacity="0.2" />
                </linearGradient>
                <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="8" result="blur" />
                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
            </defs>
            
            {/* Base Line - subtle */}
            <motion.path 
                d="M-100 500 C 400 500, 600 400, 1540 100"
                fill="none"
                stroke="white"
                strokeOpacity="0.05"
                strokeWidth="1"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 2, ease: "easeInOut" }}
            />

             {/* Main Growth Curve - Elegant Ascend */}
            <motion.path
                d="M-50 550 C 300 530, 700 400, 1490 50"
                fill="none"
                stroke="url(#line-gradient)"
                strokeWidth="2"
                filter="url(#glow)"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 2.5, ease: "easeInOut", delay: 0.2 }}
            />
            
            {/* Secondary Accent Curve - representing acceleration */}
             <motion.path
                d="M0 600 C 450 580, 850 350, 1600 -50"
                fill="none"
                stroke="white"
                strokeOpacity="0.1"
                strokeWidth="1"
                 initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 3, ease: "easeInOut", delay: 0.5 }}
            />

        </svg>
    );
}

export default MinimalGrowthGraph;
