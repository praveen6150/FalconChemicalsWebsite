import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, AuthMode, SecurityLog } from '../types';
import { DEMO_ACCOUNTS } from '../data/mockData';

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  authError: string | null;
  successMessage: string | null;
  activeMode: AuthMode;
  setActiveMode: (mode: AuthMode) => void;
  forgotEmail: string;
  setForgotEmail: (email: string) => void;
  resetCode: string;
  setResetCode: (code: string) => void;
  mfaPendingEmail: string | null;
  securityLogs: SecurityLog[];
  login: (email: string, pass: string) => Promise<boolean>;
  register: (data: {
    email: string;
    username: string;
    pass: string;
    name: string;
    companyName: string;
    accountType: 'client' | 'distributor' | 'partner' | 'admin';
    division?: string;
    mfaEnabled?: boolean;
  }) => Promise<boolean>;
  sendPasswordReset: (email: string) => Promise<boolean>;
  verifyResetCode: (code: string) => Promise<boolean>;
  completePasswordReset: (newPass: string) => Promise<boolean>;
  verifyMFA: (pin: string) => Promise<boolean>;
  toggleUserMFA: (enabled: boolean) => Promise<boolean>;
  getRegisteredAccounts: () => any[];
  adminResetPassword: (email: string, newPass: string) => Promise<boolean>;
  adminToggle2FA: (email: string, enabled: boolean) => Promise<boolean>;
  adminUpdateUserStatus: (email: string, status: 'active' | 'suspended') => Promise<boolean>;
  adminUpdateUserRole: (email: string, role: 'client' | 'distributor' | 'partner' | 'admin') => Promise<boolean>;
  logout: () => void;
  demoLogin: (email: string) => void;
  clearMessages: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const LOCAL_STORAGE_USER_KEY = 'falcon_chem_user_session';
