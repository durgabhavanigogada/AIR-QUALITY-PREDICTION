import React from 'react';
import { motion } from 'framer-motion';
import {
  Server,
  Globe,
  Database,
  Cpu,
  ArrowRight,
  Sparkles,
  Cloud,
  CheckCircle,
  Lightbulb,
  CheckCheck,
  Radio
} from 'lucide-react';
import { deploymentData, projectMeta } from '../data/projectData';
import SectionHeading from './ui/SectionHeading';
import GlassCard from './ui/GlassCard';

export default function Deployment() {
  return (
    <section id="deployment" className="py-20 lg:py-28 relative bg-slate-50/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <SectionHeading
          eyebrow={deploymentData.eyebrow}
          title={deploymentData.title}
          subtitle={deploymentData.subtitle}
        />

        {/* Interactive Architecture Flow Diagram */}
        <div className="mb-12">
          <div className="text-xs font-bold uppercase tracking-wider text-teal-700 mb-2">
            System Architecture Flow
          </div>
          <h3 className="text-xl font-extrabold text-navy-900 mb-6">
            React Client → REST API → ML Model Pipeline
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 relative">
            {deploymentData.architectureSteps.map((step, idx) => (
              <GlassCard
                key={idx}
                className="p-5 border-slate-200/80 bg-white flex flex-col justify-between relative group hover:border-teal-400"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center mb-3 border border-teal-200 font-extrabold text-sm shadow-2xs">
                    0{idx + 1}
                  </div>
                  <h4 className="text-sm font-bold text-navy-900 mb-1">{step.title}</h4>
                  <div className="text-[11px] font-mono text-teal-700 font-bold bg-teal-50/80 px-2 py-0.5 rounded mb-2.5 inline-block">
                    {step.tech}
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>

        {/* Hosting Options Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
          {deploymentData.hostingOptions.map((h, idx) => (
            <GlassCard key={idx} className="p-6 border-slate-200/80 bg-white">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-teal-600 to-emerald-500 text-white flex items-center justify-center shadow-sm">
                  <Cloud className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-teal-600 block">
                    {h.role}
                  </span>
                  <h4 className="text-base font-extrabold text-navy-900">{h.platform}</h4>
                </div>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {h.features}
              </p>
            </GlassCard>
          ))}
        </div>

        {/* Future Scope & Project Conclusion Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Future Scope */}
          <div className="lg:col-span-6">
            <GlassCard className="p-6 sm:p-8 border-slate-200/80 bg-white h-full">
              <div className="flex items-center gap-2 mb-4 pb-3 border-b border-slate-100">
                <Lightbulb className="w-5 h-5 text-amber-500" />
                <h3 className="text-lg font-bold text-navy-900">Future Scope & Enhancements</h3>
              </div>
              <ul className="space-y-3.5">
                {deploymentData.futureScope.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-xs text-slate-700 leading-relaxed">
                    <span className="w-5 h-5 rounded-full bg-teal-50 text-teal-700 font-bold flex items-center justify-center shrink-0 text-[10px] mt-0.5 border border-teal-200">
                      ✓
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </GlassCard>
          </div>

          {/* Project Conclusion */}
          <div className="lg:col-span-6">
            <GlassCard className="p-6 sm:p-8 border-teal-200/80 bg-gradient-to-br from-white via-teal-50/20 to-mint-50/30 h-full flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-4 pb-3 border-b border-teal-100">
                  <CheckCheck className="w-5 h-5 text-teal-600" />
                  <h3 className="text-lg font-bold text-navy-900">Project Summary & Conclusion</h3>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed font-normal mb-4">
                  {deploymentData.conclusion}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-teal-200/60 text-xs text-slate-600 shadow-2xs">
                <span className="font-bold text-navy-900 block mb-1">Academic Lab Information:</span>
                <div className="flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-slate-500">
                  <span>Course: <strong className="text-navy-900">{projectMeta.course}</strong></span>
                  <span>Year: <strong className="text-navy-900">{projectMeta.academicYear}</strong></span>
                  <span>Dept: <strong className="text-navy-900">{projectMeta.department}</strong></span>
                </div>
              </div>
            </GlassCard>
          </div>

        </div>

      </div>
    </section>
  );
}
