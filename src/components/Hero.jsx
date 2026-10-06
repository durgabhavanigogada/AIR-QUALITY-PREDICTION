import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Sparkles,
  ArrowRight,
  ShieldAlert,
  Info,
  Wind,
  Layers,
  Activity,
  Cpu,
  CheckCircle,
  HelpCircle
} from 'lucide-react';
import { heroData, projectMeta } from '../data/projectData';
import GlassCard from './ui/GlassCard';

export default function Hero({ onOpenAqiModal }) {
  const [activeTooltip, setActiveTooltip] = useState(null);

  const scrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -75;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden mesh-gradient">
      {/* Background Decorative Ambient Blobs */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-gradient-to-tr from-teal-200/30 via-emerald-100/40 to-transparent rounded-full blur-3xl -z-10 pointer-events-none" />
      <div className="absolute top-40 right-10 w-72 h-72 bg-teal-300/20 rounded-full blur-2xl -z-10 animate-float-slow pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headlines, Badges, CTAs, Pollutant Chips */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 flex flex-col items-start text-left"
          >
            {/* Badges Pill Row */}
            <div className="flex flex-wrap items-center gap-2 mb-6">
              {projectMeta.badges.map((badge, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold tracking-wide uppercase bg-white/80 border border-teal-200/70 text-teal-800 shadow-xs backdrop-blur-sm"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                  {badge}
                </span>
              ))}
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl xl:text-6xl font-extrabold text-navy-900 tracking-tight leading-[1.12]">
              Air Quality Prediction <br className="hidden sm:inline" />
              <span className="bg-gradient-to-r from-teal-600 via-teal-700 to-emerald-600 bg-clip-text text-transparent">
                Using Machine Learning
              </span>
            </h1>

            {/* Subheadline */}
            <p className="mt-4 text-lg sm:text-xl font-semibold text-slate-700 leading-snug">
              {heroData.subheadline}
            </p>

            {/* Short Description */}
            <p className="mt-3 text-base text-slate-600 leading-relaxed max-w-2xl font-normal">
              {heroData.description}
            </p>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-4 w-full sm:w-auto">
              <button
                onClick={() => scrollTo('predict')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-2xl text-sm font-bold text-white bg-gradient-to-r from-teal-600 via-teal-700 to-emerald-600 hover:from-teal-500 hover:to-emerald-500 shadow-lg shadow-teal-700/25 hover:shadow-teal-700/35 hover:-translate-y-0.5 transition-all duration-200"
              >
                <Sparkles className="w-4 h-4" />
                <span>{heroData.primaryCta}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => scrollTo('problem')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl text-sm font-semibold text-navy-900 bg-white/90 hover:bg-white border border-slate-200/80 shadow-xs hover:shadow-sm hover:border-teal-300 transition-all duration-200"
              >
                <span>{heroData.secondaryCta}</span>
              </button>
            </div>

            {/* Pollutants Chips with Interactive Tooltips */}
            <div className="mt-10 pt-6 border-t border-slate-200/70 w-full">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                  <Activity className="w-3.5 h-3.5 text-teal-600" />
                  Key Pollutant Predictors
                </span>
                <button
                  onClick={onOpenAqiModal}
                  className="text-xs font-semibold text-teal-700 hover:text-teal-800 hover:underline flex items-center gap-1"
                >
                  <Info className="w-3.5 h-3.5" />
                  View AQI Scale Guide
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 relative">
                {heroData.pollutantsOverview.map((item) => (
                  <div
                    key={item.code}
                    className="relative"
                    onMouseEnter={() => setActiveTooltip(item.code)}
                    onMouseLeave={() => setActiveTooltip(null)}
                  >
                    <div className="p-2.5 bg-white/80 hover:bg-white rounded-xl border border-slate-200/80 hover:border-teal-400/60 shadow-2xs hover:shadow-xs transition cursor-pointer flex flex-col items-center text-center">
                      <span className="text-xs font-extrabold text-navy-900">{item.code}</span>
                      <span className="text-[10px] text-slate-500 font-mono">{item.unit}</span>
                    </div>

                    {/* Tooltip */}
                    {activeTooltip === item.code && (
                      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-52 p-3 bg-navy-900 text-white rounded-xl shadow-xl text-left text-xs z-30 pointer-events-none animate-fadeIn border border-white/10">
                        <div className="font-bold text-teal-300 mb-0.5">{item.name} ({item.code})</div>
                        <div className="text-[11px] text-slate-300 leading-snug mb-1.5">{item.description}</div>
                        <div className="text-[10px] text-emerald-400 font-medium">Safe Limit: {item.safeLimit}</div>
                        <div className="w-2 h-2 bg-navy-900 rotate-45 absolute top-full left-1/2 -translate-x-1/2 -mt-1 border-r border-b border-white/10"></div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

          </motion.div>

          {/* Right Column: Custom Inline SVG Animated City Skyline + Atmosphere Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="lg:col-span-5 relative flex justify-center"
          >
            {/* Glass Container */}
            <div className="w-full max-w-md relative">
              {/* Outer Decorative Glow Rings */}
              <div className="absolute -inset-1.5 bg-gradient-to-r from-teal-500/20 via-emerald-400/20 to-teal-600/20 rounded-3xl blur-xl -z-10" />

              <div className="relative glass-card rounded-3xl p-6 overflow-hidden border border-white/90 shadow-glass">
                
                {/* Header Badge in Visual */}
                <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                    <span className="text-xs font-bold text-navy-900 tracking-wide uppercase">
                      Atmospheric ML Analysis
                    </span>
                  </div>
                  <span className="text-[11px] font-mono px-2 py-0.5 bg-teal-50 text-teal-700 rounded-md border border-teal-100 font-semibold">
                    Real-Time Pipeline
                  </span>
                </div>

                {/* Custom Inline SVG Illustration: City Skyline, Haze, Wind & Floating Molecules */}
                <div className="relative w-full h-56 rounded-2xl bg-gradient-to-b from-teal-50/60 via-mint-50/40 to-slate-100/80 p-2 overflow-hidden border border-slate-200/50 flex items-end justify-center">
                  <svg
                    viewBox="0 0 400 240"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-full h-full"
                  >
                    {/* Atmospheric Sun / Sky Glow */}
                    <circle cx="200" cy="55" r="42" fill="url(#sunGradient)" opacity="0.6" />
                    
                    {/* Clouds */}
                    <path
                      d="M60 45 C70 35 95 35 105 45 C115 35 140 38 145 50 C155 52 160 62 152 70 C140 75 70 75 60 70 C50 65 52 50 60 45 Z"
                      fill="#FFFFFF"
                      opacity="0.75"
                    />
                    <path
                      d="M260 30 C270 20 290 22 298 30 C306 22 328 25 332 35 C340 37 344 46 338 52 C328 56 270 56 260 52 C252 48 253 36 260 30 Z"
                      fill="#FFFFFF"
                      opacity="0.65"
                    />

                    {/* Industrial Chimney & Smoke Stream */}
                    <rect x="50" y="115" width="22" height="80" rx="2" fill="#64748B" />
                    <rect x="47" y="112" width="28" height="6" rx="2" fill="#475569" />
                    {/* Smoke puffs */}
                    <circle cx="61" cy="98" r="8" fill="#CBD5E1" opacity="0.7" className="animate-pulse" />
                    <circle cx="72" cy="84" r="11" fill="#94A3B8" opacity="0.5" />
                    <circle cx="88" cy="72" r="14" fill="#94A3B8" opacity="0.3" />

                    {/* City Buildings Skyline (Silhouettes with windows) */}
                    <rect x="90" y="125" width="35" height="70" rx="3" fill="#94A3B8" opacity="0.8" />
                    <rect x="135" y="90" width="45" height="105" rx="3" fill="#64748B" />
                    <line x1="157" y1="65" x2="157" y2="90" stroke="#475569" strokeWidth="2" /> {/* Spire */}
                    
                    <rect x="190" y="110" width="50" height="85" rx="3" fill="#0D9488" opacity="0.85" />
                    <rect x="250" y="80" width="42" height="115" rx="3" fill="#0B1F3A" opacity="0.9" />
                    <rect x="300" y="130" width="38" height="65" rx="3" fill="#64748B" opacity="0.75" />
                    <rect x="345" y="145" width="30" height="50" rx="3" fill="#94A3B8" opacity="0.6" />

                    {/* Window Lights Grid */}
                    <circle cx="150" cy="110" r="2" fill="#FEF08A" />
                    <circle cx="165" cy="110" r="2" fill="#FEF08A" />
                    <circle cx="150" cy="130" r="2" fill="#FEF08A" />
                    <circle cx="165" cy="130" r="2" fill="#FEF08A" />
                    <circle cx="210" cy="130" r="2.5" fill="#CCFBF1" />
                    <circle cx="225" cy="130" r="2.5" fill="#CCFBF1" />
                    <circle cx="210" cy="150" r="2.5" fill="#CCFBF1" />
                    <circle cx="225" cy="150" r="2.5" fill="#CCFBF1" />
                    <circle cx="265" cy="100" r="2.5" fill="#FEF08A" />
                    <circle cx="278" cy="100" r="2.5" fill="#FEF08A" />
                    <circle cx="265" cy="120" r="2.5" fill="#FEF08A" />
                    <circle cx="278" cy="120" r="2.5" fill="#FEF08A" />

                    {/* Wind Stream / Atmospheric Haze Waves */}
                    <path
                      d="M 20 160 Q 120 145, 220 160 T 380 155"
                      stroke="#14B8A6"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeDasharray="8 6"
                      opacity="0.8"
                    />
                    <path
                      d="M 40 180 Q 150 170, 260 180 T 390 175"
                      stroke="#22C55E"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeDasharray="6 4"
                      opacity="0.7"
                    />

                    {/* Floating Particulate Matter Molecules */}
                    <g className="animate-pulse-subtle">
                      <circle cx="110" cy="85" r="5" fill="#EF4444" opacity="0.85" />
                      <text x="110" y="88" textAnchor="middle" fill="#FFFFFF" fontSize="6" fontWeight="bold">PM</text>

                      <circle cx="295" cy="65" r="4.5" fill="#F97316" opacity="0.85" />
                      <text x="295" y="68" textAnchor="middle" fill="#FFFFFF" fontSize="5" fontWeight="bold">NO₂</text>

                      <circle cx="360" cy="105" r="4" fill="#0D9488" opacity="0.9" />
                      <text x="360" y="108" textAnchor="middle" fill="#FFFFFF" fontSize="5" fontWeight="bold">O₃</text>
                    </g>

                    {/* Foreground Green Trees / Ecology layer */}
                    <path d="M 0 200 L 400 200 L 400 240 L 0 240 Z" fill="#115E59" opacity="0.2" />
                    <path d="M 20 205 C 28 190, 42 190, 50 205 Z" fill="#10B981" />
                    <path d="M 120 205 C 130 188, 145 188, 155 205 Z" fill="#059669" />
                    <path d="M 330 205 C 340 185, 360 185, 370 205 Z" fill="#10B981" />

                    <defs>
                      <linearGradient id="sunGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#FDE047" />
                        <stop offset="100%" stopColor="#14B8A6" stopOpacity="0.1" />
                      </linearGradient>
                    </defs>
                  </svg>
                </div>

                {/* Floating Metric Stats under Visual */}
                <div className="grid grid-cols-2 gap-3 mt-4">
                  <div className="p-3 bg-white rounded-xl border border-slate-100 shadow-2xs">
                    <div className="text-[11px] uppercase font-bold text-slate-400">Target Variable</div>
                    <div className="text-sm font-extrabold text-navy-900 mt-0.5">Continuous AQI</div>
                    <div className="text-[10px] text-teal-600 font-semibold mt-0.5">Regression Output</div>
                  </div>
                  <div className="p-3 bg-white rounded-xl border border-slate-100 shadow-2xs">
                    <div className="text-[11px] uppercase font-bold text-slate-400">Model Pipeline</div>
                    <div className="text-sm font-extrabold text-navy-900 mt-0.5">Random Forest / SVR</div>
                    <div className="text-[10px] text-emerald-600 font-semibold mt-0.5">Scikit-Learn .pkl</div>
                  </div>
                </div>

              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
