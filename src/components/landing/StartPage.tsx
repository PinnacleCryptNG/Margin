import React, { useState } from 'react';
import { useMargin } from '../../context/MarginContext';
import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Brain,
  Sliders,
  RotateCcw,
  Zap,
  TrendingUp,
  DollarSign,
  Sun,
  Moon,
  Lock,
  UserCheck,
  CheckCircle2,
  Play,
  Briefcase,
  ChevronRight,
} from 'lucide-react';
import { calculateJobEconomics, formatCurrency } from '../../lib/economics';

export const StartPage: React.FC = () => {
  const {
    setActiveTab,
    setDemoStep,
    theme,
    toggleTheme,
    quickDemoLogin,
    currentUser,
    policy,
    getGreeting,
    currentTimeString,
  } = useMargin();

  // Mini live pricing test on landing page
  const [calcBudget, setCalcBudget] = useState(4200);
  const [calcMaterials, setCalcMaterials] = useState(1450);
  const [calcLabour, setCalcLabour] = useState(1100);
  const [calcSuppliers, setCalcSuppliers] = useState(680);
  const [calcTransport, setCalcTransport] = useState(320);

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

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col selection:bg-emerald-500 selection:text-slate-950">
      {/* Top Navbar */}
      <header className="h-20 border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-md px-6 sm:px-12 flex items-center justify-between sticky top-0 z-30">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500 text-slate-950 font-black text-2xl flex items-center justify-center tracking-tighter shadow-md">
            M
          </div>
          <div>
            <div className="font-extrabold tracking-tight text-white text-xl leading-none">MARGIN</div>
            <div className="text-[10px] uppercase font-bold tracking-widest text-emerald-400 mt-1">
              Commercial Decision Engine
            </div>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-3">
          {/* Timezone Indicator */}
          <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs font-mono text-slate-400">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>{getGreeting()}</span>
            <span className="text-slate-600">•</span>
            <span className="text-slate-300 font-semibold">{currentTimeString || 'Online'}</span>
          </div>

          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle dark and light mode"
            className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
            title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
          >
            {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-sky-400" />}
          </button>

          {/* Free Interactive Flagship Demo Button */}
          <button
            onClick={() => {
              setDemoStep(1);
              setActiveTab('flagship_demo');
            }}
            className="px-3.5 py-2 rounded-xl text-xs font-bold bg-emerald-500 text-slate-950 hover:bg-emerald-400 shadow-sm flex items-center gap-1.5 transition-all transform active:scale-95"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Run Interactive Demo</span>
          </button>

          {/* Sign In / User Button */}
          {currentUser ? (
            <button
              onClick={() => setActiveTab(currentUser.role === 'customer' ? 'customer_portal' : 'overview')}
              className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 flex items-center gap-2"
            >
              <UserCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>Enter Workspace ({currentUser.name})</span>
            </button>
          ) : (
            <button
              onClick={() => setActiveTab('auth')}
              className="px-4 py-2 rounded-xl text-xs font-bold bg-white text-slate-950 hover:bg-slate-100 shadow-sm flex items-center gap-1.5"
            >
              <Lock className="w-3.5 h-3.5 text-slate-700" />
              <span>Sign In / Register</span>
            </button>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 sm:py-24 px-6 sm:px-12 max-w-6xl mx-auto text-center space-y-8 flex-1">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-950/80 border border-emerald-800 text-emerald-300 text-xs font-bold uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
          <span>Stop Underpricing Project Work</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-white max-w-4xl mx-auto leading-tight">
          Turn Inbound Enquiries into <span className="text-emerald-400">Calculated Decisions</span> and Protected Profits.
        </h1>

        <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed font-normal">
          MARGIN calculates deterministic hard costs before guessing, employs Gemini PRISM reasoning to formulate counter-offers, and monitors live jobs with autonomous Sentinel defense.
        </p>

        {/* Primary Call to Action Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <button
            onClick={() => {
              setDemoStep(1);
              setActiveTab('flagship_demo');
            }}
            className="w-full sm:w-auto px-8 py-4 rounded-2xl text-sm font-black bg-emerald-500 text-slate-950 hover:bg-emerald-400 shadow-lg shadow-emerald-950/50 flex items-center justify-center gap-2.5 transition-all transform hover:-translate-y-0.5 active:scale-95"
          >
            <Play className="w-4 h-4 fill-slate-950" />
            <span>Launch Flagship Demo Flow (No Sign-Up Required)</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            onClick={() => setActiveTab('auth')}
            className="w-full sm:w-auto px-6 py-4 rounded-2xl text-sm font-bold bg-slate-800 text-white hover:bg-slate-700 border border-slate-700 flex items-center justify-center gap-2 transition-all"
          >
            <Lock className="w-4 h-4 text-slate-400" />
            <span>Open Business Owner / Client Workspace</span>
          </button>
        </div>

        {/* Quick 1-Click Role Exploration Strip */}
        <div className="pt-2 flex flex-wrap items-center justify-center gap-3 text-xs text-slate-400">
          <span>Quick Demo Access:</span>
          <button
            onClick={() => quickDemoLogin('owner')}
            className="px-3 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold border border-slate-700 flex items-center gap-1.5 transition-colors"
          >
            <Briefcase className="w-3 h-3 text-emerald-400" />
            <span>Login as Business Owner (Joan)</span>
          </button>
          <button
            onClick={() => quickDemoLogin('customer')}
            className="px-3 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold border border-slate-700 flex items-center gap-1.5 transition-colors"
          >
            <UserCheck className="w-3 h-3 text-sky-400" />
            <span>Login as Customer (Sarah)</span>
          </button>
        </div>

        {/* Interactive Live Mini-Economics Sandbox on Start Page */}
        <div className="pt-12 max-w-4xl mx-auto text-left">
          <div className="p-6 sm:p-8 rounded-3xl bg-slate-950 border border-slate-800 shadow-2xl space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800/80 pb-4">
              <div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-emerald-400">
                  Live Calculator Sandbox
                </span>
                <h3 className="text-lg font-bold text-white mt-0.5">Test Stated Budget vs Deterministic Math</h3>
              </div>
              <div className="text-xs font-mono font-bold text-slate-400 bg-slate-900 px-2.5 py-1 rounded-lg border border-slate-800">
                Min Target: 25% Margin
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Cost Inputs */}
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-xs font-bold text-slate-300 mb-1">
                    <span>Customer Stated Budget</span>
                    <span className="font-mono text-emerald-400">${calcBudget}</span>
                  </div>
                  <input
                    type="range"
                    min="2500"
                    max="8000"
                    step="100"
                    value={calcBudget}
                    onChange={(e) => setCalcBudget(Number(e.target.value))}
                    className="w-full accent-emerald-500 cursor-pointer"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2 text-xs">
                  <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
                    <span className="text-[10px] uppercase font-bold text-slate-400">Materials:</span>
                    <div className="font-mono font-bold text-white mt-0.5">${calcMaterials}</div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
                    <span className="text-[10px] uppercase font-bold text-slate-400">Crew Labour:</span>
                    <div className="font-mono font-bold text-white mt-0.5">${calcLabour}</div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
                    <span className="text-[10px] uppercase font-bold text-slate-400">Transport:</span>
                    <div className="font-mono font-bold text-white mt-0.5">${calcTransport}</div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
                    <span className="text-[10px] uppercase font-bold text-slate-400">Suppliers:</span>
                    <div className="font-mono font-bold text-white mt-0.5">${calcSuppliers}</div>
                  </div>
                </div>
              </div>

              {/* Real-time Math Output Card */}
              <div
                className={`p-6 rounded-2xl border flex flex-col justify-between space-y-4 ${
                  previewEconomics.marginPercent < 25
                    ? 'bg-rose-950/40 border-rose-800/80 text-rose-100'
                    : 'bg-emerald-950/40 border-emerald-800/80 text-emerald-100'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between text-xs uppercase font-extrabold tracking-wider">
                    <span>Deterministic Result</span>
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-black ${
                        previewEconomics.marginPercent < 25 ? 'bg-rose-500 text-white' : 'bg-emerald-500 text-slate-950'
                      }`}
                    >
                      {previewEconomics.marginPercent < 25 ? 'DEFICIT RISK' : 'MARGIN PROTECTED'}
                    </span>
                  </div>

                  <div className="mt-3 space-y-1.5 text-xs">
                    <div className="flex justify-between">
                      <span className="opacity-80">Total Hard Cost:</span>
                      <span className="font-mono font-bold">${previewEconomics.totalCost}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="opacity-80">Profit at Budget:</span>
                      <span className="font-mono font-bold">${previewEconomics.profit}</span>
                    </div>
                    <div className="flex justify-between pt-1 border-t border-white/10 font-bold text-sm">
                      <span>Margin at Stated Budget:</span>
                      <span className="font-mono font-black">{previewEconomics.marginPercent}%</span>
                    </div>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-slate-950/80 border border-white/10 text-xs">
                  <span className="opacity-80 block text-[11px]">Minimum Profitable Price (to hit 25%):</span>
                  <span className="font-mono text-base font-black text-emerald-400">
                    ${Math.round(previewEconomics.minimumProfitablePrice)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Feature Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 pt-12 text-left">
          <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-2.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center justify-center">
              <DollarSign className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-base text-white">1. Fixed Math First</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Calculates deterministic job costs across timber, labour, transport, and suppliers with zero hallucinations.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-2.5">
            <div className="w-9 h-9 rounded-xl bg-purple-500/10 text-purple-400 border border-purple-500/30 flex items-center justify-center">
              <Brain className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-base text-white">2. Gemini PRISM AI</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Analyzes customer history, formulates counter-offers, and generates client-ready negotiation email drafts.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-2.5">
            <div className="w-9 h-9 rounded-xl bg-rose-500/10 text-rose-400 border border-rose-500/30 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-base text-white">3. Sentinel Defense</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Detects mid-job supplier price hikes and overdue milestone deposits with 1-click vendor switch mitigations.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-2.5">
            <div className="w-9 h-9 rounded-xl bg-sky-500/10 text-sky-400 border border-sky-500/30 flex items-center justify-center">
              <RotateCcw className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-base text-white">4. Profit Autopsies</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Learns root causes of post-job margin variances and automatically updates business pricing policies.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-8 px-6 sm:px-12 text-center text-xs text-slate-500">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>MARGIN • Commercial Decision & Execution Engine</div>
          <div className="flex items-center gap-4 text-slate-400">
            <span>Powered by Gemini & Deterministic Economics</span>
            <span>•</span>
            <button
              onClick={() => {
                setDemoStep(1);
                setActiveTab('flagship_demo');
              }}
              className="text-emerald-400 hover:underline font-semibold"
            >
              Run Demo
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};
