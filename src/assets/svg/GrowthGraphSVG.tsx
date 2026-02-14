import * as React from "react";

const GrowthGraphSVG: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    {...props}
    viewBox="0 0 1280 400"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <defs>
      <linearGradient id="growthGradient" x1="640" y1="0" x2="640" y2="400" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.15" />
        <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
      </linearGradient>
    </defs>
    
    {/* Grid lines for context (optional, subtle) */}
    <path d="M0 300 H1280" stroke="#333" strokeWidth="1" strokeDasharray="5 5" />
    <path d="M0 200 H1280" stroke="#333" strokeWidth="1" strokeDasharray="5 5" />
    <path d="M0 100 H1280" stroke="#333" strokeWidth="1" strokeDasharray="5 5" />

    {/* The Growth Curve */}
    <path
      d="M0 350 C 200 350, 300 280, 450 250 C 600 220, 700 280, 850 180 C 1000 80, 1100 120, 1280 20"
      fill="url(#growthGradient)"
    />
    <path
      d="M0 350 C 200 350, 300 280, 450 250 C 600 220, 700 280, 850 180 C 1000 80, 1100 120, 1280 20"
      stroke="#FFFFFF"
      strokeWidth="3"
      strokeLinecap="round"
      fill="none"
    />

    {/* Data Points */}
    <circle cx="450" cy="250" r="4" fill="#0F0F0F" stroke="#FFFFFF" strokeWidth="2" />
    <circle cx="850" cy="180" r="4" fill="#0F0F0F" stroke="#FFFFFF" strokeWidth="2" />
    <circle cx="1280" cy="20" r="6" fill="#FFFFFF" />

  </svg>
);

export default GrowthGraphSVG;
