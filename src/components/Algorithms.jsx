import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Brain,
  CheckCircle2,
  XCircle,
  ChevronDown,
  ChevronUp,
  Cpu,
  Zap,
  Sliders,
  Sparkles,
  ShieldAlert
} from 'lucide-react';
import { algorithmsData } from '../data/projectData';
import SectionHeading from './ui/SectionHeading';
import GlassCard from './ui/GlassCard';

export default function Algorithms() {
  const [expandedId, setExpandedId] = useState('random-forest');

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section id="algorithms" className="py-20 lg:py-28 relative bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <SectionHeading
          eyebrow="MACHINE LEARNING MODELS"
          title="Predictive Regression Algorithms"
          subtitle="Explore the candidate regression models evaluated for air quality prediction, their underlying mechanics, advantages, and trade-offs."
        />

        {/* Algorithms Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {algorithmsData.map((algo) => {
            const isExpanded = expandedId === algo.id;

            return (
              <GlassCard
                key={algo.id}
                className="flex flex-col justify-between border-slate-200/90 bg-slate-50/40 hover:bg-white"
              >
                <div>
                  {/* Card Header */}
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-teal-50 text-teal-700 flex items-center justify-center border border-teal-200/60 shadow-xs">
                        <Brain className="w-6 h-6" />
                      </div>
                      <div>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-teal-700 block">
                          {algo.category}
                        </span>
                        <h3 className="text-xl font-extrabold text-navy-900 leading-tight">
                          {algo.name}
                        </h3>
                      </div>
                    </div>
                    
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wide border shadow-2xs ${
                      algo.badge.includes('Primary')
                        ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                        : algo.badge.includes('Baseline')
                        ? 'bg-slate-100 text-slate-700 border-slate-300'
                        : 'bg-teal-50 text-teal-800 border-teal-200'
                    }`}>
                      {algo.badge}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-slate-600 leading-relaxed font-normal mb-4">
                    {algo.description}
                  </p>

                  {/* Pros & Cons Quick Tags */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4 pt-3 border-t border-slate-100">
                    <div className="p-2.5 rounded-xl bg-emerald-50/60 border border-emerald-100 text-xs">
                      <span className="font-bold text-emerald-800 flex items-center gap-1 mb-1">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                        Key Advantages
                      </span>
                      <ul className="text-slate-600 text-[11px] space-y-0.5 list-disc list-inside">
                        {algo.pros.map((p, idx) => (
                          <li key={idx}>{p}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="p-2.5 rounded-xl bg-rose-50/60 border border-rose-100 text-xs">
                      <span className="font-bold text-rose-800 flex items-center gap-1 mb-1">
                        <XCircle className="w-3.5 h-3.5 text-rose-600" />
                        Limitations
                      </span>
                      <ul className="text-slate-600 text-[11px] space-y-0.5 list-disc list-inside">
                        {algo.cons.map((c, idx) => (
                          <li key={idx}>{c}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                </div>

                {/* Expandable "Learn More" Drawer */}
                <div className="pt-2">
                  <button
                    onClick={() => toggleExpand(algo.id)}
                    className="w-full py-2.5 px-4 rounded-xl text-xs font-bold text-teal-700 bg-teal-50/80 hover:bg-teal-100 border border-teal-200/60 transition flex items-center justify-between"
                  >
                    <span>{isExpanded ? 'Hide Detailed Specs' : 'Learn More & Hyperparameters'}</span>
                    {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>

                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="mt-3 p-4 bg-slate-50 rounded-2xl border border-slate-200/70 text-xs text-slate-700 space-y-3 overflow-hidden"
                      >
                        <div>
                          <span className="font-bold text-navy-900 block mb-1">How It Works:</span>
                          <p className="text-slate-600 leading-relaxed text-[11px]">
                            {algo.howItWorks}
                          </p>
                        </div>

                        <div>
                          <span className="font-bold text-navy-900 block mb-1">Configured Hyperparameters:</span>
                          <div className="space-y-1">
                            {algo.hyperparameters.map((hp, idx) => (
                              <div key={idx} className="flex items-center justify-between bg-white px-2.5 py-1 rounded-lg border border-slate-100 text-[11px]">
                                <code className="text-teal-700 font-bold font-mono">{hp.name}</code>
                                <span className="font-semibold text-navy-900">{hp.value}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div>
                          <span className="font-bold text-navy-900 block mb-1">Detailed Strengths:</span>
                          <ul className="space-y-1 text-[11px] text-slate-600">
                            {algo.strengths.map((s, idx) => (
                              <li key={idx} className="flex items-start gap-1.5">
                                <span className="w-1.5 h-1.5 rounded-full bg-teal-500 mt-1.5 shrink-0" />
                                <span>{s}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

              </GlassCard>
            );
          })}
        </div>

      </div>
    </section>
  );
}
