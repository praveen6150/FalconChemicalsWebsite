import React, { useState } from 'react';
import { Lock, Mail, User, Building, Eye, EyeOff, KeyRound, ShieldAlert, CheckCircle2, ArrowRight, RefreshCw, Smartphone, Zap, Sparkles, Check, HelpCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { DEMO_ACCOUNTS } from '../data/mockData';

export const HeroAuthCard: React.FC = () => {
  const {
    user,
    authError,
    successMessage,
    activeMode,
    setActiveMode,
    forgotEmail,
    setForgotEmail,
    resetCode,
    setResetCode,
    login,
    register,
    sendPasswordReset,
    verifyResetCode,
    completePasswordReset,
    verifyMFA,
    demoLogin,
    clearMessages,
    isLoading
  } = useAuth();

  // Local Form States
  const [loginEmail, setLoginEmail] = useState('client@industrial-chem.com');
  const [loginPassword, setLoginPassword] = useState('Password123!');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  // Register state
  const [regName, setRegName] = useState('');
  const [regCompany, setRegCompany] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regAccountType, setRegAccountType] = useState<'client' | 'distributor' | 'partner'>('client');

  // Recovery state
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // MFA State
  const [mfaPin, setMfaPin] = useState('');

  // Password strength checker
  const getPasswordStrength = (pass: string) => {
    let score = 0;
    if (pass.length >= 8) score++;
    if (/[A-Z]/.test(pass)) score++;
    if (/[0-9]/.test(pass)) score++;
    if (/[^A-Za-z0-9]/.test(pass)) score++;
    return score;
  };

  const passwordStrength = getPasswordStrength(newPassword || regPassword);

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await login(loginEmail, loginPassword);
  };

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!regEmail || !regPassword || !regName || !regCompany) return;
    await register({
      email: regEmail,
      pass: regPassword,
      name: regName,
      companyName: regCompany,
      accountType: regAccountType
    });
  };

  const handleForgotSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await sendPasswordReset(forgotEmail || loginEmail);
  };

  const handleCodeSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await verifyResetCode(resetCode);
  };

  const handleNewPassSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      alert('Passwords do not match.');
      return;
    }
    await completePasswordReset(newPassword);
  };

  const handleMfaSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await verifyMFA(mfaPin);
  };

  return (
    <div className="w-full max-w-md mx-auto bg-slate-900/95 backdrop-blur-xl border border-cyan-500/30 rounded-2xl shadow-2xl shadow-cyan-950/80 overflow-hidden transition-all duration-300">
      
      {/* Card Header & Tabs */}
      <div className="bg-slate-950/80 p-5 border-b border-slate-800">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <div className="p-1.5 rounded-lg bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">
              <Lock className="w-4 h-4" />
            </div>
            <h3 className="text-base font-bold text-white tracking-wide font-serif">
              Portal Access Engine
            </h3>
          </div>
          <span className="text-[10px] font-mono text-cyan-400 bg-cyan-950/60 border border-cyan-800 px-2 py-0.5 rounded-full flex items-center space-x-1">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse"></span>
            <span>TLS 1.3 256-Bit</span>
          </span>
        </div>

        {/* Tab Switcher */}
        <div className="grid grid-cols-3 bg-slate-900 p-1 rounded-xl border border-slate-800 text-xs font-medium">
          <button
            onClick={() => { clearMessages(); setActiveMode('login'); }}
            className={`py-2 rounded-lg transition-all ${
              activeMode === 'login' || activeMode === 'mfa'
                ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Sign In
          </button>
          <button
            onClick={() => { clearMessages(); setActiveMode('register'); }}
            className={`py-2 rounded-lg transition-all ${
              activeMode === 'register'
                ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            New Client
          </button>
          <button
            onClick={() => { clearMessages(); setActiveMode('forgot'); setForgotEmail(loginEmail); }}
            className={`py-2 rounded-lg transition-all ${
              activeMode === 'forgot' || activeMode === 'reset-code' || activeMode === 'new-password'
                ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Recovery
          </button>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-6 space-y-4">

        {/* Alert Notifications */}
        {authError && (
          <div className="p-3 rounded-xl bg-red-950/60 border border-red-800/80 text-red-200 text-xs flex items-start space-x-2.5 animate-fadeIn">
            <ShieldAlert className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="font-semibold">Authentication Alert</p>
              <p className="text-[11px] text-red-300/90 leading-tight mt-0.5">{authError}</p>
            </div>
          </div>
        )}

        {successMessage && (
          <div className="p-3 rounded-xl bg-cyan-950/80 border border-cyan-800 text-cyan-200 text-xs flex items-start space-x-2.5 animate-fadeIn">
            <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="font-semibold text-cyan-300">Security Dispatch</p>
              <p className="text-[11px] text-cyan-200/90 leading-tight mt-0.5">{successMessage}</p>
            </div>
          </div>
        )}

        {/* 1. SIGN IN MODE */}
        {activeMode === 'login' && (
          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">
                Corporate Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                <input
                  type="email"
                  required
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full bg-slate-950 border border-slate-700 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 rounded-xl py-2.5 pl-9 pr-3 text-sm text-white placeholder-slate-500 transition-all"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-medium text-slate-300">
                  Password
                </label>
                <button
                  type="button"
                  onClick={() => {
                    setForgotEmail(loginEmail);
                    setActiveMode('forgot');
                  }}
                  className="text-xs text-cyan-400 hover:text-cyan-300 transition-colors"
                >
                  Forgot Password?
                </button>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full bg-slate-950 border border-slate-700 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 rounded-xl py-2.5 pl-9 pr-10 text-sm text-white placeholder-slate-500 transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3 text-slate-500 hover:text-slate-300"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs text-slate-400 pt-1">
              <label className="flex items-center space-x-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="rounded bg-slate-950 border-slate-700 text-cyan-500 focus:ring-cyan-500/50 w-3.5 h-3.5"
                />
                <span>Remember session</span>
              </label>
              <span className="text-[11px] text-slate-500">2FA Encryption Active</span>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 px-4 rounded-xl font-bold text-xs uppercase tracking-wider text-white bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 shadow-lg shadow-cyan-950/80 transition-all flex items-center justify-center space-x-2 disabled:opacity-50"
            >
              {isLoading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Verifying Credentials...</span>
                </>
              ) : (
                <>
                  <span>Authenticate Portal</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>

            {/* Quick Demo Accounts Selection */}
            <div className="pt-3 border-t border-slate-800">
              <p className="text-[11px] text-slate-400 font-semibold mb-2 flex items-center space-x-1">
                <Zap className="w-3 h-3 text-amber-400" />
                <span>Instant Demo Login (One-Click Testing):</span>
              </p>
              <div className="grid grid-cols-1 gap-1.5">
                {DEMO_ACCOUNTS.map((demo) => (
                  <button
                    key={demo.email}
                    type="button"
                    onClick={() => demoLogin(demo.email)}
                    className="text-left px-2.5 py-1.5 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-800/80 hover:border-cyan-500/50 transition-all flex items-center justify-between group"
                  >
                    <div>
                      <p className="text-xs font-semibold text-slate-200 group-hover:text-cyan-300">
                        {demo.name}
                      </p>
                      <p className="text-[10px] text-slate-500">{demo.companyName} ({demo.accountType})</p>
                    </div>
                    <span className="text-[10px] text-cyan-400 group-hover:translate-x-0.5 transition-transform">
                      Sign In &rarr;
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </form>
        )}

        {/* 2. REGISTER MODE */}
        {activeMode === 'register' && (
          <form onSubmit={handleRegisterSubmit} className="space-y-3">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">
                Full Representative Name
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
                <input
                  type="text"
                  required
                  value={regName}
                  onChange={(e) => setRegName(e.target.value)}
                  placeholder="Dr. Sarah Jenkins"
                  className="w-full bg-slate-950 border border-slate-700 focus:border-cyan-500 rounded-xl py-2 pl-9 pr-3 text-sm text-white placeholder-slate-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">
                Company / Organization Name
              </label>
              <div className="relative">
                <Building className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
                <input
                  type="text"
                  required
                  value={regCompany}
                  onChange={(e) => setRegCompany(e.target.value)}
                  placeholder="AeroChem Dynamics Inc."
                  className="w-full bg-slate-950 border border-slate-700 focus:border-cyan-500 rounded-xl py-2 pl-9 pr-3 text-sm text-white placeholder-slate-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">
                Corporate Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
                <input
                  type="email"
                  required
                  value={regEmail}
                  onChange={(e) => setRegEmail(e.target.value)}
                  placeholder="s.jenkins@aerochem.com"
                  className="w-full bg-slate-950 border border-slate-700 focus:border-cyan-500 rounded-xl py-2 pl-9 pr-3 text-sm text-white placeholder-slate-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">
                Account Type
              </label>
              <select
                value={regAccountType}
                onChange={(e) => setRegAccountType(e.target.value as any)}
                className="w-full bg-slate-950 border border-slate-700 focus:border-cyan-500 rounded-xl py-2 px-3 text-xs text-white"
              >
                <option value="client">Industrial Client (Chemical Purchases)</option>
                <option value="distributor">Supply Chain & Distributor Partner</option>
                <option value="partner">R&D / Custom Synthesis Partner</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">
                Create Secure Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  minLength={8}
                  value={regPassword}
                  onChange={(e) => setRegPassword(e.target.value)}
                  placeholder="Min 8 chars, numbers, symbols"
                  className="w-full bg-slate-950 border border-slate-700 focus:border-cyan-500 rounded-xl py-2 pl-9 pr-9 text-sm text-white placeholder-slate-500"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-2.5 text-slate-500"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>

              {/* Password strength indicator */}
              {regPassword && (
                <div className="mt-2 space-y-1">
                  <div className="flex space-x-1 h-1">
                    {[1, 2, 3, 4].map((step) => (
                      <div
                        key={step}
                        className={`flex-1 rounded-full transition-all ${
                          passwordStrength >= step
                            ? passwordStrength === 4
                              ? 'bg-emerald-400'
                              : passwordStrength >= 2
                              ? 'bg-amber-400'
                              : 'bg-red-400'
                            : 'bg-slate-800'
                        }`}
                      />
                    ))}
                  </div>
                  <p className="text-[10px] text-slate-400">
                    Strength: {passwordStrength === 4 ? 'Strong' : passwordStrength >= 2 ? 'Medium' : 'Weak'}
                  </p>
                </div>
              )}
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-2.5 px-4 rounded-xl font-bold text-xs uppercase tracking-wider text-white bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 shadow-md transition-all flex items-center justify-center space-x-2"
            >
              {isLoading ? (
                <RefreshCw className="w-4 h-4 animate-spin" />
              ) : (
                <>
                  <span>Create Falcon Portal Account</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        )}

        {/* 3. PASSWORD RECOVERY STEP 1: Enter Email */}
        {activeMode === 'forgot' && (
          <form onSubmit={handleForgotSubmit} className="space-y-4">
            <div className="text-center p-2 bg-slate-950/60 rounded-xl border border-slate-800">
              <KeyRound className="w-8 h-8 text-cyan-400 mx-auto mb-1" />
              <p className="text-xs font-semibold text-slate-200">Password Recovery Engine</p>
              <p className="text-[11px] text-slate-400">
                Enter your corporate email address to receive an instant verification reset code.
              </p>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">
                Registered Corporate Email
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                <input
                  type="email"
                  required
                  value={forgotEmail}
                  onChange={(e) => setForgotEmail(e.target.value)}
                  placeholder="client@industrial-chem.com"
                  className="w-full bg-slate-950 border border-slate-700 focus:border-cyan-500 rounded-xl py-2.5 pl-9 pr-3 text-sm text-white placeholder-slate-500"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 px-4 rounded-xl font-bold text-xs uppercase tracking-wider text-white bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 shadow-md transition-all flex items-center justify-center space-x-2"
            >
              {isLoading ? (
                <RefreshCw className="w-4 h-4 animate-spin" />
              ) : (
                <>
                  <span>Send Security Recovery Code</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setActiveMode('login')}
              className="w-full text-center text-xs text-slate-400 hover:text-white py-1 transition-colors"
            >
              &larr; Back to Sign In
            </button>
          </form>
        )}

        {/* 4. PASSWORD RECOVERY STEP 2: Enter Verification Code */}
        {activeMode === 'reset-code' && (
          <form onSubmit={handleCodeSubmit} className="space-y-4">
            <div className="text-center p-3 bg-cyan-950/40 rounded-xl border border-cyan-800/60">
              <Sparkles className="w-6 h-6 text-cyan-400 mx-auto mb-1" />
              <p className="text-xs font-semibold text-cyan-200">Security Code Dispatched</p>
              <p className="text-[11px] text-cyan-300/80">
                A 6-digit security pin was sent to <strong className="text-white">{forgotEmail}</strong>
              </p>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">
                Enter 6-Digit Verification Code
              </label>
              <input
                type="text"
                required
                maxLength={6}
                value={resetCode}
                onChange={(e) => setResetCode(e.target.value)}
                placeholder="123456"
                className="w-full tracking-[0.5em] text-center font-mono font-bold text-lg bg-slate-950 border border-slate-700 focus:border-cyan-500 rounded-xl py-2.5 text-cyan-400"
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 px-4 rounded-xl font-bold text-xs uppercase tracking-wider text-white bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 shadow-md transition-all flex items-center justify-center space-x-2"
            >
              {isLoading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <span>Verify Security Code</span>}
            </button>
          </form>
        )}

        {/* 5. PASSWORD RECOVERY STEP 3: Set New Password */}
        {activeMode === 'new-password' && (
          <form onSubmit={handleNewPassSubmit} className="space-y-3">
            <div className="text-center p-2 bg-slate-950 rounded-xl border border-slate-800">
              <p className="text-xs font-semibold text-emerald-400 flex items-center justify-center space-x-1">
                <Check className="w-4 h-4" />
                <span>Identity Verified</span>
              </p>
              <p className="text-[11px] text-slate-400">Please choose a new password for your account.</p>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">
                New Password
              </label>
              <input
                type="password"
                required
                minLength={8}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full bg-slate-950 border border-slate-700 focus:border-cyan-500 rounded-xl py-2 px-3 text-sm text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">
                Confirm New Password
              </label>
              <input
                type="password"
                required
                minLength={8}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full bg-slate-950 border border-slate-700 focus:border-cyan-500 rounded-xl py-2 px-3 text-sm text-white"
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 px-4 rounded-xl font-bold text-xs uppercase tracking-wider text-white bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 shadow-md transition-all flex items-center justify-center space-x-2"
            >
              {isLoading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <span>Save New Password & Sign In</span>}
            </button>
          </form>
        )}

        {/* 6. MFA MODE */}
        {activeMode === 'mfa' && (
          <form onSubmit={handleMfaSubmit} className="space-y-4">
            <div className="text-center p-3 bg-amber-950/40 rounded-xl border border-amber-800/60">
              <Smartphone className="w-6 h-6 text-amber-400 mx-auto mb-1" />
              <p className="text-xs font-semibold text-amber-200">Two-Factor Security Required</p>
              <p className="text-[11px] text-amber-300/80">
                Enter your 6-digit Authenticator Security PIN. (Demo PIN: <strong className="text-white">9988</strong>)
              </p>
            </div>

            <div>
              <input
                type="text"
                required
                maxLength={6}
                value={mfaPin}
                onChange={(e) => setMfaPin(e.target.value)}
                placeholder="9988"
                className="w-full tracking-[0.5em] text-center font-mono font-bold text-xl bg-slate-950 border border-slate-700 focus:border-amber-500 rounded-xl py-2.5 text-amber-400"
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 px-4 rounded-xl font-bold text-xs uppercase tracking-wider text-white bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 shadow-md transition-all"
            >
              {isLoading ? <RefreshCw className="w-4 h-4 animate-spin mx-auto" /> : <span>Verify 2FA Security PIN</span>}
            </button>
          </form>
        )}

      </div>
      
      {/* Card Footer Security Assurance */}
      <div className="bg-slate-950 p-3 border-t border-slate-800/80 text-[11px] text-slate-500 flex items-center justify-between px-5">
        <span className="flex items-center space-x-1">
          <HelpCircle className="w-3 h-3 text-cyan-500" />
          <span>Support: portal@falconchem.com</span>
        </span>
        <span className="font-mono text-cyan-400">SOC-2 Type II Certified</span>
      </div>
    </div>
  );
};
