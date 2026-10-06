import React from 'react';
import { motion } from 'framer-motion';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  Cell
} from 'recharts';
import {
  CheckCircle2,
  Award,
  BarChart2,
  HelpCircle,
  FileCode,
  Sparkles,
  Info,
  AlertCircle
} from 'lucide-react';
import { evaluationData } from '../data/projectData';
import SectionHeading from './ui/SectionHeading';
import GlassCard from './ui/GlassCard';

export default function Evaluation() {
  return (
    <section id="evaluation" className="py-20 lg:py-28 relative bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <SectionHeading
          eyebrow={evaluationData.eyebrow}
          title={evaluationData.title}
          subtitle={evaluationData.subtitle}
        />

        {/* Notice Badge regarding Project Placeholders */}
        <div className="mb-8 p-4 rounded-2xl bg-amber-50/80 border border-amber-200/80 text-amber-900 flex items-start gap-3 shadow-2xs">
          <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div className="text-xs leading-relaxed">
            <strong className="font-bold">Evaluation Results Notice:</strong> The numbers displayed in the comparison table and chart below are <strong>clearly marked placeholders</strong>. To reflect your exact college project experimental findings, update the values in <code>src/data/projectData.js</code> after running your model training script (<code>python train_model.py</code>).
          </div>
        </div>

        {/* Metric Definitions Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {evaluationData.metricsExplained.map((m, idx) => (
            <GlassCard key={idx} className="p-5 border-slate-200/80 bg-slate-50/50 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-lg font-extrabold text-teal-700">{m.metric}</span>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Metric 0{idx + 1}</span>
                </div>
                <h4 className="text-xs font-bold text-navy-900 mb-2">{m.name}</h4>
                <div className="p-2 bg-white rounded-lg border border-slate-200/60 font-mono text-[11px] text-slate-700 font-semibold mb-2.5 overflow-x-auto text-center">
                  {m.plainFormula}
                </div>
                <p className="text-[11px] text-slate-600 leading-relaxed">
                  {m.description}
                </p>
              </div>
            </GlassCard>
          ))}
        </div>

        {/* Model Comparison Table & Chart Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Comparison Table */}
          <div className="lg:col-span-7">
            <GlassCard className="p-6 border-slate-200/80 bg-white">
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-teal-600" />
                  <div>
                    <h3 className="text-base font-bold text-navy-900">Model Performance Comparison Table</h3>
                    <p className="text-xs text-slate-500">Benchmark comparison of evaluated regression models</p>
                  </div>
                </div>
                <span className="px-2.5 py-0.5 rounded text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200">
                  Replace with your results
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 text-slate-700 font-bold uppercase tracking-wider border-b border-slate-200">
                    <tr>
                      <th className="py-3 px-3">Algorithm</th>
                      <th className="py-3 px-3">MAE</th>
                      <th className="py-3 px-3">RMSE</th>
                      <th className="py-3 px-3">R² Score</th>
                      <th className="py-3 px-3">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-600">
                    {evaluationData.comparisonTable.map((row, idx) => (
                      <tr
                        key={idx}
                        className={`transition ${row.isBest ? 'bg-teal-50/50 font-medium' : 'hover:bg-slate-50'}`}
                      >
                        <td className="py-3 px-3 font-bold text-navy-900 flex items-center gap-1.5">
                          {row.isBest && <Sparkles className="w-3.5 h-3.5 text-teal-600 shrink-0" />}
                          <span>{row.model}</span>
                        </td>
                        <td className="py-3 px-3 font-mono">{row.mae}</td>
                        <td className="py-3 px-3 font-mono">{row.rmse}</td>
                        <td className="py-3 px-3 font-mono font-bold text-teal-700">{row.r2}</td>
                        <td className="py-3 px-3">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            row.isBest
                              ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                              : 'bg-slate-100 text-slate-600'
                          }`}>
                            {row.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] text-slate-500 flex items-center justify-between">
                <span>Edit table rows in <code>src/data/projectData.js</code></span>
                <span className="font-semibold text-teal-700">Higher R² & Lower MAE/RMSE = Better</span>
              </div>
            </GlassCard>
          </div>

          {/* Metric Comparison Bar Chart */}
          <div className="lg:col-span-5">
            <GlassCard className="p-6 border-slate-200/80 bg-white">
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <BarChart2 className="w-5 h-5 text-teal-600" />
                  <div>
                    <h3 className="text-base font-bold text-navy-900">Error Metrics Comparison</h3>
                    <p className="text-xs text-slate-500">Visualizing MAE and RMSE across algorithms</p>
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200">
                  Sample chart
                </span>
              </div>

              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={evaluationData.chartComparisonData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                    <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#64748B' }} />
                    <YAxis tick={{ fontSize: 10, fill: '#64748B' }} />
                    <Tooltip contentStyle={{ backgroundColor: '#0B1F3A', borderRadius: '12px', border: 'none', color: '#fff', fontSize: '11px' }} />
                    <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '8px' }} />
                    <Bar dataKey="MAE" name="MAE (Lower is better)" fill="#0D9488" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="RMSE" name="RMSE (Lower is better)" fill="#3B82F6" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="mt-3 p-2.5 rounded-xl bg-slate-50 border border-slate-100 text-[10px] text-slate-500">
                Tip: Random Forest typically minimizes residual variance due to ensemble bagging, yielding the lowest RMSE on multi-sensor test partitions.
              </div>
            </GlassCard>
          </div>

        </div>

      </div>
    </section>
  );
}
