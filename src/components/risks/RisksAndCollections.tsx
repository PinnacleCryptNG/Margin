import React from 'react';
import { useMargin } from '../../context/MarginContext';
import {
  ShieldAlert,
  AlertTriangle,
  CheckCircle2,
  DollarSign,
  Clock,
  Send,
  Lock,
  ChevronRight,
  TrendingDown,
  Sparkles,
} from 'lucide-react';
import { formatCurrency } from '../../lib/economics';

export const RisksAndCollections: React.FC = () => {
  const { jobs, resolveJobRisk, policy, addToast } = useMargin();

  const handleSendCollectionNotice = (jobTitle: string, amount: number, customer: string) => {
    addToast({
      type: 'warning',
      title: 'Milestone Notice Transmitted',
      message: `Formal 48-hour load-in payment notice sent to ${customer} for ${formatCurrency(amount, policy.currency)}.`,
    });
  };

  const handleEnforceLoadInHold = (jobTitle: string, customer: string) => {
    addToast({
      type: 'error',
      title: 'Load-In Hold Enforced',
      message: `Production crew instructed not to unload stage assets for ${jobTitle} until deposit cleared per contract clause 4.2.`,
    });
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-6xl mx-auto space-y-6 sm:space-y-8">
      {/* Top Header */}
      <div className="border-b border-slate-200 dark:border-slate-800 pb-5 transition-colors">
        <div className="text-xs font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400 flex items-center gap-1.5 mb-1">
          <ShieldAlert className="w-3.5 h-3.5" />
          <span>Operational Margin Sentinels & Cash Collections</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
          Protect Executing Margins & Enforce Payment Guardrails
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
          Automated surveillance of supplier invoices, crew overtime, and overdue milestone payments.
        </p>
      </div>

      {/* Sentinel Risk Alerts */}
      <div className="space-y-4">
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-900 dark:text-white flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-amber-500" />
          <span>Active Sentinel Risk Incidents</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {jobs.flatMap((job) =>
            job.activeRisks.map((risk) => (
              <div
                key={risk.id}
                className={`p-5 sm:p-6 rounded-2xl border flex flex-col justify-between space-y-4 transition-colors ${
                  risk.status === 'active'
                    ? 'bg-rose-50/60 dark:bg-rose-950/20 border-rose-200 dark:border-rose-900/60 shadow-xs'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 opacity-70'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-[10px] font-mono font-bold uppercase text-slate-500 dark:text-slate-400">
                      {job.title}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-lg text-[10px] font-bold uppercase ${
                        risk.status === 'active'
                          ? 'bg-rose-100 dark:bg-rose-900/60 text-rose-900 dark:text-rose-300'
                          : 'bg-emerald-100 dark:bg-emerald-900/60 text-emerald-800 dark:text-emerald-300'
                      }`}
                    >
                      {risk.status}
                    </span>
                  </div>

                  <h4 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white">{risk.title}</h4>
                  <div className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                    Potential Margin Impact: <strong className="text-rose-600 dark:text-rose-400 font-mono">-${risk.potentialLoss}</strong>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-2.5 bg-white/80 dark:bg-slate-950/60 p-3.5 rounded-xl border border-rose-100 dark:border-rose-900/40 leading-relaxed">
                    <strong className="text-slate-900 dark:text-white">Sentinel Mitigation:</strong> {risk.recommendedIntervention}
                  </p>
                </div>

                {risk.status === 'active' && (
                  <button
                    onClick={() => resolveJobRisk(job.id, risk.id, risk.recommendedIntervention)}
                    className="w-full py-2.5 rounded-xl text-xs font-bold bg-slate-900 dark:bg-white text-white dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-slate-100 shadow-xs flex items-center justify-center gap-2 min-h-[40px] transition-transform active:scale-98"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 dark:text-emerald-600" />
                    <span>Approve Intervention & Neutralize Risk</span>
                  </button>
                )}
              </div>
            ))
          )}
        </div>
      </div>

      {/* Collector: Cash Flow & Milestone Recovery Board */}
      <div className="space-y-4 pt-6 border-t border-slate-200 dark:border-slate-800 transition-colors">
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-900 dark:text-white flex items-center gap-2">
          <DollarSign className="w-4 h-4 text-emerald-500" />
          <span>COLLECTOR: Payment Milestone Recovery & Load-In Holds</span>
        </h3>

        <div className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4 transition-colors">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 p-4 sm:p-5 rounded-xl bg-amber-50/60 dark:bg-amber-950/20 border border-amber-200/80 dark:border-amber-900/40">
            <div>
              <div className="font-bold text-sm sm:text-base text-slate-900 dark:text-white flex flex-wrap items-center gap-2">
                <span>Horizon Media: Launch Activation Milestone Overdue</span>
                <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-rose-100 dark:bg-rose-900/60 text-rose-800 dark:text-rose-300">
                  9 DAYS OVERDUE
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
                Outstanding milestone: <strong className="text-slate-900 dark:text-white font-mono">$1,200</strong> of $3,800 contract.
                Event load-in is scheduled in <strong>48 hours</strong> at Downtown Civic Center.
              </p>
            </div>

            <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 shrink-0 w-full sm:w-auto">
              <button
                onClick={() => handleSendCollectionNotice('Horizon Media Launch', 1200, 'Horizon Media')}
                className="flex-1 sm:flex-none px-4 py-2.5 rounded-xl text-xs font-bold bg-slate-900 dark:bg-slate-800 text-white hover:bg-slate-800 dark:hover:bg-slate-700 flex items-center justify-center gap-1.5 shadow-xs min-h-[38px] transition-colors"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Transmit Formal Notice</span>
              </button>

              <button
                onClick={() => handleEnforceLoadInHold('Horizon Media Launch', 'Horizon Media')}
                className="flex-1 sm:flex-none px-4 py-2.5 rounded-xl text-xs font-bold bg-rose-600 dark:bg-rose-700 text-white hover:bg-rose-500 dark:hover:bg-rose-600 flex items-center justify-center gap-1.5 shadow-xs min-h-[38px] transition-colors"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>Enforce Load-In Hold</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
