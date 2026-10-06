import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProblemSection from './components/ProblemSection';
import HowItWorks from './components/HowItWorks';
import PredictForm from './components/PredictForm';
import Dashboard from './components/Dashboard';
import Algorithms from './components/Algorithms';
import DatasetSection from './components/DatasetSection';
import Evaluation from './components/Evaluation';
import Deployment from './components/Deployment';
import Footer from './components/Footer';
import AqiScaleModal from './components/ui/AqiScaleModal';

export default function App() {
  const [aqiModalOpen, setAqiModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-navy-900 flex flex-col font-sans selection:bg-teal-100 selection:text-teal-900">
      {/* Top Sticky Glass Navigation */}
      <Navbar onOpenAqiModal={() => setAqiModalOpen(true)} />

      {/* Main Content Sections */}
      <main className="flex-grow">
        <Hero onOpenAqiModal={() => setAqiModalOpen(true)} />
        <ProblemSection />
        <HowItWorks />
        <PredictForm onOpenAqiModal={() => setAqiModalOpen(true)} />
        <Dashboard />
        <Algorithms />
        <DatasetSection />
        <Evaluation />
        <Deployment />
      </main>

      {/* Footer */}
      <Footer onOpenAqiModal={() => setAqiModalOpen(true)} />

      {/* Global AQI Health Scale Reference Modal */}
      <AqiScaleModal
        isOpen={aqiModalOpen}
        onClose={() => setAqiModalOpen(false)}
      />
    </div>
  );
}
