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
    <div className="p-8 max-w-6xl mx-auto space-y-8">
      {/* Top Header */}
      <div className="border-b border-slate-200 pb-5">
        <div className="text-xs font-bold uppercase tracking-wider text-rose-600 flex items-center gap-1.5 mb-1">
          <ShieldAlert className="w-3.5 h-3.5" />
          16. Operational Margin Sentinels & Cash Collections
        </div>
        <h2 className="text-2xl font-black text-slate-900 tracking-tight">
          Protect Executing Margins & Enforce Payment Guardrails
        </h2>
        <p className="text-xs text-slate-500 mt-1">
          Automated surveillance of supplier invoices, crew overtime, and overdue milestone payments.
        </p>
      </div>

      {/* Sentinel Risk Alerts */}
      <div className="space-y-4">
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-900 flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-amber-500" />
          Active Sentinel Risk Incidents
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {jobs.flatMap((job) =>
            job.activeRisks.map((risk) => (
              <div
                key={risk.id}
                className={`p-5 rounded-2xl border flex flex-col justify-between space-y-4 ${
                  risk.status === 'active'
                    ? 'bg-rose-50/70 border-rose-200'
                    : 'bg-white border-slate-200 opacity-70'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-[10px] font-mono font-bold uppercase text-slate-400">
                      {job.title}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                        risk.status === 'active'
                          ? 'bg-rose-100 text-rose-900'
                          : 'bg-emerald-100 text-emerald-800'
                      }`}
                    >
                      {risk.status}
                    </span>
                  </div>

                  <h4 className="font-bold text-sm text-slate-900">{risk.title}</h4>
                  <div className="text-xs text-slate-600 mt-1">
                    Potential Margin Impact: <strong className="text-rose-700">-${risk.potentialLoss}</strong>
                  </div>
                  <p className="text-xs text-slate-600 mt-2 bg-white/70 p-3 rounded-xl border border-rose-100 leading-relaxed">
                    <strong>Sentinel Mitigation:</strong> {risk.recommendedIntervention}
                  </p>
                </div>

                {risk.status === 'active' && (
                  <button
                    onClick={() => resolveJobRisk(job.id, risk.id, risk.recommendedIntervention)}
                    className="w-full py-2 rounded-xl text-xs font-bold bg-slate-900 text-white hover:bg-slate-800 shadow-xs flex items-center justify-center gap-2"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>Approve Intervention & Neutralize Risk</span>
                  </button>
                )}
              </div>
            ))
          )}
        </div>
      </div>

      {/* Collector: Cash Flow & Milestone Recovery Board */}
      <div className="space-y-4 pt-4 border-t border-slate-200">
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-900 flex items-center gap-2">
          <DollarSign className="w-4 h-4 text-emerald-600" />
          COLLECTOR: Payment Milestone Recovery & Load-In Holds
        </h3>

        <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-start justify-between gap-4 p-4 rounded-xl bg-amber-50/60 border border-amber-200/80">
            <div>
              <div className="font-bold text-sm text-slate-900 flex items-center gap-2">
                <span>Horizon Media: Launch Activation Milestone Overdue</span>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-rose-100 text-rose-800">
                  9 DAYS OVERDUE
                </span>
              </div>
              <p className="text-xs text-slate-600 mt-1">
                Outstanding milestone: <strong className="text-slate-900 font-mono">$1,200</strong> of $3,800 contract.
                Event load-in is scheduled in <strong>48 hours</strong> at Downtown Civic Center.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-2 shrink-0">
              <button
                onClick={() => handleSendCollectionNotice('Horizon Media Launch', 1200, 'Horizon Media')}
                className="px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-900 text-white hover:bg-slate-800 flex items-center gap-1.5 shadow-xs"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Transmit Formal Notice</span>
              </button>

              <button
                onClick={() => handleEnforceLoadInHold('Horizon Media Launch', 'Horizon Media')}
                className="px-3.5 py-2 rounded-xl text-xs font-bold bg-rose-600 text-white hover:bg-rose-500 flex items-center gap-1.5 shadow-xs"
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
