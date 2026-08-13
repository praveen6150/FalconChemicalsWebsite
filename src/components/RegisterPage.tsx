import React, { useState } from 'react';
import { User, Mail, Lock, Building2, ShieldCheck, CheckCircle2, AlertCircle, Eye, EyeOff, Sparkles, Smartphone, ArrowRight, UserCheck, Globe } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface RegisterPageProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export const RegisterPage: React.FC<RegisterPageProps> = ({ isOpen, onClose, onSuccess }) => {
  const { register, authError, successMessage, clearMessages, isLoading } = useAuth();

  // Form Fields
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [accountType, setAccountType] = useState<'client' | 'distributor' | 'partner'>('client');
  const [division, setDivision] = useState('Falcon UAE (Jebel Ali HQ)');
  const [enable2FA, setEnable2FA] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // Field validation errors
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  if (!isOpen) return null;

  // Password strength calculation
  const getPasswordStrength = (pass: string) => {
    let score = 0;
    if (pass.length >= 8) score++;
    if (/[A-Z]/.test(pass)) score++;
    if (/[0-9]/.test(pass)) score++;
    if (/[^A-Za-z0-9]/.test(pass)) score++;
    return score;
  };

  const strength = getPasswordStrength(password);

  const validate = () => {
    const errs: { [key: string]: string } = {};

    if (!username.trim() || username.length < 3) {
      errs.username = 'Username must be at least 3 characters long.';
    } else if (!/^[a-zA-Z0-9_]+$/.test(username)) {
      errs.username = 'Username can only contain letters, numbers, and underscores.';
    }

    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errs.email = 'Please enter a valid corporate email address.';
    }

    if (!name.trim()) {
      errs.name = 'Full name is required.';
    }

    if (!companyName.trim()) {
      errs.companyName = 'Company name is required.';
    }

    if (!password || password.length < 8) {
      errs.password = 'Password must be at least 8 characters long.';
    } else if (strength < 2) {
      errs.password = 'Password should contain uppercase letters, numbers, and symbols.';
    }

    if (password !== confirmPassword) {
      errs.confirmPassword = 'Passwords do not match.';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    clearMessages();

    if (!validate()) return;

    const ok = await register({
      email,
      username,
      pass: password,
      name,
      companyName,
      accountType,
      division,
      mfaEnabled: enable2FA
    });

    if (ok) {
      setTimeout(() => {
        onSuccess();
      }, 1000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div className="w-full max-w-2xl bg-slate-900 border border-cyan-500/40 rounded-2xl shadow-2xl shadow-cyan-950/90 overflow-hidden max-h-[92vh] flex flex-col">
        
        {/* Header */}
        <div className="bg-slate-950 p-6 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 rounded-xl bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">
              <UserCheck className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white font-serif tracking-wide">
                Falcon Chemicals Account Registration
              </h2>
              <p className="text-xs text-slate-400">
                Create your verified client profile to access chemical COAs, ordering, and SDS documentation.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-2 rounded-lg hover:bg-slate-800 transition-colors"
          >
            ✕
          </button>
        </div>

        {/* Scrollable Form Body */}
        <div className="p-6 overflow-y-auto space-y-4 text-xs text-slate-300">

          {authError && (
            <div className="p-3 rounded-xl bg-red-950/80 border border-red-800 text-red-200 flex items-center space-x-2.5">
              <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
              <span>{authError}</span>
            </div>
          )}

          {successMessage && (
            <div className="p-3 rounded-xl bg-cyan-950/80 border border-cyan-800 text-cyan-200 flex items-center space-x-2.5">
              <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
              <span>{successMessage}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* Username & Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-medium text-slate-200 mb-1">
                  Unique Username <span className="text-cyan-400">*</span>
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    required
                    value={username}
                    onChange={e => setUsername(e.target.value)}
                    placeholder="e.g. john_falcon"
                    className={`w-full bg-slate-950 border ${
                      errors.username ? 'border-red-500' : 'border-slate-700'
                    } rounded-xl py-2 pl-9 pr-3 text-white placeholder-slate-500 focus:border-cyan-500 font-mono`}
                  />
                </div>
                {errors.username && <p className="text-[10px] text-red-400 mt-1">{errors.username}</p>}
              </div>

              <div>
                <label className="block font-medium text-slate-200 mb-1">
                  Corporate Email Address <span className="text-cyan-400">*</span>
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className={`w-full bg-slate-950 border ${
                      errors.email ? 'border-red-500' : 'border-slate-700'
                    } rounded-xl py-2 pl-9 pr-3 text-white placeholder-slate-500 focus:border-cyan-500`}
                  />
                </div>
                {errors.email && <p className="text-[10px] text-red-400 mt-1">{errors.email}</p>}
              </div>
            </div>

            {/* Name & Company */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-medium text-slate-200 mb-1">
                  Full Authorized Name <span className="text-cyan-400">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="e.g. Dr. Alex Mercer"
                  className={`w-full bg-slate-950 border ${
                    errors.name ? 'border-red-500' : 'border-slate-700'
                  } rounded-xl py-2 px-3 text-white placeholder-slate-500 focus:border-cyan-500`}
                />
                {errors.name && <p className="text-[10px] text-red-400 mt-1">{errors.name}</p>}
              </div>

              <div>
                <label className="block font-medium text-slate-200 mb-1">
                  Company / Corporate Entity <span className="text-cyan-400">*</span>
                </label>
                <div className="relative">
                  <Building2 className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    required
                    value={companyName}
                    onChange={e => setCompanyName(e.target.value)}
                    placeholder="e.g. Apex Industrial Solutions"
                    className={`w-full bg-slate-950 border ${
                      errors.companyName ? 'border-red-500' : 'border-slate-700'
                    } rounded-xl py-2 pl-9 pr-3 text-white placeholder-slate-500 focus:border-cyan-500`}
                  />
                </div>
                {errors.companyName && <p className="text-[10px] text-red-400 mt-1">{errors.companyName}</p>}
              </div>
            </div>

            {/* Account Role & Division */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-medium text-slate-200 mb-1">Account Category</label>
                <select
                  value={accountType}
                  onChange={e => setAccountType(e.target.value as any)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl py-2 px-3 text-white focus:border-cyan-500"
                >
                  <option value="client">Direct Client / Purchaser</option>
                  <option value="distributor">Regional Chemical Distributor</option>
                  <option value="partner">R&D Laboratory Partner</option>
                </select>
              </div>

              <div>
                <label className="block font-medium text-slate-200 mb-1">Primary Falcon Division</label>
                <div className="relative">
                  <Globe className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
                  <select
                    value={division}
                    onChange={e => setDivision(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl py-2 pl-9 pr-3 text-white focus:border-cyan-500"
                  >
                    <option value="Falcon UAE (Jebel Ali HQ)">Falcon UAE (Jebel Ali, Dubai HQ)</option>
                    <option value="Falcon USA Branch">Falcon Industrial USA</option>
                    <option value="GCC & Middle East">GCC & Middle East Region</option>
                    <option value="Asia & International">Asia-Pacific & International</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Password & Confirm */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-medium text-slate-200 mb-1">
                  Secure Password <span className="text-cyan-400">*</span>
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    placeholder="Min. 8 characters"
                    className={`w-full bg-slate-950 border ${
                      errors.password ? 'border-red-500' : 'border-slate-700'
                    } rounded-xl py-2 pl-9 pr-9 text-white placeholder-slate-500 focus:border-cyan-500`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-2.5 text-slate-500 hover:text-slate-300"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>

                {/* Password Strength Meter */}
                {password && (
                  <div className="mt-1.5 space-y-1">
                    <div className="flex space-x-1 h-1.5 w-full bg-slate-950 rounded-full overflow-hidden">
                      <div className={`h-full ${strength >= 1 ? 'bg-red-500' : 'bg-transparent'} w-1/4 transition-all`} />
                      <div className={`h-full ${strength >= 2 ? 'bg-amber-500' : 'bg-transparent'} w-1/4 transition-all`} />
                      <div className={`h-full ${strength >= 3 ? 'bg-cyan-500' : 'bg-transparent'} w-1/4 transition-all`} />
                      <div className={`h-full ${strength >= 4 ? 'bg-emerald-500' : 'bg-transparent'} w-1/4 transition-all`} />
                    </div>
                    <p className="text-[10px] text-slate-400">
                      Strength: {strength <= 1 ? 'Weak' : strength === 2 ? 'Moderate' : strength === 3 ? 'Strong' : 'Very Strong'}
                    </p>
                  </div>
                )}
                {errors.password && <p className="text-[10px] text-red-400 mt-1">{errors.password}</p>}
              </div>

              <div>
                <label className="block font-medium text-slate-200 mb-1">
                  Confirm Password <span className="text-cyan-400">*</span>
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    value={confirmPassword}
                    onChange={e => setConfirmPassword(e.target.value)}
                    placeholder="Repeat password"
                    className={`w-full bg-slate-950 border ${
                      errors.confirmPassword ? 'border-red-500' : 'border-slate-700'
                    } rounded-xl py-2 pl-9 pr-3 text-white placeholder-slate-500 focus:border-cyan-500`}
                  />
                </div>
                {errors.confirmPassword && <p className="text-[10px] text-red-400 mt-1">{errors.confirmPassword}</p>}
              </div>
            </div>

            {/* 2FA Checkbox Option */}
            <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl flex items-center justify-between">
              <div className="flex items-center space-x-2.5">
                <Smartphone className="w-4 h-4 text-cyan-400 shrink-0" />
                <div>
                  <p className="font-semibold text-white">Enable Two-Factor Authentication (2FA)</p>
                  <p className="text-[10px] text-slate-400">Require an authenticator app/SMS verification code at login.</p>
                </div>
              </div>
              <input
                type="checkbox"
                checked={enable2FA}
                onChange={e => setEnable2FA(e.target.checked)}
                className="w-4 h-4 rounded border-slate-700 text-cyan-500 focus:ring-cyan-500 cursor-pointer"
              />
            </div>

            {/* Submit Button */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3 rounded-xl text-xs font-bold uppercase tracking-wider bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white shadow-xl shadow-cyan-950/80 transition-all flex items-center justify-center space-x-2"
              >
                {isLoading ? (
                  <span>Registering Profile...</span>
                ) : (
                  <>
                    <span>Complete Registration</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>

          </form>

        </div>

      </div>
    </div>
  );
};
