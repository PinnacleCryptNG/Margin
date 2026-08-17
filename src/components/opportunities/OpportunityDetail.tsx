import React, { useState } from 'react';
import { useMargin } from '../../context/MarginContext';
import {
  ArrowLeft,
  Target,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  Copy,
  Check,
  Brain,
  FileText,
  DollarSign,
  Calendar,
  User,
  ShieldCheck,
  RotateCcw,
  Zap,
  Scale,
} from 'lucide-react';
import { formatCurrency } from '../../lib/economics';
import { SubcontractorBenchmarkModal } from '../benchmarks/SubcontractorBenchmarkModal';

export const OpportunityDetail: React.FC = () => {
  const {
    opportunities,
    activeOpportunityId,
    setActiveTab,
    evaluateOpportunity,
    createQuoteFromOpportunity,
    policy,
    customers,
    isEvaluating,
    addToast,
  } = useMargin();

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [customQuotePrice, setCustomQuotePrice] = useState<number | ''>('');
  const [isBenchmarkOpen, setIsBenchmarkOpen] = useState(false);

  const opp = opportunities.find((o) => o.id === activeOpportunityId);

  if (!opp) {
    return (
      <div className="p-8 text-center">
        <p className="text-slate-500 text-sm">No opportunity selected.</p>
        <button
          onClick={() => setActiveTab('opportunities')}
          className="mt-4 px-4 py-2 rounded-lg text-xs font-semibold bg-slate-900 text-white"
        >
          Back to Opportunities
        </button>
      </div>
    );
  }

  const customer = customers.find((c) => c.id === opp.customerId);
  const decision = opp.decision;
  const isNegotiate = decision?.decision === 'NEGOTIATE';
  const isAccept = decision?.decision === 'ACCEPT';
  const isReject = decision?.decision === 'REJECT';

  const handleCopyEmail = () => {
    if (decision?.counterOfferStrategy?.suggestedEmailDraft) {
      navigator.clipboard.writeText(decision.counterOfferStrategy.suggestedEmailDraft);
      setCopiedEmail(true);
      addToast({
        type: 'info',
        title: 'Draft Copied',
        message: 'Counter-offer email draft copied to clipboard.',
      });
      setTimeout(() => setCopiedEmail(false), 3000);
    }
  };

  const handleGenerateQuote = () => {
    const price = typeof customQuotePrice === 'number' ? customQuotePrice : decision?.recommendedPrice || opp.customerBudget;
    const q = createQuoteFromOpportunity(opp.id, price);
    setActiveTab('quotes');
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-6xl mx-auto space-y-6 sm:space-y-8">
      {/* Back Button & Title Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4 transition-colors">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setActiveTab('opportunities')}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 transition-colors min-h-[40px] min-w-[40px] flex items-center justify-center shadow-xs"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">{opp.title}</h2>
              {opp.quoteId && (
                <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                  QUOTED
                </span>
              )}
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Customer: <strong className="text-slate-700 dark:text-slate-200">{opp.customerName}</strong> • Service:{' '}
              <strong className="text-slate-700 dark:text-slate-200">{opp.serviceName}</strong> • Date:{' '}
              <strong className="text-slate-700 dark:text-slate-200">{opp.requestedDate}</strong>
            </p>
          </div>
        </div>

        <button
          disabled={isEvaluating}
          onClick={() => evaluateOpportunity(opp.id)}
          className="px-4 py-2 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-800 flex items-center gap-2 transition-colors disabled:opacity-50 min-h-[40px] shadow-xs"
        >
          <RotateCcw className={`w-3.5 h-3.5 ${isEvaluating ? 'animate-spin' : ''}`} />
          <span>{isEvaluating ? 'Evaluating with Gemini...' : 'Re-Run PRISM Evaluation'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Deterministic Economics Breakdown */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-5 transition-colors">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <h3 className="text-xs uppercase font-extrabold tracking-wider text-slate-900 dark:text-white flex items-center gap-2">
                <DollarSign className="w-4 h-4 text-emerald-500" />
                Deterministic Job Economics
              </h3>
              <button
                onClick={() => setIsBenchmarkOpen(true)}
                className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
              >
                <Scale className="w-3 h-3" />
                <span>Benchmark Rates</span>
              </button>
            </div>

            {/* Cost Breakdown Table */}
            <div className="space-y-2 text-xs text-slate-600 dark:text-slate-400">
              <div className="flex justify-between py-1 border-b border-slate-50 dark:border-slate-800/60">
                <span>Direct Materials & Staging Assets:</span>
                <span className="font-mono font-semibold text-slate-900 dark:text-white">{formatCurrency(opp.economics.materials, policy.currency)}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-50 dark:border-slate-800/60">
                <span>Crew Labour & Carpenters:</span>
                <span className="font-mono font-semibold text-slate-900 dark:text-white">{formatCurrency(opp.economics.labour, policy.currency)}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-50 dark:border-slate-800/60">
                <span>Logistics & Freight Transport:</span>
                <span className="font-mono font-semibold text-slate-900 dark:text-white">{formatCurrency(opp.economics.transport, policy.currency)}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-50 dark:border-slate-800/60">
                <span>Wholesale Suppliers & Subcontractors:</span>
                <span className="font-mono font-semibold text-slate-900 dark:text-white">{formatCurrency(opp.economics.suppliers, policy.currency)}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-50 dark:border-slate-800/60">
                <span>Sundries & Operational Overheads:</span>
                <span className="font-mono font-semibold text-slate-900 dark:text-white">{formatCurrency(opp.economics.other, policy.currency)}</span>
              </div>

              <div className="pt-2 flex justify-between font-bold text-slate-900 dark:text-white text-sm">
                <span>Total Calculated Hard Cost:</span>
                <span className="font-mono">{formatCurrency(opp.economics.totalCost, policy.currency)}</span>
              </div>
            </div>

            {/* Profit & Margin Result at Stated Budget */}
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800 space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-600 dark:text-slate-400">Customer Stated Budget:</span>
                <span className="font-mono font-bold text-slate-900 dark:text-white">{formatCurrency(opp.customerBudget, policy.currency)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600 dark:text-slate-400">Calculated Profit at Budget:</span>
                <span className="font-mono font-bold text-slate-900 dark:text-white">{formatCurrency(opp.economics.profit, policy.currency)}</span>
              </div>
              <div className="flex justify-between items-center pt-2 border-t border-slate-200 dark:border-slate-800">
                <span className="font-bold text-slate-900 dark:text-white">Margin at Stated Budget:</span>
                <span
                  className={`font-mono font-extrabold text-sm ${
                    opp.economics.marginPercent < policy.minimumMarginPercent ? 'text-rose-600 dark:text-rose-400' : 'text-emerald-600 dark:text-emerald-400'
                  }`}
                >
                  {opp.economics.marginPercent}%
                </span>
              </div>
            </div>

            {/* Minimum Profitable Price Banner */}
            <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-xs text-emerald-950 dark:text-emerald-200 space-y-1">
              <div className="font-bold flex items-center justify-between">
                <span>Minimum Profitable Price (to hit {policy.minimumMarginPercent}%):</span>
                <span className="font-mono text-sm font-black text-emerald-700 dark:text-emerald-300">{formatCurrency(opp.economics.minimumProfitablePrice, policy.currency)}</span>
              </div>
              <p className="text-[11px] text-emerald-800 dark:text-emerald-400">
                Charging less than this price immediately violates your commercial target margin.
              </p>
            </div>
          </div>

          {/* Scope and Customer Context */}
          <div className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-3 text-xs transition-colors">
            <h4 className="font-bold text-slate-900 dark:text-white uppercase tracking-wider text-[11px]">Enquiry Scope Description</h4>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed bg-slate-50 dark:bg-slate-950 p-3 rounded-xl border border-slate-100 dark:border-slate-800">
              {opp.scopeDescription}
            </p>

            {customer && (
              <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-1">
                <div className="font-bold text-slate-900 dark:text-white">Customer Memory Profile:</div>
                <div className="text-slate-600 dark:text-slate-400">
                  Tier: <strong className="text-slate-800 dark:text-slate-200">{customer.tier}</strong> • Reliability: <strong className="text-slate-800 dark:text-slate-200">{customer.paymentReliability}</strong> • Lifetime Spend:{' '}
                  <strong className="text-slate-800 dark:text-slate-200">{formatCurrency(customer.totalSpend, policy.currency)}</strong>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Gemini PRISM AI Decision & Execution */}
        <div className="lg:col-span-7 space-y-6">
          {decision ? (
            <div className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-6 transition-colors">
              {/* Decision Badge & Confidence */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800 flex items-center justify-center">
                    <Brain className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">PRISM Agent Recommendation</div>
                    <div className="font-bold text-sm text-slate-900 dark:text-white">Commercial Intelligence Output</div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-500 dark:text-slate-400 font-mono">Confidence: {Math.round(decision.confidence * 100)}%</span>
                  <span
                    className={`px-3 py-1 rounded-xl text-xs font-black tracking-wide uppercase border ${
                      isAccept
                        ? 'bg-emerald-100 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800'
                        : isNegotiate
                        ? 'bg-amber-100 text-amber-950 dark:bg-amber-950 dark:text-amber-300 border-amber-300 dark:border-amber-800'
                        : 'bg-rose-100 text-rose-950 dark:bg-rose-950 dark:text-rose-300 border-rose-300 dark:border-rose-800'
                    }`}
                  >
                    {decision.decision}
                  </span>
                </div>
              </div>

              {/* Headline & Summary */}
              <div className="space-y-2">
                <h4 className="font-extrabold text-base text-slate-900 dark:text-white leading-snug">{decision.headline}</h4>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed bg-slate-50 dark:bg-slate-950 p-4 rounded-xl border border-slate-100 dark:border-slate-800">
                  {decision.summary}
                </p>
              </div>

              {/* Reasoning Bullets */}
              <div className="space-y-2">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">Commercial Rationale:</div>
                <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-400">
                  {decision.reasoning.map((r, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-emerald-500 font-bold">•</span>
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Risks Identified */}
              {decision.risks && decision.risks.length > 0 && (
                <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">Identified Risk Sentinel:</div>
                  <div className="space-y-1.5">
                    {decision.risks.map((risk, i) => (
                      <div
                        key={i}
                        className="p-3 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200/80 dark:border-amber-900 text-xs text-amber-950 dark:text-amber-300 flex items-start gap-2"
                      >
                        <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                        <div>
                          <span className="font-bold">[{risk.category} - {risk.severity} SEVERITY]: </span>
                          <span>{risk.description}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Recommended Action & Counter-Offer Box */}
              <div className="p-5 rounded-2xl bg-slate-950 text-white space-y-4 border border-slate-800">
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase tracking-wider font-bold text-slate-300">Recommended Pricing Strategy</span>
                  <span className="font-mono text-lg font-black text-emerald-400">
                    {formatCurrency(decision.recommendedPrice, policy.currency)}
                  </span>
                </div>

                <div className="text-xs text-slate-300 leading-relaxed">
                  <strong>Action:</strong> {decision.recommendedAction}
                </div>

                {decision.counterOfferStrategy && (
                  <div className="space-y-3 pt-3 border-t border-slate-800">
                    <div className="text-xs font-semibold text-slate-300">Counter-Offer Tactics:</div>
                    <ul className="text-xs text-slate-400 space-y-1">
                      {decision.counterOfferStrategy.tactics.map((t, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="text-emerald-400">✓</span>
                          <span>{t}</span>
                        </li>
                      ))}
                    </ul>

                    {decision.counterOfferStrategy.suggestedEmailDraft && (
                      <div className="space-y-1.5 pt-2">
                        <div className="flex items-center justify-between text-xs text-slate-300">
                          <span className="font-semibold">Prepared Client Negotiation Email:</span>
                          <button
                            onClick={handleCopyEmail}
                            className="text-emerald-400 hover:text-emerald-300 text-[11px] font-bold flex items-center gap-1 min-h-[30px]"
                          >
                            {copiedEmail ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                            <span>{copiedEmail ? 'Copied' : 'Copy Draft'}</span>
                          </button>
                        </div>
                        <pre className="p-3 rounded-xl bg-slate-900 text-slate-300 text-xs font-sans whitespace-pre-wrap border border-slate-800 leading-relaxed">
                          {decision.counterOfferStrategy.suggestedEmailDraft}
                        </pre>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Execution Actions */}
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <label className="text-xs text-slate-600 dark:text-slate-400 font-medium shrink-0">Quote Price:</label>
                  <input
                    type="number"
                    placeholder={`Default: ${decision.recommendedPrice}`}
                    value={customQuotePrice}
                    onChange={(e) => setCustomQuotePrice(e.target.value ? Number(e.target.value) : '')}
                    className="w-36 px-3 py-2 bg-white dark:bg-slate-900 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-mono font-bold text-slate-900 dark:text-white focus:outline-emerald-500 min-h-[38px]"
                  />
                </div>

                <button
                  onClick={handleGenerateQuote}
                  className="px-5 py-2.5 rounded-xl text-xs font-bold bg-emerald-500 text-slate-950 hover:bg-emerald-400 shadow-sm flex items-center justify-center gap-2 transition-transform active:scale-95 min-h-[42px]"
                >
                  <FileText className="w-4 h-4" />
                  <span>Generate Formal Quote ({formatCurrency(customQuotePrice || decision.recommendedPrice, policy.currency)})</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="p-12 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center space-y-4">
              <Brain className="w-10 h-10 text-slate-400 mx-auto animate-pulse" />
              <div className="font-bold text-slate-900 dark:text-white text-sm">Evaluating with Gemini PRISM...</div>
              <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
                Running deterministic economics through the commercial decision system.
              </p>
            </div>
          )}
        </div>
      </div>

      <SubcontractorBenchmarkModal
        isOpen={isBenchmarkOpen}
        onClose={() => setIsBenchmarkOpen(false)}
        initialRole="Lead AV Rigging Technician"
        initialRate={opp.economics.labour || 650}
      />
    </div>
  );
};
