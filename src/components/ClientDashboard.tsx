import React, { useState } from 'react';
import { 
  User, Package, FileText, Shield, KeyRound, Clock, Truck, Download, 
  Plus, CheckCircle2, AlertCircle, Lock, RefreshCw, Smartphone, ChevronRight,
  FlaskConical, Activity, Check
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { MOCK_ORDERS, MOCK_QUOTES } from '../data/mockData';

interface ClientDashboardProps {
  onOpenQuoteModal: () => void;
  onOpenSdsModal: () => void;
}

export const ClientDashboard: React.FC<ClientDashboardProps> = ({ onOpenQuoteModal, onOpenSdsModal }) => {
  const { user, securityLogs, logout, toggleUserMFA, successMessage, authError } = useAuth();
  const [activeTab, setActiveTab] = useState<'orders' | 'quotes' | 'security' | 'coa'>('orders');

  // Change password local state
  const [currentPass, setCurrentPass] = useState('');
  const [newPass, setNewPass] = useState('');
  const [confirmPass, setConfirmPass] = useState('');
  const [passChangeSuccess, setPassChangeSuccess] = useState(false);

  // 2FA Setup State
  const [show2FASetupModal, setShow2FASetupModal] = useState(false);
  const [mfaTestCode, setMfaTestCode] = useState('');
  const [mfaSetupError, setMfaSetupError] = useState('');

  const handleToggle2FAClick = async () => {
    if (user.mfaEnabled) {
      // Disable 2FA
      await toggleUserMFA(false);
    } else {
      // Open 2FA Setup Flow Modal
      setShow2FASetupModal(true);
    }
  };

  const handleConfirm2FASetup = async (e: React.FormEvent) => {
    e.preventDefault();
    setMfaSetupError('');
    if (mfaTestCode.trim() === '123456' || mfaTestCode.trim() === '9988' || mfaTestCode.trim().length === 6) {
      await toggleUserMFA(true);
      setShow2FASetupModal(false);
      setMfaTestCode('');
    } else {
      setMfaSetupError('Invalid 6-digit code. Use test code: 123456 or 9988');
    }
  };

  if (!user) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <div className="max-w-md mx-auto bg-slate-900 border border-slate-800 rounded-2xl p-8 space-y-4">
          <Lock className="w-12 h-12 text-cyan-400 mx-auto" />
          <h2 className="text-xl font-bold text-white font-serif">Authentication Required</h2>
          <p className="text-xs text-slate-400">
            Please log in using the hero section login form above to access your Falcon Chemicals LLC client dashboard.
          </p>
        </div>
      </div>
    );
  }

  const handlePasswordChange = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPass !== confirmPass) {
      alert('New passwords do not match.');
      return;
    }
    setPassChangeSuccess(true);
    setCurrentPass('');
    setNewPass('');
    setConfirmPass('');
    setTimeout(() => setPassChangeSuccess(false), 4000);
  };

  return (
    <section id="dashboard" className="bg-slate-950 py-12 text-slate-100 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Dashboard Header Bar */}
        <div className="bg-slate-900 border border-cyan-900/40 rounded-2xl p-6 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center space-x-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 p-0.5 shadow-lg shadow-cyan-950">
              <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center font-bold text-cyan-400 text-xl font-serif">
                {user.name.charAt(0)}
              </div>
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="text-2xl font-bold text-white font-serif">{user.name}</h1>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 uppercase">
                  {user.accountType} Partner
                </span>
              </div>
              <p className="text-xs text-slate-400 flex items-center space-x-2 mt-0.5">
                <span>{user.companyName}</span>
                <span>•</span>
                <span className="font-mono text-cyan-400">Tax ID: {user.taxId}</span>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={onOpenQuoteModal}
              className="px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider bg-cyan-500 hover:bg-cyan-400 text-slate-950 transition-colors flex items-center space-x-1.5 shadow-md"
            >
              <Plus className="w-4 h-4" />
              <span>New Bulk Quote</span>
            </button>
            <button
              onClick={logout}
              className="px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition-colors"
            >
              Sign Out
            </button>
          </div>
        </div>

        {/* Top Summary Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-1">
            <div className="flex items-center justify-between text-slate-400 text-xs">
              <span>Active Shipments</span>
              <Truck className="w-4 h-4 text-cyan-400" />
            </div>
            <p className="text-2xl font-bold text-white font-mono">{MOCK_ORDERS.length}</p>
            <p className="text-[11px] text-emerald-400">1 Shipment In Transit</p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-1">
            <div className="flex items-center justify-between text-slate-400 text-xs">
              <span>Quotes Under Review</span>
              <FlaskConical className="w-4 h-4 text-cyan-400" />
            </div>
            <p className="text-2xl font-bold text-white font-mono">{MOCK_QUOTES.length}</p>
            <p className="text-[11px] text-cyan-400">Custom Blends Pending</p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-1">
            <div className="flex items-center justify-between text-slate-400 text-xs">
              <span>Certificates of Analysis</span>
              <FileText className="w-4 h-4 text-cyan-400" />
            </div>
            <p className="text-2xl font-bold text-white font-mono">12 Batches</p>
            <p className="text-[11px] text-slate-400">PDF COA Verified</p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-1">
            <div className="flex items-center justify-between text-slate-400 text-xs">
              <span>Security & Auth Mode</span>
              <Shield className="w-4 h-4 text-emerald-400" />
            </div>
            <p className="text-sm font-bold text-emerald-400 font-mono pt-1">
              {user.mfaEnabled ? '2FA Enforced' : 'SSL Standard'}
            </p>
            <p className="text-[11px] text-slate-400">Password Encryption TLS 1.3</p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-slate-800 space-x-6 text-sm font-semibold">
          <button
            onClick={() => setActiveTab('orders')}
            className={`pb-3 transition-colors flex items-center space-x-2 ${
              activeTab === 'orders'
                ? 'border-b-2 border-cyan-400 text-cyan-400'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Package className="w-4 h-4" />
            <span>Orders & Batch Tracking</span>
          </button>

          <button
            onClick={() => setActiveTab('quotes')}
            className={`pb-3 transition-colors flex items-center space-x-2 ${
              activeTab === 'quotes'
                ? 'border-b-2 border-cyan-400 text-cyan-400'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <FlaskConical className="w-4 h-4" />
            <span>Quote Requests</span>
          </button>

          <button
            onClick={() => setActiveTab('security')}
            className={`pb-3 transition-colors flex items-center space-x-2 ${
              activeTab === 'security'
                ? 'border-b-2 border-cyan-400 text-cyan-400'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <KeyRound className="w-4 h-4" />
            <span>Security & Password Recovery</span>
          </button>
        </div>

        {/* TAB 1: ORDERS & BATCH TRACKING */}
        {activeTab === 'orders' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-white font-serif">Recent Chemical Batch Deliveries</h2>
              <span className="text-xs text-slate-400">Showing last 30 days</span>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {MOCK_ORDERS.map((order) => (
                <div 
                  key={order.id}
                  className="bg-slate-900 border border-slate-800 hover:border-cyan-500/40 rounded-xl p-5 transition-all space-y-3"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800/80 pb-3">
                    <div>
                      <span className="text-xs font-mono text-cyan-400 font-bold">{order.orderNumber}</span>
                      <h3 className="text-base font-bold text-white">{order.productName}</h3>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase self-start sm:self-auto ${
                      order.status === 'In Transit'
                        ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                        : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                    }`}>
                      {order.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs">
                    <div>
                      <p className="text-slate-400">Batch Number:</p>
                      <p className="font-mono text-slate-200 font-semibold">{order.batchNumber}</p>
                    </div>
                    <div>
                      <p className="text-slate-400">Quantity Ordered:</p>
                      <p className="text-slate-200 font-semibold">{order.quantity}</p>
                    </div>
                    <div>
                      <p className="text-slate-400">Estimated Delivery:</p>
                      <p className="text-cyan-300 font-semibold">{order.eta}</p>
                    </div>
                    <div>
                      <p className="text-slate-400">Tracking Ref:</p>
                      <p className="font-mono text-slate-200">{order.trackingNumber}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <button
                      onClick={onOpenSdsModal}
                      className="text-xs text-cyan-400 hover:text-cyan-300 flex items-center space-x-1 font-semibold"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download Certificate of Analysis (COA)</span>
                    </button>
                    <span className="text-[11px] text-slate-500">ISO 17025 Tested</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: QUOTE REQUESTS */}
        {activeTab === 'quotes' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-white font-serif">Custom Synthesis & Bulk Quotes</h2>
              <button
                onClick={onOpenQuoteModal}
                className="px-3 py-1.5 rounded-lg text-xs font-bold bg-cyan-500 text-slate-950 flex items-center space-x-1"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Submit New Quote</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {MOCK_QUOTES.map((quote) => (
                <div key={quote.id} className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-xs font-mono text-cyan-400">{quote.id}</span>
                      <h3 className="text-base font-bold text-white">{quote.chemicalName}</h3>
                    </div>
                    <span className="px-2.5 py-0.5 rounded text-[10px] font-bold bg-blue-500/20 text-blue-300 border border-blue-500/30">
                      {quote.status}
                    </span>
                  </div>
                  <div className="text-xs space-y-1 text-slate-300">
                    <p><strong>Quantity:</strong> {quote.quantity}</p>
                    <p><strong>Purity Grade:</strong> {quote.purityRequired}</p>
                    <p><strong>Target Date:</strong> {quote.deliveryDate}</p>
                    {quote.notes && <p className="text-slate-400 text-[11px]">Note: {quote.notes}</p>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: SECURITY & PASSWORD RECOVERY SETTINGS */}
        {activeTab === 'security' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Password Change Form */}
            <div className="lg:col-span-6 bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
              <div className="flex items-center space-x-2">
                <KeyRound className="w-5 h-5 text-cyan-400" />
                <h3 className="text-base font-bold text-white font-serif">Change Portal Password</h3>
              </div>
              <p className="text-xs text-slate-400">
                Update your corporate account password. Requires at least 8 characters with a mix of letters, numbers, and symbols.
              </p>

              {passChangeSuccess && (
                <div className="p-3 bg-emerald-950/80 border border-emerald-800 rounded-xl text-emerald-200 text-xs flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Password updated successfully!</span>
                </div>
              )}

              <form onSubmit={handlePasswordChange} className="space-y-3">
                <div>
                  <label className="block text-xs text-slate-300 mb-1">Current Password</label>
                  <input
                    type="password"
                    required
                    value={currentPass}
                    onChange={(e) => setCurrentPass(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl py-2 px-3 text-xs text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs text-slate-300 mb-1">New Password</label>
                  <input
                    type="password"
                    required
                    minLength={8}
                    value={newPass}
                    onChange={(e) => setNewPass(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl py-2 px-3 text-xs text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs text-slate-300 mb-1">Confirm New Password</label>
                  <input
                    type="password"
                    required
                    minLength={8}
                    value={confirmPass}
                    onChange={(e) => setConfirmPass(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl py-2 px-3 text-xs text-white"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 px-4 rounded-xl text-xs font-bold uppercase tracking-wider bg-cyan-500 hover:bg-cyan-400 text-slate-950 transition-colors"
                >
                  Update Account Password
                </button>
              </form>
            </div>

            {/* Security Audit & MFA Toggle */}
            <div className="lg:col-span-6 space-y-6">
              
              {/* 2FA Card */}
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Smartphone className="w-5 h-5 text-amber-400" />
                    <h3 className="text-base font-bold text-white font-serif">Two-Factor Authentication (2FA)</h3>
                  </div>
                  <button
                    onClick={handleToggle2FAClick}
                    className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all shadow-md ${
                      user.mfaEnabled
                        ? 'bg-emerald-500 hover:bg-emerald-400 text-slate-950'
                        : 'bg-slate-800 hover:bg-slate-700 text-cyan-300 border border-cyan-800'
                    }`}
                  >
                    {user.mfaEnabled ? '2FA Active (Enabled)' : 'Enable 2FA Now'}
                  </button>
                </div>
                <p className="text-xs text-slate-400">
                  Enforces an authenticator PIN prompt upon every login. Recommended for all chemical supply partners handling hazardous batch orders.
                </p>

                {user.mfaEnabled && (
                  <div className="p-3 bg-emerald-950/60 border border-emerald-800/80 rounded-xl text-emerald-200 text-xs flex items-center space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Your account is protected by Two-Factor Authentication.</span>
                  </div>
                )}
              </div>

              {/* Security Activity Logs */}
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-3">
                <div className="flex items-center space-x-2">
                  <Activity className="w-5 h-5 text-cyan-400" />
                  <h3 className="text-base font-bold text-white font-serif">Recent Security Audit Trail</h3>
                </div>

                <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                  {securityLogs.length === 0 ? (
                    <p className="text-xs text-slate-500 italic">Session initialized. No security violations reported.</p>
                  ) : (
                    securityLogs.map((log) => (
                      <div key={log.id} className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 text-xs flex justify-between items-center">
                        <div>
                          <p className="text-slate-200 font-medium">{log.event}</p>
                          <p className="text-[10px] text-slate-500">{log.device} • {log.ipAddress}</p>
                        </div>
                        <span className="text-[10px] font-mono text-cyan-400">{log.timestamp}</span>
                      </div>
                    ))
                  )}
                </div>
              </div>

            </div>

          </div>
        )}

      </div>

      {/* 2FA Interactive Setup Modal */}
      {show2FASetupModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-slate-900 border border-cyan-500/40 rounded-2xl p-6 max-w-md w-full space-y-4 shadow-2xl">
            
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center space-x-2">
                <Smartphone className="w-5 h-5 text-cyan-400" />
                <h3 className="text-base font-bold text-white font-serif">Configure 2FA Authenticator</h3>
              </div>
              <button
                onClick={() => setShow2FASetupModal(false)}
                className="text-slate-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <p className="text-xs text-slate-300">
              Scan the QR code below or enter the secret key into Google Authenticator, Authy, or Microsoft Authenticator.
            </p>

            {/* QR Code Simulation & Secret Key */}
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-center space-y-2">
              <div className="w-32 h-32 bg-white rounded-lg p-2 mx-auto flex items-center justify-center font-mono text-[10px] text-slate-900 font-bold border-2 border-cyan-500">
                [ QR CODE SIMULATION ]
              </div>
              <p className="text-[11px] text-slate-400">Secret Key (Manual Entry):</p>
              <p className="font-mono text-cyan-300 text-sm font-bold bg-slate-900 py-1.5 px-3 rounded border border-slate-800 select-all">
                FALCON-2FA-8891-CHEM
              </p>
            </div>

            {mfaSetupError && (
              <div className="p-2.5 bg-red-950/80 border border-red-800 rounded-xl text-red-200 text-xs">
                {mfaSetupError}
              </div>
            )}

            <form onSubmit={handleConfirm2FASetup} className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-slate-200 mb-1">
                  Enter 6-Digit Code to Verify Setup
                </label>
                <input
                  type="text"
                  required
                  maxLength={6}
                  value={mfaTestCode}
                  onChange={e => setMfaTestCode(e.target.value)}
                  placeholder="e.g. 123456"
                  className="w-full bg-slate-950 border border-slate-700 focus:border-cyan-500 rounded-xl py-2 px-3 text-center text-lg font-mono tracking-widest text-white"
                />
                <p className="text-[10px] text-slate-500 mt-1">Demo confirmation code: <strong className="text-cyan-400">123456</strong> or <strong className="text-cyan-400">9988</strong></p>
              </div>

              <div className="flex items-center justify-end space-x-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShow2FASetupModal(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs hover:bg-slate-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-cyan-500 text-slate-950 text-xs font-bold hover:bg-cyan-400 shadow-md"
                >
                  Confirm & Activate 2FA
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

    </section>
  );
};
