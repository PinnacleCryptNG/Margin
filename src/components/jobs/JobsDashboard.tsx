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
    <div className="p-8 max-w-6xl mx-auto space-y-6">
      {/* Top Header */}
      <div className="border-b border-slate-200 pb-5">
        <h2 className="text-2xl font-black text-slate-900 tracking-tight">Active Operational Jobs</h2>
        <p className="text-xs text-slate-500 mt-1">
          Real-time expense monitoring, Sentinel risk alarms, and scope-change pricing engines.
        </p>
      </div>

      {/* Jobs Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
              className="p-5 rounded-2xl bg-white border border-slate-200 hover:border-slate-300 shadow-xs hover:shadow-sm transition-all cursor-pointer flex flex-col justify-between space-y-4"
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <span className="text-[10px] font-mono font-bold text-slate-400">
                    JOB #{job.id.slice(-6)}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                      hasRisk
                        ? 'bg-rose-100 text-rose-900 border border-rose-300'
                        : isCompleted
                        ? 'bg-slate-100 text-slate-700'
                        : 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                    }`}
                  >
                    {hasRisk ? 'RISK DETECTED' : job.status.replace('_', ' ')}
                  </span>
                </div>

                <h3 className="font-bold text-base text-slate-900 leading-snug">{job.title}</h3>
                <div className="text-xs text-slate-500 mt-1">
                  Client: <strong className="text-slate-800">{job.customerName}</strong>
                </div>

                {/* Active Risk Banner */}
                {hasRisk && (
                  <div className="mt-3 p-2.5 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-900 flex items-center gap-2">
                    <ShieldAlert className="w-4 h-4 text-rose-600 shrink-0" />
                    <span className="font-semibold truncate">
                      {job.activeRisks.find((r) => r.status === 'active')?.title || 'Margin degradation risk detected'}
                    </span>
                  </div>
                )}
              </div>

              {/* Financial Progress & Margin Burn */}
              <div className="space-y-2 pt-3 border-t border-slate-100 text-xs">
                <div className="flex justify-between text-slate-500">
                  <span>Actual Cost / Budget:</span>
                  <span className="font-mono font-bold text-slate-900">
                    {formatCurrency(job.actualCost, policy.currency)} / {formatCurrency(job.estimatedCost, policy.currency)}
                  </span>
                </div>

                {/* Progress Bar */}
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all ${
                      costBurnPercent > 100 ? 'bg-rose-500' : 'bg-emerald-500'
                    }`}
                    style={{ width: `${Math.min(costBurnPercent, 100)}%` }}
                  />
                </div>

                <div className="flex justify-between items-center text-slate-500 pt-1">
                  <span>Revenue: <strong className="text-slate-900 font-mono">{formatCurrency(job.revenue, policy.currency)}</strong></span>
                  <span
                    className={`font-mono font-bold ${
                      job.projectedMargin < policy.minimumMarginPercent ? 'text-rose-600' : 'text-emerald-600'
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
