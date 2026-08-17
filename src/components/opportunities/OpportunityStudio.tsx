import React, { useState } from 'react';
import { useMargin } from '../../context/MarginContext';
import {
  Target,
  Plus,
  ArrowUpRight,
  Filter,
  DollarSign,
  Calendar,
  Sparkles,
  ChevronRight,
  CheckCircle2,
  AlertTriangle,
  Clock,
  User,
} from 'lucide-react';
import { formatCurrency } from '../../lib/economics';

export const OpportunityStudio: React.FC<{ onOpenNew: () => void }> = ({ onOpenNew }) => {
  const { opportunities, setActiveOpportunityId, setActiveTab, policy } = useMargin();
  const [filter, setFilter] = useState<'all' | 'evaluated' | 'quoted' | 'converted'>('all');

  const filteredOpps = opportunities.filter((o) => {
    if (filter === 'all') return true;
    return o.status === filter;
  });

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-6xl mx-auto space-y-6 sm:space-y-8">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5 transition-colors">
        <div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">Commercial Opportunities</h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Every inbound lead evaluated with deterministic economics and Gemini PRISM intelligence.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex items-center bg-slate-100 dark:bg-slate-900 p-1 rounded-xl border border-slate-200 dark:border-slate-800">
            {(['all', 'evaluated', 'quoted', 'converted'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setFilter(tab)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-all min-h-[32px] ${
                  filter === tab
                    ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <button
            onClick={onOpenNew}
            className="px-4 py-2 rounded-xl text-xs font-bold bg-emerald-500 text-slate-950 hover:bg-emerald-400 shadow-xs flex items-center gap-1.5 transition-transform active:scale-95 min-h-[38px]"
          >
            <Plus className="w-4 h-4" />
            <span>New Enquiry</span>
          </button>
        </div>
      </div>

      {/* Opportunities Grid / List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
        {filteredOpps.map((opp) => {
          const isNegotiate = opp.decision?.decision === 'NEGOTIATE';
          const isAccept = opp.decision?.decision === 'ACCEPT';
          const isReject = opp.decision?.decision === 'REJECT';

          return (
            <div
              key={opp.id}
              onClick={() => {
                setActiveOpportunityId(opp.id);
                setActiveTab('opportunity_detail');
              }}
              className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 shadow-xs hover:shadow-md transition-all cursor-pointer flex flex-col justify-between space-y-4"
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <span className="px-2.5 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                    {opp.serviceName}
                  </span>
                  {opp.decision && (
                    <span
                      className={`px-2.5 py-0.5 rounded-md text-[10px] font-extrabold uppercase tracking-wide border ${
                        isAccept
                          ? 'bg-emerald-100 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800'
                          : isNegotiate
                          ? 'bg-amber-100 text-amber-950 dark:bg-amber-950 dark:text-amber-300 border-amber-300 dark:border-amber-800'
                          : 'bg-rose-100 text-rose-950 dark:bg-rose-950 dark:text-rose-300 border-rose-300 dark:border-rose-800'
                      }`}
                    >
                      {opp.decision.decision}
                    </span>
                  )}
                </div>

                <h3 className="font-bold text-base text-slate-900 dark:text-white leading-snug">{opp.title}</h3>
                <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400 mt-1">
                  <span className="flex items-center gap-1">
                    <User className="w-3.5 h-3.5 text-slate-400" />
                    <span className="text-slate-700 dark:text-slate-300 font-medium">{opp.customerName}</span>
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" />
                    <span>{opp.requestedDate}</span>
                  </span>
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-300 mt-2 line-clamp-2 leading-relaxed bg-slate-50 dark:bg-slate-950 p-2.5 rounded-xl border border-slate-100 dark:border-slate-800">
                  {opp.scopeDescription}
                </p>
              </div>

              {/* Economics Summary Strip */}
              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                <div>
                  <div className="text-[10px] text-slate-400 font-semibold uppercase">Stated Budget</div>
                  <div className="font-mono font-bold text-slate-900 dark:text-white text-sm">{formatCurrency(opp.customerBudget, policy.currency)}</div>
                </div>

                <div>
                  <div className="text-[10px] text-slate-400 font-semibold uppercase">Estimated Cost</div>
                  <div className="font-mono font-bold text-slate-600 dark:text-slate-300 text-sm">{formatCurrency(opp.economics?.totalCost || 0, policy.currency)}</div>
                </div>

                <div className="text-right">
                  <div className="text-[10px] text-slate-400 font-semibold uppercase">Margin at Budget</div>
                  <div
                    className={`font-mono font-bold text-sm ${
                      (opp.economics?.marginPercent || 0) < policy.minimumMarginPercent
                        ? 'text-rose-600 dark:text-rose-400'
                        : 'text-emerald-600 dark:text-emerald-400'
                    }`}
                  >
                    {opp.economics?.marginPercent}%
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
