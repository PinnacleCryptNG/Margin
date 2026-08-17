import React, { useState } from 'react';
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
  CheckCircle,
  AlertCircle,
} from 'lucide-react';
import { calculateJobEconomics } from '../../lib/economics';

export const StartPage: React.FC = () => {
  const {
    setActiveTab,
    setDemoStep,
    theme,
    toggleTheme,
    quickDemoLogin,
    currentUser,
  } = useMargin();

  // Mini live pricing test on landing page
  const [calcBudget, setCalcBudget] = useState(4500);
  const [calcMaterials, setCalcMaterials] = useState(1400);
  const [calcLabour, setCalcLabour] = useState(1100);
  const [calcSuppliers, setCalcSuppliers] = useState(650);
  const [calcTransport, setCalcTransport] = useState(300);

  const previewEconomics = calculateJobEconomics(
    calcBudget,
    {
      materials: calcMaterials,
      labour: calcLabour,
      transport: calcTransport,
      suppliers: calcSuppliers,
      other: 150,
    },
    25
  );

  const isProfitable = previewEconomics.marginPercent >= 25;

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
            onClick={() => setActiveTab('auth')}
            className="w-full sm:w-auto px-6 py-3.5 sm:py-4 rounded-xl text-sm font-semibold bg-white hover:bg-slate-100 text-slate-900 dark:bg-slate-800 dark:text-white dark:hover:bg-slate-700 border border-slate-300 dark:border-slate-700 flex items-center justify-center gap-2 transition-all min-h-[48px] shadow-xs"
          >
            <Lock className="w-4 h-4 text-slate-500 dark:text-slate-400" />
            <span>Sign In to Your Workspace</span>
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

        {/* Interactive Live Mini-Economics Sandbox on Start Page */}
        <div className="pt-8 sm:pt-12 max-w-4xl mx-auto text-left">
          <div className="p-5 sm:p-8 rounded-3xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 shadow-xl space-y-6 transition-colors">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800/80 pb-4">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                  Quick Profit Calculator
                </span>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mt-0.5">Test a Client's Budget vs Your True Costs</h3>
              </div>
              <div className="text-xs font-semibold text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-900 px-3 py-1 rounded-lg border border-slate-200 dark:border-slate-800 self-start sm:self-auto">
                Target Profit: 25% Margin
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Cost Inputs */}
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                    <span>Client's Stated Budget</span>
                    <span className="font-mono text-emerald-600 dark:text-emerald-400 font-bold">${calcBudget.toLocaleString()}</span>
                  </div>
                  <input
                    type="range"
                    min="2500"
                    max="8000"
                    step="100"
                    value={calcBudget}
                    onChange={(e) => setCalcBudget(Number(e.target.value))}
                    className="w-full accent-emerald-500 cursor-pointer h-2 bg-slate-200 dark:bg-slate-800 rounded-lg"
                  />
                  <div className="flex justify-between text-[10px] text-slate-400 dark:text-slate-500 mt-1">
                    <span>$2,500</span>
                    <span>$5,250</span>
                    <span>$8,000</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5 pt-1 text-xs">
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800">
                    <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 block">Materials</span>
                    <div className="font-mono font-bold text-slate-900 dark:text-white mt-1">${calcMaterials.toLocaleString()}</div>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800">
                    <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 block">Crew & Labour</span>
                    <div className="font-mono font-bold text-slate-900 dark:text-white mt-1">${calcLabour.toLocaleString()}</div>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800">
                    <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 block">Transport</span>
                    <div className="font-mono font-bold text-slate-900 dark:text-white mt-1">${calcTransport.toLocaleString()}</div>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800">
                    <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 block">Suppliers</span>
                    <div className="font-mono font-bold text-slate-900 dark:text-white mt-1">${calcSuppliers.toLocaleString()}</div>
                  </div>
                </div>
              </div>

              {/* Real-time Math Output Card */}
              <div
                className={`p-5 sm:p-6 rounded-2xl border flex flex-col justify-between space-y-4 ${
                  !isProfitable
                    ? 'bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-800/80 text-rose-950 dark:text-rose-100'
                    : 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800/80 text-emerald-950 dark:text-emerald-100'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="flex items-center gap-1.5">
                      {isProfitable ? (
                        <CheckCircle className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                      ) : (
                        <AlertCircle className="w-4 h-4 text-rose-600 dark:text-rose-400" />
                      )}
                      Result
                    </span>
                    <span
                      className={`px-2.5 py-1 rounded-lg text-xs font-bold ${
                        !isProfitable ? 'bg-rose-500 text-white' : 'bg-emerald-500 text-slate-950'
                      }`}
                    >
                      {!isProfitable ? 'Margin Too Low' : 'Profitable'}
                    </span>
                  </div>

                  <div className="mt-4 space-y-2 text-xs">
                    <div className="flex justify-between">
                      <span className="opacity-80">Total Costs:</span>
                      <span className="font-mono font-bold">${previewEconomics.totalCost.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="opacity-80">Estimated Profit:</span>
                      <span className="font-mono font-bold">${previewEconomics.profit.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between pt-2 border-t border-slate-300/40 dark:border-white/10 font-bold text-sm">
                      <span>Profit Margin:</span>
                      <span className="font-mono font-bold">{previewEconomics.marginPercent}%</span>
                    </div>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-white/90 dark:bg-slate-950/80 border border-slate-200 dark:border-white/10 text-xs shadow-xs">
                  <span className="opacity-80 block text-[11px] text-slate-600 dark:text-slate-300">Recommended Minimum Quote:</span>
                  <span className="font-mono text-base font-bold text-emerald-600 dark:text-emerald-400">
                    ${Math.round(previewEconomics.minimumProfitablePrice).toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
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
              onClick={() => {
                setDemoStep(1);
                setActiveTab('flagship_demo');
              }}
              className="text-emerald-600 dark:text-emerald-400 hover:underline font-semibold"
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
