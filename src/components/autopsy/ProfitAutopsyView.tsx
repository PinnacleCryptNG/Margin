import React, { useState } from 'react';
import { useMargin } from '../../context/MarginContext';
import {
  RotateCcw,
  TrendingDown,
  Sparkles,
  AlertTriangle,
  CheckCircle2,
  Brain,
  Layers,
  ArrowRight,
  ShieldCheck,
  ChevronRight,
} from 'lucide-react';
import { formatCurrency } from '../../lib/economics';

export const ProfitAutopsyView: React.FC = () => {
  const { autopsies, jobs, runAutopsyForJob, policy } = useMargin();
  const [activeAutopsyId, setActiveAutopsyId] = useState<string>(autopsies[0]?.id || '');
  const [selectedJobToAutopsy, setSelectedJobToAutopsy] = useState<string>(jobs[0]?.id || '');
  const [isLoading, setIsLoading] = useState(false);

  const selectedAutopsy = autopsies.find((a) => a.id === activeAutopsyId) || autopsies[0];

  const handleCreateAutopsy = async () => {
    setIsLoading(true);
    try {
      const res = await runAutopsyForJob(selectedJobToAutopsy);
      if (res) setActiveAutopsyId(res.id);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="p-8 max-w-6xl mx-auto space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <div className="text-xs font-bold uppercase tracking-wider text-emerald-600 flex items-center gap-1.5 mb-1">
            <RotateCcw className="w-3.5 h-3.5" />
            19. Post-Mortem Profit Autopsies & Business Memory
          </div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">
            Learn Why Margin Leaked & Permanently Fix Pricing Baselines
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Deterministic variance calculations cross-examined by the Gemini LEARNER agent to improve future quote accuracy.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <select
            value={selectedJobToAutopsy}
            onChange={(e) => setSelectedJobToAutopsy(e.target.value)}
            className="px-3 py-1.5 bg-white border border-slate-300 rounded-lg text-xs font-medium text-slate-800"
          >
            {jobs.map((j) => (
              <option key={j.id} value={j.id}>
                {j.title} ({formatCurrency(j.revenue, policy.currency)})
              </option>
            ))}
          </select>
          <button
            onClick={handleCreateAutopsy}
            disabled={isLoading}
            className="px-3.5 py-1.5 rounded-lg text-xs font-bold bg-slate-900 text-white hover:bg-slate-800 shadow-xs flex items-center gap-1.5 disabled:opacity-50"
          >
            <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
            <span>{isLoading ? 'Running Autopsy...' : 'Run Autopsy'}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Autopsies List */}
        <div className="lg:col-span-4 space-y-3">
          <div className="text-xs font-extrabold uppercase tracking-wider text-slate-700">Autopsy Vault</div>
          {autopsies.map((a) => (
            <div
              key={a.id}
              onClick={() => setActiveAutopsyId(a.id)}
              className={`p-4 rounded-xl border text-xs cursor-pointer transition-all ${
                selectedAutopsy?.id === a.id
                  ? 'bg-slate-900 text-white border-slate-900 font-semibold shadow-xs'
                  : 'bg-white text-slate-800 border-slate-200 hover:border-slate-300'
              }`}
            >
              <div className="font-bold text-sm truncate">{a.jobTitle}</div>
              <div className="flex items-center justify-between mt-2 pt-2 border-t border-slate-700/50 text-[11px]">
                <span>Variance:</span>
                <span className={`font-mono font-bold ${a.varianceAmount < 0 ? 'text-rose-400' : 'text-emerald-400'}`}>
                  {formatCurrency(a.varianceAmount, policy.currency)}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Right Autopsy Breakdown */}
        <div className="lg:col-span-8">
          {selectedAutopsy ? (
            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-6">
              {/* Header */}
              <div className="flex items-start justify-between border-b border-slate-100 pb-4">
                <div>
                  <span className="text-[10px] font-mono font-bold text-slate-400">AUTOPSY #{selectedAutopsy.id.slice(-6)}</span>
                  <h3 className="text-lg font-black text-slate-900 mt-0.5">{selectedAutopsy.jobTitle}</h3>
                </div>
                <span className="px-2.5 py-1 rounded-lg text-xs font-bold bg-slate-100 text-slate-800 border border-slate-200">
                  {selectedAutopsy.dateCompleted}
                </span>
              </div>

              {/* Variance Trio Card */}
              <div className="grid grid-cols-3 gap-4 text-center">
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="text-[10px] font-bold uppercase text-slate-500">Predicted Profit</div>
                  <div className="font-mono text-xl font-black text-slate-900 mt-1">
                    {formatCurrency(selectedAutopsy.predictedProfit, policy.currency)}
                  </div>
                  <div className="text-[10px] text-slate-400 mt-0.5">{selectedAutopsy.predictedMarginPercent}% Margin</div>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="text-[10px] font-bold uppercase text-slate-500">Actual Realized Profit</div>
                  <div className="font-mono text-xl font-black text-slate-900 mt-1">
                    {formatCurrency(selectedAutopsy.actualProfit, policy.currency)}
                  </div>
                  <div className="text-[10px] text-slate-400 mt-0.5">{selectedAutopsy.actualMarginPercent}% Margin</div>
                </div>

                <div
                  className={`p-4 rounded-xl border ${
                    selectedAutopsy.varianceAmount < 0
                      ? 'bg-rose-50 border-rose-200 text-rose-950'
                      : 'bg-emerald-50 border-emerald-200 text-emerald-950'
                  }`}
                >
                  <div className="text-[10px] font-bold uppercase opacity-80">Net Profit Variance</div>
                  <div className="font-mono text-xl font-black mt-1">
                    {formatCurrency(selectedAutopsy.varianceAmount, policy.currency)}
                  </div>
                  <div className="text-[10px] opacity-80 mt-0.5">
                    {selectedAutopsy.variancePercent > 0 ? '+' : ''}
                    {selectedAutopsy.variancePercent}% Delta
                  </div>
                </div>
              </div>

              {/* Root Cause Attribution Breakdown */}
              <div className="space-y-3">
                <div className="text-xs font-extrabold uppercase tracking-wider text-slate-900">
                  Root Cause Cost Breakdown (Why Margin Deviated)
                </div>
                <div className="space-y-2">
                  {selectedAutopsy.rootCauses.map((rc, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-start justify-between gap-3 text-xs"
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-slate-900 capitalize">[{rc.category}]</span>
                          <span className="text-slate-700 font-semibold">{rc.factor}</span>
                        </div>
                        <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">{rc.description}</p>
                      </div>
                      <div className="font-mono font-bold text-rose-600 shrink-0 text-sm">
                        +${rc.amount} cost
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Gemini LEARNER Insights & Rules */}
              <div className="p-5 rounded-xl bg-slate-900 text-white space-y-4">
                <div className="flex items-center gap-2">
                  <Brain className="w-4 h-4 text-emerald-400" />
                  <span className="text-xs uppercase font-extrabold tracking-wider text-slate-200">
                    LEARNER Agent Permanent Safeguards
                  </span>
                </div>

                <div className="space-y-2">
                  <div className="text-xs font-semibold text-slate-300">Lessons Learned:</div>
                  <ul className="text-xs text-slate-400 space-y-1">
                    {selectedAutopsy.lessonsLearned.map((lesson, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-emerald-400 font-bold">•</span>
                        <span>{lesson}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-3 border-t border-slate-800 space-y-2">
                  <div className="text-xs font-semibold text-emerald-400">
                    Automatically Injected Business Guardrails:
                  </div>
                  <div className="space-y-1.5">
                    {selectedAutopsy.policyUpdatesSuggested.map((rule, i) => (
                      <div key={i} className="p-2.5 rounded-lg bg-slate-800/80 border border-slate-700 text-xs text-slate-200 flex items-start gap-2">
                        <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{rule}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="p-12 text-center text-slate-400 text-xs">No autopsy selected.</div>
          )}
        </div>
      </div>
    </div>
  );
};
