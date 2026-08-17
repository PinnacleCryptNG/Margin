import React from 'react';
import { useMargin } from '../../context/MarginContext';
import {
  TrendingUp,
  AlertOctagon,
  ArrowUpRight,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  RefreshCw,
  Sparkles,
  DollarSign,
  ChevronRight,
  Send,
  Zap,
  ArrowRight,
} from 'lucide-react';
import { formatCurrency, formatPercent } from '../../lib/economics';

export const ExecutiveOverview: React.FC = () => {
  const {
    policy,
    opportunities,
    jobs,
    setActiveOpportunityId,
    setActiveJobId,
    setActiveTab,
    resolveJobRisk,
    totalProfitAtStake,
    pendingDecisionsCount,
    setDemoStep,
    getGreeting,
    currentTimeString,
    currentUser,
  } = useMargin();

  const flagshipOpp = opportunities.find((o) => o.id === 'opp_flagship') || opportunities[0];
  const riskJob = jobs.find((j) => j.status === 'risk_detected' && j.activeRisks.length > 0);
  const overdueJob = jobs.find((j) => j.id === 'job_103');

  return (
    <div className="p-6 sm:p-8 max-w-5xl mx-auto space-y-8">
      {/* Top Welcome & Attention Header */}
      <div className="border-b border-slate-200 dark:border-slate-800 pb-6 transition-colors">
        <div className="text-xs uppercase tracking-widest font-bold text-emerald-600 dark:text-emerald-400 mb-1 flex items-center gap-2">
          <span>Executive Briefing</span>
          <span>•</span>
          <span className="font-mono">{currentTimeString}</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
          {getGreeting()}{currentUser ? `, ${currentUser.name.split(' ')[0]}` : ''}. Your business needs {pendingDecisionsCount} decisions today.
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 max-w-2xl leading-relaxed">
          MARGIN has continuously evaluated your active enquiries, live job expenses, and supplier pricing.
          Here is the immediate profit at risk and recommended commercial actions.
        </p>
      </div>

      {/* Flagship Demo Promo Banner */}
      <div className="p-5 rounded-2xl bg-gradient-to-r from-slate-950 via-slate-900 to-slate-800 text-white shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border border-slate-800">
        <div className="flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-500/30">
            <Sparkles className="w-5 h-5 text-emerald-400" />
          </div>
          <div>
            <div className="font-bold text-sm text-white flex items-center gap-2">
              <span>Interactive Flagship Demo: "This business is about to lose $730"</span>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500 text-slate-950">DEMO</span>
            </div>
            <div className="text-xs text-slate-300 mt-0.5">
              Experience the complete 6-step cycle: Enquiry → Calculation → AI Reasoning → Quote → Sentinel Mitigation → Profit Autopsy.
            </div>
          </div>
        </div>
        <button
          onClick={() => {
            setDemoStep(1);
            setActiveTab('flagship_demo');
          }}
          className="px-4 py-2 rounded-xl text-xs font-bold bg-emerald-500 text-slate-950 hover:bg-emerald-400 shrink-0 shadow-sm flex items-center gap-1.5 transition-transform active:scale-95"
        >
          <span>Run Interactive Demo</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Main Focus: Profit at Stake */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-1 p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col justify-between transition-colors">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center justify-between">
              <span>Profit at Stake</span>
              <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300 border border-emerald-200/60 dark:border-emerald-800/60">
                ↑ 12.4% vs last wk
              </span>
            </div>
            <div className="text-4xl font-black text-slate-950 dark:text-white tracking-tight mt-3">
              {formatCurrency(totalProfitAtStake, policy.currency)}
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
              Calculated across unpriced enquiries, active supplier variances, and outstanding milestone invoices.
            </p>
          </div>

          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 mt-4 text-[11px] text-slate-500 dark:text-slate-400 space-y-1.5">
            <div className="flex justify-between">
              <span>Enquiry margin gap:</span>
              <span className="font-semibold text-slate-900 dark:text-white">$750 at risk</span>
            </div>
            <div className="flex justify-between">
              <span>Supplier cost surges:</span>
              <span className="font-semibold text-amber-600 dark:text-amber-400">$340 detected</span>
            </div>
            <div className="flex justify-between">
              <span>Overdue receivables:</span>
              <span className="font-semibold text-rose-600 dark:text-rose-400">$1,200 pending</span>
            </div>
          </div>
        </div>

        {/* 3 Urgent Decisions Card Queue */}
        <div className="md:col-span-2 space-y-3.5">
          <div className="flex items-center justify-between">
            <h3 className="text-xs uppercase tracking-wider font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber-500" />
              {pendingDecisionsCount} Required Decisions
            </h3>
            <span className="text-xs text-slate-500 dark:text-slate-400">Deterministic Economics + AI Verified</span>
          </div>

          {/* Decision 01: Wedding Enquiry */}
          {flagshipOpp && (
            <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs hover:border-slate-300 dark:hover:border-slate-700 transition-all">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold text-slate-400 dark:text-slate-500">01</span>
                    <span className="font-bold text-sm text-slate-900 dark:text-white">{flagshipOpp.title}</span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-300">
                      MARGIN: NEGOTIATE
                    </span>
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    Customer stated budget is <strong className="text-slate-900 dark:text-white">$4,200</strong> (11.9% margin vs {policy.minimumMarginPercent}% policy min).
                    Minimum profitable price is <strong className="text-emerald-600 dark:text-emerald-400">$4,933</strong>.
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                    PRISM recommendation: Quote at <strong className="text-slate-900 dark:text-white">$4,950</strong> or substitute orchid blooms to protect margin.
                  </div>
                </div>

                <button
                  onClick={() => {
                    setActiveOpportunityId(flagshipOpp.id);
                    setActiveTab('opportunity_detail');
                  }}
                  className="px-3.5 py-1.5 rounded-xl text-xs font-bold bg-slate-900 dark:bg-white text-white dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-slate-100 shrink-0 shadow-xs flex items-center gap-1 transition-colors"
                >
                  <span>Review Decision</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}

          {/* Decision 02: Supplier Cost Increase on Job 102 */}
          {riskJob && (
            <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs hover:border-slate-300 dark:hover:border-slate-700 transition-all">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold text-slate-400 dark:text-slate-500">02</span>
                    <span className="font-bold text-sm text-slate-900 dark:text-white">{riskJob.title}</span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-rose-100 text-rose-900 dark:bg-rose-950 dark:text-rose-300">
                      SENTINEL: COST SURGE
                    </span>
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    Supplier neon glass surcharge: <strong className="text-rose-600 dark:text-rose-400">+$340 unexpected cost</strong> on active job.
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                    Recommended intervention: Switch glass bending to secondary vendor 'LumiCraft' to recover $310.
                  </div>
                </div>

                <button
                  onClick={() => {
                    setActiveJobId(riskJob.id);
                    setActiveTab('job_detail');
                  }}
                  className="px-3.5 py-1.5 rounded-xl text-xs font-bold bg-slate-900 dark:bg-white text-white dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-slate-100 shrink-0 shadow-xs flex items-center gap-1 transition-colors"
                >
                  <span>Review & Switch</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}

          {/* Decision 03: Overdue Milestone Payment */}
          {overdueJob && (
            <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs hover:border-slate-300 dark:hover:border-slate-700 transition-all">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold text-slate-400 dark:text-slate-500">03</span>
                    <span className="font-bold text-sm text-slate-900 dark:text-white">Overdue Milestone: {overdueJob.title}</span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-sky-100 text-sky-900 dark:bg-sky-950 dark:text-sky-300">
                      COLLECTOR: NOTICE
                    </span>
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    50% deposit balance of <strong className="text-slate-900 dark:text-white">$1,200</strong> is 9 days overdue with load-in scheduled in 48 hours.
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                    COLLECTOR recommendation: Transmit formal milestone notice & enforce load-in hold per contract clause 4.2.
                  </div>
                </div>

                <button
                  onClick={() => {
                    setActiveJobId(overdueJob.id);
                    setActiveTab('job_detail');
                  }}
                  className="px-3.5 py-1.5 rounded-xl text-xs font-bold bg-slate-900 dark:bg-white text-white dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-slate-100 shrink-0 shadow-xs flex items-center gap-1 transition-colors"
                >
                  <span>Action Notice</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* High-Value Pipeline Opportunity Card */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs transition-colors">
        <div className="flex items-center justify-between mb-4">
          <div className="text-xs uppercase tracking-wider font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            High-Probability Pipeline Opportunity
          </div>
          <span className="text-xs text-slate-500 dark:text-slate-400">Corporate Tier • Sterling Hospitality</span>
        </div>

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200/70 dark:border-slate-800">
          <div>
            <div className="font-bold text-sm text-slate-900 dark:text-white">Sterling Fall Gala Stage & Lighting</div>
            <div className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
              Returning VIP client with 100% on-time payment track record. Stated budget: <strong className="text-slate-900 dark:text-white">$8,500</strong>.
            </div>
            <div className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold mt-1">
              Projected margin: 41.4% ($3,520 gross profit). Capacity is optimal.
            </div>
          </div>

          <button
            onClick={() => {
              setActiveOpportunityId('opp_02');
              setActiveTab('opportunity_detail');
            }}
            className="px-4 py-2 rounded-xl text-xs font-bold bg-emerald-600 text-white hover:bg-emerald-500 shadow-xs shrink-0 flex items-center gap-1.5 transition-colors"
          >
            <span>Review & Issue Quote ($8,500)</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
