import React from 'react';

interface LogoProps {
  theme: 'dark' | 'light';
  className?: string;
}

export default function Logo({ theme, className = '' }: LogoProps) {
  // Coordinates for the neural-network apple constellation
  const points = [
    { x: 100, y: 100, id: 'top-center', size: 4, glow: true },
    { x: 130, y: 110, id: 'r-shoulder', size: 4 },
    { x: 150, y: 140, id: 'r-upper-side', size: 4.5, glow: true },
    { x: 145, y: 180, id: 'r-lower-side', size: 4 },
    { x: 120, y: 210, id: 'r-bottom', size: 4 },
    { x: 100, y: 220, id: 'bottom-center', size: 4.5, glow: true },
    { x: 80, y: 210, id: 'l-bottom', size: 4 },
    { x: 55, y: 180, id: 'l-lower-side', size: 4 },
    { x: 50, y: 140, id: 'l-upper-side', size: 4.5, glow: true },
    { x: 70, y: 110, id: 'l-shoulder', size: 4 },
    // Interior nodes
    { x: 100, y: 155, id: 'int-center', size: 6, glow: true, primary: true },
    { x: 75, y: 150, id: 'int-l', size: 4 },
    { x: 125, y: 150, id: 'int-r', size: 4 },
    { x: 85, y: 185, id: 'int-bl', size: 4 },
    { x: 115, y: 185, id: 'int-br', size: 4 }
  ];

  const connections = [
    // Outer perimeter
    ['top-center', 'r-shoulder'],
    ['r-shoulder', 'r-upper-side'],
    ['r-upper-side', 'r-lower-side'],
    ['r-lower-side', 'r-bottom'],
    ['r-bottom', 'bottom-center'],
    ['bottom-center', 'l-bottom'],
    ['l-bottom', 'l-lower-side'],
    ['l-lower-side', 'l-upper-side'],
    ['l-upper-side', 'l-shoulder'],
    ['l-shoulder', 'top-center'],
    // Interior connections
    ['top-center', 'int-center'],
    ['l-shoulder', 'int-l'],
    ['r-shoulder', 'int-r'],
    ['l-upper-side', 'int-l'],
    ['r-upper-side', 'int-r'],
    ['int-l', 'int-center'],
    ['int-r', 'int-center'],
    ['l-lower-side', 'int-bl'],
    ['r-lower-side', 'int-br'],
    ['int-bl', 'int-center'],
    ['int-br', 'int-center'],
    ['l-bottom', 'int-bl'],
    ['r-bottom', 'int-br'],
    ['bottom-center', 'int-bl'],
    ['bottom-center', 'int-br'],
    ['int-bl', 'int-br'],
    ['int-l', 'int-bl'],
    ['int-r', 'int-br']
  ];

  // Helper to find coords by ID
  const getPoint = (id: string) => points.find(p => p.id === id);

  const textPrimaryColor = theme === 'light' ? 'text-zinc-900' : 'text-white';

  return (
    <div className={`flex items-center gap-2 select-none ${className}`}>
      {/* SVG Network Apple Icon */}
      <svg 
        viewBox="0 0 200 240" 
        height="40"
        width="33.3"
        className="h-10 w-[33.3px] flex-shrink-0 filter drop-shadow-[0_2px_8px_rgba(59,130,246,0.25)]"
      >
        <defs>
          {/* Stem gradient */}
          <linearGradient id="stemGrad" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#60a5fa" />
          </linearGradient>

          {/* Node glow filters */}
          <filter id="nodeGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Stem curve */}
        <path 
          d="M 100 100 C 100 80, 115 65, 110 50" 
          fill="none" 
          stroke="url(#stemGrad)" 
          strokeWidth="4" 
          strokeLinecap="round" 
        />
        {/* Leaf/Stem top node */}
        <circle 
          cx="110" 
          cy="50" 
          r="4.5" 
          fill="#3b82f6" 
          filter="url(#nodeGlow)" 
        />

        {/* Connection lines (edges) */}
        {connections.map(([fromId, toId], idx) => {
          const from = getPoint(fromId);
          const to = getPoint(toId);
          if (!from || !to) return null;
          return (
            <line
              key={idx}
              x1={from.x}
              y1={from.y}
              x2={to.x}
              y2={to.y}
              stroke={theme === 'light' ? '#3b82f6' : '#60a5fa'}
              strokeWidth="1.5"
              strokeOpacity={0.3}
            />
          );
        })}

        {/* Node points */}
        {points.map((p) => (
          <g key={p.id}>
            {p.glow && (
              <circle
                cx={p.x}
                cy={p.y}
                r={p.size * 2}
                fill={p.primary ? '#2563eb' : '#3b82f6'}
                fillOpacity="0.3"
                filter="url(#nodeGlow)"
              />
            )}
            <circle
              cx={p.x}
              cy={p.y}
              r={p.size}
              fill={p.primary ? '#60a5fa' : theme === 'light' ? '#2563eb' : '#3b82f6'}
              stroke={theme === 'light' ? '#ffffff' : '#09090b'}
              strokeWidth="1"
            />
          </g>
        ))}
      </svg>

      {/* Styled Brand Text */}
      <span className="font-sans text-xl md:text-2xl font-black tracking-tight flex items-center">
        <span className={textPrimaryColor}>Applech</span>
        <span className="text-blue-500 font-extrabold ml-0.5">AI</span>
      </span>
    </div>
  );
}
