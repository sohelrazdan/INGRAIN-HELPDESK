import React, { useState } from 'react';
import { useHelpDesk } from '../context/HelpDeskContext';
import { BrandLogo } from '../components/BrandLogo';
import { 
  Building2, 
  ArrowRight, 
  ShieldCheck, 
  Lock, 
  Mail, 
  UserCheck, 
  Layers, 
  Laptop, 
  Users, 
  Receipt, 
  Compass, 
  CheckCircle2 
} from 'lucide-react';
import { User } from '../types';

export interface LoginPageProps {
  onLoginSuccess: () => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onLoginSuccess }) => {
  const { users, setCurrentUser, currentUser } = useHelpDesk();
  const [selectedEmail, setSelectedEmail] = useState(currentUser.email);
  const [password, setPassword] = useState('••••••••••••');
  const [errorMsg, setErrorMsg] = useState('');

  const handleManualLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const found = users.find(u => u.email.toLowerCase() === selectedEmail.toLowerCase());
    if (found) {
      setCurrentUser(found);
      onLoginSuccess();
    } else {
      setErrorMsg('User not found. Please select one of the registered Ingrain employees below.');
    }
  };

  const handleQuickLogin = (user: User) => {
    setCurrentUser(user);
    onLoginSuccess();
  };

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-[#151B1E] flex flex-col justify-between bg-architectural-grid">
      {/* Top micro bar */}
      <div className="w-full border-b border-slate-200/80 dark:border-slate-800/80 bg-white/80 dark:bg-[#1E262B]/80 backdrop-blur-xs py-3 px-6">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <BrandLogo size="md" showSubtitle />
          <div className="flex items-center gap-2 text-xs text-slate-500 font-mono">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-500"></span>
            <span>Ingrain SSO Active</span>
          </div>
        </div>
      </div>

      {/* Main Login Body */}
      <main className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6 py-10 flex flex-col lg:flex-row items-center justify-center gap-10">
        
        {/* Left Side: Editorial & Value Proposition */}
        <div className="w-full lg:w-1/2 space-y-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF6B00]/10 border border-[#FF6B00]/20 text-[#FF6B00] text-xs font-semibold">
              <Building2 className="w-3.5 h-3.5" />
              <span>Unified Enterprise Support System</span>
            </div>
            
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#263238] dark:text-white tracking-tight leading-tight">
              One Digital Platform for All Ingrain Studio Requests
            </h1>

            <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
              Replacing scattered WhatsApp threads, phone calls, and buried email chains with structured tracking, automatic departmental assignment, and clear resolution timelines.
            </p>
          </div>

          {/* Key Pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="p-4 rounded-xl bg-white dark:bg-[#1E262B] border border-slate-200 dark:border-slate-800 shadow-xs">
              <div className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-1">
                <Laptop className="w-4 h-4 text-[#FF6B00]" />
                <span>4 Dedicated Departments</span>
              </div>
              <p className="text-[12px] text-slate-500 dark:text-slate-400">
                Direct routing to IT, HR, Admin, and Finance teams.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-white dark:bg-[#1E262B] border border-slate-200 dark:border-slate-800 shadow-xs">
              <div className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-1">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Trackable SLA Resolution</span>
              </div>
              <p className="text-[12px] text-slate-500 dark:text-slate-400">
                Audited timeline with instant notifications and status receipts.
              </p>
            </div>
          </div>

          <div className="pt-2 text-xs text-slate-400 flex items-center gap-3">
            <span>Mumbai Head Office</span>
            <span>·</span>
            <span>Studio Floor 3 & 4</span>
            <span>·</span>
            <span className="font-mono">v2.4 LTS</span>
          </div>
        </div>

        {/* Right Side: Login Box & Instant Role Switcher */}
        <div className="w-full lg:w-1/2 max-w-md">
          <div className="bg-white dark:bg-[#1E262B] rounded-2xl shadow-xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-6">
            <div>
              <h2 className="text-lg font-bold text-[#263238] dark:text-white">
                Sign in to Ingrain HelpDesk
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Use your official company email or choose a verified test profile below.
              </p>
            </div>

            {errorMsg && (
              <div className="p-3 text-xs text-red-600 bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900 rounded-lg">
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleManualLogin} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">
                  Company Email
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                  <input
                    type="email"
                    value={selectedEmail}
                    onChange={e => setSelectedEmail(e.target.value)}
                    placeholder="name@ingrainarchitects.com"
                    required
                    className="w-full pl-9 pr-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-hidden focus:ring-1 focus:ring-[#FF6B00]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">
                  Password (Single Sign-On)
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                  <input
                    type="password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    required
                    className="w-full pl-9 pr-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-hidden focus:ring-1 focus:ring-[#FF6B00]"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-[#FF6B00] hover:bg-[#e05e00] text-white font-semibold rounded-lg transition-colors shadow-xs"
              >
                <span>Sign In to Portal</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            {/* Quick Persona Picker (Essential for verifying all 3 user types!) */}
            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                  Instant One-Click Login
                </span>
                <span className="text-[10px] text-slate-400 font-mono">3 Roles</span>
              </div>

              <div className="grid grid-cols-1 gap-2 max-h-56 overflow-y-auto pr-1">
                {users.map(u => {
                  const roleBadge = 
                    u.role === 'admin' ? 'bg-purple-100 text-purple-700 dark:bg-purple-950 dark:text-purple-300' :
                    u.role === 'agent' ? 'bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300' :
                    'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300';

                  return (
                    <button
                      key={u.id}
                      type="button"
                      onClick={() => handleQuickLogin(u)}
                      className="w-full flex items-center justify-between p-2.5 rounded-lg border border-slate-200 dark:border-slate-800 hover:border-[#FF6B00] dark:hover:border-[#FF6B00] hover:bg-orange-50/30 dark:hover:bg-orange-950/10 transition-all text-left group"
                    >
                      <div className="flex items-center gap-2.5 truncate">
                        <div className="w-7 h-7 rounded bg-[#263238] dark:bg-slate-700 text-white flex items-center justify-center font-bold text-xs shrink-0">
                          {u.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div className="truncate">
                          <div className="text-xs font-semibold text-slate-900 dark:text-white truncate">
                            {u.name}
                          </div>
                          <div className="text-[10px] text-slate-400 truncate">
                            {u.designation}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <span className={`text-[10px] font-semibold px-2 py-0.5 rounded capitalize ${roleBadge}`}>
                          {u.role}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-[#FF6B00] transition-colors" />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

      </main>

      {/* Footer */}
      <footer className="py-4 text-center text-xs text-slate-400 border-t border-slate-200 dark:border-slate-800/80 bg-white/50 dark:bg-[#1E262B]/50">
        Ingrain Architects HelpDesk · Confidential Internal Platform · IT, HR, Admin & Finance Support
      </footer>
    </div>
  );
};
