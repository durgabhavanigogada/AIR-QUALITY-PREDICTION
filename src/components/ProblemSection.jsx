import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, Activity, Clock, Cpu, Target, CheckCircle2 } from 'lucide-react';
import { problemStatementData } from '../data/projectData';
import SectionHeading from './ui/SectionHeading';
import GlassCard from './ui/GlassCard';

const ICON_MAP = {
  AlertTriangle: AlertTriangle,
  Activity: Activity,
  Clock: Clock,
  Cpu: Cpu,
};

export default function ProblemSection() {
  return (
    <section id="problem" className="py-20 lg:py-28 relative bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <SectionHeading
          eyebrow={problemStatementData.eyebrow}
          title={problemStatementData.title}
          subtitle={problemStatementData.subtitle}
        />

        {/* 4 Problem Glass Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {problemStatementData.cards.map((card, idx) => {
            const IconComponent = ICON_MAP[card.icon] || Activity;
            return (
              <GlassCard
                key={card.id}
                className="flex flex-col justify-between border-slate-200/80 bg-slate-50/50 hover:bg-white"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-teal-50 text-teal-700 flex items-center justify-center mb-5 border border-teal-200/60 shadow-xs">
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <div className="text-xs font-bold uppercase tracking-wider text-teal-700 mb-1">
                    Point 0{idx + 1}
                  </div>
                  <h3 className="text-lg font-bold text-navy-900 mb-2.5">
                    {card.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed font-normal">
                    {card.description}
                  </p>
                </div>
              </GlassCard>
            );
          })}
        </div>

        {/* Highlighted Project Goal Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12 relative overflow-hidden rounded-3xl bg-gradient-to-r from-navy-900 via-navy-800 to-teal-900 text-white p-8 sm:p-10 shadow-xl border border-white/10"
        >
          {/* Decorative ambient background accents */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-teal-500/15 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-60 h-60 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-start gap-4 max-w-4xl">
              <div className="w-12 h-12 rounded-2xl bg-teal-500/20 text-teal-300 flex items-center justify-center shrink-0 border border-teal-400/30">
                <Target className="w-6 h-6 text-teal-300" />
              </div>
              <div>
                <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-xs font-bold tracking-widest uppercase bg-teal-400/20 text-teal-300 border border-teal-400/30 mb-2">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {problemStatementData.goal.bannerTitle}
                </div>
                <p className="text-base sm:text-lg text-slate-100 font-medium leading-relaxed">
                  "{problemStatementData.goal.text}"
                </p>
              </div>
            </div>

            <a
              href="#predict"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-wider text-navy-900 bg-teal-400 hover:bg-teal-300 transition shrink-0 shadow-md"
            >
              Test Objective →
            </a>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