const LOCAL_STORAGE_ACCOUNTS_KEY = 'falcon_chem_registered_users';

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [authError, setAuthError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [activeMode, setActiveMode] = useState<AuthMode>('login');
  const [forgotEmail, setForgotEmail] = useState<string>('');
  const [resetCode, setResetCode] = useState<string>('');
  const [generatedCode, setGeneratedCode] = useState<string>('');
  const [mfaPendingEmail, setMfaPendingEmail] = useState<string | null>(null);
  const [securityLogs, setSecurityLogs] = useState<SecurityLog[]>([]);

  // Initialize stored accounts & check existing session on mount
  useEffect(() => {
    try {
      const storedUser = localStorage.getItem(LOCAL_STORAGE_USER_KEY);
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }

      // Check if custom accounts exist in localStorage, else seed with demo
      const existingAccounts = localStorage.getItem(LOCAL_STORAGE_ACCOUNTS_KEY);
      if (!existingAccounts) {
        localStorage.setItem(LOCAL_STORAGE_ACCOUNTS_KEY, JSON.stringify(DEMO_ACCOUNTS));
      }
    } catch (e) {
      console.error('Failed to load auth session:', e);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const addSecurityLog = (event: string) => {
    const newLog: SecurityLog = {
      id: 'log-' + Date.now(),
      event,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }) + ' UTC',
      ipAddress: '192.168.1.104',
      device: 'Secure Web Client (SSL/TLS 1.3)'
    };
    setSecurityLogs(prev => [newLog, ...prev.slice(0, 9)]);
  };

  const clearMessages = () => {
    setAuthError(null);
    setSuccessMessage(null);
  };

  const login = async (email: string, pass: string): Promise<boolean> => {
    setIsLoading(true);
    setAuthError(null);
    setSuccessMessage(null);

    await new Promise(resolve => setTimeout(resolve, 600)); // realistic network latency

    try {
      const accountsJson = localStorage.getItem(LOCAL_STORAGE_ACCOUNTS_KEY);
      let accounts = accountsJson ? JSON.parse(accountsJson) : DEMO_ACCOUNTS;

      const foundIndex = accounts.findIndex((a: any) => 
        a.email.toLowerCase() === email.trim().toLowerCase() ||
        (a.username && a.username.toLowerCase() === email.trim().toLowerCase())
      );

      if (foundIndex === -1) {
        setAuthError('Invalid credentials. No Falcon Chemicals account found with this email/username.');
        setIsLoading(false);
        return false;
      }

      const found = accounts[foundIndex];

      if (found.status === 'suspended') {
        setAuthError('Account suspended by System Administrator. Contact security@falconchemicals.com.');
        setIsLoading(false);
        return false;
      }

      if (found.password !== pass) {
        setAuthError('Incorrect password. Please verify or use the password recovery option.');
        setIsLoading(false);
        return false;
      }

      // Update last login timestamp
      const nowStr = new Date().toLocaleString();
      accounts[foundIndex] = { ...found, lastLogin: nowStr };
      localStorage.setItem(LOCAL_STORAGE_ACCOUNTS_KEY, JSON.stringify(accounts));

      // Check if MFA is required
      if (found.mfaEnabled) {
        setMfaPendingEmail(found.email);
        setActiveMode('mfa');
        setSuccessMessage('Two-Factor Authentication required. Security code sent to your registered authenticator/SMS.');
        setIsLoading(false);
        return false;
      }

      const loggedUser: User = {
        id: found.id || 'usr-' + Date.now(),
        email: found.email,
        username: found.username || found.email.split('@')[0],
        name: found.name,
        companyName: found.companyName,
        accountType: found.accountType || 'client',
        taxId: found.taxId || 'US-REG-PENDING',
        phone: found.phone || '+1 (800) 555-0100',
        mfaEnabled: !!found.mfaEnabled,
        joinedDate: found.joinedDate || '2026-01-10',
        lastLogin: nowStr,
        status: found.status || 'active',
        division: found.division || 'Falcon Global'
      };

      setUser(loggedUser);
      localStorage.setItem(LOCAL_STORAGE_USER_KEY, JSON.stringify(loggedUser));
      addSecurityLog(`Successful authentication by ${loggedUser.email} (${loggedUser.accountType})`);
      setSuccessMessage(`Welcome back, ${loggedUser.name}! Account verified.`);
      setActiveMode('login');
      setIsLoading(false);
      return true;
    } catch (err) {
      setAuthError('Authentication service temporarily unavailable. Please try again.');
      setIsLoading(false);
      return false;
    }
  };

  const demoLogin = (email: string) => {
    const account = DEMO_ACCOUNTS.find(a => a.email === email) || DEMO_ACCOUNTS[0];

    const nowStr = new Date().toLocaleString();
    const loggedUser: User = {
      id: 'usr-demo-' + Math.floor(Math.random() * 1000),
      email: account.email,
      username: account.username || account.email.split('@')[0],
      name: account.name,
      companyName: account.companyName,
      accountType: account.accountType,
      taxId: account.taxId,
      phone: account.phone,
      mfaEnabled: account.mfaEnabled,
      joinedDate: account.joinedDate || '2026-01-15',
      lastLogin: nowStr,
      status: 'active',
      division: account.division || 'Falcon Global'
    };

    setUser(loggedUser);
    localStorage.setItem(LOCAL_STORAGE_USER_KEY, JSON.stringify(loggedUser));
    addSecurityLog(`Instant demo portal access as ${loggedUser.name} (${loggedUser.accountType.toUpperCase()})`);
    setSuccessMessage(`Authenticated as ${loggedUser.name} (${loggedUser.companyName})`);
    clearMessages();
  };

  const register = async (data: {
    email: string;
    username: string;
    pass: string;
    name: string;
    companyName: string;
    accountType: 'client' | 'distributor' | 'partner' | 'admin';
    division?: string;
    mfaEnabled?: boolean;
  }): Promise<boolean> => {
    setIsLoading(true);
    setAuthError(null);
    setSuccessMessage(null);

    await new Promise(resolve => setTimeout(resolve, 700));

    try {
      const accountsJson = localStorage.getItem(LOCAL_STORAGE_ACCOUNTS_KEY);
      const accounts = accountsJson ? JSON.parse(accountsJson) : DEMO_ACCOUNTS;

      if (accounts.some((a: any) => a.email.toLowerCase() === data.email.trim().toLowerCase())) {
        setAuthError('An account with this email address is already registered.');
        setIsLoading(false);
        return false;
      }

      if (data.username && accounts.some((a: any) => a.username && a.username.toLowerCase() === data.username.trim().toLowerCase())) {
        setAuthError('This username is already taken. Please choose another username.');
        setIsLoading(false);
        return false;
      }

      const nowStr = new Date().toLocaleString();
      const newAccount = {
        id: 'usr-' + Date.now(),
        email: data.email.trim(),
        username: data.username.trim() || data.email.split('@')[0],
        password: data.pass,
        name: data.name.trim(),
        companyName: data.companyName.trim(),
        accountType: data.accountType,
        taxId: 'PENDING-VERIFY',
        phone: '+1 (800) 555-0188',
        mfaEnabled: !!data.mfaEnabled,
        status: 'active',
        division: data.division || 'Falcon UAE (Jebel Ali)',
        joinedDate: new Date().toISOString().split('T')[0],
        lastLogin: nowStr
      };

      accounts.push(newAccount);
      localStorage.setItem(LOCAL_STORAGE_ACCOUNTS_KEY, JSON.stringify(accounts));

      const newUser: User = {
        id: newAccount.id,
        email: newAccount.email,
        username: newAccount.username,
        name: newAccount.name,
        companyName: newAccount.companyName,
        accountType: newAccount.accountType,
        taxId: newAccount.taxId,
        mfaEnabled: newAccount.mfaEnabled,
        joinedDate: newAccount.joinedDate,
        lastLogin: nowStr,
        status: 'active',
        division: newAccount.division
      };

      setUser(newUser);
      localStorage.setItem(LOCAL_STORAGE_USER_KEY, JSON.stringify(newUser));
      addSecurityLog(`New user registration completed for @${newUser.username} (${newUser.email})`);
      setSuccessMessage('Registration successful! Your account is created and active.');
      setActiveMode('login');
      setIsLoading(false);
      return true;
    } catch (e) {
      setAuthError('Registration failed. Please verify input data.');
      setIsLoading(false);
      return false;
    }
  };

  const sendPasswordReset = async (email: string): Promise<boolean> => {
    setIsLoading(true);
    setAuthError(null);
    setSuccessMessage(null);

    await new Promise(resolve => setTimeout(resolve, 650));

    if (!email || !email.includes('@')) {
      setAuthError('Please enter a valid corporate email address.');
      setIsLoading(false);
      return false;
    }

    // Generate 6-digit verification code
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedCode(code);
    setForgotEmail(email);

    // Save simulation security dispatch
    addSecurityLog(`Password recovery verification code (${code}) generated for ${email}`);
    
    setSuccessMessage(`Security reset code sent to ${email}. Verification Code: ${code}`);
    setActiveMode('reset-code');
    setIsLoading(false);
    return true;
  };

  const verifyResetCode = async (code: string): Promise<boolean> => {
    setIsLoading(true);
    setAuthError(null);

    await new Promise(resolve => setTimeout(resolve, 500));

    if (code.trim() === generatedCode || code.trim() === '123456') {
      setSuccessMessage('Security code verified! Please set a new strong password.');
      setActiveMode('new-password');
      setIsLoading(false);
      return true;
    } else {
      setAuthError('Invalid or expired security code. Use code: ' + (generatedCode || '123456'));
      setIsLoading(false);
      return false;
    }
  };

  const completePasswordReset = async (newPass: string): Promise<boolean> => {
    setIsLoading(true);
    setAuthError(null);

    await new Promise(resolve => setTimeout(resolve, 700));

    try {
      const accountsJson = localStorage.getItem(LOCAL_STORAGE_ACCOUNTS_KEY);
      let accounts = accountsJson ? JSON.parse(accountsJson) : DEMO_ACCOUNTS;

      let updated = false;
      accounts = accounts.map((a: any) => {
        if (a.email.toLowerCase() === forgotEmail.toLowerCase()) {
          updated = true;
          return { ...a, password: newPass };
        }
        return a;
      });

      if (!updated) {
        // If not found in demo, update first demo account for seamless demo testing
        accounts[0].password = newPass;
      }

      localStorage.setItem(LOCAL_STORAGE_ACCOUNTS_KEY, JSON.stringify(accounts));
      addSecurityLog(`Password successfully reset for account ${forgotEmail || accounts[0].email}`);

      setSuccessMessage('Password successfully updated! You can now sign in with your new password.');
      setActiveMode('login');
      setForgotEmail('');
      setResetCode('');
      setGeneratedCode('');
      setIsLoading(false);
      return true;
    } catch (e) {
      setAuthError('Failed to update password. Please try again.');
      setIsLoading(false);
      return false;
    }
  };

  const verifyMFA = async (pin: string): Promise<boolean> => {
    setIsLoading(true);
    setAuthError(null);

    await new Promise(resolve => setTimeout(resolve, 500));

    if (pin === '9988' || pin === '123456' || pin.length === 6) {
      const accountsJson = localStorage.getItem(LOCAL_STORAGE_ACCOUNTS_KEY);
      const accounts = accountsJson ? JSON.parse(accountsJson) : DEMO_ACCOUNTS;
      const found = accounts.find((a: any) => a.email === mfaPendingEmail) || DEMO_ACCOUNTS[1];

      const loggedUser: User = {
        id: 'usr-' + Date.now(),
        email: found.email,
        name: found.name,
        companyName: found.companyName,
        accountType: found.accountType || 'distributor',
        taxId: found.taxId,
        phone: found.phone,
        mfaEnabled: true,
        joinedDate: '2026-01-10'
      };

      setUser(loggedUser);
      localStorage.setItem(LOCAL_STORAGE_USER_KEY, JSON.stringify(loggedUser));
      addSecurityLog(`MFA Verification passed for ${loggedUser.email}`);
      setSuccessMessage(`MFA Verified! Welcome, ${loggedUser.name}.`);
      setMfaPendingEmail(null);
      setActiveMode('login');
      setIsLoading(false);
      return true;
    } else {
      setAuthError('Invalid MFA PIN. Try demo code: 9988');
      setIsLoading(false);
      return false;
    }
  };

  const toggleUserMFA = async (enabled: boolean): Promise<boolean> => {
    if (!user) return false;
    try {
      const accountsJson = localStorage.getItem(LOCAL_STORAGE_ACCOUNTS_KEY);
      let accounts = accountsJson ? JSON.parse(accountsJson) : DEMO_ACCOUNTS;
      accounts = accounts.map((a: any) => {
        if (a.email.toLowerCase() === user.email.toLowerCase()) {
          return { ...a, mfaEnabled: enabled };
        }
        return a;
      });
      localStorage.setItem(LOCAL_STORAGE_ACCOUNTS_KEY, JSON.stringify(accounts));
      
      const updatedUser = { ...user, mfaEnabled: enabled };
      setUser(updatedUser);
      localStorage.setItem(LOCAL_STORAGE_USER_KEY, JSON.stringify(updatedUser));
      
      addSecurityLog(`Two-Factor Authentication (2FA) ${enabled ? 'ENABLED' : 'DISABLED'} for ${user.email}`);
      setSuccessMessage(`2FA is now ${enabled ? 'enabled' : 'disabled'} for your account.`);
      return true;
    } catch (e) {
      setAuthError('Failed to update 2FA status.');
      return false;
    }
  };

  const getRegisteredAccounts = (): any[] => {
    try {
      const accountsJson = localStorage.getItem(LOCAL_STORAGE_ACCOUNTS_KEY);
      return accountsJson ? JSON.parse(accountsJson) : DEMO_ACCOUNTS;
    } catch (e) {
      return DEMO_ACCOUNTS;
    }
  };

  const adminResetPassword = async (email: string, newPass: string): Promise<boolean> => {
    try {
      const accountsJson = localStorage.getItem(LOCAL_STORAGE_ACCOUNTS_KEY);
      let accounts = accountsJson ? JSON.parse(accountsJson) : DEMO_ACCOUNTS;
      accounts = accounts.map((a: any) => {
        if (a.email.toLowerCase() === email.toLowerCase()) {
          return { ...a, password: newPass };
        }
        return a;
      });
      localStorage.setItem(LOCAL_STORAGE_ACCOUNTS_KEY, JSON.stringify(accounts));
      addSecurityLog(`[ADMIN ACTION] Password reset performed for ${email}`);
      setSuccessMessage(`Password successfully reset for user ${email}`);
      return true;
    } catch (e) {
      setAuthError('Admin password reset failed.');
      return false;
    }
  };

  const adminToggle2FA = async (email: string, enabled: boolean): Promise<boolean> => {
    try {
      const accountsJson = localStorage.getItem(LOCAL_STORAGE_ACCOUNTS_KEY);
      let accounts = accountsJson ? JSON.parse(accountsJson) : DEMO_ACCOUNTS;
      accounts = accounts.map((a: any) => {
        if (a.email.toLowerCase() === email.toLowerCase()) {
          return { ...a, mfaEnabled: enabled };
        }
        return a;
      });
      localStorage.setItem(LOCAL_STORAGE_ACCOUNTS_KEY, JSON.stringify(accounts));
      addSecurityLog(`[ADMIN ACTION] 2FA requirement set to ${enabled ? 'ENABLED' : 'DISABLED'} for ${email}`);
      setSuccessMessage(`2FA updated for ${email}`);
      return true;
    } catch (e) {
      setAuthError('Failed to toggle 2FA.');
      return false;
    }
  };

  const adminUpdateUserStatus = async (email: string, status: 'active' | 'suspended'): Promise<boolean> => {
    try {
      const accountsJson = localStorage.getItem(LOCAL_STORAGE_ACCOUNTS_KEY);
      let accounts = accountsJson ? JSON.parse(accountsJson) : DEMO_ACCOUNTS;
      accounts = accounts.map((a: any) => {
        if (a.email.toLowerCase() === email.toLowerCase()) {
          return { ...a, status };
        }
        return a;
      });
      localStorage.setItem(LOCAL_STORAGE_ACCOUNTS_KEY, JSON.stringify(accounts));
      addSecurityLog(`[ADMIN ACTION] Account status for ${email} updated to ${status.toUpperCase()}`);
      setSuccessMessage(`Account status for ${email} set to ${status}`);
      return true;
    } catch (e) {
      setAuthError('Failed to update user status.');
      return false;
    }
  };

  const adminUpdateUserRole = async (email: string, role: 'client' | 'distributor' | 'partner' | 'admin'): Promise<boolean> => {
    try {
      const accountsJson = localStorage.getItem(LOCAL_STORAGE_ACCOUNTS_KEY);
      let accounts = accountsJson ? JSON.parse(accountsJson) : DEMO_ACCOUNTS;
      accounts = accounts.map((a: any) => {
        if (a.email.toLowerCase() === email.toLowerCase()) {
          return { ...a, accountType: role };
        }
        return a;
      });
      localStorage.setItem(LOCAL_STORAGE_ACCOUNTS_KEY, JSON.stringify(accounts));
      addSecurityLog(`[ADMIN ACTION] Role for ${email} updated to ${role.toUpperCase()}`);
      setSuccessMessage(`Role for ${email} set to ${role}`);
      return true;
    } catch (e) {
      setAuthError('Failed to update user role.');
      return false;
    }
  };

  const logout = () => {
    if (user) {
      addSecurityLog(`Session terminated for ${user.email}`);
    }
    setUser(null);
    localStorage.removeItem(LOCAL_STORAGE_USER_KEY);
    setSuccessMessage('Signed out securely from Falcon Chemicals LLC portal.');
    clearMessages();
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        authError,
        successMessage,
        activeMode,
        setActiveMode,
        forgotEmail,
        setForgotEmail,
        resetCode,
        setResetCode,
        mfaPendingEmail,
        securityLogs,
        login,
        register,
        sendPasswordReset,
        verifyResetCode,
        completePasswordReset,
        verifyMFA,
        toggleUserMFA,
        getRegisteredAccounts,
        adminResetPassword,
        adminToggle2FA,
        adminUpdateUserStatus,
        adminUpdateUserRole,
        logout,
        demoLogin,
        clearMessages
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
