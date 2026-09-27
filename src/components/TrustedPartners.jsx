import React from 'react';
import { Rocket, Sun, Cpu, Globe2, Radio } from 'lucide-react';

const PARTNERS = [
  {
    name: 'AETHER',
    sub: 'AERO',
    icon: Rocket,
    color: 'text-primary',
    border: 'hover:border-primary/40',
    stat: '14 Active Missions'
  },
  {
    name: 'HELIOS',
    sub: 'ORBITAL',
    icon: Sun,
    color: 'text-secondary',
    border: 'hover:border-secondary/40',
    stat: '88 Downlinks'
  },
  {
    name: 'NOVA',
    sub: 'DYNAMICS',
    icon: Cpu,
    color: 'text-tertiary',
    border: 'hover:border-tertiary/40',
    stat: '120kW Power Grid'
  },
  {
    name: 'STELLARIS',
    sub: 'LABS',
    icon: Globe2,
    color: 'text-primary-fixed',
    border: 'hover:border-primary-fixed/40',
    stat: 'Deep Space Mesh'
  },
  {
    name: 'QUANTSAT',
    sub: 'NETWORKS',
    icon: Radio,
    color: 'text-secondary-fixed-dim',
    border: 'hover:border-secondary-fixed-dim/40',
    stat: 'Quantum Relay-1'
  }
];

export default function TrustedPartners() {
  return (
    <section className="w-full bg-surface-container-lowest/80 border-y border-outline-variant/15 py-12">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col items-center">
        <span className="font-mono text-xs uppercase tracking-widest text-outline mb-8 text-center">
          TRUSTED BY TIER-1 LAUNCH PROVIDERS & COMMERCIAL CONSTELLATIONS
        </span>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 items-center justify-items-center w-full max-w-5xl">
          {PARTNERS.map((partner, index) => {
            const Icon = partner.icon;
            return (
              <div
                key={index}
                className={`group flex flex-col items-center justify-center p-3 rounded-xl border border-transparent ${partner.border} transition-all duration-300 cursor-pointer w-full text-center hover:bg-surface-container-low/60`}
              >
                <div className="flex items-center gap-2">
                  <Icon className={`w-5 h-5 ${partner.color} group-hover:scale-110 transition-transform`} />
                  <span className="font-headline text-lg font-bold tracking-tight text-on-surface">
                    {partner.name}
                    <span className={`text-xs ml-1 font-mono font-medium ${partner.color}`}>
                      {partner.sub}
                    </span>
                  </span>
                </div>
                <span className="text-[10px] font-mono text-outline opacity-0 group-hover:opacity-100 transition-opacity mt-1">
                  {partner.stat}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
