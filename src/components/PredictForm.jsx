import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  RotateCcw,
  Zap,
  Info,
  ShieldCheck,
  AlertCircle,
  Code2,
  CheckCircle,
  Copy,
  SlidersHorizontal,
  ChevronDown
} from 'lucide-react';
import { predictLocalAQI, getCategoryInfo } from '../utils/predict';
import { samplePresetValues, aqiScale } from '../data/projectData';
import SectionHeading from './ui/SectionHeading';
import GlassCard from './ui/GlassCard';
import AqiGauge from './ui/AqiGauge';

export default function PredictForm({ onOpenAqiModal }) {
  // Form State initialized with realistic default sample
  const [inputs, setInputs] = useState({
    location: "Urban Central Station",
    pm25: "68.5",
    pm10: "105.0",
    no2: "38.2",
    so2: "18.6",
    co: "0.95",
    o3: "42.1",
    temperature: "26.0",
    humidity: "62"
  });

  const [prediction, setPrediction] = useState(() => predictLocalAQI({
    pm25: 68.5,
    pm10: 105.0,
    no2: 38.2,
    so2: 18.6,
    co: 0.95,
    o3: 42.1,
    temperature: 26.0,
    humidity: 62
  }));

  const [loading, setLoading] = useState(false);
  const [showApiSnippet, setShowApiSnippet] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setInputs(prev => ({ ...prev, [name]: value }));
  };

  const handlePresetSelect = (preset) => {
    const newInputs = {
      location: preset.location,
      pm25: preset.pm25.toString(),
      pm10: preset.pm10.toString(),
      no2: preset.no2.toString(),
      so2: preset.so2.toString(),
      co: preset.co.toString(),
      o3: preset.o3.toString(),
      temperature: preset.temperature.toString(),
      humidity: preset.humidity.toString()
    };
    setInputs(newInputs);
    setPrediction(predictLocalAQI(newInputs));
  };

  const handleCalculate = (e) => {
    e.preventDefault();
    setLoading(true);

    // Simulate micro-delay for realistic UI feedback
    setTimeout(() => {
      const res = predictLocalAQI(inputs);
      setPrediction(res);
      setLoading(false);
    }, 250);
  };

  const handleReset = () => {
    setInputs({
      location: "",
      pm25: "",
      pm10: "",
      no2: "",
      so2: "",
      co: "",
      o3: "",
      temperature: "",
      humidity: ""
    });
  };

  const copyFlaskSnippet = () => {
    const snippet = `# Flask REST API snippet (app.py)
from flask import Flask, request, jsonify
import joblib, numpy as np

app = Flask(__name__)
model = joblib.load('air_quality_model.pkl')

@app.route('/api/predict', methods=['POST'])
def predict():
    data = request.get_json()
    features = [
        float(data.get('pm25', 0)),
        float(data.get('pm10', 0)),
        float(data.get('no2', 0)),
        float(data.get('so2', 0)),
        float(data.get('co', 0)),
        float(data.get('o3', 0))
    ]
    aqi_pred = float(model.predict([features])[0])
    return jsonify({'aqi': round(aqi_pred, 2), 'status': 'success'})

if __name__ == '__main__':
    app.run(port=5000, debug=True)`;
    navigator.clipboard.writeText(snippet);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="predict" className="py-20 lg:py-28 relative bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <SectionHeading
          eyebrow="INTERACTIVE PREDICTION ENGINE"
          title="Predict Air Quality Index (AQI)"
          subtitle="Input multi-pollutant environmental measurements to simulate regression prediction and examine health advisories."
        />

        {/* Preset Selector Pill Strip */}
        <div className="mb-8 flex flex-wrap items-center justify-center gap-2">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1 mr-1">
            <SlidersHorizontal className="w-3.5 h-3.5 text-teal-600" />
            Quick Presets:
          </span>
          {samplePresetValues.map((preset, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => handlePresetSelect(preset)}
              className="px-3 py-1.5 rounded-full text-xs font-semibold bg-slate-100 hover:bg-teal-50 hover:text-teal-700 hover:border-teal-300 border border-slate-200 transition text-slate-700 shadow-2xs"
            >
              {preset.name}
            </button>
          ))}
        </div>

        {/* Prediction Form & Output Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Form Inputs */}
          <div className="lg:col-span-7">
            <GlassCard className="p-6 sm:p-8 border-slate-200/90 bg-white">
              <form onSubmit={handleCalculate}>
                
                {/* Location & Context */}
                <div className="mb-5">
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    Monitoring Location / Station
                  </label>
                  <input
                    type="text"
                    name="location"
                    value={inputs.location}
                    onChange={handleInputChange}
                    placeholder="e.g. Central Monitoring Station"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition bg-slate-50/50"
                  />
                </div>

                {/* Pollutant Input Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
                  
                  {/* PM2.5 */}
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <label className="text-xs font-bold text-navy-900">
                        PM2.5 <span className="text-slate-400 font-normal">(Fine Particles)</span>
                      </label>
                      <span className="text-[11px] font-mono text-teal-700 bg-teal-50 px-1.5 py-0.5 rounded">µg/m³</span>
                    </div>
                    <input
                      type="number"
                      step="0.01"
                      min="0"
                      name="pm25"
                      value={inputs.pm25}
                      onChange={handleInputChange}
                      placeholder="e.g. 68.5"
                      required
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition"
                    />
                    <div className="text-[10px] text-slate-400 mt-1">Safe threshold: 0 - 30 µg/m³</div>
                  </div>

                  {/* PM10 */}
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <label className="text-xs font-bold text-navy-900">
                        PM10 <span className="text-slate-400 font-normal">(Coarse Dust)</span>
                      </label>
                      <span className="text-[11px] font-mono text-teal-700 bg-teal-50 px-1.5 py-0.5 rounded">µg/m³</span>
                    </div>
                    <input
                      type="number"
                      step="0.01"
                      min="0"
                      name="pm10"
                      value={inputs.pm10}
                      onChange={handleInputChange}
                      placeholder="e.g. 105.0"
                      required
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition"
                    />
                    <div className="text-[10px] text-slate-400 mt-1">Safe threshold: 0 - 50 µg/m³</div>
                  </div>

                  {/* NO2 */}
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <label className="text-xs font-bold text-navy-900">
                        NO₂ <span className="text-slate-400 font-normal">(Nitrogen Dioxide)</span>
                      </label>
                      <span className="text-[11px] font-mono text-teal-700 bg-teal-50 px-1.5 py-0.5 rounded">µg/m³</span>
                    </div>
                    <input
                      type="number"
                      step="0.01"
                      min="0"
                      name="no2"
                      value={inputs.no2}
                      onChange={handleInputChange}
                      placeholder="e.g. 38.2"
                      required
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition"
                    />
                    <div className="text-[10px] text-slate-400 mt-1">Safe threshold: 0 - 40 µg/m³</div>
                  </div>

                  {/* SO2 */}
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <label className="text-xs font-bold text-navy-900">
                        SO₂ <span className="text-slate-400 font-normal">(Sulfur Dioxide)</span>
                      </label>
                      <span className="text-[11px] font-mono text-teal-700 bg-teal-50 px-1.5 py-0.5 rounded">µg/m³</span>
                    </div>
                    <input
                      type="number"
                      step="0.01"
                      min="0"
                      name="so2"
                      value={inputs.so2}
                      onChange={handleInputChange}
                      placeholder="e.g. 18.6"
                      required
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition"
                    />
                    <div className="text-[10px] text-slate-400 mt-1">Safe threshold: 0 - 40 µg/m³</div>
                  </div>

                  {/* CO */}
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <label className="text-xs font-bold text-navy-900">
                        CO <span className="text-slate-400 font-normal">(Carbon Monoxide)</span>
                      </label>
                      <span className="text-[11px] font-mono text-teal-700 bg-teal-50 px-1.5 py-0.5 rounded">mg/m³</span>
                    </div>
                    <input
                      type="number"
                      step="0.01"
                      min="0"
                      name="co"
                      value={inputs.co}
                      onChange={handleInputChange}
                      placeholder="e.g. 0.95"
                      required
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition"
                    />
                    <div className="text-[10px] text-slate-400 mt-1">Safe threshold: 0 - 2 mg/m³</div>
                  </div>

                  {/* O3 */}
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <label className="text-xs font-bold text-navy-900">
                        O₃ <span className="text-slate-400 font-normal">(Ozone)</span>
                      </label>
                      <span className="text-[11px] font-mono text-teal-700 bg-teal-50 px-1.5 py-0.5 rounded">µg/m³</span>
                    </div>
                    <input
                      type="number"
                      step="0.01"
                      min="0"
                      name="o3"
                      value={inputs.o3}
                      onChange={handleInputChange}
                      placeholder="e.g. 42.1"
                      required
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition"
                    />
                    <div className="text-[10px] text-slate-400 mt-1">Safe threshold: 0 - 50 µg/m³</div>
                  </div>

                  {/* Temperature */}
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <label className="text-xs font-bold text-navy-900">
                        Temperature
                      </label>
                      <span className="text-[11px] font-mono text-teal-700 bg-teal-50 px-1.5 py-0.5 rounded">°C</span>
                    </div>
                    <input
                      type="number"
                      step="0.1"
                      name="temperature"
                      value={inputs.temperature}
                      onChange={handleInputChange}
                      placeholder="e.g. 26.0"
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition"
                    />
                  </div>

                  {/* Humidity */}
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <label className="text-xs font-bold text-navy-900">
                        Relative Humidity
                      </label>
                      <span className="text-[11px] font-mono text-teal-700 bg-teal-50 px-1.5 py-0.5 rounded">%</span>
                    </div>
                    <input
                      type="number"
                      step="1"
                      min="0"
                      max="100"
                      name="humidity"
                      value={inputs.humidity}
                      onChange={handleInputChange}
                      placeholder="e.g. 62"
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition"
                    />
                  </div>

                </div>

                {/* Action Buttons */}
                <div className="flex items-center gap-3 pt-2">
                  <button
                    type="submit"
                    disabled={loading}
                    className="flex-1 py-3 px-6 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-500 hover:to-emerald-500 shadow-md shadow-teal-600/20 transition flex items-center justify-center gap-2"
                  >
                    {loading ? (
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <>
                        <Zap className="w-4 h-4" />
                        <span>Predict Air Quality</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="py-3 px-4 rounded-xl text-xs font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 border border-slate-200/80 transition flex items-center gap-1.5"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Clear</span>
                  </button>
                </div>

              </form>
            </GlassCard>
          </div>

          {/* Right Column: Prediction Output Card */}
          <div className="lg:col-span-5">
            <GlassCard className="p-6 sm:p-8 border-teal-200/80 bg-white">
              
              {/* Card Header */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-teal-600" />
                  <span className="text-xs font-bold uppercase tracking-wider text-navy-900">
                    Predicted AQI Output
                  </span>
                </div>
                <button
                  type="button"
                  onClick={onOpenAqiModal}
                  className="text-xs font-semibold text-teal-700 hover:underline flex items-center gap-1"
                >
                  <Info className="w-3.5 h-3.5" />
                  Scale Guide
                </button>
              </div>

              {/* Gauge & Main AQI Display */}
              <div className="my-4">
                <AqiGauge
                  aqi={prediction ? prediction.aqi : 0}
                  category={prediction ? prediction.category : "Good"}
                  color={prediction ? prediction.color : "#22C55E"}
                />
              </div>

              {/* Category Pill Banner */}
              {prediction && (
                <div className="text-center mb-5">
                  <span
                    className={`inline-block px-4 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider border shadow-xs ${prediction.badgeClass}`}
                  >
                    Category: {prediction.category}
                  </span>
                  <div className="text-xs text-slate-500 mt-1 font-medium">
                    Dominant Pollutant: <strong className="text-navy-900">{prediction.dominantPollutant}</strong>
                  </div>
                </div>
              )}

              {/* Health Advisory */}
              {prediction && (
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/70 text-xs text-slate-700 mb-4">
                  <div className="font-bold text-navy-900 flex items-center gap-1.5 mb-1">
                    <ShieldCheck className="w-4 h-4 text-teal-600 shrink-0" />
                    Health Impact & Guidance
                  </div>
                  <p className="leading-relaxed text-slate-600 mb-1.5">
                    {prediction.description}
                  </p>
                  <p className="font-semibold text-teal-900 leading-relaxed bg-teal-50/80 p-2 rounded-lg border border-teal-100">
                    <strong>Action:</strong> {prediction.advisory}
                  </p>
                </div>
              )}

              {/* Sub-Indices Breakdown */}
              {prediction && prediction.subIndices && (
                <div className="pt-3 border-t border-slate-100">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">
                    Estimated Pollutant Sub-Indices
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {Object.entries(prediction.subIndices).map(([key, val]) => (
                      <div key={key} className="p-2 rounded-xl bg-slate-50 text-center border border-slate-100">
                        <div className="text-[10px] text-slate-500 font-bold">{key}</div>
                        <div className="text-xs font-extrabold text-navy-900">{val}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Model Notice / Backend Integration Callout */}
              <div className="mt-5 p-3 rounded-xl bg-teal-50/60 border border-teal-200/70 text-[11px] text-teal-900 leading-tight">
                <span className="font-bold block mb-0.5">ℹ️ System Integration Note:</span>
                {prediction ? prediction.notice : "Demo estimate. Connect your trained ML model/API here."}
              </div>

              {/* Flask API Integration Modal / Toggle */}
              <div className="mt-3 text-center">
                <button
                  type="button"
                  onClick={() => setShowApiSnippet(!showApiSnippet)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-teal-700 transition"
                >
                  <Code2 className="w-3.5 h-3.5" />
                  <span>{showApiSnippet ? "Hide Python Backend API Code" : "How to connect Python ML backend (Flask/FastAPI)?"}</span>
                </button>
              </div>

              {/* Collapsible API Snippet */}
              <AnimatePresence>
                {showApiSnippet && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-3 p-3 bg-navy-900 text-slate-200 rounded-xl text-[11px] font-mono overflow-x-auto border border-white/10"
                  >
                    <div className="flex justify-between items-center pb-2 mb-2 border-b border-white/10">
                      <span className="text-teal-400 font-bold">app.py (Flask Endpoint)</span>
                      <button
                        onClick={copyFlaskSnippet}
                        className="flex items-center gap-1 text-[10px] px-2 py-0.5 bg-white/10 hover:bg-white/20 rounded text-white"
                      >
                        {copied ? <CheckCircle className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                        <span>{copied ? "Copied" : "Copy"}</span>
                      </button>
                    </div>
                    <pre className="text-[10px] text-slate-300 leading-snug">
{`from flask import Flask, request, jsonify
import joblib

app = Flask(__name__)
model = joblib.load('air_quality_model.pkl')

@app.route('/api/predict', methods=['POST'])
def predict():
    d = request.json
    X = [[d['pm25'], d['pm10'], d['no2'], d['so2'], d['co'], d['o3']]]
    aqi = float(model.predict(X)[0])
    return jsonify({'aqi': round(aqi, 2)})`}
                    </pre>
                  </motion.div>
                )}
              </AnimatePresence>

            </GlassCard>
          </div>

        </div>

      </div>
    </section>
  );
}
