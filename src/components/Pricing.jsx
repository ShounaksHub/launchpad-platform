import React, { useState } from 'react';
import { CheckCircle2, XCircle, Sparkles, ArrowRight, ShieldCheck } from 'lucide-react';

export default function Pricing({ onSelectPlan }) {
  const [isAnnual, setIsAnnual] = useState(false);

  const tiers = [
    {
      id: 'suborbital',
      tag: 'TIER 01',
      name: 'Suborbital Starter',
      desc: 'Ideal for academic research, atmospheric sounding, and small suborbital payloads.',
      monthlyPrice: '$1,499',
      annualPrice: '$1,199',
      popular: false,
      features: [
        { text: '5 Full Simulation Trajectory Runs / mo', included: true },
        { text: 'Standard Telemetry Ingestion (10Hz)', included: true },
        { text: 'Community Flight Ops & Support', included: true },
        { text: 'Up to 2 Payload Manifest Slots', included: true },
        { text: 'Dedicated Downlink Dish Priority', included: false },
      ],
      cta: 'Start Free Sandbox',
      ctaStyle: 'bg-surface-container-high hover:bg-surface-bright text-on-surface'
    },
    {
      id: 'orbital',
      tag: 'TIER 02 // SCALE',
      name: 'Orbital Enterprise',
      desc: 'Engineered for commercial satellite operators and active rideshare missions.',
      monthlyPrice: '$4,999',
      annualPrice: '$3,999',
      popular: true,
      features: [
        { text: 'Unlimited Monte Carlo Trajectory Compute', included: true },
        { text: 'Autonomous Real-Time Collision Avoidance', included: true },
        { text: 'Dedicated Relay Ground Station Downlink', included: true },
        { text: '99.99% Flight Control SLA Guarantee', included: true },
        { text: 'Direct FAA / ITU Automated Manifest Export', included: true },
      ],
      cta: 'Get Started with Orbital',
      ctaStyle: 'btn-propulsion'
    },
    {
      id: 'constellation',
      tag: 'TIER 03 // FLEET',
      name: 'Constellation Megascale',
      desc: 'For sovereign defense, multi-rocket fleet providers, and global telecommunication rings.',
      monthlyPrice: '$14,500',
      annualPrice: '$11,600',
      popular: false,
      features: [
        { text: 'Custom Telemetry Data Ingestion Pipelines', included: true },
        { text: 'On-Premise Hardware HSM Encryption Keys', included: true },
        { text: '24/7 Dedicated Flight Director On-Call', included: true },
        { text: 'Custom Deep-Space Optical Interconnects', included: true },
        { text: 'Zero-Trust Air-Gapped Mission Vaults', included: true },
      ],
      cta: 'Contact Flight Team',
      ctaStyle: 'bg-surface-container-high hover:bg-surface-bright text-on-surface'
    }
  ];

  return (
    <section className="w-full max-w-7xl mx-auto px-6 lg:px-12 py-24 relative" id="pricing">
      {/* Background radial glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-primary/10 rounded-full blur-[140px] pointer-events-none -z-10" />

      {/* Header */}
      <div className="flex flex-col items-center text-center mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-primary-container/20 border border-primary/30 text-primary font-mono text-xs font-semibold uppercase tracking-wider mb-4">
          TRANSPARENT ORBITAL TIERS
        </div>
        <h2 className="font-headline text-3xl sm:text-5xl font-bold tracking-tight text-on-surface max-w-3xl">
          Scale From CubeSat Prototypes to Megaconstellation Deployments
        </h2>
        <p className="font-body text-base sm:text-lg text-on-surface-variant max-w-2xl mt-4 mb-8">
          Predictable compute and telemetry economics with zero surprise downlink fees.
        </p>

        {/* Orbit Billing Toggle */}
        <div className="inline-flex items-center p-1.5 rounded-full bg-surface-container-high/70 border border-outline-variant/30 backdrop-blur-md shadow-inner">
          <button
            onClick={() => setIsAnnual(false)}
            className={`px-5 py-2 rounded-full font-label text-xs uppercase tracking-wider transition-all ${
              !isAnnual
                ? 'bg-primary text-on-primary font-bold shadow-md'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            Monthly Orbit
          </button>
          <button
            onClick={() => setIsAnnual(true)}
            className={`px-5 py-2 rounded-full font-label text-xs uppercase tracking-wider transition-all flex items-center gap-1.5 ${
              isAnnual
                ? 'bg-primary text-on-primary font-bold shadow-md'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            <span>Annual Orbit</span>
            <span className="text-secondary font-bold text-[10px] bg-secondary/15 px-1.5 py-0.5 rounded-full">
              Save 20%
            </span>
          </button>
        </div>
      </div>

      {/* 3 Pricing Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch pt-4">
        {tiers.map((tier) => (
          <div
            key={tier.id}
            className={`relative flex flex-col rounded-2xl p-8 backdrop-blur-xl border transition-all duration-300 ${
              tier.popular
                ? 'bg-surface-container-high/85 border-primary shadow-[0_0_50px_rgba(183,109,255,0.3)] lg:-translate-y-4'
                : 'bg-surface-container/60 border-outline-variant/30 hover:border-outline hover:shadow-[0_16px_40px_rgba(0,0,0,0.5)]'
            }`}
          >
            {/* Glowing Featured Badge */}
            {tier.popular && (
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-primary via-tertiary to-secondary text-surface font-label text-xs font-bold tracking-widest uppercase shadow-[0_0_20px_rgba(183,109,255,0.7)] flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                MOST POPULAR
              </div>
            )}

            <div className="mb-6">
              <span className={`font-mono text-xs uppercase tracking-widest ${tier.popular ? 'text-primary font-semibold' : 'text-outline'}`}>
                {tier.tag}
              </span>
              <h3 className="font-headline text-2xl font-bold text-on-surface mt-1">
                {tier.name}
              </h3>
              <p className="font-body text-xs text-on-surface-variant mt-2 leading-relaxed">
                {tier.desc}
              </p>
            </div>

            <div className="my-6 pb-6 border-b border-outline-variant/20">
              <div className="flex items-baseline gap-1.5">
                <span className="font-headline text-4xl font-bold text-on-surface">
                  {isAnnual ? tier.annualPrice : tier.monthlyPrice}
                </span>
                <span className="font-body text-xs text-outline">/ month</span>
              </div>
              <span className="font-mono text-xs text-secondary block mt-1.5">
                {isAnnual ? 'Billed annually ($' + (parseInt(tier.annualPrice.replace(/\D/g, '')) * 12).toLocaleString() + '/yr)' : 'Month-to-month flexibility'}
              </span>
            </div>

            {/* Feature Checklist */}
            <ul className="flex flex-col gap-3 font-body text-xs text-on-surface-variant my-4 flex-1">
              {tier.features.map((feat, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  {feat.included ? (
                    <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${tier.popular ? 'text-primary' : 'text-secondary'}`} />
                  ) : (
                    <XCircle className="w-4 h-4 text-outline/40 shrink-0 mt-0.5" />
                  )}
                  <span className={feat.included ? 'text-on-surface' : 'text-outline/60'}>
                    {feat.text}
                  </span>
                </li>
              ))}
            </ul>

            <div className="pt-6 mt-auto">
              <button
                onClick={() => onSelectPlan?.(tier)}
                className={`w-full py-3.5 rounded-lg font-label text-sm font-bold tracking-wide transition-all shadow-md flex items-center justify-center gap-2 ${tier.ctaStyle}`}
              >
                <span>{tier.cta}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
