import React, { useState, useEffect } from 'react';
import { ArrowRight, Play, Satellite, Radio, Activity, Disc, Sparkles, Rocket } from 'lucide-react';

export default function Hero({ onOpenConsole, onScheduleDemo }) {
  // Live flight telemetry state simulation
  const [altitude, setAltitude] = useState(124.5);
  const [speed, setSpeed] = useState(7.98);
  const [thrust, setThrust] = useState(98);
  const [flightTime, setFlightTime] = useState({ h: 0, m: 14, s: 38 });
  const [activeTab, setActiveTab] = useState('telemetry');

  useEffect(() => {
    const timer = setInterval(() => {
      setFlightTime(prev => {
        let s = prev.s + 1;
        let m = prev.m;
        let h = prev.h;
        if (s >= 60) {
          s = 0;
          m += 1;
        }
        if (m >= 60) {
          m = 0;
          h += 1;
        }
        return { h, m, s };
      });

      // Subtle live telemetry oscillation
      setAltitude(prev => Number((prev + (Math.random() * 0.1 - 0.04)).toFixed(1)));
      setSpeed(prev => Number((prev + (Math.random() * 0.02 - 0.009)).toFixed(2)));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (v) => String(v).padStart(2, '0');

  return (
    <section id="mission-control" className="relative w-full max-w-7xl mx-auto px-6 lg:px-12 pt-12 pb-20 flex flex-col items-center text-center">
      {/* Dynamic Atmospheric Glows */}
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-gradient-to-b from-primary-container/20 via-primary/10 to-transparent blur-[140px] pointer-events-none -z-10" />
      <div className="absolute top-[800px] -left-48 w-[600px] h-[600px] bg-secondary-container/15 blur-[160px] pointer-events-none -z-10" />
      
      {/* Live Badge */}
      <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-surface-container-high/80 border border-primary/30 backdrop-blur-md shadow-[0_0_25px_rgba(183,109,255,0.25)] mb-8 hover:border-primary/60 transition-colors">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-80" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
        </span>
        <span className="font-label text-xs text-primary-fixed uppercase tracking-wider font-semibold">
          V3.4 MISSION ORCHESTRATION ENGINE LIVE
        </span>
        <Satellite className="w-3.5 h-3.5 text-secondary animate-pulse" />
      </div>

      {/* Main Headline */}
      <h1 className="font-headline text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight leading-[1.08] mb-6 max-w-5xl">
        Next-Generation Orbital Logistics &{' '}
        <span className="bg-gradient-to-r from-primary via-tertiary to-secondary bg-clip-text text-transparent drop-shadow-[0_0_35px_rgba(183,109,255,0.35)]">
          Payload Deployment Platform
        </span>
      </h1>

      {/* Subtitle */}
      <p className="font-body text-lg text-on-surface-variant max-w-3xl leading-relaxed mb-10">
        Automated flight trajectory calculations, sub-millisecond satellite telemetry sync, and commercial launch manifest coordination engineered for critical low-Earth and lunar logistics.
      </p>

      {/* Primary Action Buttons */}
      <div className="flex flex-col sm:flex-row items-center gap-4 mb-16 w-full sm:w-auto">
        <a 
          href="#pricing"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 font-label text-sm px-8 py-4 rounded-lg bg-gradient-to-r from-primary-container to-inverse-primary text-on-primary font-bold shadow-[0_0_30px_rgba(183,109,255,0.45)] hover:shadow-[0_0_45px_rgba(183,109,255,0.65)] hover:scale-[1.02] active:scale-[0.99] transition-all"
        >
          <span>Get Started</span>
          <ArrowRight className="w-4 h-4" />
        </a>
        <button 
          onClick={onScheduleDemo}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 font-label text-sm px-6 py-4 rounded-lg bg-surface-container-high/60 hover:bg-surface-container-high text-on-surface backdrop-blur-md shadow-lg border border-outline-variant/30 hover:border-secondary/40 transition-all"
        >
          <Play className="w-4 h-4 text-secondary fill-secondary" />
          <span>Schedule Demo Flight</span>
        </button>
      </div>

      {/* Key Metrics Ribbon */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 w-full max-w-5xl p-4 rounded-xl bg-surface-container-lowest/80 border border-outline-variant/20 backdrop-blur-xl shadow-[0_12px_40px_rgba(0,0,0,0.6)] mb-16">
        <div className="flex flex-col items-center justify-center p-3 border-r border-outline-variant/10 last:border-none">
          <span className="font-headline text-3xl font-bold text-primary tracking-tight">99.98%</span>
          <span className="font-label text-xs uppercase tracking-wider text-on-surface-variant mt-1">
            Launch Reliability
          </span>
        </div>
        <div className="flex flex-col items-center justify-center p-3 border-r border-outline-variant/10 last:border-none">
          <span className="font-headline text-3xl font-bold text-secondary tracking-tight">420+</span>
          <span className="font-label text-xs uppercase tracking-wider text-on-surface-variant mt-1">
            Satellites Deployed
          </span>
        </div>
        <div className="flex flex-col items-center justify-center p-3 border-r border-outline-variant/10 last:border-none">
          <span className="font-headline text-3xl font-bold text-tertiary tracking-tight">&lt; 12ms</span>
          <span className="font-label text-xs uppercase tracking-wider text-on-surface-variant mt-1">
            Telemetry Latency
          </span>
        </div>
        <div className="flex flex-col items-center justify-center p-3">
          <span className="font-headline text-3xl font-bold text-primary-fixed tracking-tight">$1.4B</span>
          <span className="font-label text-xs uppercase tracking-wider text-on-surface-variant mt-1">
            Cargo Secured
          </span>
        </div>
      </div>

      {/* Telemetry Flight Console Visual Preview */}
      <div className="relative w-full rounded-2xl overflow-hidden shadow-[0_25px_80px_rgba(0,0,0,0.85)] border border-primary/20 bg-surface-container-lowest">
        {/* HUD Top Nav Glass Strip */}
        <div className="w-full bg-surface-container-low/90 backdrop-blur-md px-6 py-3 flex items-center justify-between z-20 relative border-b border-outline-variant/20">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded-full bg-error/80 cursor-pointer" />
              <div className="w-3 h-3 rounded-full bg-tertiary-container/80 cursor-pointer" />
              <div className="w-3 h-3 rounded-full bg-secondary-container/80 cursor-pointer" />
            </div>
            <span className="font-mono text-xs uppercase tracking-widest text-on-surface-variant flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
              CONSOLE: ORBITAL_TELEMETRY_AEGIS_04
            </span>
          </div>

          <div className="flex items-center gap-6 font-mono text-xs text-on-surface-variant hidden md:flex">
            <span className="text-secondary font-semibold flex items-center gap-1.5">
              <Radio className="w-3.5 h-3.5 text-secondary animate-pulse" />
              LINK: DSN_GOLDSTONE_RELAY
            </span>
            <span className="text-on-surface">CARRIER: 14.28 GHz</span>
            <span className="text-primary font-semibold flex items-center gap-1">
              <Activity className="w-3.5 h-3.5" />
              T+ {formatTime(flightTime.h)}:{formatTime(flightTime.m)}:{formatTime(flightTime.s)}
            </span>
          </div>
        </div>

        {/* Main Flight Visual Container */}
        <div className="relative w-full aspect-[16/9] min-h-[460px] lg:min-h-[560px] bg-surface-container-lowest overflow-hidden">
          {/* Space Flight Visual Backdrop */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-surface-container-high/40 via-surface-container-lowest to-surface-container-lowest">
            {/* Visual orbital grid lines */}
            <div className="absolute inset-0 bg-micro-grid opacity-60"></div>
            
            {/* Rendered Planet / Orbit Silhouette */}
            <div className="absolute -bottom-48 left-1/2 -translate-x-1/2 w-[900px] h-[500px] rounded-[100%] bg-gradient-to-t from-secondary/10 via-primary/5 to-transparent border-t border-secondary/30 blur-sm pointer-events-none"></div>
            
            {/* Satellite / Vehicle Graphic Representation */}
            <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
              <div className="relative flex items-center justify-center">
                <div className="w-32 h-32 rounded-full border border-primary/20 animate-ping opacity-25"></div>
                <div className="absolute w-24 h-24 rounded-full border border-secondary/40 animate-pulse"></div>
                <div className="absolute w-16 h-16 rounded-full bg-gradient-to-br from-primary/30 to-secondary/30 backdrop-blur-md flex items-center justify-center border border-primary/50 shadow-[0_0_30px_rgba(183,109,255,0.6)]">
                  <Rocket className="w-8 h-8 text-on-surface transform rotate-45" />
                </div>
              </div>
              <div className="mt-4 px-3 py-1 rounded bg-surface-container-high/80 border border-primary/40 font-mono text-xs text-primary-fixed flex items-center gap-1.5 shadow-lg">
                <Disc className="w-3 h-3 text-secondary animate-spin" />
                AEGIS-04 // ASCENT PASS
              </div>
            </div>
          </div>

          {/* Vignette & scanlines */}
          <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest via-transparent to-surface-container-lowest/40 pointer-events-none" />

          {/* Telemetry HUD Node - Left Overlay */}
          <div className="absolute top-6 left-6 p-4 rounded-xl bg-surface-container-lowest/85 backdrop-blur-md max-w-xs text-left shadow-2xl border border-outline-variant/30">
            <div className="flex items-center justify-between mb-3 border-b border-outline-variant/20 pb-2">
              <span className="font-mono text-xs uppercase tracking-wider text-secondary font-semibold flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-secondary"></span>
                FLIGHT VECTOR
              </span>
              <span className="font-mono text-xs text-primary font-bold">AEGIS-04</span>
            </div>
            <div className="grid grid-cols-2 gap-3 text-left font-mono text-xs">
              <div className="p-2 rounded bg-surface-container-low/70">
                <p className="text-outline text-[10px] uppercase font-sans">Altitude</p>
                <p className="font-bold text-on-surface text-sm mt-0.5">{altitude} KM</p>
              </div>
              <div className="p-2 rounded bg-surface-container-low/70">
                <p className="text-outline text-[10px] uppercase font-sans">Orbital Speed</p>
                <p className="font-bold text-on-surface text-sm mt-0.5">{speed} KM/S</p>
              </div>
              <div className="p-2 rounded bg-surface-container-low/70">
                <p className="text-outline text-[10px] uppercase font-sans">Main Engine</p>
                <p className="font-bold text-secondary text-sm mt-0.5">{thrust}% THRUST</p>
              </div>
              <div className="p-2 rounded bg-surface-container-low/70">
                <p className="text-outline text-[10px] uppercase font-sans">RCS Reserve</p>
                <p className="font-bold text-primary text-sm mt-0.5">89% L-O2</p>
              </div>
            </div>
          </div>

          {/* Live Vector Trajectory Corridor - Right Overlay */}
          <div className="absolute top-1/4 right-6 lg:right-12 hidden sm:block p-4 rounded-xl bg-surface-container-lowest/85 backdrop-blur-md shadow-2xl border border-outline-variant/30">
            <div className="flex items-center gap-2 mb-3 border-b border-outline-variant/20 pb-2">
              <span className="material-symbols-outlined text-secondary text-[18px]">adjust</span>
              <span className="font-mono text-xs uppercase tracking-wider text-secondary font-semibold">
                APPROACH CORRIDOR 07
              </span>
            </div>
            <div className="w-48 h-12 flex items-end gap-1.5">
              <div className="w-2.5 bg-primary/40 h-4 rounded-sm" />
              <div className="w-2.5 bg-primary/50 h-6 rounded-sm" />
              <div className="w-2.5 bg-primary/70 h-8 rounded-sm" />
              <div className="w-2.5 bg-primary h-11 rounded-sm shadow-[0_0_10px_#a855f7]" />
              <div className="w-2.5 bg-secondary h-9 rounded-sm shadow-[0_0_10px_#38bdf8]" />
              <div className="w-2.5 bg-secondary/80 h-7 rounded-sm" />
              <div className="w-2.5 bg-secondary/60 h-5 rounded-sm" />
              <div className="w-2.5 bg-secondary/40 h-3 rounded-sm" />
              <div className="flex-1 flex flex-col justify-end text-right font-mono text-xs text-on-surface">
                <span className="text-secondary font-bold text-xs">ΔV 0.04</span>
                <span className="text-[10px] text-outline">SYNC: LOCKED</span>
              </div>
            </div>
          </div>

          {/* Bottom Radar Horizon Bar */}
          <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-surface-container-lowest/90 backdrop-blur-lg border border-outline-variant/30 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg bg-primary-container/20 flex items-center justify-center text-primary border border-primary/30">
                <span className="material-symbols-outlined text-[24px]">radar</span>
              </div>
              <div className="text-left">
                <p className="font-mono text-[10px] uppercase tracking-widest text-outline">
                  ACTIVE MISSION MANIFEST
                </p>
                <p className="font-headline text-sm sm:text-base text-on-surface font-bold">
                  Orbital Dock 7 Rendezvous — Trans-Lunar Relay-B
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="px-3 py-1 rounded bg-secondary-container/20 border border-secondary/30 text-secondary font-mono text-xs font-semibold uppercase">
                Nominal Ascent Path
              </span>
              <button 
                onClick={() => onOpenConsole?.('telemetry')}
                className="px-4 py-2 rounded-lg bg-primary hover:bg-primary-container text-on-primary font-label text-xs font-bold uppercase transition-all shadow-md flex items-center gap-1.5"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Inspect Telemetry</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
