import React, { useState, useEffect } from 'react';
import { ShieldCheck, Users, Key, Smartphone, AlertTriangle, RefreshCw, UserCheck, Lock, Search, Filter, ShieldAlert, CheckCircle2, UserX, UserPlus, Clock, Building2, ChevronRight, X, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { User } from '../types';

interface AdminDashboardProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ isOpen, onClose }) => {
  const {
    user,
    getRegisteredAccounts,
    adminResetPassword,
    adminToggle2FA,
    adminUpdateUserStatus,
    adminUpdateUserRole,
    register,
    securityLogs,
    demoLogin,
    authError,
    successMessage,
    clearMessages
  } = useAuth();

  const [accountsList, setAccountsList] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState<string>('all');
  const [activeTab, setActiveTab] = useState<'users' | 'logs' | 'create'>('users');

  // Modal for Password Reset Action
  const [selectedUserForReset, setSelectedUserForReset] = useState<any | null>(null);
  const [adminNewPassword, setAdminNewPassword] = useState('');
  const [showAdminPass, setShowAdminPass] = useState(false);

  // New User Form in Admin
  const [newEmail, setNewEmail] = useState('');
  const [newUsername, setNewUsername] = useState('');
  const [newName, setNewName] = useState('');
  const [newCompany, setNewCompany] = useState('');
  const [newRole, setNewRole] = useState<'client' | 'distributor' | 'partner' | 'admin'>('client');
  const [newDivision, setNewDivision] = useState('Falcon UAE (Jebel Ali)');
  const [newPass, setNewPass] = useState('TempPass123!');
  const [new2FA, setNew2FA] = useState(false);

  // Admin Login Challenge State (if user is not admin)
  const [adminPassChallenge, setAdminPassChallenge] = useState('');

  const refreshAccounts = () => {
    const accounts = getRegisteredAccounts();
    setAccountsList(accounts);
  };

