import React from 'react';
import { useMargin, ActiveTab } from '../../context/MarginContext';
import {
  LayoutDashboard,
  Target,
  FileText,
  Briefcase,
  Sliders,
  RotateCcw,
  ShieldAlert,
  Bot,
  Layers,
  Users,
  Settings,
  Sparkles,
  TrendingUp,
  LogOut,
  UserCheck,
  X,
  Calculator,
  RefreshCw,
} from 'lucide-react';
import { formatCurrency } from '../../lib/economics';

interface SidebarProps {
  isMobileOpen?: boolean;
  onCloseMobile?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isMobileOpen, onCloseMobile }) => {
  const {
    activeTab,
    setActiveTab,
    pendingDecisionsCount,
    totalProfitAtStake,
    policy,
    currentUser,
    logout,
  } = useMargin();

  const handleNavClick = (tabId: ActiveTab) => {
    setActiveTab(tabId);
    if (onCloseMobile) onCloseMobile();
  };

  const navItems: { id: ActiveTab; label: string; icon: React.FC<{ className?: string }>; badge?: number | string }[] = [
    { id: 'overview', label: "Today's Overview", icon: LayoutDashboard, badge: pendingDecisionsCount > 0 ? pendingDecisionsCount : undefined },
    { id: 'flagship_demo', label: 'Interactive Demo', icon: Sparkles, badge: 'Demo' },
    { id: 'opportunities', label: 'Enquiries & Pricing', icon: Target },
    { id: 'quotes', label: 'Quotes & Proposals', icon: FileText },
    { id: 'jobs', label: 'Active Jobs', icon: Briefcase },
    { id: 'quick_calculator', label: 'Quick Calculator', icon: Calculator },
    { id: 'simulator', label: 'What-If Calculator', icon: Sliders },
    { id: 'autopsy', label: 'Completed Job Review', icon: RotateCcw },
    { id: 'risks', label: 'Profit & Payment Alerts', icon: ShieldAlert },
    { id: 'activity', label: 'Recent Activity', icon: Bot },
    { id: 'services', label: 'Services & Rates', icon: Layers },
    { id: 'customers', label: 'Client Directory', icon: Users },
    { id: 'integrations', label: 'ERP & Webhooks', icon: RefreshCw, badge: 'Live' },
    { id: 'settings', label: 'Profit Settings', icon: Settings },
  ];

  return (
    <>
      {/* Mobile Backdrop Overlay */}
      {isMobileOpen && (
        <div
          onClick={onCloseMobile}
          className="fixed inset-0 z-40 bg-slate-950/60 backdrop-blur-xs md:hidden"
        />
      )}

      <aside
        className={`fixed md:static inset-y-0 left-0 z-50 w-64 bg-slate-900 text-slate-200 flex flex-col shrink-0 border-r border-slate-800 select-none transition-transform duration-200 ease-in-out ${
          isMobileOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full md:translate-x-0'
        }`}
      >
        {/* Brand Header */}
        <div className="p-4 border-b border-slate-800/80 flex items-center justify-between">
          <button
            onClick={() => handleNavClick('start')}
            className="flex items-center gap-2.5 hover:opacity-90 transition-opacity text-left"
            title="Go to Start Page"
          >
            <div className="w-8 h-8 rounded-lg bg-emerald-500 text-slate-950 font-black text-lg flex items-center justify-center tracking-tighter shadow-xs">
              M
            </div>
            <div>
              <div className="font-extrabold tracking-tight text-white text-base leading-none">MARGIN</div>
              <div className="text-[10px] uppercase font-bold tracking-wider text-emerald-400 mt-0.5">Profit Protection</div>
            </div>
          </button>
          
          <div className="flex items-center gap-1.5">
            <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-950 text-emerald-400 border border-emerald-800/60">
              ACTIVE
            </span>
            {/* Close Button on Mobile */}
            <button
              onClick={onCloseMobile}
              className="p-1 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 md:hidden"
              title="Close menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* User Status Bar */}
        {currentUser && (
          <div className="px-3 pt-3">
            <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2 min-w-0">
                <div className="w-7 h-7 rounded-lg bg-slate-800 flex items-center justify-center text-emerald-400 shrink-0">
                  <UserCheck className="w-3.5 h-3.5" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-white truncate">{currentUser.name}</div>
                  <div className="text-[10px] text-slate-400 uppercase font-semibold">
                    {currentUser.role === 'owner' ? 'Business Owner' : 'Client'}
                  </div>
                </div>
              </div>
              <button
                onClick={logout}
                title="Sign Out"
                className="p-1 text-slate-400 hover:text-rose-400 rounded-md hover:bg-slate-800 transition-colors"
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}

        {/* Profit at Stake Mini Banner */}
        <div className="mx-3 my-2.5 p-3 rounded-xl bg-slate-800/70 border border-slate-700/60">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
            <span className="uppercase text-[10px] font-bold tracking-wider flex items-center gap-1 text-slate-300">
              <TrendingUp className="w-3 h-3 text-amber-400" />
              Active Profit
            </span>
            <span className="text-[11px] font-bold text-emerald-400">+12.4%</span>
          </div>
          <div className="text-xl font-black text-white tracking-tight">
            {formatCurrency(totalProfitAtStake, policy.currency)}
          </div>
          <div className="text-[11px] text-slate-400 mt-1">
            {pendingDecisionsCount} {pendingDecisionsCount === 1 ? 'item needs' : 'items need'} review
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 px-2.5 py-1.5 space-y-0.5 overflow-y-auto">
          <div className="px-2.5 py-1 text-[10px] uppercase tracking-wider font-bold text-slate-400">Work</div>
          {navItems.slice(0, 5).map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition-colors ${
                  isActive
                    ? 'bg-emerald-500 text-slate-950 font-bold shadow-xs'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Icon className={`w-4 h-4 ${isActive ? 'text-slate-950' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span
                    className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                      isActive
                        ? 'bg-slate-950 text-emerald-400'
                        : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}

          <div className="pt-2 px-2.5 py-1 text-[10px] uppercase tracking-wider font-bold text-slate-400">Tools & Alerts</div>
          {navItems.slice(5, 9).map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition-colors ${
                  isActive
                    ? 'bg-emerald-500 text-slate-950 font-bold shadow-xs'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Icon className={`w-4 h-4 ${isActive ? 'text-slate-950' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </div>
              </button>
            );
          })}

          <div className="pt-2 px-2.5 py-1 text-[10px] uppercase tracking-wider font-bold text-slate-400">Settings & Data</div>
          {navItems.slice(9).map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition-colors ${
                  isActive
                    ? 'bg-emerald-500 text-slate-950 font-bold shadow-xs'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Icon className={`w-4 h-4 ${isActive ? 'text-slate-950' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </div>
              </button>
            );
          })}
        </nav>

        {/* Footer Info */}
        <div className="p-3 border-t border-slate-800/80 bg-slate-950/60 text-[11px] text-slate-400 flex items-center justify-between">
          <div className="truncate">
            <div className="font-bold text-slate-300 truncate">{policy.name}</div>
            <div className="text-[10px] text-slate-400">Target: {policy.minimumMarginPercent}% profit margin</div>
          </div>
          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
        </div>
      </aside>
    </>
  );
};
