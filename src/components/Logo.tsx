"use client";

export default function Logo({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 50"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Aeron logo"
    >
      <defs>
        <linearGradient id="logoGlow" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff" stopOpacity="1" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0.85" />
        </linearGradient>
      </defs>

      <path
        d="M 8 42 L 20 6 L 32 42"
        stroke="url(#logoGlow)"
        strokeWidth="8"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />

      <text
        x="40"
        y="36"
        fontFamily="Manrope, sans-serif"
        fontSize="34"
        fontWeight="700"
        fill="white"
        letterSpacing="0.5"
      >
        eron
      </text>

      <g transform="translate(174, 6) rotate(15)">
        <path
          d="M 0,-10 C 0,-4 4,0 10,0 C 4,0 0,4 0,10 C 0,4 -4,0 -10,0 C -4,0 0,-4 0,-10 Z"
          fill="white"
        />
      </g>

      <g transform="translate(181, 18) rotate(-10) scale(0.3)">
        <path
          d="M 0,-10 C 0,-4 4,0 10,0 C 4,0 0,4 0,10 C 0,4 -4,0 -10,0 C -4,0 0,-4 0,-10 Z"
          fill="white"
          opacity="0.7"
        />
      </g>
    </svg>
  );
}
