import React from 'react';
import { Wind, Github, Heart, ArrowUp, Users, UserCheck } from 'lucide-react';
import { projectMeta } from '../data/projectData';

export default function Footer({ onOpenAqiModal }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-navy-900 text-white pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800">
          
          {/* Col 1: Brand & Description */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-teal-500 to-emerald-400 text-navy-900 flex items-center justify-center font-bold">
                <Wind className="w-5 h-5 text-navy-900" />
              </div>
              <div>
                <span className="text-lg font-extrabold tracking-tight block leading-tight text-white">
                  AirQuality<span className="text-teal-400">.ML</span>
                </span>
                <span className="text-[10px] text-slate-400 font-medium uppercase tracking-wider block">
                  Environmental Prediction System
                </span>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed max-w-sm mb-4">
              A comprehensive machine learning research project for environmental pollutant analysis and real-time Air Quality Index regression.
            </p>

            <div className="text-[11px] text-slate-500 font-medium">
              Academic Project • {projectMeta.academicYear} • {projectMeta.department}
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-teal-400 mb-4">
              Quick Navigation
            </h4>
            <ul className="space-y-2 text-xs text-slate-300">
              <li><a href="#hero" className="hover:text-teal-300 transition">Home</a></li>
              <li><a href="#problem" className="hover:text-teal-300 transition">Problem Statement</a></li>
              <li><a href="#how-it-works" className="hover:text-teal-300 transition">How It Works</a></li>
              <li><a href="#predict" className="hover:text-teal-300 transition font-bold text-teal-300">Predict AQI</a></li>
              <li><a href="#dashboard" className="hover:text-teal-300 transition">Data Dashboard</a></li>
              <li><a href="#algorithms" className="hover:text-teal-300 transition">ML Algorithms</a></li>
              <li><a href="#dataset" className="hover:text-teal-300 transition">Dataset & Features</a></li>
              <li><a href="#evaluation" className="hover:text-teal-300 transition">Evaluation Metrics</a></li>
              <li><a href="#deployment" className="hover:text-teal-300 transition">Deployment Architecture</a></li>
            </ul>
          </div>

          {/* Col 3: Team Members Placeholders */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-teal-400 mb-4 flex items-center gap-1.5">
              <Users className="w-4 h-4" />
              Project Team (Editable)
            </h4>
            <div className="space-y-2 text-xs text-slate-300">
              {projectMeta.teamMembers.map((member, idx) => (
                <div key={idx} className="p-2 rounded-lg bg-navy-800/60 border border-slate-700/60">
                  <div className="font-semibold text-white">{member.name}</div>
                  <div className="text-[10px] text-slate-400">{member.rollNo} • {member.role}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Col 4: Project Guide / Supervisor */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-teal-400 mb-4 flex items-center gap-1.5">
              <UserCheck className="w-4 h-4" />
              Project Supervisor
            </h4>
            <div className="p-3 rounded-xl bg-navy-800/80 border border-slate-700/80 mb-4">
              <div className="font-bold text-white text-xs">{projectMeta.guide.name}</div>
              <div className="text-[11px] text-teal-300 mt-0.5">{projectMeta.guide.designation}</div>
              <div className="text-[10px] text-slate-400 mt-0.5">{projectMeta.guide.department}</div>
            </div>

            <button
              onClick={onOpenAqiModal}
              className="w-full py-2 px-3 rounded-lg bg-teal-500/10 hover:bg-teal-500/20 text-teal-300 border border-teal-500/30 text-xs font-semibold transition text-center"
            >
              Open AQI Scale Standards Guide
            </button>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} {projectMeta.title}. Built for College Project Demonstration.
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1.5 text-slate-400 hover:text-white transition py-1 px-3 rounded-lg bg-navy-800 hover:bg-navy-700 border border-slate-700"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
