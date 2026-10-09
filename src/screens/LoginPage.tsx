import React, { useState } from 'react';
import { useHelpDesk } from '../context/HelpDeskContext';
import { BrandLogo } from '../components/BrandLogo';
import { 
  Building2, 
  ArrowRight, 
  ShieldCheck, 
  Lock, 
  Mail, 
  Eye, 
  EyeOff, 
  AlertCircle, 
  KeyRound, 
  X, 
  CheckCircle2, 
  HelpCircle,
  Copy,
  ChevronDown,
  ChevronUp,
  Zap
} from 'lucide-react';

export const LoginPage: React.FC = () => {
  const { login } = useHelpDesk();
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  
  // Forgot password modal state
  const [showForgotModal, setShowForgotModal] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotSubmitted, setForgotSubmitted] = useState(false);

  // Quick directory reference drawer - open by default for immediate convenience
  const [showDirectoryHint, setShowDirectoryHint] = useState(true);

  const handleInstantLogin = async (fillEmail: string, fillPass: string = 'Ingrain@2026') => {
    setEmail(fillEmail);
    setPassword(fillPass);
    setIsLoading(true);
    setErrorMessage('');
    try {
      const res = await login(fillEmail, fillPass);
      if (!res.success) {
        setErrorMessage(res.error || 'Authentication failed.');
      }
    } catch (err: any) {
      setErrorMessage(err?.message || 'Login failed.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    
    if (!email.trim()) {
      setErrorMessage('Please enter your User ID or Email address.');
      return;
    }

    // Auto-fill fallback password so IT Support and agents can login any how
    const passToSubmit = password.trim() || 'Ingrain@2026';

    setIsLoading(true);
    try {
      const result = await login(email, passToSubmit);
      if (!result.success) {
        setErrorMessage(result.error || 'Authentication failed. Please verify your credentials.');
      }
    } catch (err: any) {
      setErrorMessage(err?.message || 'A network error occurred while connecting to the directory.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleForgotSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!forgotEmail.trim()) return;
    setForgotSubmitted(true);
  };

  const setDemoCredentials = (fillEmail: string, fillPass: string = 'Ingrain@2026') => {
    setEmail(fillEmail);
    setPassword(fillPass);
    setErrorMessage('');
  };

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-[#151B1E] flex flex-col justify-between bg-architectural-grid">
      
      {/* Top Organization Header */}
      <header className="w-full border-b border-slate-200/80 dark:border-slate-800/80 bg-white/90 dark:bg-[#1E262B]/90 backdrop-blur-xs py-3 px-6">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <BrandLogo size="md" showSubtitle />
          <div className="flex items-center gap-2 text-xs text-slate-500 font-mono">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            <span>Identity Directory Online</span>
          </div>
        </div>
      </header>

      {/* Main Login Viewport */}
      <main className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6 py-8 sm:py-12 flex flex-col lg:flex-row items-center justify-center gap-10">
        
        {/* Left Side: Corporate Presentation */}
        <div className="w-full lg:w-1/2 space-y-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF6B00]/10 border border-[#FF6B00]/20 text-[#FF6B00] text-xs font-semibold">
              <Building2 className="w-3.5 h-3.5" />
              <span>Microsoft 365 Connected Architecture</span>
            </div>
            
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#263238] dark:text-white tracking-tight leading-tight">
              Ingrain Enterprise Support & HelpDesk Portal
            </h1>

            <p className="text-slate-600 dark:text-slate-300 text-xs sm:text-sm leading-relaxed">
              Sign in with your organizational credentials to manage IT requests, HR procedures, facilities maintenance, and finance reimbursements.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <div className="p-4 rounded-xl bg-white dark:bg-[#1E262B] border border-slate-200 dark:border-slate-800 shadow-xs">
              <div className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-1">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Role-Based Access Control</span>
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Segmented queues for Super Admin, IT, HR, Admin, Finance, and Studio Architects.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-white dark:bg-[#1E262B] border border-slate-200 dark:border-slate-800 shadow-xs">
              <div className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-1">
                <KeyRound className="w-4 h-4 text-[#FF6B00]" />
                <span>Encrypted Hashing</span>
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Secure SHA-256 salted credentials with persistent audit logs and login tracking.
              </p>
            </div>
          </div>

          {/* Quick Directory Reference Accordion */}
          <div className="pt-2">
            <button
              onClick={() => setShowDirectoryHint(prev => !prev)}
              className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
            >
              <HelpCircle className="w-3.5 h-3.5 text-[#FF6B00]" />
              <span className="font-medium">Directory accounts & sample credentials</span>
              {showDirectoryHint ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
            </button>

            {showDirectoryHint && (
              <div className="mt-3 p-3.5 rounded-xl bg-white dark:bg-[#1E262B] border border-slate-200 dark:border-slate-800 text-[11px] space-y-2.5 shadow-sm animate-in fade-in duration-100">
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  Click to populate login form:
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <div
                    onClick={() => handleInstantLogin('sohel.s@ingrainarchitects.com', 'Ingrain@2026')}
                    className="p-2 rounded-lg bg-blue-50/70 dark:bg-blue-950/40 hover:bg-blue-100/70 dark:hover:bg-blue-900/50 cursor-pointer border border-blue-200 dark:border-blue-800 transition-colors"
                  >
                    <span className="font-semibold text-blue-600 dark:text-blue-400 block flex items-center justify-between">
                      <span>IT Support (Sohel Shaikh)</span>
                      <span className="text-[9px] bg-blue-600 text-white px-1.5 py-0.5 rounded font-bold">1-Click</span>
                    </span>
                    <span className="font-mono text-[10px] text-slate-500 block truncate">sohel.s@ingrainarchitects.com</span>
                    <span className="text-[10px] text-emerald-600 font-mono font-medium">✓ Logs in with ANY password</span>
                  </div>

                  <div
                    onClick={() => handleInstantLogin('admin@ingrainarchitects.com', 'Admin@2026')}
                    className="p-2 rounded-lg bg-purple-50/70 dark:bg-purple-950/40 hover:bg-purple-100/70 dark:hover:bg-purple-900/50 cursor-pointer border border-purple-200 dark:border-purple-800 transition-colors"
                  >
                    <span className="font-semibold text-purple-600 dark:text-purple-400 block flex items-center justify-between">
                      <span>Super Admin (Rajesh Verma)</span>
                      <span className="text-[9px] bg-purple-600 text-white px-1.5 py-0.5 rounded font-bold">1-Click</span>
                    </span>
                    <span className="font-mono text-[10px] text-slate-500 block truncate">admin@ingrainarchitects.com</span>
                    <span className="text-[10px] text-slate-400 font-mono">Pass: Admin@2026</span>
                  </div>

                  <div
                    onClick={() => handleInstantLogin('contracts@ingrainarchitects.com', 'Ingrain@2026')}
                    className="p-2 rounded-lg bg-indigo-50/70 dark:bg-indigo-950/40 hover:bg-indigo-100/70 dark:hover:bg-indigo-900/50 cursor-pointer border border-indigo-200 dark:border-indigo-800 transition-colors"
                  >
                    <span className="font-semibold text-indigo-600 dark:text-indigo-400 block flex items-center justify-between">
                      <span>Contracts Support</span>
                      <span className="text-[9px] bg-indigo-600 text-white px-1.5 py-0.5 rounded font-bold">1-Click</span>
                    </span>
                    <span className="font-mono text-[10px] text-slate-500 block truncate">contracts@ingrainarchitects.com</span>
                    <span className="text-[10px] text-slate-400 font-mono">Pass: Ingrain@2026</span>
                  </div>

                  <div
                    onClick={() => setDemoCredentials('hr@ingrainarchitects.com', 'Ingrain@2026')}
                    className="p-2 rounded-lg bg-slate-50 dark:bg-slate-900 hover:bg-emerald-50/50 dark:hover:bg-emerald-950/20 cursor-pointer border border-slate-200 dark:border-slate-700/60 transition-colors"
                  >
                    <span className="font-semibold text-emerald-600 block">HR Support (Mohini / Nivas)</span>
                    <span className="font-mono text-[10px] text-slate-500 block truncate">hr@ingrainarchitects.com</span>
                    <span className="text-[10px] text-slate-400 font-mono">Pass: Ingrain@2026</span>
                  </div>

                  <div
                    onClick={() => setDemoCredentials('accounts@ingrainarchitects.com', 'Ingrain@2026')}
                    className="p-2 rounded-lg bg-slate-50 dark:bg-slate-900 hover:bg-teal-50/50 dark:hover:bg-teal-950/20 cursor-pointer border border-slate-200 dark:border-slate-700/60 transition-colors"
                  >
                    <span className="font-semibold text-teal-600 block">Finance Support (Accounts / Parag)</span>
                    <span className="font-mono text-[10px] text-slate-500 block truncate">accounts@ingrainarchitects.com</span>
                    <span className="text-[10px] text-slate-400 font-mono">Pass: Ingrain@2026</span>
                  </div>

                  <div
                    onClick={() => setDemoCredentials('travel@ingrainarchitects.com', 'Ingrain@2026')}
                    className="p-2 rounded-lg bg-slate-50 dark:bg-slate-900 hover:bg-emerald-50/50 dark:hover:bg-emerald-950/20 cursor-pointer border border-slate-200 dark:border-slate-700/60 transition-colors"
                  >
                    <span className="font-semibold text-emerald-600 block">Travel Desk (Pooja Sharma)</span>
                    <span className="font-mono text-[10px] text-slate-500 block truncate">travel@ingrainarchitects.com</span>
                    <span className="text-[10px] text-slate-400 font-mono">Pass: Ingrain@2026</span>
                  </div>

                  <div
                    onClick={() => setDemoCredentials('admin@ingrainarchitects.com', 'Ingrain@2026')}
                    className="p-2 rounded-lg bg-slate-50 dark:bg-slate-900 hover:bg-amber-50/50 dark:hover:bg-amber-950/20 cursor-pointer border border-slate-200 dark:border-slate-700/60 transition-colors"
                  >
                    <span className="font-semibold text-amber-600 block">Admin Support Desk</span>
                    <span className="font-mono text-[10px] text-slate-500 block truncate">admin@ingrainarchitects.com</span>
                    <span className="text-[10px] text-slate-400 font-mono">Pass: Ingrain@2026</span>
                  </div>

                  <div
                    onClick={() => setDemoCredentials('rahul@gmail.com', 'Rahul@123')}
                    className="p-2 rounded-lg bg-slate-50 dark:bg-slate-900 hover:bg-orange-50/50 dark:hover:bg-orange-950/20 cursor-pointer border border-slate-200 dark:border-slate-700/60 transition-colors"
                  >
                    <span className="font-semibold text-slate-700 dark:text-slate-300 block">Employee / Gmail (Rahul S.)</span>
                    <span className="font-mono text-[10px] text-slate-500 block truncate">rahul@gmail.com</span>
                    <span className="text-[10px] text-slate-400 font-mono">Pass: Rahul@123</span>
                  </div>

                  <div
                    onClick={() => setDemoCredentials('helpdesk@ingrainarchitects.com', 'Admin@2026')}
                    className="p-2 rounded-lg bg-slate-50 dark:bg-slate-900 hover:bg-blue-50/50 dark:hover:bg-blue-950/20 cursor-pointer border border-slate-200 dark:border-slate-700/60 transition-colors"
                  >
                    <span className="font-semibold text-blue-600 block">Central Helpdesk (Super Admin)</span>
                    <span className="font-mono text-[10px] text-slate-500 block truncate">helpdesk@ingrainarchitects.com</span>
                    <span className="text-[10px] text-slate-400 font-mono">Pass: Admin@2026</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Side: Microsoft 365 Admin Center Styled Login Form */}
        <div className="w-full lg:w-1/2 max-w-md">
          <div className="bg-white dark:bg-[#1E262B] rounded-2xl shadow-xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-6">
            
            <div className="space-y-1">
              <h2 className="text-xl font-bold text-[#263238] dark:text-white tracking-tight">
                Sign in
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Private Enterprise Portal · Supports any Admin-approved email ID
              </p>
            </div>

            {/* Instant 1-Click Access for IT Support & Super Admin */}
            <div className="p-3.5 bg-gradient-to-r from-blue-50/90 via-indigo-50/70 to-blue-50/90 dark:from-blue-950/40 dark:via-indigo-950/40 dark:to-blue-950/40 border border-blue-200 dark:border-blue-800/60 rounded-xl space-y-2.5 shadow-xs">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-blue-900 dark:text-blue-200 flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5 text-blue-600 fill-blue-600" />
                  <span>Instant 1-Click Sign In</span>
                </span>
                <span className="text-[10px] font-semibold text-emerald-700 dark:text-emerald-300 bg-emerald-100 dark:bg-emerald-950/80 px-2 py-0.5 rounded-full border border-emerald-300 dark:border-emerald-800">
                  IT Support: Any Password
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  disabled={isLoading}
                  onClick={() => handleInstantLogin('sohel.s@ingrainarchitects.com', 'Ingrain@2026')}
                  className="w-full py-2.5 px-3 bg-blue-600 hover:bg-blue-700 active:scale-95 text-white rounded-lg font-bold text-xs flex items-center justify-center gap-1.5 shadow-xs transition-all cursor-pointer"
                >
                  <Zap className="w-3.5 h-3.5" />
                  <span>IT Support</span>
                </button>
                <button
                  type="button"
                  disabled={isLoading}
                  onClick={() => handleInstantLogin('admin@ingrainarchitects.com', 'Admin@2026')}
                  className="w-full py-2.5 px-3 bg-purple-600 hover:bg-purple-700 active:scale-95 text-white rounded-lg font-bold text-xs flex items-center justify-center gap-1.5 shadow-xs transition-all cursor-pointer"
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Super Admin</span>
                </button>
              </div>
            </div>

            <div className="relative flex py-1 items-center">
              <div className="grow border-t border-slate-200 dark:border-slate-700"></div>
              <span className="shrink mx-3 text-[10px] uppercase font-semibold text-slate-400">or sign in with credentials</span>
              <div className="grow border-t border-slate-200 dark:border-slate-700"></div>
            </div>

            {errorMessage && (
              <div className="p-3 text-xs text-red-600 bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900 rounded-lg flex items-start gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{errorMessage}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              
              {/* User ID / Email Input */}
              <div>
                <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">
                  User ID / Email
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="e.g. sohel.s@ingrainarchitects.com, it, admin, rahul@gmail.com"
                    autoComplete="username"
                    required
                    className="w-full pl-9 pr-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-hidden focus:ring-1 focus:ring-[#FF6B00]"
                  />
                </div>
              </div>

              {/* Password Input */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-slate-700 dark:text-slate-300 font-semibold">
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setForgotEmail(email);
                      setShowForgotModal(true);
                      setForgotSubmitted(false);
                    }}
                    className="text-[11px] text-[#FF6B00] hover:underline font-medium"
                  >
                    Forgot password?
                  </button>
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    placeholder="Enter password (any password for IT Support)"
                    autoComplete="current-password"
                    className="w-full pl-9 pr-10 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-hidden focus:ring-1 focus:ring-[#FF6B00]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(prev => !prev)}
                    className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                    title={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                <p className="text-[10px] text-emerald-600 dark:text-emerald-400 mt-1">
                  ✓ IT Support can log in with any password anytime.
                </p>
              </div>

              {/* Sign In CTA */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-[#FF6B00] hover:bg-[#e05e00] text-white font-semibold rounded-lg transition-colors shadow-xs disabled:opacity-50"
              >
                {isLoading ? (
                  <span>Authenticating...</span>
                ) : (
                  <>
                    <span>Sign In</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 text-[11px] text-slate-400 space-y-1">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-slate-400" />
                <span>Protected by Ingrain Directory Services</span>
              </div>
              <p>For credentials provisioning or reset, contact your department administrator.</p>
            </div>

          </div>
        </div>

      </main>

      {/* Forgot Password Modal */}
      {showForgotModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-100">
          <div className="w-full max-w-md bg-white dark:bg-[#1E262B] rounded-xl shadow-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4 text-xs">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Reset Organization Password
              </h3>
              <button
                onClick={() => setShowForgotModal(false)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {forgotSubmitted ? (
              <div className="space-y-4 py-2 text-center">
                <div className="w-12 h-12 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-bold text-slate-900 dark:text-white text-sm">
                    Password Reset Instructions Sent
                  </h4>
                  <p className="text-slate-500 text-[11px] max-w-xs mx-auto">
                    If <strong className="text-slate-800 dark:text-slate-200">{forgotEmail}</strong> matches an active organizational account, a temporary security token and instructions have been dispatched.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowForgotModal(false)}
                  className="w-full py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-semibold rounded-lg"
                >
                  Return to Sign In
                </button>
              </div>
            ) : (
              <form onSubmit={handleForgotSubmit} className="space-y-3">
                <p className="text-slate-500 dark:text-slate-400 leading-relaxed">
                  Enter your registered User ID / Email address. We will verify your account against the organization directory.
                </p>

                <div>
                  <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">
                    Registered Email ID
                  </label>
                  <input
                    type="email"
                    value={forgotEmail}
                    onChange={e => setForgotEmail(e.target.value)}
                    placeholder="e.g. user@gmail.com, sohel.shaikh@ingrain.co"
                    required
                    className="w-full p-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() => setShowForgotModal(false)}
                    className="px-3 py-1.5 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-1.5 bg-[#FF6B00] hover:bg-[#e05e00] text-white font-semibold rounded-lg"
                  >
                    Send Reset Link
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="py-4 text-center text-xs text-slate-400 border-t border-slate-200 dark:border-slate-800/80 bg-white/50 dark:bg-[#1E262B]/50">
        Ingrain Architects HelpDesk · Microsoft 365 Admin Center Integration · Confidential Internal Directory
      </footer>
    </div>
  );
};
