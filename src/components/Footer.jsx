import React, { useState } from 'react';
import { Rocket, Send, Check } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email && email.includes('@')) {
      setSubscribed(true);
      setTimeout(() => {
        setSubscribed(false);
        setEmail('');
      }, 4000);
    }
  };

  return (
    <footer className="w-full bg-surface-container-lowest border-t border-outline-variant/20 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Main Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 pb-16 border-b border-outline-variant/15">
          
          {/* Brand Column */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary via-primary-container to-secondary flex items-center justify-center shadow-[0_0_15px_rgba(183,109,255,0.4)]">
                <Rocket className="w-4 h-4 text-surface transform -rotate-45" />
              </div>
              <span className="font-headline text-xl font-bold tracking-tight text-on-surface">
                LaunchPad
              </span>
            </div>

            <p className="font-body text-xs text-on-surface-variant max-w-sm leading-relaxed">
              Next-generation aerospace operating platform engineered for mission-critical orbital logistics, payload engineering, and low-Earth telemetry.
            </p>

            {/* Live Telemetry Relay Beacon */}
            <div className="flex items-center gap-2.5 pt-2">
              <div className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-secondary" />
              </div>
              <span className="font-mono text-xs uppercase tracking-wider text-secondary font-medium">
                All Orbital Relays Operational
              </span>
            </div>
          </div>

          {/* Platform Links */}
          <div className="flex flex-col gap-3">
            <h4 className="font-label text-xs uppercase tracking-wider text-on-surface font-semibold">
              Platform
            </h4>
            <ul className="flex flex-col gap-2 font-body text-xs">
              <li className="text-on-surface-variant hover:text-primary transition-colors cursor-pointer">
                Trajectory Modeling
              </li>
              <li className="text-on-surface-variant hover:text-primary transition-colors cursor-pointer">
                Autonomous Docking
              </li>
              <li className="text-on-surface-variant hover:text-primary transition-colors cursor-pointer">
                Telemetry Ingestion
              </li>
              <li className="text-on-surface-variant hover:text-primary transition-colors cursor-pointer">
                Payload Validation
              </li>
            </ul>
          </div>

          {/* Resources Links */}
          <div className="flex flex-col gap-3">
            <h4 className="font-label text-xs uppercase tracking-wider text-on-surface font-semibold">
              Resources
            </h4>
            <ul className="flex flex-col gap-2 font-body text-xs">
              <li className="text-on-surface-variant hover:text-secondary transition-colors cursor-pointer">
                Flight API Reference
              </li>
              <li className="text-on-surface-variant hover:text-secondary transition-colors cursor-pointer">
                Telemetry SDKs
              </li>
              <li className="text-on-surface-variant hover:text-secondary transition-colors cursor-pointer">
                Compliance & Safety
              </li>
              <li className="text-on-surface-variant hover:text-secondary transition-colors cursor-pointer">
                Incident Logs
              </li>
            </ul>
          </div>

          {/* Telemetry Dispatch Newsletter */}
          <div className="flex flex-col gap-3">
            <h4 className="font-label text-xs uppercase tracking-wider text-on-surface font-semibold">
              Telemetry Dispatch
            </h4>
            <p className="font-body text-xs text-on-surface-variant">
              Receive orbital advisory notices and launch dispatch advisories.
            </p>

            <form onSubmit={handleSubscribe} className="flex flex-col gap-2 mt-1">
              <div className="flex items-center gap-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="dispatch@domain.aero"
                  className="w-full bg-surface-container-low px-3 py-2 rounded-lg font-mono text-xs text-on-surface placeholder:text-outline border border-outline-variant/30 focus:outline-none focus:border-primary transition-colors"
                />
                <button
                  type="submit"
                  className="px-3.5 py-2 rounded-lg bg-surface-container-high hover:bg-primary hover:text-on-primary text-on-surface font-mono text-xs uppercase transition-colors shrink-0 flex items-center justify-center"
                >
                  {subscribed ? <Check className="w-3.5 h-3.5 text-primary" /> : <Send className="w-3.5 h-3.5" />}
                </button>
              </div>
              <span className="font-mono text-[10px] text-outline">
                {subscribed ? '✓ Subscribed to encrypted telemetry digest.' : 'Encrypted aerospace telemetry digest.'}
              </span>
            </form>
          </div>

        </div>

        {/* Bottom Sub-footer */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 font-mono text-xs text-outline">
          <div>
            © 2026 LaunchPad Aerospace Operations Inc. All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <span className="hover:text-on-surface cursor-pointer transition-colors">
              Security Directives
            </span>
            <span className="hover:text-on-surface cursor-pointer transition-colors">
              Orbital Ethics
            </span>
            <span className="hover:text-on-surface cursor-pointer transition-colors">
              Privacy Policy
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
