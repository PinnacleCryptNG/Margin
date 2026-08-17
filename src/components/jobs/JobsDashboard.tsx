import React from 'react';
import { useMargin } from '../../context/MarginContext';
import {
  Briefcase,
  AlertTriangle,
  CheckCircle2,
  Clock,
  DollarSign,
  TrendingDown,
  ShieldAlert,
  ChevronRight,
  Plus,
} from 'lucide-react';
import { formatCurrency } from '../../lib/economics';

export const JobsDashboard: React.FC = () => {
  const { jobs, setActiveJobId, setActiveTab, policy } = useMargin();

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-6xl mx-auto space-y-6 sm:space-y-8">
      {/* Top Header */}
      <div className="border-b border-slate-200 dark:border-slate-800 pb-5 transition-colors">
        <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">Active Operational Jobs</h2>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
          Real-time expense monitoring, Sentinel risk alarms, and scope-change pricing engines.
        </p>
      </div>

      {/* Jobs Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
        {jobs.map((job) => {
          const hasRisk = job.status === 'risk_detected' || job.activeRisks.some((r) => r.status === 'active');
          const isCompleted = job.status === 'completed';
          const costBurnPercent = job.estimatedCost > 0 ? (job.actualCost / job.estimatedCost) * 100 : 0;

          return (
            <div
              key={job.id}
              onClick={() => {
                setActiveJobId(job.id);
                setActiveTab('job_detail');
              }}
              className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 shadow-xs hover:shadow-md transition-all cursor-pointer flex flex-col justify-between space-y-4"
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <span className="text-[10px] font-mono font-bold text-slate-400">
                    JOB #{job.id.slice(-6)}
                  </span>
                  <span
                    className={`px-2.5 py-0.5 rounded-md text-[10px] font-bold uppercase border ${
                      hasRisk
                        ? 'bg-rose-100 text-rose-900 dark:bg-rose-950 dark:text-rose-300 border-rose-300 dark:border-rose-800'
                        : isCompleted
                        ? 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                        : 'bg-emerald-100 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800'
                    }`}
                  >
                    {hasRisk ? 'RISK DETECTED' : job.status.replace('_', ' ')}
                  </span>
                </div>

                <h3 className="font-bold text-base text-slate-900 dark:text-white leading-snug">{job.title}</h3>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Client: <strong className="text-slate-800 dark:text-slate-200">{job.customerName}</strong>
                </div>

                {/* Active Risk Banner */}
                {hasRisk && (
                  <div className="mt-3 p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 text-xs text-rose-900 dark:text-rose-200 flex items-center gap-2">
                    <ShieldAlert className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0" />
                    <span className="font-semibold truncate">
                      {job.activeRisks.find((r) => r.status === 'active')?.title || 'Margin degradation risk detected'}
                    </span>
                  </div>
                )}
              </div>

              {/* Financial Progress & Margin Burn */}
              <div className="space-y-2 pt-3 border-t border-slate-100 dark:border-slate-800 text-xs">
                <div className="flex justify-between text-slate-500 dark:text-slate-400">
                  <span>Actual Cost / Budget:</span>
                  <span className="font-mono font-bold text-slate-900 dark:text-white">
                    {formatCurrency(job.actualCost, policy.currency)} / {formatCurrency(job.estimatedCost, policy.currency)}
                  </span>
                </div>

                {/* Progress Bar */}
                <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all ${
                      costBurnPercent > 100 ? 'bg-rose-500' : 'bg-emerald-500'
                    }`}
                    style={{ width: `${Math.min(costBurnPercent, 100)}%` }}
                  />
                </div>

                <div className="flex justify-between items-center text-slate-500 dark:text-slate-400 pt-1">
                  <span>Revenue: <strong className="text-slate-900 dark:text-white font-mono">{formatCurrency(job.revenue, policy.currency)}</strong></span>
                  <span
                    className={`font-mono font-bold ${
                      job.projectedMargin < policy.minimumMarginPercent ? 'text-rose-600 dark:text-rose-400' : 'text-emerald-600 dark:text-emerald-400'
                    }`}
                  >
                    {job.projectedMargin}% Margin
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
