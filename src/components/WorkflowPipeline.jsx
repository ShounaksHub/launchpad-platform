import React, { useState } from 'react';
import { Layers, Cpu, Rocket, Copy, Check, Terminal, Play, CheckCircle } from 'lucide-react';

export default function WorkflowPipeline() {
  const [copied, setCopied] = useState(false);
  const [simRunning, setSimRunning] = useState(false);
  const [simProgress, setSimProgress] = useState(100);

  const copyCommand = () => {
    navigator.clipboard.writeText('launchpad config --mass 850kg --orbit LEO --inclination 51.6deg');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const triggerSimulation = () => {
    if (simRunning) return;
    setSimRunning(true);
    setSimProgress(0);
    const interval = setInterval(() => {
      setSimProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setSimRunning(false);
          return 100;
        }
        return prev + 25;
      });
    }, 200);
  };

  return (
    <section className="w-full bg-surface-container-lowest/90 border-y border-outline-variant/15 py-24 relative" id="flight-architecture">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-secondary-container/20 border border-secondary/30 text-secondary font-mono text-xs font-semibold uppercase tracking-wider mb-4">
            MISSION WORKFLOW PIPELINE
          </div>
          <h2 className="font-headline text-3xl sm:text-5xl font-bold tracking-tight text-on-surface">
            From Payload Integration to Orbital Insertion
          </h2>
          <p className="font-body text-base sm:text-lg text-on-surface-variant max-w-2xl mt-4">
            Three streamlined phases engineered to reduce launch preparation lead times from months down to hours.
          </p>
        </div>

        {/* 3 Step Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Subtle Connecting Line for Desktop */}
          <div className="hidden md:block absolute top-1/2 left-20 right-20 h-0.5 bg-gradient-to-r from-primary via-secondary to-tertiary -translate-y-12 -z-0 opacity-25" />

          {/* Step 1 */}
          <div className="relative z-10 flex flex-col p-8 rounded-2xl bg-surface-container/70 border border-outline-variant/30 backdrop-blur-xl shadow-xl hover:border-primary/50 transition-all duration-300">
            <div className="flex items-center justify-between mb-6">
              <span className="font-headline text-4xl font-mono font-bold text-primary/40">
                01
              </span>
              <div className="w-12 h-12 rounded-xl bg-primary/20 border border-primary/30 flex items-center justify-center text-primary shadow-[0_0_15px_rgba(183,109,255,0.3)]">
                <Layers className="w-6 h-6" />
              </div>
            </div>

            <h3 className="font-headline text-xl font-bold text-on-surface mb-2">
              Configure Payload & Trajectory
            </h3>
            <p className="font-body text-sm text-on-surface-variant mb-6 leading-relaxed flex-1">
              Define launch vehicle parameters, payload mass distribution, targeted orbital inclination, and apogee targets via unified REST and gRPC endpoints.
            </p>

            <div className="mt-auto py-2.5 px-3 rounded-lg bg-surface-container-low border border-outline-variant/20 font-mono text-xs text-primary flex items-center justify-between">
              <span className="truncate">&gt; launchpad config --mass 850kg</span>
              <button 
                onClick={copyCommand}
                className="ml-2 text-on-surface-variant hover:text-primary transition-colors"
                title="Copy CLI snippet"
              >
                {copied ? <Check className="w-4 h-4 text-primary" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Step 2 */}
          <div className="relative z-10 flex flex-col p-8 rounded-2xl bg-surface-container/70 border border-outline-variant/30 backdrop-blur-xl shadow-xl hover:border-secondary/50 transition-all duration-300">
            <div className="flex items-center justify-between mb-6">
              <span className="font-headline text-4xl font-mono font-bold text-secondary/40">
                02
              </span>
              <div className="w-12 h-12 rounded-xl bg-secondary/20 border border-secondary/30 flex items-center justify-center text-secondary shadow-[0_0_15px_rgba(56,189,248,0.3)]">
                <Cpu className="w-6 h-6" />
              </div>
            </div>

            <h3 className="font-headline text-xl font-bold text-on-surface mb-2">
              Simulate & Certify
            </h3>
            <p className="font-body text-sm text-on-surface-variant mb-6 leading-relaxed flex-1">
              Run 100,000+ Monte Carlo simulations against real-time solar weather, upper-atmospheric density models, and orbital debris cluster databases.
            </p>

            <div className="mt-auto py-2.5 px-3 rounded-lg bg-surface-container-low border border-outline-variant/20 font-mono text-xs text-secondary flex items-center justify-between">
              <span className="truncate">
                {simRunning ? `SIMULATING (${simProgress}%)` : `> SIM: 100K PASS (99.99%)`}
              </span>
              <button
                onClick={triggerSimulation}
                className="ml-2 text-secondary hover:text-white transition-colors"
                title="Re-run Simulation"
              >
                <Play className={`w-4 h-4 ${simRunning ? 'animate-spin' : ''}`} />
              </button>
            </div>
          </div>

          {/* Step 3 */}
          <div className="relative z-10 flex flex-col p-8 rounded-2xl bg-surface-container/70 border border-outline-variant/30 backdrop-blur-xl shadow-xl hover:border-tertiary/50 transition-all duration-300">
            <div className="flex items-center justify-between mb-6">
              <span className="font-headline text-4xl font-mono font-bold text-tertiary/40">
                03
              </span>
              <div className="w-12 h-12 rounded-xl bg-tertiary/20 border border-tertiary/30 flex items-center justify-center text-tertiary shadow-[0_0_15px_rgba(232,121,249,0.3)]">
                <Rocket className="w-6 h-6" />
              </div>
            </div>

            <h3 className="font-headline text-xl font-bold text-on-surface mb-2">
              Execute Autonomous Mission
            </h3>
            <p className="font-body text-sm text-on-surface-variant mb-6 leading-relaxed flex-1">
              Hand over telemetry to the LaunchPad flight engine for continuous tracking, stage separation monitoring, and autonomous fairing deployment.
            </p>

            <div className="mt-auto py-2.5 px-3 rounded-lg bg-surface-container-low border border-outline-variant/20 font-mono text-xs text-tertiary flex items-center justify-between">
              <span className="truncate">&gt; AUTO_EXEC: DEPLOY NOMINAL</span>
              <CheckCircle className="w-4 h-4 text-tertiary shrink-0 ml-2" />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
