import React, { useState } from 'react';
import { ShieldCheck, PhoneCall, FileText, UserCheck, LogOut, Menu, X, FlaskConical, Lock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface HeaderProps {
  onOpenSdsModal: () => void;
  onOpenQuoteModal: () => void;
  onOpenRegisterModal?: () => void;
  onOpenAdminDashboard?: () => void;
  onNavigate: (sectionId: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenSdsModal,
  onOpenQuoteModal,
  onOpenRegisterModal,
  onOpenAdminDashboard,
  onNavigate
}) => {
  const { user, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-slate-950/95 backdrop-blur-md border-b border-slate-800 text-white">
      {/* Top Banner Notice */}
      <div className="bg-gradient-to-r from-cyan-950 via-slate-900 to-blue-950 border-b border-cyan-900/40 text-xs py-1.5 px-4 text-slate-300">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
              REACH & ISO 9001:2015 CERTIFIED
            </span>
            <span className="hidden sm:inline text-slate-400">
              Emergency 24/7 Response (CHEMTREC): <strong className="text-white font-mono">+1 (800) 424-9300</strong>
            </span>
          </div>
          <div className="flex items-center space-x-4">
            <button 
              onClick={onOpenSdsModal}
              className="text-cyan-400 hover:text-cyan-300 transition-colors flex items-center space-x-1 font-medium"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>SDS Database</span>
            </button>
            <span className="text-slate-700">|</span>
            <span className="text-slate-400 font-mono text-[11px] hidden md:inline">
              Falcon Global HQ: Dubai, UAE
            </span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo Branding */}
          <div 
            onClick={() => onNavigate('hero')}
            className="flex items-center space-x-3 cursor-pointer group"
          >
            <div className="relative w-11 h-11 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-700 p-0.5 shadow-lg shadow-cyan-900/30 group-hover:shadow-cyan-500/20 transition-all">
              <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center overflow-hidden">
                <FlaskConical className="w-6 h-6 text-cyan-400 group-hover:scale-110 transition-transform" />
              </div>
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <span className="text-xl font-bold tracking-wider text-white font-serif">
                  FALCON
                </span>
                <span className="text-xs font-semibold px-1.5 py-0.5 rounded bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">
                  LLC
                </span>
              </div>
              <p className="text-[10px] text-slate-400 tracking-widest uppercase font-medium">
                Chemicals & Specialty Synthetics
              </p>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center space-x-8 text-sm font-medium text-slate-300">
            <button 
              onClick={() => onNavigate('hero')} 
              className="hover:text-cyan-400 transition-colors"
            >
              Client Login
            </button>
            <button 
              onClick={() => onNavigate('catalog')} 
              className="hover:text-cyan-400 transition-colors"
            >
              Chemical Products
            </button>
            <button 
              onClick={() => onNavigate('overview')} 
              className="hover:text-cyan-400 transition-colors"
            >
              Logistics & Facilities
            </button>
            <button 
              onClick={() => onNavigate('compliance')} 
              className="hover:text-cyan-400 transition-colors"
            >
              Quality & Safety
            </button>
          </nav>

          {/* Action CTAs & Auth Status */}
          <div className="hidden lg:flex items-center space-x-3">
            {onOpenAdminDashboard && (
              <button
                onClick={onOpenAdminDashboard}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-900 hover:bg-cyan-950 text-cyan-300 border border-cyan-800 transition-all flex items-center space-x-1"
                title="Admin Control Center"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
                <span>Admin Panel</span>
              </button>
            )}

            {!user && onOpenRegisterModal && (
              <button
                onClick={onOpenRegisterModal}
                className="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-all flex items-center space-x-1"
              >
                <UserCheck className="w-3.5 h-3.5 text-cyan-400" />
                <span>Register</span>
              </button>
            )}

            <button
              onClick={onOpenQuoteModal}
              className="px-3.5 py-1.5 rounded-lg text-xs font-semibold uppercase tracking-wider bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-all shadow-sm"
            >
              Custom Synthesis
            </button>

            {user ? (
              <div className="flex items-center space-x-3 bg-slate-900 border border-cyan-900/50 pl-3 pr-2 py-1.5 rounded-xl">
                <div className="flex items-center space-x-2">
                  <div className="w-7 h-7 rounded-full bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-300 font-bold text-xs">
                    {user.name.charAt(0)}
                  </div>
                  <div className="text-left">
                    <p className="text-xs font-semibold text-white leading-tight">{user.name}</p>
                    <p className="text-[10px] text-cyan-400 font-mono leading-tight">{user.companyName}</p>
                  </div>
                </div>
                <button
                  onClick={logout}
                  title="Sign Out"
                  className="p-1.5 rounded-lg text-slate-400 hover:text-red-400 hover:bg-red-950/30 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => onNavigate('hero')}
                className="px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white shadow-lg shadow-cyan-950/50 transition-all flex items-center space-x-1.5"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>Portal Sign In</span>
              </button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-400 hover:text-white"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-slate-900 border-b border-slate-800 px-4 pt-2 pb-6 space-y-3">
          <button 
            onClick={() => { onNavigate('hero'); setMobileMenuOpen(false); }} 
            className="block w-full text-left py-2 text-slate-300 font-medium hover:text-cyan-400"
          >
            Portal Login
          </button>
          <button 
            onClick={() => { onNavigate('catalog'); setMobileMenuOpen(false); }} 
            className="block w-full text-left py-2 text-slate-300 font-medium hover:text-cyan-400"
          >
            Chemical Catalog
          </button>
          <button 
            onClick={() => { onNavigate('overview'); setMobileMenuOpen(false); }} 
            className="block w-full text-left py-2 text-slate-300 font-medium hover:text-cyan-400"
          >
            Global Supply Chain
          </button>
          <div className="pt-3 border-t border-slate-800 space-y-2">
            <button
              onClick={() => { onOpenQuoteModal(); setMobileMenuOpen(false); }}
              className="w-full py-2.5 text-center text-xs font-semibold uppercase bg-slate-800 text-slate-200 rounded-lg border border-slate-700"
            >
              Request Bulk Synthesis Quote
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
