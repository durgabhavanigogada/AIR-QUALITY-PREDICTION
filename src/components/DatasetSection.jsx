import React from 'react';
import { motion } from 'framer-motion';
import {
  Database,
  ExternalLink,
  Layers,
  Table,
  CheckCircle,
  FileSpreadsheet,
  Cpu,
  Sparkles,
  Info
} from 'lucide-react';
import { datasetData } from '../data/projectData';
import SectionHeading from './ui/SectionHeading';
import GlassCard from './ui/GlassCard';

export default function DatasetSection() {
  return (
    <section id="dataset" className="py-20 lg:py-28 relative bg-slate-50/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <SectionHeading
          eyebrow={datasetData.eyebrow}
          title={datasetData.title}
          subtitle={datasetData.subtitle}
        />

        {/* Dataset Sources & Summary Statistics */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8">
          
          {/* Data Sources Cards */}
          <div className="lg:col-span-7 space-y-4">
            {datasetData.sources.map((src, idx) => (
              <GlassCard key={idx} className="p-6 border-slate-200/80 bg-white">
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center border border-teal-200">
                      <Database className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-navy-900">{src.name}</h3>
                      <span className="text-xs font-mono font-bold text-teal-600">{src.id}</span>
                    </div>
                  </div>
                  <a
                    href={src.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 text-slate-400 hover:text-teal-600 hover:bg-slate-50 rounded-lg transition"
                    title="Open repository"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed font-normal">
                  {src.description}
                </p>
              </GlassCard>
            ))}
          </div>

          {/* Key Dataset Parameters Card */}
          <div className="lg:col-span-5">
            <GlassCard className="p-6 border-teal-200/70 bg-white h-full flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100">
                  <span className="text-xs font-bold uppercase tracking-wider text-navy-900 flex items-center gap-1.5">
                    <FileSpreadsheet className="w-4 h-4 text-teal-600" />
                    Dataset Parameters
                  </span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-teal-50 text-teal-700 border border-teal-200">
                    Editable in config
                  </span>
                </div>

                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-xs py-1.5 border-b border-slate-100">
                    <span className="text-slate-500 font-medium">Total Instances</span>
                    <span className="font-extrabold text-navy-900">{datasetData.datasetStats.totalInstances}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs py-1.5 border-b border-slate-100">
                    <span className="text-slate-500 font-medium">Total Attributes</span>
                    <span className="font-extrabold text-navy-900">{datasetData.datasetStats.totalAttributes}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs py-1.5 border-b border-slate-100">
                    <span className="text-slate-500 font-medium">Missing Value Code</span>
                    <span className="font-mono font-bold text-amber-700">{datasetData.datasetStats.missingValueCode}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs py-1.5 border-b border-slate-100">
                    <span className="text-slate-500 font-medium">Target Variable</span>
                    <span className="font-extrabold text-teal-700">{datasetData.datasetStats.targetVariable}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs py-1.5">
                    <span className="text-slate-500 font-medium">Train/Test Split</span>
                    <span className="font-mono font-bold text-slate-800">{datasetData.datasetStats.splitRatio}</span>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] text-slate-500 flex items-center gap-1.5">
                <Info className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                <span>All parameters can be calibrated in <code>src/data/projectData.js</code>.</span>
              </div>
            </GlassCard>
          </div>

        </div>

        {/* Feature Dictionary Table */}
        <GlassCard className="p-6 border-slate-200/80 bg-white mb-8">
          <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <Table className="w-5 h-5 text-teal-600" />
              <div>
                <h3 className="text-base font-bold text-navy-900">Feature Dictionary & Environmental Schema</h3>
                <p className="text-xs text-slate-500">Overview of all input attributes and the continuous prediction target</p>
              </div>
            </div>
            <span className="text-xs font-mono font-bold bg-slate-100 px-2.5 py-1 rounded-full text-slate-700">
              {datasetData.featuresTable.length} Attributes
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-700 font-bold uppercase tracking-wider border-b border-slate-200">
                <tr>
                  <th className="py-3 px-4">Feature Name</th>
                  <th className="py-3 px-4">Display Label</th>
                  <th className="py-3 px-4">Data Type</th>
                  <th className="py-3 px-4">Unit</th>
                  <th className="py-3 px-4">Role</th>
                  <th className="py-3 px-4">Description</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-600">
                {datasetData.featuresTable.map((row, idx) => (
                  <tr key={idx} className="hover:bg-teal-50/40 transition">
                    <td className="py-3 px-4 font-mono font-bold text-teal-700">{row.name}</td>
                    <td className="py-3 px-4 font-bold text-navy-900">{row.label}</td>
                    <td className="py-3 px-4 text-slate-500">{row.type}</td>
                    <td className="py-3 px-4 font-mono">{row.unit}</td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        row.role.includes('Target')
                          ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                          : row.role.includes('Primary')
                          ? 'bg-teal-100 text-teal-800 border border-teal-200'
                          : 'bg-slate-100 text-slate-700'
                      }`}>
                        {row.role}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-slate-600">{row.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </GlassCard>

        {/* Preprocessing Pipeline Steps */}
        <div className="mt-8">
          <div className="text-xs font-bold uppercase tracking-wider text-teal-700 mb-2">
            Data Engineering Methodology
          </div>
          <h3 className="text-xl font-extrabold text-navy-900 mb-4">
            Data Cleaning & Transformation Steps
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {datasetData.preprocessingSteps.map((step, idx) => (
              <GlassCard key={idx} className="p-4 border-slate-200/80 bg-white">
                <div className="text-xs font-extrabold text-teal-600 mb-1">
                  0{idx + 1}. {step.step}
                </div>
                <code className="block text-[10px] font-mono text-slate-700 bg-slate-100 p-2 rounded-lg mb-2 overflow-x-auto">
                  {step.code}
                </code>
                <p className="text-[11px] text-slate-600 leading-relaxed">
                  {step.description}
                </p>
              </GlassCard>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
