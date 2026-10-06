import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  AreaChart,
  Area
} from 'recharts';
import {
  BarChart3,
  TrendingUp,
  PieChart as PieIcon,
  Activity,
  Calendar,
  Layers,
  Filter,
  Info
} from 'lucide-react';
import { dashboardSampleData } from '../data/projectData';
import SectionHeading from './ui/SectionHeading';
import GlassCard from './ui/GlassCard';

export default function Dashboard() {
  const [selectedPollutant, setSelectedPollutant] = useState('all');

  return (
    <section id="dashboard" className="py-20 lg:py-28 relative bg-slate-50/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading with Sample Data Badge */}
        <div className="relative">
          <SectionHeading
            eyebrow="ANALYTICAL DASHBOARD"
            title="Environmental Data & Trends"
            subtitle="Explore atmospheric pollutant behavior, historical trends, and simulated air quality dynamics."
          />
        </div>

        {/* 4 Summary KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {dashboardSampleData.kpis.map((kpi, idx) => (
            <GlassCard key={idx} className="p-5 border-slate-200/80 bg-white flex flex-col justify-between">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  {kpi.title}
                </span>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200">
                  Sample data
                </span>
              </div>
              <div>
                <div className={`text-2xl sm:text-3xl font-extrabold ${kpi.color} tracking-tight`}>
                  {kpi.value}
                </div>
                <div className="flex items-center justify-between text-xs text-slate-500 mt-2 pt-2 border-t border-slate-100">
                  <span className="font-semibold text-slate-700">{kpi.status}</span>
                  <span className="text-[11px] text-slate-400">{kpi.change}</span>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>

        {/* Filter Controls Row */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 p-4 bg-white rounded-2xl border border-slate-200/80 shadow-2xs">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-teal-600" />
            <span className="text-xs font-bold uppercase tracking-wider text-navy-900">
              Chart Filter:
            </span>
            <select
              value={selectedPollutant}
              onChange={(e) => setSelectedPollutant(e.target.value)}
              className="text-xs font-semibold px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
            >
              <option value="all">All Pollutants (PM2.5, PM10, NO₂, CO, O₃)</option>
              <option value="pm25">PM2.5 Focus</option>
              <option value="pm10">PM10 Focus</option>
              <option value="no2">NO₂ Focus</option>
            </select>
          </div>

          <div className="inline-flex items-center gap-1.5 text-xs text-slate-500 font-medium bg-slate-100 px-3 py-1 rounded-full">
            <Info className="w-3.5 h-3.5 text-teal-600" />
            <span>Driven from <code>src/data/projectData.js</code> (Sample Data)</span>
          </div>
        </div>

        {/* Charts Grid Row 1: Line Chart & 7-Day Forecast Bar Chart */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-8">
          
          {/* 24-Hour Diurnal Pollutant Trend (Line / Area Chart) */}
          <div className="lg:col-span-7">
            <GlassCard className="p-6 border-slate-200/80 bg-white">
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-teal-600" />
                  <div>
                    <h3 className="text-base font-bold text-navy-900">24-Hour Atmospheric Pollutant Trend</h3>
                    <p className="text-xs text-slate-500">Hourly diurnal cycle illustrating traffic and photochemical peaks</p>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase bg-amber-50 text-amber-700 border border-amber-200">
                  Sample data
                </span>
              </div>

              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={dashboardSampleData.hourlyTrends} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorAqi" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="5%" stopColor="#0D9488" stopOpacity={0.4}/>
                        <stop offset="95%" stopColor="#0D9488" stopOpacity={0.0}/>
                      </linearGradient>
                      <linearGradient id="colorPm25" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="5%" stopColor="#EF4444" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#EF4444" stopOpacity={0.0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                    <XAxis dataKey="time" tick={{ fontSize: 11, fill: '#64748B' }} />
                    <YAxis tick={{ fontSize: 11, fill: '#64748B' }} />
                    <Tooltip
                      contentStyle={{ backgroundColor: '#0B1F3A', borderRadius: '12px', border: 'none', color: '#fff', fontSize: '12px' }}
                    />
                    <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
                    {(selectedPollutant === 'all' || selectedPollutant === 'pm25') && (
                      <Area type="monotone" dataKey="pm25" name="PM2.5 (µg/m³)" stroke="#EF4444" strokeWidth={2.5} fillOpacity={1} fill="url(#colorPm25)" />
                    )}
                    {(selectedPollutant === 'all' || selectedPollutant === 'pm10') && (
                      <Line type="monotone" dataKey="pm10" name="PM10 (µg/m³)" stroke="#F59E0B" strokeWidth={2} dot={{ r: 3 }} />
                    )}
                    {selectedPollutant === 'all' && (
                      <Area type="monotone" dataKey="aqi" name="Composite AQI" stroke="#0D9488" strokeWidth={3} fillOpacity={1} fill="url(#colorAqi)" />
                    )}
                    {(selectedPollutant === 'all' || selectedPollutant === 'no2') && (
                      <Line type="monotone" dataKey="no2" name="NO₂ (µg/m³)" stroke="#3B82F6" strokeWidth={2} strokeDasharray="4 4" />
                    )}
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </GlassCard>
          </div>

          {/* 7-Day Predicted AQI Comparison (Bar Chart) */}
          <div className="lg:col-span-5">
            <GlassCard className="p-6 border-slate-200/80 bg-white">
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-teal-600" />
                  <div>
                    <h3 className="text-base font-bold text-navy-900">7-Day Weekly AQI Projection</h3>
                    <p className="text-xs text-slate-500">Day-by-day simulated air quality levels</p>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase bg-amber-50 text-amber-700 border border-amber-200">
                  Sample data
                </span>
              </div>

              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={dashboardSampleData.sevenDayForecast} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                    <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#64748B' }} />
                    <YAxis tick={{ fontSize: 11, fill: '#64748B' }} />
                    <Tooltip
                      contentStyle={{ backgroundColor: '#0B1F3A', borderRadius: '12px', border: 'none', color: '#fff', fontSize: '12px' }}
                    />
                    <Bar dataKey="aqi" name="Predicted AQI" radius={[8, 8, 0, 0]}>
                      {dashboardSampleData.sevenDayForecast.map((entry, index) => {
                        const barColor = entry.aqi > 150 ? '#EF4444' : entry.aqi > 100 ? '#F59E0B' : '#10B981';
                        return <Cell key={`cell-${index}`} fill={barColor} />;
                      })}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </GlassCard>
          </div>

        </div>

        {/* Charts Grid Row 2: Pollutant Contribution Donut & Radar Chart */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Pollutant Contribution Breakdown (Donut Pie) */}
          <div className="lg:col-span-6">
            <GlassCard className="p-6 border-slate-200/80 bg-white">
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <PieIcon className="w-5 h-5 text-teal-600" />
                  <div>
                    <h3 className="text-base font-bold text-navy-900">Pollutant Risk Contribution Share</h3>
                    <p className="text-xs text-slate-500">Percentage share of health index drivers</p>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase bg-amber-50 text-amber-700 border border-amber-200">
                  Sample data
                </span>
              </div>

              <div className="h-64 w-full flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={dashboardSampleData.pollutantShare}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={90}
                      paddingAngle={4}
                      dataKey="value"
                    >
                      {dashboardSampleData.pollutantShare.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={{ backgroundColor: '#0B1F3A', borderRadius: '12px', border: 'none', color: '#fff', fontSize: '12px' }} />
                    <Legend wrapperStyle={{ fontSize: '11px' }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </GlassCard>
          </div>

          {/* Environmental Severity Radar */}
          <div className="lg:col-span-6">
            <GlassCard className="p-6 border-slate-200/80 bg-white">
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <Activity className="w-5 h-5 text-teal-600" />
                  <div>
                    <h3 className="text-base font-bold text-navy-900">Multi-Pollutant Severity Radar</h3>
                    <p className="text-xs text-slate-500">Current levels mapped against baseline safety thresholds</p>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase bg-amber-50 text-amber-700 border border-amber-200">
                  Sample data
                </span>
              </div>

              <div className="h-64 w-full flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius={80} data={dashboardSampleData.radarMetrics}>
                    <PolarGrid stroke="#E2E8F0" />
                    <PolarAngleAxis dataKey="subject" tick={{ fontSize: 10, fill: '#64748B' }} />
                    <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fontSize: 9, fill: '#94A3B8' }} />
                    <Radar name="Current Readings" dataKey="current" stroke="#0D9488" fill="#0D9488" fillOpacity={0.4} />
                    <Radar name="Baseline Safe Limit" dataKey="baseline" stroke="#10B981" fill="#10B981" fillOpacity={0.2} />
                    <Legend wrapperStyle={{ fontSize: '11px' }} />
                    <Tooltip contentStyle={{ backgroundColor: '#0B1F3A', borderRadius: '12px', border: 'none', color: '#fff', fontSize: '12px' }} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </GlassCard>
          </div>

        </div>

      </div>
    </section>
  );
}
