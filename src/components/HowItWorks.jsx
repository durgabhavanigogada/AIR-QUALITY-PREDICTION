import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Database,
  Filter,
  Sliders,
  Brain,
  Gauge,
  CheckCircle2,
  ArrowRight,
  ChevronDown
} from 'lucide-react';
import { howItWorksData } from '../data/projectData';
import SectionHeading from './ui/SectionHeading';
import GlassCard from './ui/GlassCard';

const ICON_MAP = {
  Database: Database,
  Filter: Filter,
  Sliders: Sliders,
  Brain: Brain,
  Gauge: Gauge,
  CheckCircle2: CheckCircle2,
};

export default function HowItWorks() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section id="how-it-works" className="py-20 lg:py-28 relative bg-slate-50/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <SectionHeading
          eyebrow={howItWorksData.eyebrow}
          title={howItWorksData.title}
          subtitle={howItWorksData.subtitle}
        />

        {/* Stepper Timeline Navigation (Horizontal on Desktop, Grid/Stack on Mobile) */}
        <div className="relative mb-12">
          {/* Connecting Track Line */}
          <div className="hidden lg:block absolute top-1/2 left-8 right-8 h-1 bg-slate-200 -translate-y-1/2 -z-0" />

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 lg:gap-2 relative z-10">
            {howItWorksData.steps.map((step, idx) => {
              const IconComponent = ICON_MAP[step.icon] || Database;
              const isCurrent = activeStep === idx;

              return (
                <button
                  key={step.number}
                  onClick={() => setActiveStep(idx)}
                  className={`flex flex-col items-center text-center p-4 rounded-2xl transition-all duration-200 focus:outline-none ${
                    isCurrent
                      ? 'bg-white shadow-md border-2 border-teal-500 scale-105'
                      : 'bg-white/70 hover:bg-white border border-slate-200/80'
                  }`}
                >
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center mb-2.5 transition-colors ${
                      isCurrent
                        ? 'bg-gradient-to-tr from-teal-600 to-emerald-500 text-white shadow-md shadow-teal-500/30'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-bold text-teal-600 uppercase tracking-wider">
                    Step {step.number}
                  </span>
                  <span className="text-xs font-bold text-navy-900 mt-0.5 line-clamp-1">
                    {step.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Step Detailed Showcase Glass Card */}
        <div className="relative">
          <motion.div
            key={activeStep}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
          >
            <GlassCard className="p-8 border-teal-200/60 bg-white">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                
                <div className="lg:col-span-8">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="px-3 py-1 bg-teal-50 text-teal-700 font-extrabold text-xs rounded-full border border-teal-200">
                      STEP {howItWorksData.steps[activeStep].number} OF 06
                    </span>
                    <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                      Pipeline Phase
                    </span>
                  </div>

                  <h3 className="text-2xl font-extrabold text-navy-900 mb-3">
                    {howItWorksData.steps[activeStep].title}
                  </h3>

                  <p className="text-base text-slate-700 font-medium leading-relaxed mb-4">
                    {howItWorksData.steps[activeStep].shortDesc}
                  </p>

                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/70 text-sm text-slate-600 leading-relaxed">
                    <span className="font-semibold text-navy-900 block mb-1">Technical Implementation:</span>
                    {howItWorksData.steps[activeStep].details}
                  </div>
                </div>

                <div className="lg:col-span-4 flex flex-col items-center justify-center p-6 bg-gradient-to-b from-teal-50/50 to-mint-50/50 rounded-2xl border border-teal-100/80">
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                    Step Flow Control
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      disabled={activeStep === 0}
                      onClick={() => setActiveStep(prev => Math.max(0, prev - 1))}
                      className="px-4 py-2 rounded-xl text-xs font-semibold bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition"
                    >
                      ← Previous
                    </button>
                    <button
                      disabled={activeStep === howItWorksData.steps.length - 1}
                      onClick={() => setActiveStep(prev => Math.min(howItWorksData.steps.length - 1, prev + 1))}
                      className="px-4 py-2 rounded-xl text-xs font-bold bg-teal-600 text-white hover:bg-teal-700 disabled:opacity-40 disabled:cursor-not-allowed transition shadow-sm"
                    >
                      Next Step →
                    </button>
                  </div>
                </div>

              </div>
            </GlassCard>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
