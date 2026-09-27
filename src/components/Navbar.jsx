import React, { useState } from 'react';
import { Rocket, Satellite, Menu, X, Terminal, ChevronRight } from 'lucide-react';

export default function Navbar({ onOpenConsole }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-surface/80 backdrop-blur-md border-b border-primary/20 shadow-[0_4px_24px_rgba(0,0,0,0.5)]">
      <div className="h-20 max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between">
        {/* Brand Logo */}
        <div className="flex items-center gap-space-lg">
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary via-primary-container to-secondary flex items-center justify-center shadow-[0_0_20px_rgba(183,109,255,0.5)] group-hover:scale-105 transition-transform">
              <Rocket className="w-5 h-5 text-surface font-bold transform -rotate-45" />
            </div>
            <div className="flex flex-col">
              <span className="font-headline text-xl font-bold tracking-tight text-on-surface flex items-center gap-1.5">
                LaunchPad
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-primary/20 text-primary border border-primary/30 uppercase tracking-widest font-mono">
                  OS
                </span>
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8 pl-4">
            <a 
              href="#mission-control" 
              className="text-primary font-semibold text-sm tracking-wide flex items-center gap-1 transition-colors hover:text-primary-fixed"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>
              Mission Control
            </a>
            <a 
              href="#features" 
              className="font-label text-sm text-on-surface-variant hover:text-on-surface transition-colors"
            >
              Features
            </a>
            <a 
              href="#flight-architecture" 
              className="font-label text-sm text-on-surface-variant hover:text-on-surface transition-colors"
            >
              Fleet & Trajectory
            </a>
            <a 
              href="#pricing" 
              className="font-label text-sm text-on-surface-variant hover:text-on-surface transition-colors"
            >
              Pricing
            </a>
            <a 
              href="#documentation" 
              className="font-label text-sm text-on-surface-variant hover:text-on-surface transition-colors"
            >
              Docs
            </a>
          </nav>
        </div>

        {/* Action Buttons */}
        <div className="hidden md:flex items-center gap-4">
          <button 
            onClick={() => onOpenConsole?.('signin')} 
            className="font-label text-sm text-on-surface-variant hover:text-on-surface transition-colors px-3 py-1.5"
          >
            Sign In
          </button>
          
          <button
            onClick={() => onOpenConsole?.('launch')}
            className="inline-flex items-center gap-2 font-label text-sm bg-primary text-on-primary font-bold px-5 py-2.5 rounded-lg shadow-[0_0_20px_rgba(183,109,255,0.4)] hover:bg-primary-container hover:text-on-primary-container transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            <Terminal className="w-4 h-4" />
            <span>Launch Console</span>
          </button>

          <div className="w-8 h-8 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center text-primary">
            <span className="material-symbols-outlined text-[18px]">person</span>
          </div>
        </div>

        {/* Mobile Hamburger Button */}
        <button 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 rounded-lg text-on-surface-variant hover:text-on-surface focus:outline-none"
          aria-label="Toggle Navigation"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-surface-container-high/95 backdrop-blur-xl border-b border-primary/20 px-6 py-6 flex flex-col gap-4 animate-in fade-in slide-in-from-top-4">
          <a 
            href="#mission-control" 
            onClick={() => setMobileMenuOpen(false)}
            className="text-primary font-semibold py-2 border-b border-outline-variant/30 flex items-center justify-between"
          >
            <span>Mission Control</span>
            <ChevronRight className="w-4 h-4" />
          </a>
          <a 
            href="#features" 
            onClick={() => setMobileMenuOpen(false)}
            className="text-on-surface py-2 border-b border-outline-variant/30 flex items-center justify-between"
          >
            <span>Features</span>
            <ChevronRight className="w-4 h-4" />
          </a>
          <a 
            href="#flight-architecture" 
            onClick={() => setMobileMenuOpen(false)}
            className="text-on-surface py-2 border-b border-outline-variant/30 flex items-center justify-between"
          >
            <span>Fleet & Trajectory</span>
            <ChevronRight className="w-4 h-4" />
          </a>
          <a 
            href="#pricing" 
            onClick={() => setMobileMenuOpen(false)}
            className="text-on-surface py-2 border-b border-outline-variant/30 flex items-center justify-between"
          >
            <span>Pricing</span>
            <ChevronRight className="w-4 h-4" />
          </a>
          <div className="flex flex-col gap-3 pt-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenConsole?.('launch');
              }}
              className="w-full text-center py-3 rounded-lg bg-primary text-on-primary font-bold shadow-md"
            >
              Launch Console
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
