import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustedPartners from './components/TrustedPartners';
import Features from './components/Features';
import WorkflowPipeline from './components/WorkflowPipeline';
import Pricing from './components/Pricing';
import CallToAction from './components/CallToAction';
import Footer from './components/Footer';
import ConsoleModal from './components/ConsoleModal';

export default function App() {
  const [consoleOpen, setConsoleOpen] = useState(false);
  const [consoleMode, setConsoleMode] = useState('launch');

  const handleOpenConsole = (mode = 'launch') => {
    setConsoleMode(mode);
    setConsoleOpen(true);
  };

  const handleCloseConsole = () => {
    setConsoleOpen(false);
  };

  return (
    <div className="min-h-screen bg-surface text-on-surface flex flex-col relative selection:bg-primary-container selection:text-on-primary">
      {/* Top Navbar */}
      <Navbar onOpenConsole={handleOpenConsole} />

      {/* Main Body */}
      <main className="w-full pt-20 flex-1">
        {/* Hero with HUD Telemetry Visual */}
        <Hero 
          onOpenConsole={handleOpenConsole}
          onScheduleDemo={() => handleOpenConsole('demo')} 
        />

        {/* Trusted By strip */}
        <TrustedPartners />

        {/* 3-Column Features Grid with Interactive Widgets */}
        <Features onSelectFeature={handleOpenConsole} />

        {/* 3-Step Interactive Architecture & Process */}
        <WorkflowPipeline />

        {/* Glassmorphic Pricing Section */}
        <Pricing onSelectPlan={() => handleOpenConsole('pricing')} />

        {/* High Conversion Cosmic Call-To-Action */}
        <CallToAction 
          onGetStarted={() => handleOpenConsole('launch')} 
          onContactEngineers={() => handleOpenConsole('contact')} 
        />
      </main>

      {/* Aerospace Footer */}
      <Footer />

      {/* Interactive Trajectory Console Modal */}
      <ConsoleModal 
        isOpen={consoleOpen} 
        onClose={handleCloseConsole} 
        initialMode={consoleMode} 
      />
    </div>
  );
}
