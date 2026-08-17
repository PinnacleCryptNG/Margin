import React from 'react';
import { useMargin } from '../../context/MarginContext';
import {
  TrendingUp,
  Sparkles,
  ChevronRight,
  ArrowRight,
  AlertCircle,
  Clock,
  CheckCircle,
} from 'lucide-react';
import { formatCurrency } from '../../lib/economics';

export const ExecutiveOverview: React.FC = () => {
  const {
    policy,
    opportunities,
    jobs,
    setActiveOpportunityId,
    setActiveJobId,
    setActiveTab,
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
    <div className="p-4 sm:p-6 lg:p-8 max-w-5xl mx-auto space-y-6 sm:space-y-8">
      {/* Top Welcome & Attention Header */}
      <div className="border-b border-slate-200 dark:border-slate-800 pb-5 transition-colors">
        <div className="text-xs uppercase tracking-wider font-semibold text-emerald-600 dark:text-emerald-400 mb-1 flex items-center gap-2">
          <span>Today's Overview</span>
          <span>•</span>
          <span className="font-mono">{currentTimeString}</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
          {getGreeting()}{currentUser ? `, ${currentUser.name.split(' ')[0]}` : ''}. You have {pendingDecisionsCount} items requiring attention.
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-300 mt-1.5 max-w-2xl leading-relaxed font-normal">
          MARGIN keeps track of your customer quotes, live project expenses, and incoming payments so your profit stays protected.
        </p>
      </div>

      {/* Flagship Demo Promo Banner */}
      <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-slate-950 via-slate-900 to-slate-800 text-white shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border border-slate-800">
        <div className="flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-500/30">
            <Sparkles className="w-5 h-5 text-emerald-400" />
          </div>
          <div>
            <div className="font-bold text-sm text-white flex items-center gap-2">
              <span>Interactive Demo: "How to avoid losing $730 on a quote"</span>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500 text-slate-950">DEMO</span>
            </div>
            <div className="text-xs text-slate-300 mt-0.5">
              Follow a real 6-step project flow: Enquiry → Costing → Counter-Offer → Approval → Cost Alert → Job Review.
            </div>
          </div>
        </div>
        <button
          onClick={() => {
            setDemoStep(1);
            setActiveTab('flagship_demo');
          }}
          className="w-full sm:w-auto px-4 py-2.5 rounded-xl text-xs font-bold bg-emerald-500 text-slate-950 hover:bg-emerald-400 shrink-0 shadow-sm flex items-center justify-center gap-1.5 transition-transform active:scale-98 min-h-[40px]"
        >
          <span>Try Interactive Demo</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Main Focus: Profit at Stake & Action Items */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-1 p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col justify-between transition-colors">
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center justify-between">
              <span>Profit in Pipeline</span>
              <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300 border border-emerald-200/60 dark:border-emerald-800/60">
                Active
              </span>
            </div>
            <div className="text-3xl sm:text-4xl font-bold text-slate-950 dark:text-white tracking-tight mt-3 font-mono">
              {formatCurrency(totalProfitAtStake, policy.currency)}
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
              Combined value across pending quotes, current active jobs, and outstanding client invoices.
            </p>
          </div>

          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 mt-4 text-xs text-slate-500 dark:text-slate-400 space-y-2">
            <div className="flex justify-between">
              <span>Pending Quote Gap:</span>
              <span className="font-semibold text-slate-900 dark:text-white">$750</span>
            </div>
            <div className="flex justify-between">
              <span>Supplier Cost Increases:</span>
              <span className="font-semibold text-amber-600 dark:text-amber-400">$340</span>
            </div>
            <div className="flex justify-between">
              <span>Overdue Client Payments:</span>
              <span className="font-semibold text-rose-600 dark:text-rose-400">$1,200</span>
            </div>
          </div>
        </div>

        {/* Action Items List */}
        <div className="md:col-span-2 space-y-3.5">
          <div className="flex items-center justify-between">
            <h3 className="text-xs uppercase tracking-wider font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber-500" />
              {pendingDecisionsCount} Action Items
            </h3>
            <span className="text-xs text-slate-500 dark:text-slate-400">Needs Review</span>
          </div>

          {/* Action Item 01: Wedding Enquiry */}
          {flagshipOpp && (
            <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs hover:border-slate-300 dark:hover:border-slate-700 transition-all">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                <div className="space-y-1 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-mono font-bold text-slate-400 dark:text-slate-500">01</span>
                    <span className="font-bold text-sm text-slate-900 dark:text-white">{flagshipOpp.title}</span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-300">
                      Budget Too Low
                    </span>
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    Client's budget is <strong className="text-slate-900 dark:text-white">$4,200</strong> (gives only 11.9% profit vs your {policy.minimumMarginPercent}% target).
                    Minimum price to hit target is <strong className="text-emerald-600 dark:text-emerald-400">$4,933</strong>.
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    Recommended action: Send counter-offer at <strong className="text-slate-900 dark:text-white">$4,950</strong> or adjust floral scope.
                  </div>
                </div>

                <button
                  onClick={() => {
                    setActiveOpportunityId(flagshipOpp.id);
                    setActiveTab('opportunity_detail');
                  }}
                  className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-900 dark:bg-white text-white dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-slate-100 shrink-0 shadow-xs flex items-center justify-center gap-1 transition-colors min-h-[38px] self-start sm:self-auto w-full sm:w-auto"
                >
                  <span>Review Quote</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}

          {/* Action Item 02: Supplier Cost Increase */}
          {riskJob && (
            <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs hover:border-slate-300 dark:hover:border-slate-700 transition-all">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                <div className="space-y-1 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-mono font-bold text-slate-400 dark:text-slate-500">02</span>
                    <span className="font-bold text-sm text-slate-900 dark:text-white">{riskJob.title}</span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-rose-100 text-rose-900 dark:bg-rose-950 dark:text-rose-300">
                      Cost Alert
                    </span>
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    Supplier glass surcharge: <strong className="text-rose-600 dark:text-rose-400">+$340 unexpected cost</strong> on active job.
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    Recommended action: Switch glass fabrication to backup supplier 'LumiCraft' to save $310.
                  </div>
                </div>

                <button
                  onClick={() => {
                    setActiveJobId(riskJob.id);
                    setActiveTab('job_detail');
                  }}
                  className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-900 dark:bg-white text-white dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-slate-100 shrink-0 shadow-xs flex items-center justify-center gap-1 transition-colors min-h-[38px] self-start sm:self-auto w-full sm:w-auto"
                >
                  <span>Review & Switch</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}

          {/* Action Item 03: Overdue Milestone Payment */}
          {overdueJob && (
            <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs hover:border-slate-300 dark:hover:border-slate-700 transition-all">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                <div className="space-y-1 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-mono font-bold text-slate-400 dark:text-slate-500">03</span>
                    <span className="font-bold text-sm text-slate-900 dark:text-white">Payment Reminder: {overdueJob.title}</span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-sky-100 text-sky-900 dark:bg-sky-950 dark:text-sky-300">
                      Payment Overdue
                    </span>
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    Deposit balance of <strong className="text-slate-900 dark:text-white">$1,200</strong> is 9 days overdue with project delivery starting soon.
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    Recommended action: Send polite payment reminder to client before dispatching equipment.
                  </div>
                </div>

                <button
                  onClick={() => {
                    setActiveJobId(overdueJob.id);
                    setActiveTab('job_detail');
                  }}
                  className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-900 dark:bg-white text-white dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-slate-100 shrink-0 shadow-xs flex items-center justify-center gap-1 transition-colors min-h-[38px] self-start sm:self-auto w-full sm:w-auto"
                >
                  <span>Send Reminder</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* High-Value Pipeline Opportunity Card */}
      <div className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs transition-colors">
        <div className="flex items-center justify-between mb-3">
          <div className="text-xs uppercase tracking-wider font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            Healthy Profit Opportunity
          </div>
          <span className="text-xs text-slate-500 dark:text-slate-400">Sterling Hospitality</span>
        </div>

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200/70 dark:border-slate-800">
          <div>
            <div className="font-bold text-sm text-slate-900 dark:text-white">Sterling Fall Gala Stage & Lighting</div>
            <div className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
              Returning client with reliable payment history. Client's budget: <strong className="text-slate-900 dark:text-white">$8,500</strong>.
            </div>
            <div className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold mt-1">
              Estimated profit: 41.4% ($3,520 gross profit).
            </div>
          </div>

          <button
            onClick={() => {
              setActiveOpportunityId('opp_02');
              setActiveTab('opportunity_detail');
            }}
            className="w-full md:w-auto px-4 py-2.5 rounded-xl text-xs font-semibold bg-emerald-600 text-white hover:bg-emerald-500 shadow-xs shrink-0 flex items-center justify-center gap-1.5 transition-colors min-h-[40px]"
          >
            <span>Review & Send Quote ($8,500)</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
