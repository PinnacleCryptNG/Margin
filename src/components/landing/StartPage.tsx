import React from 'react';
import { useMargin } from '../../context/MarginContext';
import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
  RotateCcw,
  DollarSign,
  Sun,
  Moon,
  Lock,
  UserCheck,
  Play,
  Briefcase,
  Sliders,
  Calculator,
} from 'lucide-react';

export const StartPage: React.FC = () => {
  const {
    setActiveTab,
    setDemoStep,
    theme,
    toggleTheme,
    quickDemoLogin,
    currentUser,
  } = useMargin();

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col selection:bg-emerald-500 selection:text-slate-950 transition-colors">
      {/* Top Navbar */}
      <header className="h-20 border-b border-slate-200 dark:border-slate-800/80 bg-white/90 dark:bg-slate-950/80 backdrop-blur-md px-4 sm:px-8 lg:px-12 flex items-center justify-between sticky top-0 z-30 transition-colors">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500 text-slate-950 font-black text-2xl flex items-center justify-center tracking-tight shadow-md">
            M
          </div>
          <div>
            <div className="font-bold tracking-tight text-slate-950 dark:text-white text-xl leading-none">MARGIN</div>
            <div className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 mt-1">
              Profit Protection for Project Businesses
            </div>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle dark and light mode"
            className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-900 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 transition-colors min-h-[40px] min-w-[40px] flex items-center justify-center shadow-xs"
            title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
          >
            {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-sky-500" />}
          </button>

          {/* Dedicated Calculator Link */}
          <button
            onClick={() => setActiveTab('quick_calculator')}
            className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-100 hover:bg-slate-200 dark:bg-slate-900 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-800 flex items-center gap-1.5 transition-colors min-h-[40px] shadow-xs"
          >
            <Calculator className="w-3.5 h-3.5 text-emerald-500" />
            <span className="hidden sm:inline">Profit Calculator</span>
            <span className="sm:hidden">Calculator</span>
          </button>

          {/* Interactive Demo Button */}
          <button
            onClick={() => {
              setDemoStep(1);
              setActiveTab('flagship_demo');
            }}
            className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-emerald-500 text-slate-950 hover:bg-emerald-400 shadow-sm flex items-center gap-1.5 transition-all min-h-[40px]"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Try Interactive Demo</span>
            <span className="sm:hidden">Demo</span>
          </button>

          {/* Sign In / User Button */}
          {currentUser ? (
            <button
              onClick={() => setActiveTab(currentUser.role === 'customer' ? 'customer_portal' : 'overview')}
              className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-900 hover:bg-slate-800 text-white dark:bg-slate-800 dark:hover:bg-slate-700 border border-slate-800 dark:border-slate-700 flex items-center gap-2 min-h-[40px]"
            >
              <UserCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span className="hidden md:inline">Dashboard ({currentUser.name})</span>
              <span className="md:hidden">Dashboard</span>
            </button>
          ) : (
            <button
              onClick={() => setActiveTab('auth')}
              className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-900 hover:bg-slate-800 text-white dark:bg-white dark:text-slate-950 dark:hover:bg-slate-100 shadow-sm flex items-center gap-1.5 min-h-[40px]"
            >
              <Lock className="w-3.5 h-3.5 text-slate-400 dark:text-slate-700" />
              <span>Sign In</span>
            </button>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-12 sm:py-20 px-4 sm:px-8 lg:px-12 max-w-5xl mx-auto text-center space-y-6 sm:space-y-8 flex-1">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100/80 dark:bg-emerald-950/80 border border-emerald-300/80 dark:border-emerald-800/80 text-emerald-800 dark:text-emerald-300 text-xs font-semibold tracking-wide">
          <Sparkles className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
          <span>Stop underpricing your project work</span>
        </div>

        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-950 dark:text-white max-w-4xl mx-auto leading-tight">
          Know your profit <span className="text-emerald-600 dark:text-emerald-400">before</span> you send a quote.
        </h1>

        <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed font-normal">
          MARGIN calculates your true costs across materials, labour, and transport, warns you when a client budget is too low, and helps you quote the right price every time.
        </p>

        {/* Primary Call to Action Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 pt-2">
          <button
            onClick={() => {
              setDemoStep(1);
              setActiveTab('flagship_demo');
            }}
            className="w-full sm:w-auto px-6 sm:px-8 py-3.5 sm:py-4 rounded-xl text-sm font-bold bg-emerald-500 text-slate-950 hover:bg-emerald-400 shadow-lg shadow-emerald-950/20 dark:shadow-emerald-950/50 flex items-center justify-center gap-2.5 transition-all active:scale-98 min-h-[48px]"
          >
            <Play className="w-4 h-4 fill-slate-950" />
            <span>Try 2-Minute Interactive Demo</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            onClick={() => setActiveTab('quick_calculator')}
            className="w-full sm:w-auto px-6 py-3.5 sm:py-4 rounded-xl text-sm font-semibold bg-white hover:bg-slate-100 text-slate-900 dark:bg-slate-800 dark:text-white dark:hover:bg-slate-700 border border-slate-300 dark:border-slate-700 flex items-center justify-center gap-2 transition-all min-h-[48px] shadow-xs"
          >
            <Calculator className="w-4 h-4 text-emerald-500" />
            <span>Open Profit Calculator</span>
          </button>
        </div>

        {/* Quick 1-Click Role Exploration Strip */}
        <div className="pt-2 flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-xs text-slate-500 dark:text-slate-400">
          <span>Quick Demo Access:</span>
          <button
            onClick={() => quickDemoLogin('owner')}
            className="px-3 py-1.5 rounded-lg bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-medium border border-slate-200 dark:border-slate-700 flex items-center gap-1.5 transition-colors min-h-[36px] shadow-xs"
          >
            <Briefcase className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            <span>Business Owner View</span>
          </button>
          <button
            onClick={() => quickDemoLogin('customer')}
            className="px-3 py-1.5 rounded-lg bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-medium border border-slate-200 dark:border-slate-700 flex items-center gap-1.5 transition-colors min-h-[36px] shadow-xs"
          >
            <UserCheck className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
            <span>Client View</span>
          </button>
        </div>

        {/* Dedicated Quick Profit Calculator Callout Banner */}
        <div className="pt-8 sm:pt-12 max-w-4xl mx-auto text-left">
          <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-white via-slate-50 to-emerald-50/40 dark:from-slate-900 dark:via-slate-950 dark:to-emerald-950/20 border border-slate-200 dark:border-slate-800 shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 transition-colors">
            <div className="space-y-2 max-w-xl">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20 text-xs font-bold uppercase tracking-wider">
                <Calculator className="w-3.5 h-3.5 text-emerald-500" />
                <span>Dedicated Profit Calculator Tool</span>
              </div>
              <h3 className="text-xl font-bold text-slate-950 dark:text-white tracking-tight">
                Test any client budget vs your true project costs
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
                Calculate materials, crew labour, transport, and subcontractors starting from $0 with live margin warnings and minimum profitable counter-offer pricing.
              </p>
            </div>

            <button
              onClick={() => setActiveTab('quick_calculator')}
              className="px-5 py-3 rounded-2xl text-xs font-bold bg-emerald-500 text-slate-950 hover:bg-emerald-400 shadow-md flex items-center justify-center gap-2 transition-transform active:scale-98 min-h-[44px] shrink-0 w-full sm:w-auto"
            >
              <span>Open Profit Calculator</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 4 Feature Pillars Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-8 sm:pt-12 text-left">
          <div className="p-5 rounded-2xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2 shadow-xs transition-colors">
            <div className="w-9 h-9 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30 flex items-center justify-center">
              <DollarSign className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-sm text-slate-900 dark:text-white">1. True Cost Calculation</h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed font-normal">
              Calculate exact costs across materials, crew labour, suppliers, and transport before sending a proposal.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2 shadow-xs transition-colors">
            <div className="w-9 h-9 rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400 border border-purple-500/30 flex items-center justify-center">
              <Sliders className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-sm text-slate-900 dark:text-white">2. Smart Counter-Offers</h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed font-normal">
              Get recommended counter-offer pricing and ready-to-send email drafts when client budgets fall short.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2 shadow-xs transition-colors">
            <div className="w-9 h-9 rounded-xl bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/30 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-sm text-slate-900 dark:text-white">3. Live Cost Alerts</h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed font-normal">
              Catch unexpected cost increases and scope creep mid-job with 1-click vendor switch suggestions.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2 shadow-xs transition-colors">
            <div className="w-9 h-9 rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400 border border-sky-500/30 flex items-center justify-center">
              <RotateCcw className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-sm text-slate-900 dark:text-white">4. Completed Job Reviews</h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed font-normal">
              Review where profit was made or lost on completed jobs and automatically adjust your future rates.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 py-6 px-4 sm:px-8 text-center text-xs text-slate-500 dark:text-slate-400 transition-colors">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <div>MARGIN • Know Your Profit Before You Quote</div>
          <div className="flex items-center gap-3 text-slate-500 dark:text-slate-400">
            <button
              onClick={() => setActiveTab('quick_calculator')}
              className="text-emerald-600 dark:text-emerald-400 hover:underline font-semibold"
            >
              Profit Calculator
            </button>
            <span>•</span>
            <button
              onClick={() => {
                setDemoStep(1);
                setActiveTab('flagship_demo');
              }}
              className="text-slate-700 dark:text-slate-300 hover:underline font-medium"
            >
              Interactive Demo
            </button>
            <span>•</span>
            <button
              onClick={() => setActiveTab('auth')}
              className="text-slate-700 dark:text-slate-300 hover:underline font-medium"
            >
              Sign In
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};
