import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShieldCheck, AlertCircle, Info, HeartPulse } from 'lucide-react';
import { aqiScale } from '../../data/projectData';

export default function AqiScaleModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-navy-900/60 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-white rounded-3xl shadow-2xl border border-slate-200/80 p-6 sm:p-8"
        >
          {/* Header */}
          <div className="flex items-start justify-between pb-5 border-b border-slate-100">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center border border-teal-100">
                <HeartPulse className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-navy-900">National AQI Standard & Health Categories</h3>
                <p className="text-xs sm:text-sm text-slate-500">Official environmental reference scale used for model prediction classification</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-navy-900 hover:bg-slate-100 rounded-xl transition"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
            {aqiScale.map((item, idx) => (
              <div
                key={idx}
                className={`p-4 rounded-2xl border transition-all ${item.bgLight} ${item.borderLight} flex flex-col justify-between`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span
                      className="px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider text-white"
                      style={{ backgroundColor: item.color }}
                    >
                      {item.range}
                    </span>
                    <span className="text-xs font-extrabold" style={{ color: item.color }}>
                      {item.category}
                    </span>
                  </div>
                  <p className="text-xs text-slate-700 font-medium leading-relaxed mb-3">
                    {item.description}
                  </p>
                </div>
                <div className="pt-2.5 border-t border-black/5 text-[11px] text-slate-600 flex items-start gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 shrink-0 mt-0.5 text-teal-600" />
                  <span><strong>Action:</strong> {item.advisory}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Standards Note */}
          <div className="mt-6 p-4 rounded-2xl bg-slate-50 border border-slate-200/60 flex items-start gap-3">
            <Info className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
            <div className="text-xs text-slate-600 leading-relaxed">
              <span className="font-semibold text-navy-900">Environmental Benchmark Note:</span> The National Air Quality Index (AQI) converts multi-pollutant concentrations (PM2.5, PM10, NO₂, SO₂, CO, O₃) into a single unified index from 0 to 500. Our machine learning models evaluate these non-linear sub-index matrices to predict ambient atmospheric risk.
            </div>
          </div>

          {/* Close button */}
          <div className="mt-6 flex justify-end">
            <button
              onClick={onClose}
              className="px-6 py-2.5 bg-navy-900 text-white rounded-xl text-sm font-semibold hover:bg-navy-800 transition"
            >
              Close Guide
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