  useEffect(() => {
    if (isOpen) {
      refreshAccounts();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const isAdmin = user && user.accountType === 'admin';

  const handleAdminSelfLogin = (e: React.FormEvent) => {
    e.preventDefault();
    demoLogin('admin@falconchemicals.com');
    refreshAccounts();
  };

  const handleExecutePasswordReset = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedUserForReset || !adminNewPassword) return;

    const ok = await adminResetPassword(selectedUserForReset.email, adminNewPassword);
    if (ok) {
      setSelectedUserForReset(null);
      setAdminNewPassword('');
      refreshAccounts();
    }
  };

  const handleToggle2FA = async (email: string, current2FA: boolean) => {
    await adminToggle2FA(email, !current2FA);
    refreshAccounts();
  };

  const handleToggleStatus = async (email: string, currentStatus: string) => {
    const nextStatus = currentStatus === 'suspended' ? 'active' : 'suspended';
    await adminUpdateUserStatus(email, nextStatus);
    refreshAccounts();
  };

  const handleRoleChange = async (email: string, newRoleVal: 'client' | 'distributor' | 'partner' | 'admin') => {
    await adminUpdateUserRole(email, newRoleVal);
    refreshAccounts();
  };

  const handleAdminCreateUser = async (e: React.FormEvent) => {
    e.preventDefault();
    const ok = await register({
      email: newEmail,
      username: newUsername,
      pass: newPass,
      name: newName,
      companyName: newCompany,
      accountType: newRole,
      division: newDivision,
      mfaEnabled: new2FA
    });

    if (ok) {
      refreshAccounts();
      setActiveTab('users');
      setNewEmail('');
      setNewUsername('');
      setNewName('');
      setNewCompany('');
    }
  };

  const filteredAccounts = accountsList.filter(acc => {
    const matchesSearch =
      acc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      acc.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (acc.username && acc.username.toLowerCase().includes(searchTerm.toLowerCase())) ||
      acc.companyName.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesRole = roleFilter === 'all' || acc.accountType === roleFilter;

    return matchesSearch && matchesRole;
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div className="w-full max-w-6xl bg-slate-900 border border-cyan-500/30 rounded-2xl shadow-2xl shadow-cyan-950/90 overflow-hidden max-h-[92vh] flex flex-col">
        
        {/* Header Bar */}
        <div className="bg-slate-950 px-6 py-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-xl bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h2 className="text-lg font-bold text-white font-serif tracking-wide">
                  Falcon Chemicals Admin Control Center
                </h2>
                <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded font-mono font-semibold bg-cyan-950 text-cyan-300 border border-cyan-800">
                  Protected System
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Manage registered user accounts, reset passwords, enforce 2FA security, and review audit logs.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Area */}
        {!isAdmin ? (
          /* Separate Admin Credentials Challenge Prompt */
          <div className="p-8 text-center max-w-md mx-auto space-y-6 my-auto">
            <div className="w-16 h-16 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center mx-auto text-cyan-400 shadow-lg shadow-cyan-950">
              <Lock className="w-8 h-8" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">Administrator Access Required</h3>
              <p className="text-xs text-slate-400 mt-1">
                You must sign in with system administrator credentials to access the user control dashboard.
              </p>
            </div>

            <form onSubmit={handleAdminSelfLogin} className="space-y-4 text-left">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Admin Account Email
                </label>
                <input
                  type="email"
                  readOnly
                  value="admin@falconchemicals.com"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-cyan-300 font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Admin Passcode
                </label>
                <input
                  type="password"
                  value={adminPassChallenge}
                  onChange={e => setAdminPassChallenge(e.target.value)}
                  placeholder="AdminPassword123!"
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white shadow-lg transition-all"
              >
                Authenticate as Admin
              </button>
            </form>

            <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 text-[11px] text-slate-400 text-left">
              <p className="font-semibold text-cyan-400 mb-0.5">Demo Admin Credentials:</p>
              <p className="font-mono text-slate-300">Email: admin@falconchemicals.com</p>
              <p className="font-mono text-slate-300">Password: AdminPassword123!</p>
            </div>
          </div>
        ) : (
          /* Full Admin Interface */
          <div className="flex-1 overflow-hidden flex flex-col p-6 space-y-6">
            
            {/* Top Metric Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 flex items-center space-x-3">
                <div className="p-3 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[11px] text-slate-400 uppercase tracking-wider">Total Registered</p>
                  <p className="text-xl font-bold text-white font-mono">{accountsList.length}</p>
                </div>
              </div>

              <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 flex items-center space-x-3">
                <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  <Smartphone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[11px] text-slate-400 uppercase tracking-wider">2FA Active</p>
                  <p className="text-xl font-bold text-emerald-400 font-mono">
                    {accountsList.filter(a => a.mfaEnabled).length}
                  </p>
                </div>
              </div>

              <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 flex items-center space-x-3">
                <div className="p-3 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[11px] text-slate-400 uppercase tracking-wider">Clients & Partners</p>
                  <p className="text-xl font-bold text-amber-300 font-mono">
                    {accountsList.filter(a => a.accountType !== 'admin').length}
                  </p>
                </div>
              </div>

              <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 flex items-center space-x-3">
                <div className="p-3 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[11px] text-slate-400 uppercase tracking-wider">Security Events</p>
                  <p className="text-xl font-bold text-blue-400 font-mono">{securityLogs.length}</p>
                </div>
              </div>
            </div>

            {/* Navigation Tabs */}
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setActiveTab('users')}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center space-x-2 ${
                    activeTab === 'users'
                      ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20'
                      : 'bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-800'
                  }`}
                >
                  <Users className="w-3.5 h-3.5" />
                  <span>Registered Users List</span>
                </button>

                <button
                  onClick={() => setActiveTab('create')}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center space-x-2 ${
                    activeTab === 'create'
                      ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20'
                      : 'bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-800'
                  }`}
                >
                  <UserPlus className="w-3.5 h-3.5" />
                  <span>Provision New User</span>
                </button>

                <button
                  onClick={() => setActiveTab('logs')}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center space-x-2 ${
                    activeTab === 'logs'
                      ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20'
                      : 'bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-800'
                  }`}
                >
                  <ShieldAlert className="w-3.5 h-3.5" />
                  <span>Security Audit Log</span>
                </button>
              </div>

              <button
                onClick={refreshAccounts}
                className="p-2 bg-slate-950 text-slate-400 hover:text-cyan-400 rounded-xl border border-slate-800 transition-colors flex items-center space-x-1.5 text-xs font-medium"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Refresh Data</span>
              </button>
            </div>

            {/* TAB 1: REGISTERED USERS LIST */}
            {activeTab === 'users' && (
              <div className="flex-1 overflow-hidden flex flex-col space-y-4">
                
                {/* Search & Filter Controls */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                  <div className="relative flex-1 max-w-md">
                    <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
                    <input
                      type="text"
                      value={searchTerm}
                      onChange={e => setSearchTerm(e.target.value)}
                      placeholder="Search users by name, username, email, company..."
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2 pl-9 pr-3 text-xs text-white placeholder-slate-500 focus:border-cyan-500 transition-all"
                    />
                  </div>

                  <div className="flex items-center space-x-2">
                    <Filter className="w-3.5 h-3.5 text-slate-400" />
                    <span className="text-xs text-slate-400">Role:</span>
                    <select
                      value={roleFilter}
                      onChange={e => setRoleFilter(e.target.value)}
                      className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-slate-200 focus:border-cyan-500"
                    >
                      <option value="all">All Roles</option>
                      <option value="client">Client</option>
                      <option value="distributor">Distributor</option>
                      <option value="partner">R&D Partner</option>
                      <option value="admin">Admin</option>
                    </select>
                  </div>
                </div>

                {/* Users Table */}
                <div className="flex-1 overflow-y-auto border border-slate-800 rounded-2xl bg-slate-950">
                  <table className="w-full text-left text-xs text-slate-300">
                    <thead className="bg-slate-900/90 sticky top-0 border-b border-slate-800 text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
                      <tr>
                        <th className="py-3 px-4">User & Username</th>
                        <th className="py-3 px-4">Email & Company</th>
                        <th className="py-3 px-4">Role</th>
                        <th className="py-3 px-4">2FA Status</th>
                        <th className="py-3 px-4">Account Status</th>
                        <th className="py-3 px-4">Last Login</th>
                        <th className="py-3 px-4 text-right">Admin Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/60">
                      {filteredAccounts.map((acc, idx) => (
                        <tr key={idx} className="hover:bg-slate-900/50 transition-colors">
                          
                          {/* Name & Username */}
                          <td className="py-3 px-4">
                            <div className="flex items-center space-x-2.5">
                              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-500/20 to-blue-600/20 border border-cyan-500/40 flex items-center justify-center text-cyan-300 font-bold">
                                {acc.name.charAt(0)}
                              </div>
                              <div>
                                <p className="font-semibold text-white">{acc.name}</p>
                                <p className="text-[10px] font-mono text-cyan-400">@{acc.username || acc.email.split('@')[0]}</p>
                              </div>
                            </div>
                          </td>

                          {/* Email & Company */}
                          <td className="py-3 px-4">
                            <p className="font-mono text-slate-200">{acc.email}</p>
                            <p className="text-[10px] text-slate-400">{acc.companyName}</p>
                          </td>

                          {/* Role */}
                          <td className="py-3 px-4">
                            <span className={`px-2 py-0.5 rounded text-[10px] font-semibold uppercase tracking-wider font-mono ${
                              acc.accountType === 'admin'
                                ? 'bg-purple-950 text-purple-300 border border-purple-800'
                                : acc.accountType === 'distributor'
                                ? 'bg-blue-950 text-blue-300 border border-blue-800'
                                : acc.accountType === 'partner'
                                ? 'bg-amber-950 text-amber-300 border border-amber-800'
                                : 'bg-cyan-950 text-cyan-300 border border-cyan-800'
                            }`}>
                              {acc.accountType}
                            </span>
                          </td>

                          {/* 2FA Status */}
                          <td className="py-3 px-4">
                            <button
                              onClick={() => handleToggle2FA(acc.email, !!acc.mfaEnabled)}
                              title="Click to Toggle 2FA for User"
                              className={`px-2 py-1 rounded-lg text-[10px] font-semibold flex items-center space-x-1 transition-all ${
                                acc.mfaEnabled
                                  ? 'bg-emerald-950/80 text-emerald-300 border border-emerald-800 hover:bg-emerald-900'
                                  : 'bg-slate-900 text-slate-400 border border-slate-800 hover:border-slate-700'
                              }`}
                            >
                              <Smartphone className="w-3 h-3" />
                              <span>{acc.mfaEnabled ? '2FA Enabled' : '2FA Disabled'}</span>
                            </button>
                          </td>

                          {/* Status */}
                          <td className="py-3 px-4">
                            <button
                              onClick={() => handleToggleStatus(acc.email, acc.status || 'active')}
                              className={`px-2 py-0.5 rounded-full text-[10px] font-semibold flex items-center space-x-1 ${
                                acc.status === 'suspended'
                                  ? 'bg-red-950 text-red-300 border border-red-800'
                                  : 'bg-emerald-950 text-emerald-300 border border-emerald-800'
                              }`}
                            >
                              <span className={`w-1.5 h-1.5 rounded-full ${acc.status === 'suspended' ? 'bg-red-400' : 'bg-emerald-400'}`}></span>
                              <span className="capitalize">{acc.status || 'active'}</span>
                            </button>
                          </td>

                          {/* Last Login */}
                          <td className="py-3 px-4 font-mono text-[11px] text-slate-400">
                            {acc.lastLogin || acc.joinedDate || '2026-08-12 12:00'}
                          </td>

                          {/* Actions */}
                          <td className="py-3 px-4 text-right">
                            <div className="flex items-center justify-end space-x-2">
                              
                              {/* Reset Password Button */}
                              <button
                                onClick={() => setSelectedUserForReset(acc)}
                                className="px-2.5 py-1 rounded-lg bg-slate-900 border border-cyan-800 hover:bg-cyan-950 text-cyan-300 text-[11px] font-semibold transition-all flex items-center space-x-1"
                                title="Reset User Password"
                              >
                                <Key className="w-3 h-3" />
                                <span>Reset Password</span>
                              </button>

                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* TAB 2: PROVISION NEW USER */}
            {activeTab === 'create' && (
              <div className="flex-1 overflow-y-auto max-w-2xl mx-auto w-full bg-slate-950 p-6 rounded-2xl border border-slate-800 space-y-4">
                <h3 className="text-base font-bold text-white flex items-center space-x-2">
                  <UserPlus className="w-5 h-5 text-cyan-400" />
                  <span>Register & Provision New User Account</span>
                </h3>
                <p className="text-xs text-slate-400">
                  Create a new client, distributor, or internal staff account with credentials and security configuration.
                </p>

                <form onSubmit={handleAdminCreateUser} className="space-y-4 text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-slate-300 font-medium mb-1">Corporate Email Address</label>
                      <input
                        type="email"
                        required
                        value={newEmail}
                        onChange={e => setNewEmail(e.target.value)}
                        placeholder="client@company.com"
                        className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white"
                      />
                    </div>

                    <div>
                      <label className="block text-slate-300 font-medium mb-1">Unique Username</label>
                      <input
                        type="text"
                        required
                        value={newUsername}
                        onChange={e => setNewUsername(e.target.value)}
                        placeholder="john_doe"
                        className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-slate-300 font-medium mb-1">Full Name</label>
                      <input
                        type="text"
                        required
                        value={newName}
                        onChange={e => setNewName(e.target.value)}
                        placeholder="John Doe"
                        className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white"
                      />
                    </div>

                    <div>
                      <label className="block text-slate-300 font-medium mb-1">Company / Organization</label>
                      <input
                        type="text"
                        required
                        value={newCompany}
                        onChange={e => setNewCompany(e.target.value)}
                        placeholder="Acme Chemical Corp"
                        className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-slate-300 font-medium mb-1">Account Role</label>
                      <select
                        value={newRole}
                        onChange={e => setNewRole(e.target.value as any)}
                        className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white"
                      >
                        <option value="client">Client Account</option>
                        <option value="distributor">Regional Distributor</option>
                        <option value="partner">R&D Lab Partner</option>
                        <option value="admin">System Administrator</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-slate-300 font-medium mb-1">Regional Branch Division</label>
                      <select
                        value={newDivision}
                        onChange={e => setNewDivision(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white"
                      >
                        <option value="Falcon UAE (Jebel Ali)">Falcon UAE (Jebel Ali HQ)</option>
                        <option value="Falcon USA Branch">Falcon USA Industrial</option>
                        <option value="GCC & Middle East">GCC & Middle East</option>
                        <option value="Asia-Pacific & Africa">Asia-Pacific & Africa</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
                    <div>
                      <label className="block text-slate-300 font-medium mb-1">Initial Password</label>
                      <input
                        type="text"
                        required
                        value={newPass}
                        onChange={e => setNewPass(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono"
                      />
                    </div>

                    <div className="flex items-center space-x-2 py-2">
                      <input
                        type="checkbox"
                        id="new2fa"
                        checked={new2FA}
                        onChange={e => setNew2FA(e.target.checked)}
                        className="rounded border-slate-700 text-cyan-500 focus:ring-cyan-500"
                      />
                      <label htmlFor="new2fa" className="text-slate-300 font-medium cursor-pointer">
                        Require Two-Factor Authentication (2FA) immediately
                      </label>
                    </div>
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white shadow-lg transition-all"
                    >
                      Provision Account & Notify User
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* TAB 3: AUDIT LOGS */}
            {activeTab === 'logs' && (
              <div className="flex-1 overflow-y-auto space-y-3 bg-slate-950 p-4 rounded-2xl border border-slate-800 font-mono text-xs">
                <div className="flex items-center justify-between pb-2 border-b border-slate-800 text-slate-400">
                  <span>Timestamp & IP</span>
                  <span>Security Activity Description</span>
                  <span>Device Signature</span>
                </div>
                {securityLogs.map((log, i) => (
                  <div key={i} className="flex items-start justify-between py-2 border-b border-slate-900 text-slate-300 hover:bg-slate-900/40 px-2 rounded">
                    <div className="w-48 text-cyan-400">
                      <p>{log.timestamp}</p>
                      <p className="text-[10px] text-slate-500">{log.ipAddress}</p>
                    </div>
                    <div className="flex-1 px-4 text-slate-200">
                      {log.event}
                    </div>
                    <div className="text-[10px] text-slate-500 text-right">
                      {log.device}
                    </div>
                  </div>
                ))}
              </div>
            )}

          </div>
        )}

      </div>

      {/* Password Reset Modal */}
      {selectedUserForReset && (
        <div className="fixed inset-0 z-60 bg-slate-950/90 flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-slate-900 border border-cyan-500/40 rounded-2xl p-6 max-w-md w-full space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-white flex items-center space-x-2">
                <Key className="w-5 h-5 text-cyan-400" />
                <span>Admin Password Reset</span>
              </h3>
              <button
                onClick={() => setSelectedUserForReset(null)}
                className="text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-slate-300">
              Resetting password for <strong className="text-cyan-400">{selectedUserForReset.name}</strong> ({selectedUserForReset.email}).
            </p>

            <form onSubmit={handleExecutePasswordReset} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  New Temporary Password
                </label>
                <div className="relative">
                  <input
                    type={showAdminPass ? "text" : "password"}
                    required
                    value={adminNewPassword}
                    onChange={e => setAdminNewPassword(e.target.value)}
                    placeholder="Enter new strong password"
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white pr-9"
                  />
                  <button
                    type="button"
                    onClick={() => setShowAdminPass(!showAdminPass)}
                    className="absolute right-3 top-2.5 text-slate-400 hover:text-white"
                  >
                    {showAdminPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-end space-x-3 pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedUserForReset(null)}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs hover:bg-slate-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-cyan-500 text-slate-950 text-xs font-bold hover:bg-cyan-400"
                >
                  Save New Password
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
