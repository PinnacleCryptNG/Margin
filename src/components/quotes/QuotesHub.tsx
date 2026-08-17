import React, { useState } from 'react';
import { useMargin } from '../../context/MarginContext';
import {
  FileText,
  CheckCircle2,
  Send,
  ArrowRight,
  Briefcase,
  DollarSign,
  Clock,
  ShieldCheck,
  Check,
  Sparkles,
} from 'lucide-react';
import { formatCurrency } from '../../lib/economics';
import confetti from 'canvas-confetti';

export const QuotesHub: React.FC = () => {
  const { quotes, approveQuote, convertQuoteToJob, setActiveJobId, setActiveTab, policy, addToast } = useMargin();
  const [activeQuoteId, setActiveQuoteId] = useState<string>(quotes[0]?.id || '');

  const selectedQuote = quotes.find((q) => q.id === activeQuoteId) || quotes[0];

  const handleSimulateClientAccept = (quoteId: string) => {
    convertQuoteToJob(quoteId);
    confetti({ particleCount: 50 });
    addToast({
      type: 'success',
      title: 'Quote Accepted by Client',
      message: 'Deposit recorded and converted to Active Operational Job.',
    });
  };

  return (
    <div className="p-8 max-w-6xl mx-auto space-y-6">
      {/* Top Header */}
      <div className="border-b border-slate-200 pb-5">
        <h2 className="text-2xl font-black text-slate-900 tracking-tight">Quotes & Commercial Conversion</h2>
        <p className="text-xs text-slate-500 mt-1">
          Formal commercial proposals with locked payment milestones and protected target margins.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Quotes List */}
        <div className="lg:col-span-5 space-y-3">
          <div className="text-xs font-extrabold uppercase tracking-wider text-slate-700">Generated Proposals</div>

          {quotes.map((quote) => {
            const isSelected = selectedQuote?.id === quote.id;
            return (
              <div
                key={quote.id}
                onClick={() => setActiveQuoteId(quote.id)}
                className={`p-4 rounded-xl border transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                    : 'bg-white text-slate-900 border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="font-bold text-sm">{quote.title}</div>
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                      quote.status === 'accepted'
                        ? 'bg-emerald-500 text-slate-950'
                        : quote.status === 'sent'
                        ? 'bg-sky-500/20 text-sky-300 border border-sky-500/40'
                        : 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                    }`}
                  >
                    {quote.status}
                  </span>
                </div>

                <div className={`text-xs mt-1 ${isSelected ? 'text-slate-400' : 'text-slate-500'}`}>
                  Client: <strong className={isSelected ? 'text-white' : 'text-slate-800'}>{quote.customerName}</strong>
                </div>

                <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-700/50 text-xs">
                  <div className="font-mono font-bold text-sm">
                    {formatCurrency(quote.totalAmount, policy.currency)}
                  </div>
                  <div className="text-emerald-400 font-semibold font-mono">
                    {quote.marginAtQuotedPrice}% Margin
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Quote Preview & Execution Controls */}
        <div className="lg:col-span-7">
          {selectedQuote ? (
            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-6">
              {/* Proposal Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-4">
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase text-slate-400">Quote #{selectedQuote.id.slice(-6)}</span>
                  <h3 className="text-lg font-black text-slate-900 mt-0.5">{selectedQuote.title}</h3>
                  <div className="text-xs text-slate-500 mt-0.5">
                    Prepared for: <strong className="text-slate-800">{selectedQuote.customerName}</strong>
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-xs text-slate-400 uppercase font-semibold">Total Amount</div>
                  <div className="font-mono text-2xl font-black text-slate-900">
                    {formatCurrency(selectedQuote.totalAmount, policy.currency)}
                  </div>
                </div>
              </div>

              {/* Itemized Deliverables */}
              <div className="space-y-2">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-700">Scoped Deliverables</div>
                <div className="border border-slate-200 rounded-xl overflow-hidden divide-y divide-slate-100 text-xs">
                  {selectedQuote.items.map((item, idx) => (
                    <div key={idx} className="p-3 flex items-center justify-between bg-slate-50/50">
                      <div className="flex-1 pr-4">
                        <span className="font-semibold text-slate-800">{item.description}</span>
                        <div className="text-[11px] text-slate-400 mt-0.5">Qty: {item.quantity}</div>
                      </div>
                      <div className="font-mono font-bold text-slate-900">
                        {formatCurrency(item.total, policy.currency)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Commercial Terms Strip */}
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                <div>
                  <div className="text-slate-500">Required Deposit ({policy.minimumDepositPercent}%):</div>
                  <div className="font-mono font-bold text-slate-900 mt-0.5">
                    {formatCurrency(selectedQuote.depositRequired, policy.currency)}
                  </div>
                </div>

                <div>
                  <div className="text-slate-500">Payment Terms:</div>
                  <div className="font-bold text-slate-900 mt-0.5">{selectedQuote.paymentTermsDays} Days Net</div>
                </div>

                <div>
                  <div className="text-slate-500">Quote Validity:</div>
                  <div className="font-bold text-slate-900 mt-0.5">{selectedQuote.validUntilDate}</div>
                </div>
              </div>

              {/* Margin Protection Badge */}
              <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-between text-xs text-emerald-950">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span className="font-semibold">PRISM Margin Verified:</span>
                </div>
                <span className="font-mono font-black text-sm text-emerald-800">
                  {selectedQuote.marginAtQuotedPrice}% Margin Protected
                </span>
              </div>

              {/* Actions */}
              <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                {selectedQuote.status === 'pending_approval' && (
                  <button
                    onClick={() => approveQuote(selectedQuote.id)}
                    className="px-5 py-2.5 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white shadow-xs flex items-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>Approve & Transmit Quote to Client</span>
                  </button>
                )}

                {selectedQuote.status === 'sent' && (
                  <button
                    onClick={() => handleSimulateClientAccept(selectedQuote.id)}
                    className="px-5 py-2.5 rounded-xl text-xs font-bold bg-slate-900 hover:bg-slate-800 text-white shadow-xs flex items-center gap-2"
                  >
                    <Briefcase className="w-4 h-4 text-emerald-400" />
                    <span>Client Confirmed: Convert to Active Job</span>
                  </button>
                )}

                {selectedQuote.status === 'accepted' && (
                  <div className="flex items-center gap-2 text-xs font-bold text-emerald-700">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Active in Production. Sentinel monitoring active.</span>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="p-12 text-center text-slate-400 text-xs">No quote selected.</div>
          )}
        </div>
      </div>
    </div>
  );
};
