import React from "react";

const DigitalGrowthBG = (props: React.SVGProps<SVGSVGElement>) => {
  return (
    <svg
      viewBox="0 0 1440 800"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid slice"
      {...props}
    >
      <defs>
        <linearGradient id="growth-gradient" x1="0" y1="800" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#262626" stopOpacity="0.8" />
          <stop offset="50%" stopColor="#404040" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#1A1A1A" stopOpacity="0.0" />
        </linearGradient>
        <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="15" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>

      {/* Abstract Background Grid/Mesh for "Digital" feel */}
      <path
        d="M0 800 L1440 600 V800 H0 Z"
        fill="url(#growth-gradient)"
        opacity="0.4"
      />
       <path
        d="M0 800 C 400 750, 600 500, 1440 300 V 800 H 0 Z"
        fill="url(#growth-gradient)"
        opacity="0.3"
      />
      
      {/* Dynamic Rising Lines representing Growth */}
      <g filter="url(#glow)">
        {/* Line 1 - Subtle base */}
        <path
          d="M-100 700 C 200 680, 500 550, 900 400 C 1200 280, 1350 200, 1540 100"
          stroke="white"
          strokeOpacity="0.05"
          strokeWidth="2"
          fill="none"
        />
        {/* Line 2 - Main flow */}
        <path
          d="M-100 750 C 300 720, 600 600, 1000 350 C 1300 180, 1400 100, 1540 50"
          stroke="white"
          strokeOpacity="0.1"
          strokeWidth="3"
          fill="none"
        />
        {/* Line 3 - Sharp accent */}
        <path
          d="M-50 800 C 350 780, 700 650, 1100 300 C 1350 100, 1450 50, 1550 0"
          stroke="white"
          strokeOpacity="0.15"
          strokeWidth="1.5"
          fill="none"
        />
         {/* Line 4 - High accent */}
         <path
          d="M0 850 C 400 800, 800 550, 1200 200 C 1400 50, 1500 0, 1600 -50"
          stroke="white"
          strokeOpacity="0.08"
          strokeWidth="1"
          fill="none"
        />
      </g>

      {/* Subtle particle dots for "Data" feel */}
      <circle cx="200" cy="650" r="1.5" fill="white" opacity="0.2" />
      <circle cx="500" cy="550" r="2" fill="white" opacity="0.3" />
      <circle cx="850" cy="400" r="1.5" fill="white" opacity="0.2" />
      <circle cx="1100" cy="250" r="2.5" fill="white" opacity="0.4" />
      <circle cx="1300" cy="150" r="1.5" fill="white" opacity="0.2" />

    </svg>
  );
};

export default DigitalGrowthBG;
