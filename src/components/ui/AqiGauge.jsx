import React from 'react';
import { motion } from 'framer-motion';

export default function AqiGauge({ aqi = 0, category = 'Good', color = '#22C55E', maxAqi = 500 }) {
  // Clamp value between 0 and maxAqi
  const clamped = Math.min(Math.max(aqi, 0), maxAqi);
  // Semi-circle angle: from -90deg (left) to 90deg (right), or 0% to 100%
  const percentage = (clamped / maxAqi);
  const angle = -90 + (percentage * 180);

  // SVG Gauge calculations
  const size = 260;
  const strokeWidth = 18;
  const radius = (size - strokeWidth) / 2;
  const cx = size / 2;
  const cy = size / 2 + 20;

  // Arc path generator
  const polarToCartesian = (centerX, centerY, r, angleInDegrees) => {
    const angleInRadians = ((angleInDegrees - 180) * Math.PI) / 180.0;
    return {
      x: centerX + r * Math.cos(angleInRadians),
      y: centerY + r * Math.sin(angleInRadians),
    };
  };

  const describeArc = (x, y, r, startAngle, endAngle) => {
    const start = polarToCartesian(x, y, r, endAngle);
    const end = polarToCartesian(x, y, r, startAngle);
    const largeArcFlag = endAngle - startAngle <= 180 ? '0' : '1';
    return ['M', start.x, start.y, 'A', r, r, 0, largeArcFlag, 0, end.x, end.y].join(' ');
  };

  const arcPath = describeArc(cx, cy, radius, 0, 180);

  return (
    <div className="flex flex-col items-center justify-center relative p-2">
      <svg width={size} height={size * 0.65} viewBox={`0 0 ${size} ${size * 0.7}`} className="overflow-visible">
        <defs>
          <linearGradient id="aqiGaugeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#22C55E" />
            <stop offset="20%" stopColor="#84CC16" />
            <stop offset="40%" stopColor="#EAB308" />
            <stop offset="60%" stopColor="#F97316" />
            <stop offset="80%" stopColor="#EF4444" />
            <stop offset="100%" stopColor="#7F1D1D" />
          </linearGradient>
          <filter id="gaugeGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor={color} floodOpacity="0.4" />
          </filter>
        </defs>

        {/* Background track */}
        <path
          d={arcPath}
          fill="none"
          stroke="#E2E8F0"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
        />

        {/* Colored Gradient Track */}
        <path
          d={arcPath}
          fill="none"
          stroke="url(#aqiGaugeGradient)"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          opacity="0.95"
        />

        {/* Gauge Center Needle Indicator */}
        <g transform={`rotate(${angle}, ${cx}, ${cy})`} className="transition-transform duration-700 ease-out">
          <line
            x1={cx}
            y1={cy}
            x2={cx + radius - 10}
            y2={cy}
            stroke="#0B1F3A"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <circle cx={cx + radius - 10} cy={cy} r="6" fill={color} stroke="#FFFFFF" strokeWidth="2.5" />
        </g>

        {/* Pivot center circle */}
        <circle cx={cx} cy={cy} r="10" fill="#0B1F3A" />
        <circle cx={cx} cy={cy} r="4" fill="#FFFFFF" />

        {/* Scale labels */}
        <text x={cx - radius} y={cy + 22} textAnchor="middle" className="text-[11px] font-semibold fill-slate-500">0</text>
        <text x={cx} y={cy - radius - 8} textAnchor="middle" className="text-[11px] font-semibold fill-slate-500">250</text>
        <text x={cx + radius} y={cy + 22} textAnchor="middle" className="text-[11px] font-semibold fill-slate-500">500+</text>
      </svg>

      {/* Numerical AQI Display */}
      <div className="text-center -mt-6">
        <motion.div
          key={aqi}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 200 }}
          className="text-4xl font-extrabold tracking-tight"
          style={{ color }}
        >
          {aqi}
        </motion.div>
        <div className="text-xs uppercase font-bold tracking-widest text-slate-500 mt-0.5">
          Air Quality Index (AQI)
        </div>
      </div>
    </div>
  );
}
