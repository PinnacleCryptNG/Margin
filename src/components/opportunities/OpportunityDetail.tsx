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
} from 'lucide-react';
import { formatCurrency } from '../../lib/economics';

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
    <div className="p-8 max-w-6xl mx-auto space-y-6">
      {/* Back Button & Title Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setActiveTab('opportunities')}
            className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-black text-slate-900 tracking-tight">{opp.title}</h2>
              {opp.quoteId && (
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">
                  QUOTED
                </span>
              )}
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Customer: <strong className="text-slate-700">{opp.customerName}</strong> • Service:{' '}
              <strong className="text-slate-700">{opp.serviceName}</strong> • Date:{' '}
              <strong className="text-slate-700">{opp.requestedDate}</strong>
            </p>
          </div>
        </div>

        <button
          disabled={isEvaluating}
          onClick={() => evaluateOpportunity(opp.id)}
          className="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-800 flex items-center gap-1.5 transition-colors disabled:opacity-50"
        >
          <RotateCcw className={`w-3.5 h-3.5 ${isEvaluating ? 'animate-spin' : ''}`} />
          <span>{isEvaluating ? 'Evaluating with Gemini...' : 'Re-Run PRISM Evaluation'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Deterministic Economics Breakdown */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-xs uppercase font-extrabold tracking-wider text-slate-900 flex items-center gap-2">
                <DollarSign className="w-4 h-4 text-slate-500" />
                Deterministic Job Economics
              </h3>
              <span className="text-[10px] font-mono text-slate-400">Fixed Math</span>
            </div>

            {/* Cost Breakdown Table */}
            <div className="space-y-2 text-xs text-slate-600">
              <div className="flex justify-between py-1 border-b border-slate-50">
                <span>Direct Materials & Staging Assets:</span>
                <span className="font-mono font-semibold text-slate-900">{formatCurrency(opp.economics.materials, policy.currency)}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-50">
                <span>Crew Labour & Carpenters:</span>
                <span className="font-mono font-semibold text-slate-900">{formatCurrency(opp.economics.labour, policy.currency)}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-50">
                <span>Logistics & Freight Transport:</span>
                <span className="font-mono font-semibold text-slate-900">{formatCurrency(opp.economics.transport, policy.currency)}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-50">
                <span>Wholesale Suppliers & Specialty Subcontractors:</span>
                <span className="font-mono font-semibold text-slate-900">{formatCurrency(opp.economics.suppliers, policy.currency)}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-50">
                <span>Sundries & Operational Overheads:</span>
                <span className="font-mono font-semibold text-slate-900">{formatCurrency(opp.economics.other, policy.currency)}</span>
              </div>

              <div className="pt-2 flex justify-between font-bold text-slate-900 text-sm">
                <span>Total Calculated Hard Cost:</span>
                <span className="font-mono">{formatCurrency(opp.economics.totalCost, policy.currency)}</span>
              </div>
            </div>

            {/* Profit & Margin Result at Stated Budget */}
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-600">Customer Stated Budget:</span>
                <span className="font-mono font-bold text-slate-900">{formatCurrency(opp.customerBudget, policy.currency)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Calculated Profit at Budget:</span>
                <span className="font-mono font-bold text-slate-900">{formatCurrency(opp.economics.profit, policy.currency)}</span>
              </div>
              <div className="flex justify-between items-center pt-2 border-t border-slate-200">
                <span className="font-bold text-slate-900">Margin at Stated Budget:</span>
                <span
                  className={`font-mono font-extrabold text-sm ${
                    opp.economics.marginPercent < policy.minimumMarginPercent ? 'text-rose-600' : 'text-emerald-600'
                  }`}
                >
                  {opp.economics.marginPercent}%
                </span>
              </div>
            </div>

            {/* Minimum Profitable Price Banner */}
            <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-950 space-y-1">
              <div className="font-bold flex items-center justify-between">
                <span>Minimum Profitable Price (to hit {policy.minimumMarginPercent}%):</span>
                <span className="font-mono text-sm font-black">{formatCurrency(opp.economics.minimumProfitablePrice, policy.currency)}</span>
              </div>
              <p className="text-[11px] text-emerald-800">
                Charging less than this price immediately violates your commercial target margin.
              </p>
            </div>
          </div>

          {/* Scope and Customer Context */}
          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-3 text-xs">
            <h4 className="font-bold text-slate-900 uppercase tracking-wider text-[11px]">Enquiry Scope Description</h4>
            <p className="text-slate-600 leading-relaxed bg-slate-50 p-3 rounded-xl border border-slate-100">
              {opp.scopeDescription}
            </p>

            {customer && (
              <div className="pt-2 border-t border-slate-100 space-y-1">
                <div className="font-bold text-slate-900">Customer Memory Profile:</div>
                <div className="text-slate-600">
                  Tier: <strong>{customer.tier}</strong> • Reliability: <strong>{customer.paymentReliability}</strong> • Lifetime Spend:{' '}
                  <strong>{formatCurrency(customer.totalSpend, policy.currency)}</strong>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Gemini PRISM AI Decision & Execution */}
        <div className="lg:col-span-7 space-y-6">
          {decision ? (
            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-6">
              {/* Decision Badge & Confidence */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-purple-100 text-purple-700 flex items-center justify-center">
                    <Brain className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">PRISM Agent Recommendation</div>
                    <div className="font-bold text-sm text-slate-900">Commercial Intelligence Output</div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-500 font-mono">Confidence: {Math.round(decision.confidence * 100)}%</span>
                  <span
                    className={`px-3 py-1 rounded-lg text-xs font-black tracking-wide uppercase ${
                      isAccept
                        ? 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                        : isNegotiate
                        ? 'bg-amber-100 text-amber-950 border border-amber-300'
                        : 'bg-rose-100 text-rose-950 border border-rose-300'
                    }`}
                  >
                    {decision.decision}
                  </span>
                </div>
              </div>

              {/* Headline & Summary */}
              <div className="space-y-2">
                <h4 className="font-extrabold text-base text-slate-900 leading-snug">{decision.headline}</h4>
                <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-100">
                  {decision.summary}
                </p>
              </div>

              {/* Reasoning Bullets */}
              <div className="space-y-2">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-700">Commercial Rationale:</div>
                <ul className="space-y-1.5 text-xs text-slate-600">
                  {decision.reasoning.map((r, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-emerald-600 font-bold">•</span>
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Risks Identified */}
              {decision.risks && decision.risks.length > 0 && (
                <div className="space-y-2 pt-2 border-t border-slate-100">
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-700">Identified Risk Sentinel:</div>
                  <div className="space-y-1.5">
                    {decision.risks.map((risk, i) => (
                      <div
                        key={i}
                        className="p-3 rounded-xl bg-amber-50/70 border border-amber-200/80 text-xs text-amber-950 flex items-start gap-2"
                      >
                        <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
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
              <div className="p-5 rounded-xl bg-slate-900 text-white space-y-4">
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
                            className="text-emerald-400 hover:text-emerald-300 text-[11px] font-bold flex items-center gap-1"
                          >
                            {copiedEmail ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                            <span>{copiedEmail ? 'Copied' : 'Copy Draft'}</span>
                          </button>
                        </div>
                        <pre className="p-3 rounded-lg bg-slate-950 text-slate-300 text-xs font-sans whitespace-pre-wrap border border-slate-800 leading-relaxed">
                          {decision.counterOfferStrategy.suggestedEmailDraft}
                        </pre>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Execution Actions */}
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <label className="text-xs text-slate-600 font-medium shrink-0">Quote Price:</label>
                  <input
                    type="number"
                    placeholder={`Default: $${decision.recommendedPrice}`}
                    value={customQuotePrice}
                    onChange={(e) => setCustomQuotePrice(e.target.value ? Number(e.target.value) : '')}
                    className="w-36 px-2.5 py-1.5 bg-white rounded-lg border border-slate-300 text-xs font-mono font-bold text-slate-900 focus:outline-emerald-500"
                  />
                </div>

                <button
                  onClick={handleGenerateQuote}
                  className="px-5 py-2.5 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white shadow-xs flex items-center justify-center gap-2 transition-transform active:scale-95"
                >
                  <FileText className="w-4 h-4" />
                  <span>Generate Formal Quote ({formatCurrency(customQuotePrice || decision.recommendedPrice, policy.currency)})</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="p-12 rounded-2xl bg-white border border-slate-200 text-center space-y-4">
              <Brain className="w-10 h-10 text-slate-400 mx-auto animate-pulse" />
              <div className="font-bold text-slate-900 text-sm">Evaluating with Gemini PRISM...</div>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                Running deterministic economics through the commercial decision system.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
