import React, { useState } from 'react';
import { useMargin } from '../../context/MarginContext';
import {
  Calculator,
  ArrowLeft,
  RotateCcw,
  Sparkles,
  ShieldCheck,
  AlertTriangle,
  ArrowRight,
  TrendingUp,
  DollarSign,
  Sun,
  Moon,
  PlusCircle,
  HelpCircle,
} from 'lucide-react';
import { formatCurrency } from '../../lib/economics';

export const QuickCalculatorPage: React.FC = () => {
  const {
    policy,
    setActiveTab,
    theme,
    toggleTheme,
    addOpportunity,
    setActiveOpportunityId,
    addToast,
    currentUser,
  } = useMargin();

  // All cost items start at 0
  const [budget, setBudget] = useState<number | ''>(0);
  const [materials, setMaterials] = useState<number | ''>(0);
  const [labour, setLabour] = useState<number | ''>(0);
  const [transport, setTransport] = useState<number | ''>(0);
  const [suppliers, setSuppliers] = useState<number | ''>(0);
  const [targetMargin, setTargetMargin] = useState<number>(policy.minimumMarginPercent || 25);
  const [projectTitle, setProjectTitle] = useState<string>('');

  // Numerical values
  const numBudget = Number(budget) || 0;
  const numMaterials = Number(materials) || 0;
  const numLabour = Number(labour) || 0;
  const numTransport = Number(transport) || 0;
  const numSuppliers = Number(suppliers) || 0;

  const totalCost = numMaterials + numLabour + numTransport + numSuppliers;
  const grossProfit = numBudget - totalCost;
  const marginPercent = numBudget > 0 ? Number(((grossProfit / numBudget) * 100).toFixed(1)) : 0;

  // Minimum quote price required to hit target margin: Cost / (1 - targetMargin / 100)
  const minimumQuotePrice =
    targetMargin < 100 && totalCost > 0
      ? Math.round(totalCost / (1 - targetMargin / 100))
      : totalCost;

  const recommendedCounterOffer = Math.ceil(minimumQuotePrice / 50) * 50;
  const isHealthy = numBudget > 0 && totalCost > 0 && marginPercent >= targetMargin;
  const isBelowTarget = numBudget > 0 && totalCost > 0 && marginPercent < targetMargin;
  const isLoss = numBudget > 0 && totalCost > 0 && grossProfit < 0;

  const handleResetToZero = () => {
    setBudget(0);
    setMaterials(0);
    setLabour(0);
    setTransport(0);
    setSuppliers(0);
    setProjectTitle('');
    addToast({
      type: 'info',
      title: 'Calculator Reset',
      message: 'All cost fields have been set to 0.',
    });
  };

  const handleLoadSample = (sampleType: 'wedding' | 'corporate') => {
    if (sampleType === 'wedding') {
      setBudget(4200);
      setMaterials(1400);
      setLabour(1100);
      setTransport(400);
      setSuppliers(800);
      setProjectTitle('Floral Arch & Stage Package');
    } else {
      setBudget(8500);
      setMaterials(2200);
      setLabour(1800);
      setTransport(600);
      setSuppliers(900);
      setProjectTitle('Corporate Gala AV Production');
    }
    addToast({
      type: 'success',
      title: 'Sample Data Loaded',
      message: 'Sample cost items applied to calculator.',
    });
  };

  const handleConvertToEnquiry = async () => {
    if (totalCost === 0 && numBudget === 0) {
      addToast({
        type: 'warning',
        title: 'Empty Calculator',
        message: 'Please enter costs or budget before saving as an enquiry.',
      });
      return;
    }

    const title = projectTitle.trim() || 'Calculated Project Enquiry';
    const oppId = await addOpportunity({
      title,
      customerBudget: numBudget,
      items: [
        { description: 'Materials & Consumables', cost: numMaterials, serviceId: 'svc_01' },
        { description: 'Labour & Crew Operations', cost: numLabour, serviceId: 'svc_02' },
        { description: 'Logistics & Transport', cost: numTransport, serviceId: 'svc_03' },
        { description: 'Suppliers & Subcontractors', cost: numSuppliers, serviceId: 'svc_04' },
      ],
    });

    setActiveOpportunityId(oppId);
    setActiveTab('opportunity_detail');
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col selection:bg-emerald-500 selection:text-slate-950 transition-colors">
      {/* Top Navbar */}
      <header className="h-16 px-4 sm:px-8 lg:px-12 flex items-center justify-between border-b border-slate-200 dark:border-slate-800/80 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md sticky top-0 z-30 transition-colors">
        <button
          onClick={() => setActiveTab(currentUser ? 'overview' : 'start')}
          className="flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white transition-colors min-h-[40px]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{currentUser ? 'Back to Dashboard' : 'Back to Home'}</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-900 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 min-h-[40px] min-w-[40px] flex items-center justify-center transition-colors shadow-xs"
            title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
          >
            {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-sky-500" />}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-5xl w-full mx-auto p-4 sm:p-6 lg:p-8 space-y-6">
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5 transition-colors">
          <div>
            <div className="flex items-center gap-2 text-xs uppercase font-bold tracking-wider text-emerald-600 dark:text-emerald-400 mb-1">
              <Calculator className="w-4 h-4" />
              <span>Dedicated Tool</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-950 dark:text-white tracking-tight">
              Quick Profit Calculator
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1 max-w-xl">
              Input custom cost items and client budgets to calculate your true margins and discover the minimum profitable price.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto">
            <button
              onClick={handleResetToZero}
              className="px-3 py-2 rounded-xl text-xs font-semibold bg-slate-100 hover:bg-slate-200 dark:bg-slate-900 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 flex items-center gap-1.5 transition-colors min-h-[38px]"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset to 0</span>
            </button>

            <button
              onClick={() => handleLoadSample('wedding')}
              className="px-3 py-2 rounded-xl text-xs font-semibold bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30 flex items-center gap-1.5 transition-colors min-h-[38px]"
            >
              <Sparkles className="w-3.5 h-3.5 text-emerald-500" />
              <span>Sample Event</span>
            </button>
          </div>
        </div>

        {/* 2-Column Calculator Body */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column: Inputs */}
          <div className="lg:col-span-7 space-y-4">
            <div className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-5 transition-colors">
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800/80 pb-3">
                <span className="text-xs uppercase font-bold tracking-wider text-slate-900 dark:text-slate-100">
                  1. Project Economics & Budget
                </span>
                <span className="text-[11px] text-slate-500 dark:text-slate-400">All fields start at 0</span>
              </div>

              {/* Optional Project Name */}
              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  Project / Service Name (Optional)
                </label>
                <input
                  type="text"
                  value={projectTitle}
                  placeholder="e.g. Summer Gala Stage Framing"
                  onChange={(e) => setProjectTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-600 focus:outline-emerald-500"
                />
              </div>

              {/* Client Stated Budget */}
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-slate-900 dark:text-white">
                    Client's Stated Budget
                  </label>
                  <span className="font-mono text-sm font-bold text-slate-900 dark:text-white">
                    {formatCurrency(numBudget, policy.currency)}
                  </span>
                </div>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <DollarSign className="w-4 h-4" />
                  </div>
                  <input
                    type="number"
                    min="0"
                    step="50"
                    value={budget === 0 ? '' : budget}
                    placeholder="0"
                    onChange={(e) => setBudget(e.target.value === '' ? '' : Number(e.target.value))}
                    className="w-full pl-9 pr-3.5 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-mono font-bold text-slate-900 dark:text-white focus:outline-emerald-500"
                  />
                </div>
              </div>

              {/* Cost Breakdown Inputs */}
              <div className="space-y-3 pt-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase font-bold tracking-wider text-slate-900 dark:text-slate-100">
                    2. Estimated Cost Breakdown
                  </span>
                  <span className="text-xs font-mono font-bold text-slate-600 dark:text-slate-400">
                    Total Cost: {formatCurrency(totalCost, policy.currency)}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {/* Materials */}
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200/70 dark:border-slate-800">
                    <label className="block text-[11px] font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Materials & Consumables
                    </label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 pl-2.5 flex items-center text-xs text-slate-400 font-mono">$</span>
                      <input
                        type="number"
                        min="0"
                        value={materials === 0 ? '' : materials}
                        placeholder="0"
                        onChange={(e) => setMaterials(e.target.value === '' ? '' : Number(e.target.value))}
                        className="w-full pl-6 pr-2.5 py-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-mono text-slate-900 dark:text-white focus:outline-emerald-500"
                      />
                    </div>
                  </div>

                  {/* Labour */}
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200/70 dark:border-slate-800">
                    <label className="block text-[11px] font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Crew & Labour Hours
                    </label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 pl-2.5 flex items-center text-xs text-slate-400 font-mono">$</span>
                      <input
                        type="number"
                        min="0"
                        value={labour === 0 ? '' : labour}
                        placeholder="0"
                        onChange={(e) => setLabour(e.target.value === '' ? '' : Number(e.target.value))}
                        className="w-full pl-6 pr-2.5 py-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-mono text-slate-900 dark:text-white focus:outline-emerald-500"
                      />
                    </div>
                  </div>

                  {/* Transport */}
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200/70 dark:border-slate-800">
                    <label className="block text-[11px] font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Transport & Delivery
                    </label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 pl-2.5 flex items-center text-xs text-slate-400 font-mono">$</span>
                      <input
                        type="number"
                        min="0"
                        value={transport === 0 ? '' : transport}
                        placeholder="0"
                        onChange={(e) => setTransport(e.target.value === '' ? '' : Number(e.target.value))}
                        className="w-full pl-6 pr-2.5 py-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-mono text-slate-900 dark:text-white focus:outline-emerald-500"
                      />
                    </div>
                  </div>

                  {/* Suppliers */}
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200/70 dark:border-slate-800">
                    <label className="block text-[11px] font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Suppliers & Subcontractors
                    </label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 pl-2.5 flex items-center text-xs text-slate-400 font-mono">$</span>
                      <input
                        type="number"
                        min="0"
                        value={suppliers === 0 ? '' : suppliers}
                        placeholder="0"
                        onChange={(e) => setSuppliers(e.target.value === '' ? '' : Number(e.target.value))}
                        className="w-full pl-6 pr-2.5 py-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-mono text-slate-900 dark:text-white focus:outline-emerald-500"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Target Margin Slider */}
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800 space-y-2">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-slate-700 dark:text-slate-300">Target Profit Margin</span>
                  <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400 text-sm">
                    {targetMargin}%
                  </span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="60"
                  step="1"
                  value={targetMargin}
                  onChange={(e) => setTargetMargin(Number(e.target.value))}
                  className="w-full accent-emerald-500 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                  <span>5% (Low)</span>
                  <span>25% (Standard)</span>
                  <span>60% (High Margin)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Real-time Analysis */}
          <div className="lg:col-span-5 space-y-4">
            <div className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-5 transition-colors">
              <div className="text-xs uppercase font-bold tracking-wider text-slate-900 dark:text-slate-100 border-b border-slate-100 dark:border-slate-800 pb-3">
                Live Margin Analysis
              </div>

              {/* Main Metric Cards */}
              <div className="grid grid-cols-2 gap-3">
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800">
                  <div className="text-[10px] uppercase font-bold tracking-wider text-slate-500 dark:text-slate-400">
                    Gross Profit
                  </div>
                  <div
                    className={`text-xl sm:text-2xl font-bold font-mono mt-1 ${
                      grossProfit < 0
                        ? 'text-rose-600 dark:text-rose-400'
                        : grossProfit === 0
                        ? 'text-slate-900 dark:text-white'
                        : 'text-emerald-600 dark:text-emerald-400'
                    }`}
                  >
                    {formatCurrency(grossProfit, policy.currency)}
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                    Budget minus Costs
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800">
                  <div className="text-[10px] uppercase font-bold tracking-wider text-slate-500 dark:text-slate-400">
                    Profit Margin
                  </div>
                  <div
                    className={`text-xl sm:text-2xl font-bold font-mono mt-1 ${
                      isHealthy
                        ? 'text-emerald-600 dark:text-emerald-400'
                        : isBelowTarget
                        ? 'text-amber-600 dark:text-amber-400'
                        : 'text-slate-900 dark:text-white'
                    }`}
                  >
                    {marginPercent}%
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                    Target: {targetMargin}%
                  </div>
                </div>
              </div>

              {/* Status & Recommendation Card */}
              {totalCost === 0 && numBudget === 0 ? (
                <div className="p-4 rounded-2xl bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400 space-y-1">
                  <div className="font-bold text-slate-900 dark:text-white">Ready for Cost Entry</div>
                  <div>Enter budget and cost estimates on the left to calculate profitability.</div>
                </div>
              ) : isLoss ? (
                <div className="p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/60 text-xs space-y-1.5">
                  <div className="font-bold text-rose-900 dark:text-rose-300 flex items-center gap-1.5">
                    <AlertTriangle className="w-4 h-4 text-rose-600 dark:text-rose-400" />
                    <span>Loss Warning: Costs Exceed Budget</span>
                  </div>
                  <div className="text-rose-800 dark:text-rose-300/90 leading-relaxed">
                    You would lose {formatCurrency(Math.abs(grossProfit), policy.currency)} on this job. Minimum quote to break even is {formatCurrency(totalCost, policy.currency)}.
                  </div>
                </div>
              ) : isBelowTarget ? (
                <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/60 text-xs space-y-1.5">
                  <div className="font-bold text-amber-900 dark:text-amber-300 flex items-center gap-1.5">
                    <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                    <span>Margin Below Target ({marginPercent}% vs {targetMargin}%)</span>
                  </div>
                  <div className="text-amber-800 dark:text-amber-300/90 leading-relaxed">
                    Client budget delivers {marginPercent}% profit, which is below your {targetMargin}% goal.
                  </div>
                </div>
              ) : (
                <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/60 text-xs space-y-1.5">
                  <div className="font-bold text-emerald-900 dark:text-emerald-300 flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                    <span>Protected Margin ({marginPercent}%)</span>
                  </div>
                  <div className="text-emerald-800 dark:text-emerald-300/90 leading-relaxed">
                    This project meets your target of {targetMargin}% with {formatCurrency(grossProfit, policy.currency)} in net profit.
                  </div>
                </div>
              )}

              {/* Recommended Quote Callout */}
              <div className="p-4 rounded-2xl bg-slate-950 text-white dark:bg-slate-800/80 border border-slate-800 dark:border-slate-700/80 space-y-2">
                <div className="flex items-center justify-between text-xs text-slate-300">
                  <span className="uppercase text-[10px] font-bold tracking-wider text-emerald-400">
                    Recommended Quote
                  </span>
                  <span className="text-[11px] font-semibold text-slate-300">For {targetMargin}% Margin</span>
                </div>
                <div className="text-2xl sm:text-3xl font-mono font-bold text-white">
                  {formatCurrency(recommendedCounterOffer, policy.currency)}
                </div>
                <div className="text-xs text-slate-300 leading-relaxed">
                  {totalCost > 0
                    ? `Covers ${formatCurrency(totalCost, policy.currency)} cost and secures ${formatCurrency(
                        recommendedCounterOffer - totalCost,
                        policy.currency
                      )} profit.`
                    : 'Add project costs to calculate recommended quote.'}
                </div>
              </div>

              {/* Actions */}
              <div className="space-y-2 pt-2">
                <button
                  onClick={handleConvertToEnquiry}
                  className="w-full py-3 rounded-xl text-xs font-bold bg-emerald-500 text-slate-950 hover:bg-emerald-400 shadow-md flex items-center justify-center gap-2 transition-transform active:scale-98 min-h-[42px]"
                >
                  <PlusCircle className="w-4 h-4" />
                  <span>Save as Commercial Enquiry</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
