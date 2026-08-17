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
    <div className="p-8 max-w-6xl mx-auto space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">Commercial Opportunities</h2>
          <p className="text-xs text-slate-500 mt-1">
            Every inbound lead evaluated with deterministic economics and Gemini PRISM intelligence.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <div className="flex items-center bg-slate-100 p-1 rounded-lg border border-slate-200">
            {(['all', 'evaluated', 'quoted', 'converted'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setFilter(tab)}
                className={`px-3 py-1 rounded-md text-xs font-semibold capitalize transition-all ${
                  filter === tab ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <button
            onClick={onOpenNew}
            className="px-3.5 py-1.5 rounded-lg text-xs font-bold bg-slate-900 text-white hover:bg-slate-800 shadow-xs flex items-center gap-1.5 transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>New Enquiry</span>
          </button>
        </div>
      </div>

      {/* Opportunities Grid / List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
              className="p-5 rounded-2xl bg-white border border-slate-200 hover:border-slate-300 shadow-xs hover:shadow-sm transition-all cursor-pointer flex flex-col justify-between space-y-4"
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-slate-600 border border-slate-200">
                    {opp.serviceName}
                  </span>
                  {opp.decision && (
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-extrabold uppercase tracking-wide ${
                        isAccept
                          ? 'bg-emerald-100 text-emerald-800 border border-emerald-300/60'
                          : isNegotiate
                          ? 'bg-amber-100 text-amber-900 border border-amber-300/60'
                          : 'bg-rose-100 text-rose-800 border border-rose-300/60'
                      }`}
                    >
                      {opp.decision.decision}
                    </span>
                  )}
                </div>

                <h3 className="font-bold text-base text-slate-900 leading-snug">{opp.title}</h3>
                <div className="flex items-center gap-3 text-xs text-slate-500 mt-1">
                  <span className="flex items-center gap-1">
                    <User className="w-3.5 h-3.5" />
                    {opp.customerName}
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {opp.requestedDate}
                  </span>
                </div>

                <p className="text-xs text-slate-600 mt-2 line-clamp-2 leading-relaxed">
                  {opp.scopeDescription}
                </p>
              </div>

              {/* Economics Summary Strip */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                <div>
                  <div className="text-[10px] text-slate-400 font-semibold uppercase">Stated Budget</div>
                  <div className="font-mono font-bold text-slate-900 text-sm">{formatCurrency(opp.customerBudget, policy.currency)}</div>
                </div>

                <div>
                  <div className="text-[10px] text-slate-400 font-semibold uppercase">Estimated Cost</div>
                  <div className="font-mono font-bold text-slate-600 text-sm">{formatCurrency(opp.economics?.totalCost || 0, policy.currency)}</div>
                </div>

                <div className="text-right">
                  <div className="text-[10px] text-slate-400 font-semibold uppercase">Margin at Budget</div>
                  <div
                    className={`font-mono font-bold text-sm ${
                      (opp.economics?.marginPercent || 0) < policy.minimumMarginPercent
                        ? 'text-rose-600'
                        : 'text-emerald-600'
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
