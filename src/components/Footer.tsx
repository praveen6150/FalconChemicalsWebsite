import React from 'react';
import { ShieldCheck, PhoneCall, Mail, MapPin, FlaskConical, FileText } from 'lucide-react';

interface FooterProps {
  onOpenSdsModal: () => void;
  onNavigate: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenSdsModal, onNavigate }) => {
  return (
    <footer className="bg-slate-950 text-slate-400 text-xs border-t border-slate-800">
      
      {/* Top CHEMTREC Emergency Hotline */}
      <div className="bg-red-950/80 border-b border-red-900/60 py-3 px-4 text-red-200">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
          <div className="flex items-center space-x-2">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping" />
            <span className="font-bold uppercase tracking-wider text-[11px]">24/7 CHEMTREC Chemical Spill & Emergency Response:</span>
          </div>
          <p className="font-mono font-bold text-white text-sm">
            US & Canada: +1 (800) 424-9300 • International: +1 (703) 527-3887
          </p>
        </div>
      </div>

      {/* Main Footer Body */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Col 1: Brand Info */}
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <FlaskConical className="w-5 h-5 text-cyan-400" />
              <span className="text-lg font-bold text-white font-serif tracking-wider">FALCON CHEMICALS LLC</span>
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Global manufacturer and supplier of ultra-pure specialty solvents, custom organic intermediates, polymer catalysts, and high-performance agrochemicals.
            </p>
            <p className="text-[10px] text-cyan-400 font-mono">
              ISO 9001:2015 Certified • REACH Registered
            </p>
          </div>

          {/* Col 2: Quick Links */}
          <div className="space-y-2">
            <p className="text-xs font-bold text-white uppercase tracking-wider">Portal Services</p>
            <ul className="space-y-1.5 text-slate-400">
              <li>
                <button onClick={() => onNavigate('hero')} className="hover:text-cyan-400 transition-colors">
                  Client Portal Login
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('catalog')} className="hover:text-cyan-400 transition-colors">
                  Chemical Product Catalog
                </button>
              </li>
              <li>
                <button onClick={onOpenSdsModal} className="hover:text-cyan-400 transition-colors">
                  Safety Data Sheets (SDS) Database
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('overview')} className="hover:text-cyan-400 transition-colors">
                  Logistics & Facility Network
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Compliance & Legal */}
          <div className="space-y-2">
            <p className="text-xs font-bold text-white uppercase tracking-wider">Regulatory Compliance</p>
            <ul className="space-y-1.5 text-slate-400 text-[11px]">
              <li>REACH Regulation (EC) 1907/2006</li>
              <li>OSHA Hazard Communication Standard</li>
              <li>GHS Classification & Labelling</li>
              <li>DOT HAZMAT Shipping Standards</li>
              <li>TSCA (Toxic Substances Control Act)</li>
            </ul>
          </div>

          {/* Col 4: Corporate Contact */}
          <div className="space-y-2">
            <p className="text-xs font-bold text-white uppercase tracking-wider">Global Headquarters & Plant</p>
            <div className="space-y-2 text-slate-300">
              <p className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <span>Plot # 599_0163, D 86 (North) First Al Khail Street, Expo Road, Jebel Ali Industrial Area # 3, P.O. Box: 2924, Dubai, U.A.E.</span>
              </p>
              <p className="flex items-center space-x-2">
                <PhoneCall className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>+971 4 881 5500</span>
              </p>
              <p className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>info@falconchemicals.com</span>
              </p>
              <div className="pt-1 text-[11px] text-cyan-300 font-mono flex items-center space-x-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                <span>Working Hours: 08:30 AM - 5:00 PM (GST)</span>
              </div>
            </div>
          </div>

        </div>

        {/* Copyright */}
        <div className="mt-12 pt-6 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <p>© {new Date().getFullYear()} Falcon Chemicals LLC. All rights reserved. Registered trademark.</p>
          <div className="flex space-x-4">
            <span className="hover:text-slate-400 cursor-pointer">Privacy Policy</span>
            <span>•</span>
            <span className="hover:text-slate-400 cursor-pointer">Terms of Commercial Sale</span>
            <span>•</span>
            <span className="hover:text-slate-400 cursor-pointer">Security Policy</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
