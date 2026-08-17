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
    <div className="p-4 sm:p-6 lg:p-8 max-w-6xl mx-auto space-y-6 sm:space-y-8">
      {/* Top Header */}
      <div className="border-b border-slate-200 dark:border-slate-800 pb-5 transition-colors">
        <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">Quotes & Commercial Conversion</h2>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
          Formal commercial proposals with locked payment milestones and protected target margins.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Quotes List */}
        <div className="lg:col-span-5 space-y-3">
          <div className="text-xs font-extrabold uppercase tracking-wider text-slate-700 dark:text-slate-300">Generated Proposals</div>

          {quotes.map((quote) => {
            const isSelected = selectedQuote?.id === quote.id;
            return (
              <div
                key={quote.id}
                onClick={() => setActiveQuoteId(quote.id)}
                className={`p-4 sm:p-5 rounded-2xl border transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-slate-950 text-white border-slate-800 shadow-md ring-1 ring-emerald-500/50'
                    : 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 shadow-xs'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="font-bold text-sm">{quote.title}</div>
                  <span
                    className={`px-2.5 py-0.5 rounded-md text-[10px] font-bold uppercase border ${
                      quote.status === 'accepted'
                        ? 'bg-emerald-500 text-slate-950 border-emerald-400'
                        : quote.status === 'sent'
                        ? 'bg-sky-500/20 text-sky-400 dark:text-sky-300 border-sky-500/40'
                        : 'bg-amber-500/20 text-amber-600 dark:text-amber-300 border-amber-500/40'
                    }`}
                  >
                    {quote.status}
                  </span>
                </div>

                <div className={`text-xs mt-1 ${isSelected ? 'text-slate-400' : 'text-slate-500 dark:text-slate-400'}`}>
                  Client: <strong className={isSelected ? 'text-white' : 'text-slate-800 dark:text-slate-200'}>{quote.customerName}</strong>
                </div>

                <div className={`flex items-center justify-between mt-3 pt-3 border-t text-xs ${isSelected ? 'border-slate-800' : 'border-slate-100 dark:border-slate-800'}`}>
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
            <div className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-6 transition-colors">
              {/* Proposal Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-4">
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase text-slate-400">Quote #{selectedQuote.id.slice(-6)}</span>
                  <h3 className="text-lg font-black text-slate-900 dark:text-white mt-0.5">{selectedQuote.title}</h3>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Prepared for: <strong className="text-slate-800 dark:text-slate-200">{selectedQuote.customerName}</strong>
                  </div>
                </div>

                <div className="text-left sm:text-right">
                  <div className="text-xs text-slate-400 uppercase font-semibold">Total Amount</div>
                  <div className="font-mono text-2xl font-black text-slate-900 dark:text-white">
                    {formatCurrency(selectedQuote.totalAmount, policy.currency)}
                  </div>
                </div>
              </div>

              {/* Itemized Deliverables */}
              <div className="space-y-2">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">Scoped Deliverables</div>
                <div className="border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden divide-y divide-slate-100 dark:divide-slate-800 text-xs">
                  {selectedQuote.items.map((item, idx) => (
                    <div key={idx} className="p-3.5 flex items-center justify-between bg-slate-50/50 dark:bg-slate-950/40">
                      <div className="flex-1 pr-4">
                        <span className="font-semibold text-slate-800 dark:text-slate-200">{item.description}</span>
                        <div className="text-[11px] text-slate-400 mt-0.5">Qty: {item.quantity}</div>
                      </div>
                      <div className="font-mono font-bold text-slate-900 dark:text-white">
                        {formatCurrency(item.total, policy.currency)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Commercial Terms Strip */}
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800 grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                <div>
                  <div className="text-slate-500 dark:text-slate-400">Required Deposit ({policy.minimumDepositPercent}%):</div>
                  <div className="font-mono font-bold text-slate-900 dark:text-white mt-0.5">
                    {formatCurrency(selectedQuote.depositRequired, policy.currency)}
                  </div>
                </div>

                <div>
                  <div className="text-slate-500 dark:text-slate-400">Payment Terms:</div>
                  <div className="font-bold text-slate-900 dark:text-white mt-0.5">{selectedQuote.paymentTermsDays} Days Net</div>
                </div>

                <div>
                  <div className="text-slate-500 dark:text-slate-400">Quote Validity:</div>
                  <div className="font-bold text-slate-900 dark:text-white mt-0.5">{selectedQuote.validUntilDate}</div>
                </div>
              </div>

              {/* Margin Protection Badge */}
              <div className="p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 flex items-center justify-between text-xs text-emerald-950 dark:text-emerald-300">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  <span className="font-semibold">PRISM Margin Verified:</span>
                </div>
                <span className="font-mono font-black text-sm text-emerald-800 dark:text-emerald-300">
                  {selectedQuote.marginAtQuotedPrice}% Margin Protected
                </span>
              </div>

              {/* Actions */}
              <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
                {selectedQuote.status === 'pending_approval' && (
                  <button
                    onClick={() => approveQuote(selectedQuote.id)}
                    className="px-5 py-2.5 rounded-xl text-xs font-bold bg-emerald-500 text-slate-950 hover:bg-emerald-400 shadow-xs flex items-center gap-2 transition-transform active:scale-95 min-h-[40px]"
                  >
                    <Send className="w-4 h-4" />
                    <span>Approve & Transmit Quote to Client</span>
                  </button>
                )}

                {selectedQuote.status === 'sent' && (
                  <button
                    onClick={() => handleSimulateClientAccept(selectedQuote.id)}
                    className="px-5 py-2.5 rounded-xl text-xs font-bold bg-slate-900 dark:bg-white text-white dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-slate-100 shadow-xs flex items-center gap-2 transition-transform active:scale-95 min-h-[40px]"
                  >
                    <Briefcase className="w-4 h-4 text-emerald-400 dark:text-emerald-600" />
                    <span>Client Confirmed: Convert to Active Job</span>
                  </button>
                )}

                {selectedQuote.status === 'accepted' && (
                  <div className="flex items-center gap-2 text-xs font-bold text-emerald-600 dark:text-emerald-400">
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
