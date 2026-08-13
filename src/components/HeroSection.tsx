import React from 'react';
import { ShieldCheck, Award, Flame, Truck, ArrowDown, ChevronRight, CheckCircle2, FileText, FlaskConical, Lock } from 'lucide-react';
import { HeroAuthCard } from './HeroAuthCard';
import { useAuth } from '../context/AuthContext';
import heroBgImage from '../assets/images/falcon_hero_bg_1786605096979.jpg';

interface HeroSectionProps {
  onNavigate: (sectionId: string) => void;
  onOpenSdsModal: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onNavigate, onOpenSdsModal }) => {
  const { user, logout } = useAuth();

  return (
    <section id="hero" className="relative bg-slate-950 text-white min-h-[85vh] flex items-center overflow-hidden border-b border-slate-800">
      
      {/* Background Image Overlay with Gradients */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroBgImage}
          alt="Falcon Chemicals Laboratory Facilities"
          className="w-full h-full object-cover object-center opacity-30 scale-105 transition-transform duration-1000"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/90 to-slate-950/60" />
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-slate-950/40 to-slate-950" />
      </div>

      {/* Decorative Grid Lines */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-20 pointer-events-none" />

      {/* Main Hero Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Corporate Value Proposition */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            {/* Top Eyebrow Tag */}
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-500/40 text-cyan-300 text-xs font-semibold tracking-wider uppercase">
              <FlaskConical className="w-3.5 h-3.5 text-cyan-400" />
              <span>Falcon Chemicals LLC • Global B2B Portal</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white font-serif leading-[1.1]">
              Falcon Chemicals (L.L.C.) — <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-300">Delivering Excellence in Chemical Manufacturing</span>
            </h1>

            {/* Sub-Headline Description */}
            <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed font-normal">
              Falcon Chemicals LLC manufactures high-purity specialty solvents, advanced polymer additives, custom agrochemicals, and industrial chemicals. Access our secure client portal for live batch tracking, certificates of analysis, and REACH/SDS documentation.
            </p>

            {/* Trust Badges */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
              <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 backdrop-blur-md">
                <div className="flex items-center space-x-2 text-cyan-400 mb-1">
                  <ShieldCheck className="w-4 h-4" />
                  <span className="text-xs font-bold text-white">ISO 9001 & 14001:2015</span>
                </div>
                <p className="text-[11px] text-slate-400">Quality & Environmental Certified</p>
              </div>

              <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 backdrop-blur-md">
                <div className="flex items-center space-x-2 text-cyan-400 mb-1">
                  <Award className="w-4 h-4" />
                  <span className="text-xs font-bold text-white">REACH Compliant</span>
                </div>
                <p className="text-[11px] text-slate-400">EU & Global Chemical Standards</p>
              </div>

              <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 backdrop-blur-md col-span-2 sm:col-span-1">
                <div className="flex items-center space-x-2 text-cyan-400 mb-1">
                  <Truck className="w-4 h-4" />
                  <span className="text-xs font-bold text-white">Isotank Logistics</span>
                </div>
                <p className="text-[11px] text-slate-400">Direct Terminal Delivery</p>
              </div>
            </div>

            {/* Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <button
                onClick={() => onNavigate('catalog')}
                className="px-6 py-3 rounded-xl font-bold text-xs uppercase tracking-wider text-slate-900 bg-cyan-400 hover:bg-cyan-300 transition-colors shadow-lg shadow-cyan-950/50 flex items-center space-x-2"
              >
                <span>Browse Chemical Catalog</span>
                <ChevronRight className="w-4 h-4" />
              </button>

              <button
                onClick={onOpenSdsModal}
                className="px-6 py-3 rounded-xl font-bold text-xs uppercase tracking-wider text-slate-200 bg-slate-900/90 hover:bg-slate-800 border border-slate-700 transition-colors flex items-center space-x-2"
              >
                <FileText className="w-4 h-4 text-cyan-400" />
                <span>Search SDS Library</span>
              </button>
            </div>

          </div>

          {/* Right Column: Prominent Hero Login / Authentication Card */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            {user ? (
              <div className="w-full max-w-md bg-slate-900/90 border border-cyan-500/40 rounded-2xl p-6 backdrop-blur-xl shadow-2xl text-left space-y-4">
                <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 rounded-2xl bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-300 font-bold text-lg">
                      {user.name.charAt(0)}
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-white">{user.name}</h3>
                      <p className="text-xs text-cyan-400 font-mono">{user.companyName}</p>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 uppercase">
                    Authenticated
                  </span>
                </div>

                <div className="space-y-2 text-xs text-slate-300">
                  <div className="flex justify-between py-1 border-b border-slate-800/60">
                    <span className="text-slate-400">Account Type:</span>
                    <span className="font-semibold capitalize text-white">{user.accountType} Partner</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-800/60">
                    <span className="text-slate-400">Corporate Tax ID:</span>
                    <span className="font-mono text-cyan-300">{user.taxId}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-800/60">
                    <span className="text-slate-400">Session Status:</span>
                    <span className="text-emerald-400 font-medium">SSL Encrypted Active</span>
                  </div>
                </div>

                <div className="pt-2 space-y-2">
                  <button
                    onClick={() => onNavigate('dashboard')}
                    className="w-full py-3 px-4 rounded-xl font-bold text-xs uppercase tracking-wider text-white bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 shadow-md flex items-center justify-center space-x-2"
                  >
                    <span>Open Client Dashboard</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>

                  <button
                    onClick={logout}
                    className="w-full py-2 px-4 rounded-xl text-xs text-slate-400 hover:text-red-400 hover:bg-red-950/30 transition-colors text-center"
                  >
                    Sign Out of Falcon Portal
                  </button>
                </div>
              </div>
            ) : (
              <HeroAuthCard />
            )}
          </div>

        </div>
      </div>
    </section>
  );
};
