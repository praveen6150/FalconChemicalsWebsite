import React from 'react';
import { ShieldCheck, Truck, Globe, Award, Factory, Microscope, PhoneCall, CheckCircle2 } from 'lucide-react';
import { COMPANY_STATS } from '../data/mockData';

export const CompanyOverview: React.FC = () => {
  return (
    <section id="overview" className="bg-slate-950 py-20 text-slate-100 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-950 border border-cyan-800 text-cyan-400 text-xs font-semibold uppercase tracking-wider">
            <Globe className="w-3.5 h-3.5" />
            <span>Infrastructure & Global Reach</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white font-serif">
            Advanced Industrial Synthesis & Global Supply Chain
          </h2>
          <p className="text-sm text-slate-400 leading-relaxed">
            Falcon Chemicals LLC operates state-of-the-art distillation towers, continuous synthesis reactors, and high-purity packaging suites engineered for volatile, air-sensitive, and toxic intermediates.
          </p>
        </div>

        {/* Company Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {COMPANY_STATS.map((stat, idx) => (
            <div
              key={idx}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-center space-y-1 shadow-lg hover:border-cyan-500/30 transition-all"
            >
              <p className="text-3xl font-extrabold text-white font-mono">{stat.value}</p>
              <p className="text-xs font-bold text-cyan-400">{stat.label}</p>
              <p className="text-[11px] text-slate-500 font-mono pt-1">{stat.change}</p>
            </div>
          ))}
        </div>

        {/* Capabilities Triad */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Card 1 */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-xl">
            <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
              <Microscope className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white font-serif">ISO 17025 Certified Testing</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Every batch undergoes nuclear magnetic resonance (NMR), gas chromatography-mass spectrometry (GC-MS), and inductively coupled plasma mass spectrometry (ICP-MS) purity validation before release.
            </p>
            <ul className="text-xs text-slate-400 space-y-1 pt-2 border-t border-slate-800">
              <li className="flex items-center space-x-1.5 text-cyan-300">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Certificate of Analysis (COA) per batch</span>
              </li>
              <li className="flex items-center space-x-1.5 text-cyan-300">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Sub-ppm trace metal impurity tracking</span>
              </li>
            </ul>
          </div>

          {/* Card 2 */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-xl">
            <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
              <Truck className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white font-serif">Isotank & Bulk Fleet Logistics</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Dedicated temperature-controlled bulk Isotank containers, stainless steel IBC totes, and hazardous freight logistics providing seamless door-to-terminal delivery across North America, Europe, and Asia-Pacific.
            </p>
            <ul className="text-xs text-slate-400 space-y-1 pt-2 border-t border-slate-800">
              <li className="flex items-center space-x-1.5 text-cyan-300">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>HAZMAT & DOT Class 3/6/8 Certified</span>
              </li>
              <li className="flex items-center space-x-1.5 text-cyan-300">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Real-time GPS telemetry & pressure tracking</span>
              </li>
            </ul>
          </div>

          {/* Card 3 */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-xl">
            <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white font-serif">Responsible Care® & Sustainability</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Falcon Chemicals LLC is deeply committed to sustainable green chemistry, closed-loop solvent reclamation, and zero-effluent wastewater discharge technologies aligned with global ESG frameworks.
            </p>
            <ul className="text-xs text-slate-400 space-y-1 pt-2 border-t border-slate-800">
              <li className="flex items-center space-x-1.5 text-cyan-300">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Zero-Solvent Waste Recovery Systems</span>
              </li>
              <li className="flex items-center space-x-1.5 text-cyan-300">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>OSHA VPP Star Safety Excellence</span>
              </li>
            </ul>
          </div>

        </div>

      </div>
    </section>
  );
};
