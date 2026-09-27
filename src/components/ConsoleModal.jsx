import React, { useState } from 'react';
import { X, Rocket, Terminal, CheckCircle2, AlertTriangle, Play, RefreshCw } from 'lucide-react';

export default function ConsoleModal({ isOpen, onClose, initialMode = 'launch' }) {
  const [orbit, setOrbit] = useState('LEO');
  const [mass, setMass] = useState(650);
  const [running, setRunning] = useState(false);
  const [logs, setLogs] = useState([
    'AUTH: DSN Link 14.28GHz Established',
    'SUBSYS: Guidance & Control Online',
    'READY: Orbital Manifest verified'
  ]);

  if (!isOpen) return null;

  const deltaVNeeded = {
    'LEO': 9.4,
    'SSO': 9.8,
    'GTO': 11.9,
    'LUNAR': 13.2
  }[orbit] || 9.4;

  const fuelRequired = Math.round(mass * (deltaVNeeded / 3.2));

  const handleRunSequence = () => {
    setRunning(true);
    setLogs(prev => [...prev, `INIT: Calculating trajectory for ${mass}kg -> ${orbit}...`]);
    
    setTimeout(() => {
      setLogs(prev => [...prev, `SOLVER: Optimal thrust vector computed (ΔV: ${deltaVNeeded} km/s)`]);
    }, 600);

    setTimeout(() => {
      setLogs(prev => [...prev, `VERIFY: Collision avoidance corridors clear (0 objects detected)`]);
    }, 1200);

    setTimeout(() => {
      setLogs(prev => [...prev, `STATUS: ALL STAGES GO FOR INSERTION SEQUENCE.`]);
      setRunning(false);
    }, 1800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-surface-container-lowest/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl rounded-2xl bg-surface-container border border-primary/40 shadow-[0_25px_80px_rgba(0,0,0,0.85)] p-6 md:p-8 overflow-hidden">
        {/* Glow */}
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-primary/20 rounded-full blur-[80px] pointer-events-none" />

        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-outline-variant/20 pb-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-primary/20 border border-primary/30 flex items-center justify-center text-primary">
              <Terminal className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-headline text-lg font-bold text-on-surface">
                LaunchPad Mission Orchestrator
              </h3>
              <p className="font-mono text-xs text-outline">
                INTERACTIVE FLIGHT TRAJECTORY SOLVER
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-outline hover:text-on-surface hover:bg-surface-container-high transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="space-y-6">
          {/* Target Orbit Selector */}
          <div>
            <label className="font-mono text-xs uppercase tracking-wider text-outline block mb-2">
              Select Target Orbit
            </label>
            <div className="grid grid-cols-4 gap-2">
              {['LEO', 'SSO', 'GTO', 'LUNAR'].map(o => (
                <button
                  key={o}
                  onClick={() => setOrbit(o)}
                  className={`py-2 px-3 rounded-lg font-mono text-xs font-bold border transition-all ${
                    orbit === o
                      ? 'bg-primary text-on-primary border-primary shadow-[0_0_15px_rgba(183,109,255,0.4)]'
                      : 'bg-surface-container-low border-outline-variant/30 text-on-surface hover:border-primary/40'
                  }`}
                >
                  {o}
                </button>
              ))}
            </div>
          </div>

          {/* Mass Slider */}
          <div>
            <div className="flex justify-between items-center mb-2 font-mono text-xs">
              <span className="text-outline uppercase">Payload Mass</span>
              <span className="text-secondary font-bold text-sm">{mass} KG</span>
            </div>
            <input
              type="range"
              min="50"
              max="3500"
              step="50"
              value={mass}
              onChange={(e) => setMass(Number(e.target.value))}
              className="w-full accent-primary bg-surface-container-low h-2 rounded-lg cursor-pointer"
            />
            <div className="flex justify-between text-[10px] font-mono text-outline mt-1">
              <span>CubeSat Class (50kg)</span>
              <span>Constellation Heavy (3500kg)</span>
            </div>
          </div>

          {/* Calculated Output Cards */}
          <div className="grid grid-cols-2 gap-3 p-4 rounded-xl bg-surface-container-low/80 border border-outline-variant/20 font-mono text-xs">
            <div>
              <span className="text-outline text-[10px] uppercase">Delta-V Required</span>
              <p className="text-lg font-bold text-secondary mt-0.5">{deltaVNeeded} km/s</p>
            </div>
            <div>
              <span className="text-outline text-[10px] uppercase">Propellant Estimate</span>
              <p className="text-lg font-bold text-primary mt-0.5">~{fuelRequired} kg L-O2</p>
            </div>
          </div>

          {/* Simulation Output Terminal */}
          <div className="bg-surface-container-lowest rounded-xl p-3 border border-outline-variant/30 font-mono text-[11px] h-32 overflow-y-auto space-y-1">
            {logs.map((log, i) => (
              <div key={i} className="text-on-surface-variant flex items-center gap-2">
                <span className="text-primary">&gt;</span>
                <span className={log.includes('GO FOR INSERTION') ? 'text-primary font-bold' : ''}>
                  {log}
                </span>
              </div>
            ))}
          </div>

          {/* Action Trigger */}
          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              onClick={onClose}
              className="px-5 py-2.5 rounded-lg text-on-surface-variant hover:text-on-surface font-label text-xs uppercase font-semibold"
            >
              Close
            </button>
            <button
              onClick={handleRunSequence}
              disabled={running}
              className="btn-propulsion px-6 py-2.5 rounded-lg font-label text-xs font-bold uppercase tracking-wider flex items-center gap-2"
            >
              {running ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Computing...</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4" />
                  <span>Authorize Sequence</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
