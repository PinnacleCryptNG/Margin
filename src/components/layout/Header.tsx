import React from 'react';
import { useMargin } from '../../context/MarginContext';
import {
  Sparkles,
  Plus,
  AlertTriangle,
  CheckCircle,
  X,
  Info,
  Sliders,
  Sun,
  Moon,
  LogOut,
  Home,
  Menu,
} from 'lucide-react';

interface HeaderProps {
  onOpenNewEnquiry: () => void;
  onToggleMobileNav?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenNewEnquiry, onToggleMobileNav }) => {
  const {
    policy,
    activeTab,
    setActiveTab,
    toasts,
    removeToast,
    theme,
    toggleTheme,
    currentUser,
    logout,
    getGreeting,
  } = useMargin();

  const getTabTitle = () => {
    switch (activeTab) {
      case 'overview':
        return "Today's Overview";
      case 'flagship_demo':
        return 'Interactive Walkthrough';
      case 'opportunities':
        return 'Enquiries & Pricing';
      case 'opportunity_detail':
        return 'Enquiry Details';
      case 'quotes':
        return 'Quotes & Proposals';
      case 'jobs':
        return 'Active Jobs';
      case 'job_detail':
        return 'Job Details & Costs';
      case 'simulator':
        return 'What-If Price Calculator';
      case 'autopsy':
        return 'Completed Job Review';
      case 'risks':
        return 'Profit & Payment Alerts';
      case 'activity':
        return 'Recent Activity Log';
      case 'services':
        return 'Services & Rates';
      case 'customers':
        return 'Client Directory';
      case 'settings':
        return 'Profit Settings & Rules';
      default:
        return 'MARGIN';
    }
  };

  return (
    <>
      <header className="h-16 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-3 sm:px-6 flex items-center justify-between shrink-0 sticky top-0 z-20 transition-colors">
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          {/* Mobile Navigation Toggle Button */}
          <button
            onClick={onToggleMobileNav}
            className="p-2 -ml-1 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 md:hidden focus:outline-none min-h-[44px] min-w-[44px] flex items-center justify-center shrink-0"
            title="Open menu"
            aria-label="Open menu"
          >
            <Menu className="w-5 h-5" />
          </button>

          <div className="min-w-0">
            <h1 className="text-sm sm:text-base md:text-lg font-bold text-slate-900 dark:text-white tracking-tight leading-none truncate">
              {getTabTitle()}
            </h1>
            <div className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 mt-1 flex items-center gap-1 sm:gap-1.5 truncate">
              <span className="font-medium text-slate-700 dark:text-slate-300 truncate">{getGreeting()}</span>
              {currentUser && (
                <>
                  <span className="text-slate-300 dark:text-slate-700 hidden sm:inline">•</span>
                  <span className="text-slate-600 dark:text-slate-400 hidden sm:inline truncate">{currentUser.name}</span>
                </>
              )}
              <span className="text-slate-300 dark:text-slate-700 hidden xs:inline">•</span>
              <span className="text-emerald-600 dark:text-emerald-400 font-semibold truncate hidden xs:inline">
                Target: {policy.minimumMarginPercent}%
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          {/* Start / Home Page shortcut */}
          <button
            onClick={() => setActiveTab('start')}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors min-h-[38px] min-w-[38px] flex items-center justify-center"
            title="Go to Start Page"
          >
            <Home className="w-4 h-4" />
          </button>

          {/* Dark / Light Mode Toggle */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors min-h-[38px] min-w-[38px] flex items-center justify-center"
            title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
          >
            {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-sky-500" />}
          </button>

          {/* Flagship Guided Demo Button */}
          <button
            onClick={() => setActiveTab('flagship_demo')}
            className={`px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all min-h-[38px] ${
              activeTab === 'flagship_demo'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/80 hover:bg-emerald-100 dark:hover:bg-emerald-900/80'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            <span className="hidden md:inline">Interactive Demo</span>
            <span className="md:hidden hidden xs:inline">Demo</span>
          </button>

          {/* Quick Scenario Simulator Shortcut */}
          <button
            onClick={() => setActiveTab('simulator')}
            className="hidden lg:flex px-3 py-2 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 items-center gap-1.5 transition-colors min-h-[38px]"
          >
            <Sliders className="w-3.5 h-3.5 text-slate-500" />
            <span>What-If</span>
          </button>

          {/* New Enquiry Button */}
          <button
            onClick={onOpenNewEnquiry}
            className="px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-xl text-xs font-semibold bg-slate-900 dark:bg-white text-white dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-slate-100 shadow-xs flex items-center gap-1.5 transition-all min-h-[38px]"
          >
            <Plus className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">New Enquiry</span>
          </button>

          {/* Sign Out Button */}
          {currentUser && (
            <button
              onClick={logout}
              title="Sign Out"
              className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-rose-600 dark:hover:text-rose-400 transition-colors min-h-[38px] min-w-[38px] flex items-center justify-center"
            >
              <LogOut className="w-4 h-4" />
            </button>
          )}
        </div>
      </header>

      {/* Floating Toast Notification Stack */}
      <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-md w-full pointer-events-none px-4 sm:px-0">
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
              className="text-slate-400 hover:text-white p-1 shrink-0 min-h-[32px] min-w-[32px] flex items-center justify-center"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>
    </>
  );
};
