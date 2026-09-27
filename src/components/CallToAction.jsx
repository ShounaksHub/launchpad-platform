import React from 'react';
import { Rocket, Headphones, Sparkles } from 'lucide-react';

export default function CallToAction({ onGetStarted, onContactEngineers }) {
  return (
    <section className="w-full max-w-7xl mx-auto px-6 lg:px-12 py-20 mb-12">
      <div className="relative rounded-3xl p-8 md:p-16 bg-gradient-to-br from-surface-container-high/90 via-surface-container-low/95 to-surface-container-lowest border border-primary/30 overflow-hidden shadow-[0_25px_80px_rgba(0,0,0,0.8)]">
        {/* Glow Gradients */}
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-primary/25 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-secondary/20 rounded-full blur-[100px] pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-10">
          <div className="max-w-2xl text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-primary-container/20 border border-primary/30 text-primary font-mono text-xs font-semibold uppercase tracking-wider mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              LAUNCHPAD ACCELERATOR READINESS
            </div>
            
            <h2 className="font-headline text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-on-surface leading-tight">
              Ready to Clear the Launchpad?
            </h2>
            
            <p className="font-body text-base sm:text-lg text-on-surface-variant mt-4 max-w-xl leading-relaxed">
              Integrate your payload manifest today and join over 420 active satellites operating seamlessly on LaunchPad's aerospace telemetry stack.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col gap-4 w-full sm:w-auto shrink-0">
            <button
              onClick={onGetStarted}
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-lg bg-primary hover:bg-primary-container text-on-primary font-label text-sm font-bold shadow-[0_0_30px_rgba(183,109,255,0.45)] hover:shadow-[0_0_45px_rgba(183,109,255,0.65)] hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              <span>Get Started Now</span>
              <Rocket className="w-4 h-4" />
            </button>
            <button
              onClick={onContactEngineers}
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-lg bg-surface-container-high/60 hover:bg-surface-container-high text-on-surface font-label text-sm font-semibold border border-outline-variant/30 hover:border-secondary/40 transition-all"
            >
              <Headphones className="w-4 h-4 text-secondary" />
              <span>Talk to Flight Engineers</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
