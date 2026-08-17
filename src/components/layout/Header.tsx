import React from 'react';
import { useMargin } from '../../context/MarginContext';
import {
  Sparkles,
  Plus,
  Bot,
  AlertTriangle,
  CheckCircle,
  X,
  Info,
  Sliders,
  DollarSign,
  Calendar,
  Layers,
  Sun,
  Moon,
  LogOut,
  User,
  Home,
} from 'lucide-react';
import { formatCurrency } from '../../lib/economics';

export const Header: React.FC<{ onOpenNewEnquiry: () => void }> = ({ onOpenNewEnquiry }) => {
  const {
    policy,
    activeTab,
    setActiveTab,
    pendingDecisionsCount,
    toasts,
    removeToast,
    theme,
    toggleTheme,
    currentUser,
    logout,
    getGreeting,
    currentTimeString,
  } = useMargin();

  const getTabTitle = () => {
    switch (activeTab) {
      case 'overview':
        return 'Executive Attention Queue';
      case 'flagship_demo':
        return 'Flagship Demo Flow (End-to-End)';
      case 'opportunities':
        return 'Opportunities & Commercial Decisions';
      case 'opportunity_detail':
        return 'Commercial Opportunity Detail';
      case 'quotes':
        return 'Quotes & Conversion';
      case 'jobs':
        return 'Active Jobs & Margin Sentinels';
      case 'job_detail':
        return 'Job Operations & Economics';
      case 'simulator':
        return 'Pricing & Cost Scenario Simulator';
      case 'autopsy':
        return 'Profit Autopsy & Learning Vault';
      case 'risks':
        return 'Risk Sentinels & Collections';
      case 'activity':
        return 'Agent Observability & Audit Trail';
      case 'services':
        return 'Services Catalog & Unit Economics';
      case 'customers':
        return 'Customer Memory & Relationship Value';
      case 'settings':
        return 'Commercial Policy & Margin Guardrails';
      default:
        return 'MARGIN';
    }
  };

  return (
    <>
      <header className="h-16 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-6 flex items-center justify-between shrink-0 sticky top-0 z-20 transition-colors">
        <div className="flex items-center gap-4">
          <div>
            <h1 className="text-base sm:text-lg font-black text-slate-900 dark:text-white tracking-tight leading-none">
              {getTabTitle()}
            </h1>
            <div className="text-xs text-slate-500 dark:text-slate-400 mt-1 flex items-center gap-2">
              <span className="font-semibold text-slate-800 dark:text-slate-200">{getGreeting()}</span>
              {currentUser && (
                <>
                  <span className="text-slate-300 dark:text-slate-700">•</span>
                  <span className="text-slate-600 dark:text-slate-300 font-medium">{currentUser.name}</span>
                </>
              )}
              <span className="text-slate-300 dark:text-slate-700">•</span>
              <span className="font-mono text-[11px] text-slate-400 dark:text-slate-500">{currentTimeString}</span>
              <span className="text-slate-300 dark:text-slate-700">•</span>
              <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                Min Policy: {policy.minimumMarginPercent}%
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          {/* Start / Home Page shortcut */}
          <button
            onClick={() => setActiveTab('start')}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors"
            title="Return to Start / Landing Page"
          >
            <Home className="w-4 h-4" />
          </button>

          {/* Dark / Light Mode Toggle */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors"
            title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
          >
            {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-sky-500" />}
          </button>

          {/* Flagship Guided Demo Button */}
          <button
            onClick={() => setActiveTab('flagship_demo')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
              activeTab === 'flagship_demo'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 hover:bg-emerald-100 dark:hover:bg-emerald-900'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            <span className="hidden sm:inline">Interactive Demo</span>
          </button>

          {/* Quick Scenario Simulator Shortcut */}
          <button
            onClick={() => setActiveTab('simulator')}
            className="hidden md:flex px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 items-center gap-1.5 transition-colors"
          >
            <Sliders className="w-3.5 h-3.5 text-slate-500" />
            <span>Simulator</span>
          </button>

          {/* New Commercial Enquiry Button */}
          <button
            onClick={onOpenNewEnquiry}
            className="px-3.5 py-1.5 rounded-xl text-xs font-bold bg-slate-900 dark:bg-white text-white dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-slate-100 shadow-xs flex items-center gap-1.5 transition-all"
          >
            <Plus className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">New Enquiry</span>
          </button>

          {/* Sign Out Button */}
          {currentUser && (
            <button
              onClick={logout}
              title="Sign Out"
              className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-rose-600 dark:hover:text-rose-400 transition-colors"
            >
              <LogOut className="w-4 h-4" />
            </button>
          )}
        </div>
      </header>

      {/* Floating Toast Notification Stack */}
      <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-md w-full pointer-events-none">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`pointer-events-auto p-4 rounded-2xl shadow-xl border flex items-start gap-3 transition-all ${
              toast.type === 'success'
                ? 'bg-slate-900 text-white border-slate-800 dark:bg-slate-900 dark:border-emerald-900/60'
                : toast.type === 'warning'
                ? 'bg-amber-950 text-amber-100 border-amber-800'
                : toast.type === 'error'
                ? 'bg-rose-950 text-rose-100 border-rose-800'
                : 'bg-slate-900 text-slate-100 border-slate-800'
            }`}
          >
            {toast.type === 'success' && <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />}
            {toast.type === 'warning' && <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />}
            {toast.type === 'error' && <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />}
            {toast.type === 'info' && <Info className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />}

            <div className="flex-1 min-w-0">
              <div className="font-bold text-xs tracking-tight text-white">{toast.title}</div>
              <div className="text-xs text-slate-300 mt-0.5 leading-relaxed">{toast.message}</div>
            </div>

            <button
              onClick={() => removeToast(toast.id)}
              className="text-slate-400 hover:text-white p-1 shrink-0"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>
    </>
  );
};
