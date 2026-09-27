import React, { useState } from 'react';
import { Route, Satellite, Boxes, ArrowRight, CheckCircle2, Sliders, ShieldCheck } from 'lucide-react';

export default function Features({ onSelectFeature }) {
  const [activeChannel, setActiveChannel] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState('BAY A-1');

  const channels = [
    { code: 'PWR', name: 'Power Array', status: '100%', val: '28.4V' },
    { code: 'GYR', name: 'Ring Laser Gyro', status: 'Stable', val: '0.001°/s' },
    { code: 'RAD', name: 'Solar Radiation', status: 'Nominal', val: '1.36 kW/m²' },
    { code: 'TMP', name: 'Hull Temperature', status: '-42°C', val: 'Thermal EQ' },
    { code: 'LNK', name: 'Ka-Band Downlink', status: 'Locked', val: '1.2 Gbps' },
    { code: 'VEL', name: 'Relative Velocity', status: '7.98 km/s', val: 'LEO Synced' },
    { code: 'PRS', name: 'Fuel Pressure', status: '320 PSI', val: 'Helium Pad' },
    { code: 'DOP', name: 'Doppler Correction', status: 'Compensated', val: '-14.2 kHz' },
  ];

  const slots = [
    { id: 'BAY A-1', desc: '6U CubeSat Deployer', status: 'BOOKED', color: 'text-primary' },
    { id: 'BAY B-3', desc: 'Micro-Sat Class (150kg)', status: 'STANDBY', color: 'text-secondary' },
    { id: 'BAY C-2', desc: 'Synthetic Aperture Radar', status: 'INSPECTION', color: 'text-tertiary' },
  ];

  return (
    <section className="w-full max-w-7xl mx-auto px-6 lg:px-12 py-24 relative" id="features">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 -right-40 w-96 h-96 bg-primary/10 rounded-full blur-[120px] pointer-events-none -z-10" />
      <div className="absolute bottom-10 -left-40 w-96 h-96 bg-secondary/10 rounded-full blur-[120px] pointer-events-none -z-10" />

      {/* Header */}
      <div className="flex flex-col items-center text-center mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-primary-container/20 border border-primary/30 text-primary font-mono text-xs font-semibold uppercase tracking-wider mb-4">
          ENGINEERED FOR DEEP SPACE COMPLEXITY
        </div>
        <h2 className="font-headline text-3xl sm:text-5xl font-bold tracking-tight text-on-surface max-w-3xl">
          Mission-Critical Intelligence at Orbital Scale
        </h2>
        <p className="font-body text-base sm:text-lg text-on-surface-variant max-w-2xl mt-4">
          Eliminate launch delays and maximize payload survival with verified computational models and distributed downlinks.
        </p>
      </div>

      {/* 3 High-Impact Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Feature Card 1: Autonomous Trajectory */}
        <div className="flex flex-col rounded-2xl bg-surface-container-low/70 border border-outline-variant/30 backdrop-blur-xl p-8 shadow-[0_16px_40px_rgba(0,0,0,0.5)] hover:shadow-[0_20px_50px_rgba(183,109,255,0.25)] hover:border-primary/50 hover:-translate-y-1.5 transition-all duration-300">
          <div className="flex items-center justify-between mb-6">
            <div className="w-14 h-14 rounded-xl bg-primary-container/25 border border-primary/30 flex items-center justify-center text-primary shadow-[0_0_20px_rgba(183,109,255,0.3)]">
              <Route className="w-8 h-8" />
            </div>
            <span className="font-mono text-xs px-2.5 py-1 rounded-full bg-surface-container-highest border border-primary/20 text-primary">
              MOD_01 // AS-AI
            </span>
          </div>

          <h3 className="font-headline text-2xl font-bold text-on-surface mb-3">
            Autonomous Trajectory Planning
          </h3>
          <p className="font-body text-sm text-on-surface-variant mb-6 leading-relaxed">
            AI-driven Delta-V optimization, instant debris collision avoidance maneuvering, and high-fidelity multi-stage ascent models calculated in real time.
          </p>

          {/* Interactive Trajectory Sparkline Graphic */}
          <div className="w-full bg-surface-container-lowest/80 border border-outline-variant/20 rounded-xl p-4 mb-6 font-mono text-xs">
            <div className="flex justify-between items-center text-outline text-[11px] mb-2 font-label">
              <span>DELTA-V OPTIMIZATION</span>
              <span className="text-secondary font-bold">EFFICIENCY: +14.2%</span>
            </div>

            <svg className="w-full h-20 overflow-visible" fill="none" viewBox="0 0 280 80">
              <path
                className="text-secondary"
                d="M 0,60 Q 60,70 120,40 T 240,15 T 280,8"
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth="2.5"
              />
              <path
                d="M 0,60 Q 60,70 120,40 T 240,15 T 280,8 L 280,80 L 0,80 Z"
                fill="url(#feature-violet-fade)"
                opacity="0.25"
              />
              <circle className="fill-primary animate-pulse" cx="240" cy="15" r="4" />
              <defs>
                <linearGradient id="feature-violet-fade" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#b76dff" />
                  <stop offset="100%" stopColor="#101221" />
                </linearGradient>
              </defs>
            </svg>

            <div className="flex justify-between text-[11px] text-on-surface-variant pt-2 border-t border-outline-variant/15 mt-2">
              <span>PERIAPSIS: 185 KM</span>
              <span className="text-primary font-semibold">APOAPSIS: 420 KM</span>
            </div>
          </div>

          <div className="mt-auto pt-2">
            <a
              href="#flight-architecture"
              className="inline-flex items-center gap-2 font-label text-sm text-primary hover:text-primary-fixed uppercase tracking-wider font-semibold transition-colors group"
            >
              <span>Explore Capability</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>

        {/* Feature Card 2: Real-Time Telemetry */}
        <div className="flex flex-col rounded-2xl bg-surface-container-low/70 border border-outline-variant/30 backdrop-blur-xl p-8 shadow-[0_16px_40px_rgba(0,0,0,0.5)] hover:shadow-[0_20px_50px_rgba(123,208,255,0.25)] hover:border-secondary/50 hover:-translate-y-1.5 transition-all duration-300">
          <div className="flex items-center justify-between mb-6">
            <div className="w-14 h-14 rounded-xl bg-secondary-container/20 border border-secondary/30 flex items-center justify-center text-secondary shadow-[0_0_20px_rgba(123,208,255,0.3)]">
              <Satellite className="w-8 h-8" />
            </div>
            <span className="font-mono text-xs px-2.5 py-1 rounded-full bg-surface-container-highest border border-secondary/20 text-secondary">
              MOD_02 // TLM-LIVE
            </span>
          </div>

          <h3 className="font-headline text-2xl font-bold text-on-surface mb-3">
            Real-Time Orbital Telemetry
          </h3>
          <p className="font-body text-sm text-on-surface-variant mb-6 leading-relaxed">
            Sub-millisecond ground-station synchronization, continuous sensor fusion across 240+ telemetry channels, and autonomous payload health diagnosis.
          </p>

          {/* Interactive Telemetry Channels Matrix */}
          <div className="w-full bg-surface-container-lowest/80 border border-outline-variant/20 rounded-xl p-4 mb-6 font-mono text-xs">
            <div className="flex justify-between items-center text-outline text-[11px] mb-2 font-label">
              <span>240-CH STREAM HEALTH</span>
              <span className="text-secondary font-bold flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-secondary animate-ping"></span>
                100% NOMINAL
              </span>
            </div>

            <div className="grid grid-cols-4 gap-1.5 py-1">
              {channels.map((ch, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveChannel(ch)}
                  className={`h-7 rounded border text-[10px] font-bold transition-all flex items-center justify-center ${
                    activeChannel?.code === ch.code
                      ? 'bg-secondary text-surface border-secondary font-mono shadow-[0_0_10px_#38bdf8]'
                      : 'bg-surface-container-high/60 border-outline-variant/20 text-on-surface hover:border-secondary/40'
                  }`}
                  title={`${ch.name}: ${ch.status} (${ch.val})`}
                >
                  {ch.code}
                </button>
              ))}
            </div>

            <div className="flex justify-between text-[11px] text-on-surface-variant pt-2 border-t border-outline-variant/15 mt-2">
              <span>{activeChannel ? `${activeChannel.code}: ${activeChannel.val}` : 'PACKET LOSS: 0.000%'}</span>
              <span className="text-secondary font-semibold">14,200 PKT/S</span>
            </div>
          </div>

          <div className="mt-auto pt-2">
            <a
              href="#flight-architecture"
              className="inline-flex items-center gap-2 font-label text-sm text-secondary hover:text-secondary-fixed uppercase tracking-wider font-semibold transition-colors group"
            >
              <span>Explore Capability</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>

        {/* Feature Card 3: Manifest & Constellation Logistics */}
        <div className="flex flex-col rounded-2xl bg-surface-container-low/70 border border-outline-variant/30 backdrop-blur-xl p-8 shadow-[0_16px_40px_rgba(0,0,0,0.5)] hover:shadow-[0_20px_50px_rgba(248,172,255,0.25)] hover:border-tertiary/50 hover:-translate-y-1.5 transition-all duration-300">
          <div className="flex items-center justify-between mb-6">
            <div className="w-14 h-14 rounded-xl bg-tertiary-container/20 border border-tertiary/30 flex items-center justify-center text-tertiary shadow-[0_0_20px_rgba(248,172,255,0.3)]">
              <Boxes className="w-8 h-8" />
            </div>
            <span className="font-mono text-xs px-2.5 py-1 rounded-full bg-surface-container-highest border border-tertiary/20 text-tertiary">
              MOD_03 // LGT-CONST
            </span>
          </div>

          <h3 className="font-headline text-2xl font-bold text-on-surface mb-3">
            Manifest & Constellation Logistics
          </h3>
          <p className="font-body text-sm text-on-surface-variant mb-6 leading-relaxed">
            Multi-tenant rideshare coordination, automated launch slot reserving, orbital slot de-confliction, and direct FAA & ITU regulatory compliance pipelines.
          </p>

          {/* Interactive Manifest Slots Selector */}
          <div className="w-full bg-surface-container-lowest/80 border border-outline-variant/20 rounded-xl p-4 mb-6 font-mono text-xs">
            <div className="flex justify-between items-center text-outline text-[11px] mb-2 font-label">
              <span>RIDESHARE DISPATCH</span>
              <span className="text-tertiary font-bold">3 SLOTS ACTIVE</span>
            </div>

            <div className="space-y-1.5">
              {slots.map((slot) => (
                <div
                  key={slot.id}
                  onClick={() => setSelectedSlot(slot.id)}
                  className={`flex items-center justify-between p-2 rounded cursor-pointer transition-all border ${
                    selectedSlot === slot.id
                      ? 'bg-surface-container-high border-tertiary/50'
                      : 'bg-surface-container-high/40 border-transparent hover:bg-surface-container-high/70'
                  }`}
                >
                  <span className="text-on-surface text-[11px] font-mono">{slot.id}</span>
                  <span className={`text-[11px] font-bold ${slot.color}`}>{slot.status}</span>
                </div>
              ))}
            </div>

            <div className="flex justify-between text-[11px] text-on-surface-variant pt-2 border-t border-outline-variant/15 mt-2">
              <span>PAYLOAD COMPLIANCE</span>
              <span className="text-tertiary font-semibold flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                FAA / ITU VERIFIED
              </span>
            </div>
          </div>

          <div className="mt-auto pt-2">
            <a
              href="#flight-architecture"
              className="inline-flex items-center gap-2 font-label text-sm text-tertiary hover:text-tertiary-fixed uppercase tracking-wider font-semibold transition-colors group"
            >
              <span>Explore Capability</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
