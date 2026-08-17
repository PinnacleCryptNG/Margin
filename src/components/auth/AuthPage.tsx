import React, { useState } from 'react';
import { useMargin } from '../../context/MarginContext';
import {
  Lock,
  User,
  Briefcase,
  ArrowLeft,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
  Building,
  Mail,
  KeyRound,
  Sun,
  Moon,
} from 'lucide-react';

export const AuthPage: React.FC = () => {
  const {
    login,
    register,
    quickDemoLogin,
    setActiveTab,
    customers,
    theme,
    toggleTheme,
    policy,
  } = useMargin();

  const [role, setRole] = useState<'owner' | 'customer'>('owner');
  const [isRegisterMode, setIsRegisterMode] = useState(false);

  const [email, setEmail] = useState('joan.miller@margin-engine.com');
  const [password, setPassword] = useState('••••••••••••');
  const [name, setName] = useState('Joan Miller');
  const [company, setCompany] = useState('Apex Event Productions');
  const [selectedCustomerId, setSelectedCustomerId] = useState(customers[0]?.id || 'cust_01');

  const handleRoleChange = (newRole: 'owner' | 'customer') => {
    setRole(newRole);
    if (newRole === 'owner') {
      setEmail('joan.miller@margin-engine.com');
      setName('Joan Miller');
      setCompany(policy.name);
    } else {
      setEmail('sarah.jenkins@weddingevents.com');
      setName('Sarah Jenkins');
      setCompany('Sarah & Liam Wedding');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isRegisterMode) {
      register({
        name: name.trim() || (role === 'owner' ? 'Business Lead' : 'Client Customer'),
        email,
        role,
        company,
        customerId: role === 'customer' ? selectedCustomerId : undefined,
      });
    } else {
      login(email, role, role === 'customer' ? selectedCustomerId : undefined, name);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between selection:bg-emerald-500 selection:text-slate-950">
      {/* Top Bar */}
      <header className="h-16 px-6 sm:px-12 flex items-center justify-between border-b border-slate-800/80">
        <button
          onClick={() => setActiveTab('start')}
          className="flex items-center gap-2 text-xs font-bold text-slate-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Start Page</span>
        </button>

        <div className="flex items-center gap-3">
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-sky-400" />}
          </button>
        </div>
      </header>

      {/* Center Auth Card */}
      <div className="flex-1 flex items-center justify-center p-6 my-6">
        <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl space-y-6">
          {/* Brand & Heading */}
          <div className="text-center space-y-2">
            <div className="w-10 h-10 rounded-xl bg-emerald-500 text-slate-950 font-black text-xl flex items-center justify-center mx-auto shadow-md">
              M
            </div>
            <h2 className="text-2xl font-black text-white tracking-tight">
              {isRegisterMode ? 'Create Your MARGIN Account' : 'Welcome to MARGIN'}
            </h2>
            <p className="text-xs text-slate-400">
              Commercial decision intelligence for project-based businesses.
            </p>
          </div>

          {/* Role Switcher Tabs */}
          <div className="p-1 rounded-xl bg-slate-950 border border-slate-800 grid grid-cols-2 gap-1 text-xs font-bold">
            <button
              type="button"
              onClick={() => handleRoleChange('owner')}
              className={`py-2 rounded-lg flex items-center justify-center gap-1.5 transition-all ${
                role === 'owner' ? 'bg-slate-800 text-white shadow-xs font-black' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Briefcase className="w-3.5 h-3.5 text-emerald-400" />
              <span>Business Owner</span>
            </button>

            <button
              type="button"
              onClick={() => handleRoleChange('customer')}
              className={`py-2 rounded-lg flex items-center justify-center gap-1.5 transition-all ${
                role === 'customer' ? 'bg-slate-800 text-white shadow-xs font-black' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <User className="w-3.5 h-3.5 text-sky-400" />
              <span>Client / Customer</span>
            </button>
          </div>

          {/* Fast 1-Click Demo Login Box */}
          <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
            <div className="text-[10px] uppercase font-bold tracking-wider text-slate-400 flex items-center justify-between">
              <span>Instant Test Access</span>
              <span className="text-emerald-400 font-bold">1-Click</span>
            </div>
            <button
              type="button"
              onClick={() => quickDemoLogin(role)}
              className="w-full py-2 rounded-xl text-xs font-bold bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-700 flex items-center justify-center gap-2 transition-all active:scale-95"
            >
              <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
              <span>
                {role === 'owner'
                  ? 'Quick Sign In as Joan Miller (Owner)'
                  : 'Quick Sign In as Sarah Jenkins (Client)'}
              </span>
            </button>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex-1 h-px bg-slate-800" />
            <span className="text-[11px] text-slate-500 font-medium">Or enter details</span>
            <div className="flex-1 h-px bg-slate-800" />
          </div>

          {/* Standard Form */}
          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            {isRegisterMode && (
              <>
                <div>
                  <label className="block font-bold text-slate-300 mb-1">Full Name</label>
                  <div className="relative">
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-emerald-500"
                      required
                    />
                    <User className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-slate-300 mb-1">Company / Organization</label>
                  <div className="relative">
                    <input
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-emerald-500"
                    />
                    <Building className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
                  </div>
                </div>
              </>
            )}

            {role === 'customer' && !isRegisterMode && (
              <div>
                <label className="block font-bold text-slate-300 mb-1">Select Client Account</label>
                <select
                  value={selectedCustomerId}
                  onChange={(e) => setSelectedCustomerId(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-emerald-500"
                >
                  {customers.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name} {c.company ? `(${c.company})` : ''}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div>
              <label className="block font-bold text-slate-300 mb-1">Email Address</label>
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-emerald-500"
                  required
                />
                <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
              </div>
            </div>

            <div>
              <label className="block font-bold text-slate-300 mb-1">Password</label>
              <div className="relative">
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-emerald-500"
                  required
                />
                <KeyRound className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl text-xs font-bold bg-emerald-500 text-slate-950 hover:bg-emerald-400 shadow-md flex items-center justify-center gap-2 transition-transform active:scale-95"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>{isRegisterMode ? 'Create Account & Enter' : 'Sign In to MARGIN'}</span>
            </button>
          </form>

          {/* Toggle between Sign In / Sign Up */}
          <div className="text-center text-xs text-slate-400">
            {isRegisterMode ? (
              <span>
                Already have an account?{' '}
                <button
                  type="button"
                  onClick={() => setIsRegisterMode(false)}
                  className="text-emerald-400 hover:underline font-bold"
                >
                  Sign In
                </button>
              </span>
            ) : (
              <span>
                New to MARGIN?{' '}
                <button
                  type="button"
                  onClick={() => setIsRegisterMode(true)}
                  className="text-emerald-400 hover:underline font-bold"
                >
                  Register new account
                </button>
              </span>
            )}
          </div>
        </div>
      </div>

      <footer className="py-4 text-center text-[11px] text-slate-600">
        MARGIN Commercial Decision Engine • Role-Protected Intelligence
      </footer>
    </div>
  );
};
