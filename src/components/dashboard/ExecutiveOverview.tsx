import React from 'react';
import { useMargin } from '../../context/MarginContext';
import {
  Sparkles,
  ChevronRight,
  ArrowRight,
  PlusCircle,
  Calculator,
  RotateCcw,
  CheckCircle2,
  AlertTriangle,
  FolderOpen,
} from 'lucide-react';
import { formatCurrency } from '../../lib/economics';

export const ExecutiveOverview: React.FC = () => {
  const {
    policy,
    opportunities,
    jobs,
    quotes,
    setActiveOpportunityId,
    setActiveJobId,
    setActiveTab,
    totalProfitAtStake,
    pendingDecisionsCount,
    setDemoStep,
    getGreeting,
    currentTimeString,
    currentUser,
    resetToZero,
    loadSampleData,
    addToast,
  } = useMargin();

  const flagshipOpp = opportunities.find((o) => o.id === 'opp_flagship') || opportunities[0];
  const riskJob = jobs.find((j) => j.status === 'risk_detected' && j.activeRisks.length > 0);
  const overdueJob = jobs.find((j) => j.id === 'job_103');
  const healthyOpp = opportunities.find((o) => o.id === 'opp_02') || (opportunities.length > 1 ? opportunities[1] : undefined);

  // Dynamic cost gaps and payment overdues
  const pendingQuoteGap = opportunities.reduce((sum, o) => {
    return sum + (o.customerBudget > 0 ? o.customerBudget : 0);
  }, 0);

  const supplierCostIncreases = jobs.reduce((sum, j) => {
    return (
      sum +
      j.activeRisks.reduce((riskSum, r) => riskSum + (r.costImpact > 0 ? r.costImpact : 0), 0)
    );
  }, 0);

  const overdueClientPayments = jobs.reduce((sum, j) => {
    return (
      sum +
      j.milestones
        .filter((m) => m.status === 'overdue')
        .reduce((mSum, m) => mSum + m.amount, 0)
    );
  }, 0);

  const isWorkspaceEmpty = opportunities.length === 0 && jobs.length === 0 && quotes.length === 0;

  const handleReset = () => {
    resetToZero();
    addToast({
      type: 'info',
      title: 'Workspace Reset to 0',
      message: 'All enquiries, quotes, and active jobs have been reset to 0.',
    });
  };

  const handleLoadSample = () => {
    loadSampleData();
    addToast({
      type: 'success',
      title: 'Sample Data Loaded',
      message: 'Sample events and client jobs loaded into workspace.',
    });
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-5xl mx-auto space-y-6 sm:space-y-8">
      {/* Top Welcome & Attention Header */}
      <div className="border-b border-slate-200 dark:border-slate-800 pb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors">
        <div>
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

        {/* Workspace State Quick Controls */}
        <div className="flex items-center gap-2 shrink-0 self-start sm:self-auto">
          <button
            onClick={handleReset}
            title="Reset all metrics and jobs back to 0"
            className="px-3 py-2 rounded-xl text-xs font-semibold bg-slate-100 hover:bg-slate-200 dark:bg-slate-900 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 flex items-center gap-1.5 transition-colors min-h-[38px]"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset to 0</span>
          </button>

          <button
            onClick={handleLoadSample}
            title="Load sample business data"
            className="px-3 py-2 rounded-xl text-xs font-semibold bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30 flex items-center gap-1.5 transition-colors min-h-[38px]"
          >
            <Sparkles className="w-3.5 h-3.5 text-emerald-500" />
            <span>Load Sample Data</span>
          </button>
        </div>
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
              <span>Pending Quotes Value:</span>
              <span className="font-semibold text-slate-900 dark:text-white">
                {formatCurrency(pendingQuoteGap, policy.currency)}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Supplier Cost Increases:</span>
              <span className={`font-semibold ${supplierCostIncreases > 0 ? 'text-amber-600 dark:text-amber-400' : 'text-slate-900 dark:text-white'}`}>
                {formatCurrency(supplierCostIncreases, policy.currency)}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Overdue Client Payments:</span>
              <span className={`font-semibold ${overdueClientPayments > 0 ? 'text-rose-600 dark:text-rose-400' : 'text-slate-900 dark:text-white'}`}>
                {formatCurrency(overdueClientPayments, policy.currency)}
              </span>
            </div>
          </div>
        </div>

        {/* Action Items List */}
        <div className="md:col-span-2 space-y-3.5">
          <div className="flex items-center justify-between">
            <h3 className="text-xs uppercase tracking-wider font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <span className={`w-2 h-2 rounded-full ${pendingDecisionsCount > 0 ? 'bg-amber-500' : 'bg-emerald-500'}`} />
              {pendingDecisionsCount} Action Items
            </h3>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              {pendingDecisionsCount > 0 ? 'Needs Review' : 'All Clear'}
            </span>
          </div>

          {/* Zero State View when no pending actions */}
          {pendingDecisionsCount === 0 && (
            <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center space-y-4 transition-colors">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-600 dark:text-emerald-400 mx-auto flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-slate-900 dark:text-white text-sm">No Pending Action Items</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto">
                  Your workspace is reset and up to date. You can calculate profit for a new project, create an enquiry, or explore sample business data.
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
                <button
                  onClick={() => setActiveTab('quick_calculator')}
                  className="px-4 py-2.5 rounded-xl text-xs font-semibold bg-emerald-500 text-slate-950 hover:bg-emerald-400 shadow-xs flex items-center gap-1.5 transition-colors min-h-[40px]"
                >
                  <Calculator className="w-4 h-4" />
                  <span>Quick Profit Calculator</span>
                </button>

                <button
                  onClick={() => setActiveTab('opportunities')}
                  className="px-4 py-2.5 rounded-xl text-xs font-semibold bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 flex items-center gap-1.5 transition-colors min-h-[40px]"
                >
                  <PlusCircle className="w-4 h-4" />
                  <span>Create Enquiry</span>
                </button>

                <button
                  onClick={handleLoadSample}
                  className="px-4 py-2.5 rounded-xl text-xs font-semibold bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 flex items-center gap-1.5 transition-colors min-h-[40px]"
                >
                  <Sparkles className="w-4 h-4 text-emerald-500" />
                  <span>Load Sample Data</span>
                </button>
              </div>
            </div>
          )}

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
                    Client's budget is <strong className="text-slate-900 dark:text-white">{formatCurrency(flagshipOpp.customerBudget, policy.currency)}</strong> (gives only 11.9% profit vs your {policy.minimumMarginPercent}% target).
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
      {healthyOpp ? (
        <div className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs transition-colors">
          <div className="flex items-center justify-between mb-3">
            <div className="text-xs uppercase tracking-wider font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              Healthy Profit Opportunity
            </div>
            <span className="text-xs text-slate-500 dark:text-slate-400">{healthyOpp.customerName || 'Client'}</span>
          </div>

          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200/70 dark:border-slate-800">
            <div>
              <div className="font-bold text-sm text-slate-900 dark:text-white">{healthyOpp.title}</div>
              <div className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                Client's stated budget: <strong className="text-slate-900 dark:text-white">{formatCurrency(healthyOpp.customerBudget, policy.currency)}</strong>.
              </div>
              <div className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold mt-1">
                Estimated profit meets target criteria.
              </div>
            </div>

            <button
              onClick={() => {
                setActiveOpportunityId(healthyOpp.id);
                setActiveTab('opportunity_detail');
              }}
              className="w-full md:w-auto px-4 py-2.5 rounded-xl text-xs font-semibold bg-emerald-600 text-white hover:bg-emerald-500 shadow-xs shrink-0 flex items-center justify-center gap-1.5 transition-colors min-h-[40px]"
            >
              <span>Review & Send Quote</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      ) : isWorkspaceEmpty ? (
        <div className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs text-center space-y-3 transition-colors">
          <div className="flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            <FolderOpen className="w-4 h-4 text-emerald-500" />
            <span>Commercial Pipeline Clean Slate</span>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400 max-w-lg mx-auto">
            All pipelines and active jobs are currently at 0. Use the quick actions above to calculate a job's profit or start tracking a real client opportunity.
          </p>
        </div>
      ) : null}
    </div>
  );
};
