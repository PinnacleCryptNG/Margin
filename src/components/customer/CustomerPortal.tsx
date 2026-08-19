import React, { useState } from 'react';
import { useMargin } from '../../context/MarginContext';
import {
  FileText,
  CheckCircle2,
  Clock,
  DollarSign,
  Send,
  Sparkles,
  Layers,
  ArrowRight,
  ShieldCheck,
  Plus,
  PenTool,
  Calendar,
  LogOut,
  User,
  Sun,
  Moon,
} from 'lucide-react';
import { formatCurrency } from '../../lib/economics';
import { BrandLogo } from '../common/BrandLogo';
import confetti from 'canvas-confetti';

export const CustomerPortal: React.FC = () => {
  const {
    currentUser,
    logout,
    quotes,
    jobs,
    opportunities,
    approveQuote,
    addScopeChangeToJob,
    policy,
    getGreeting,
    currentTimeString,
    theme,
    toggleTheme,
    addToast,
  } = useMargin();

  const [activeTab, setActiveTab] = useState<'quotes' | 'jobs' | 'new_request'>('quotes');
  const [signatureName, setSignatureName] = useState(currentUser?.name || '');
  const [selectedQuoteId, setSelectedQuoteId] = useState<string | null>(null);

  // Scope request state
  const [selectedJobId, setSelectedJobId] = useState<string>(jobs[0]?.id || '');
  const [scopeTitle, setScopeTitle] = useState('');
  const [scopeDescription, setScopeDescription] = useState('');
  const [estimatedCostInput, setEstimatedCostInput] = useState(250);

  // Filter items for current customer
  const customerQuotes = quotes.filter(
    (q) => !currentUser?.customerId || q.customerId === currentUser.customerId || q.customerName.includes(currentUser?.name?.split(' ')[0] || '')
  );

  const customerJobs = jobs.filter(
    (j) => !currentUser?.customerId || j.customerId === currentUser.customerId || j.customerName.includes(currentUser?.name?.split(' ')[0] || '')
  );

  const handleSignQuote = (quoteId: string) => {
    if (!signatureName.trim()) {
      addToast({
        type: 'warning',
        title: 'Signature Required',
        message: 'Please type your full name as an authorized electronic signature.',
      });
      return;
    }
    approveQuote(quoteId);
    setSelectedQuoteId(null);
    confetti({ particleCount: 70, spread: 80 });
  };

  const handleSendScopeRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedJobId || !scopeTitle.trim()) return;

    addScopeChangeToJob(selectedJobId, {
      title: scopeTitle,
      description: scopeDescription,
      additionalCost: {
        materials: Math.round(estimatedCostInput * 0.5),
        labour: Math.round(estimatedCostInput * 0.3),
        transport: 0,
        suppliers: Math.round(estimatedCostInput * 0.2),
        other: 0,
      },
      requestedBy: currentUser?.name || 'Client',
    });

    setScopeTitle('');
    setScopeDescription('');
    addToast({
      type: 'success',
      title: 'Scope Addition Requested',
      message: 'Your request has been submitted to the production lead for formal quotation.',
    });
  };

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col selection:bg-emerald-500 selection:text-slate-950 transition-colors">
      {/* Customer Header */}
      <header className="h-16 sm:h-18 px-3 sm:px-8 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between sticky top-0 z-20 shadow-xs">
        <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
          <BrandLogo size="sm" showSubtitle={false} />
          <div className="min-w-0">
            <div className="font-bold text-slate-900 dark:text-white text-sm sm:text-base tracking-tight flex items-center gap-2 truncate">
              <span className="truncate">{policy.name}</span>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hidden sm:inline">
                Client Portal
              </span>
            </div>
            <div className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 truncate">
              {getGreeting()}, <strong className="text-slate-900 dark:text-white">{currentUser?.name}</strong>
              <span className="ml-2 font-mono text-[11px] text-slate-400 dark:text-slate-500 hidden sm:inline">• {currentTimeString}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white min-h-[38px] min-w-[38px] flex items-center justify-center"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-sky-500" />}
          </button>

          <button
            onClick={logout}
            className="px-2.5 sm:px-3.5 py-1.5 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 flex items-center gap-1.5 min-h-[38px]"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Sign Out</span>
          </button>
        </div>
      </header>

      {/* Main Client Content */}
      <main className="flex-1 max-w-5xl w-full mx-auto p-6 sm:p-10 space-y-6">
        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
          <button
            onClick={() => setActiveTab('quotes')}
            className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all ${
              activeTab === 'quotes'
                ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-950 shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Proposals & Quotes ({customerQuotes.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('jobs')}
            className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all ${
              activeTab === 'jobs'
                ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-950 shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Active Production ({customerJobs.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('new_request')}
            className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all ${
              activeTab === 'new_request'
                ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-950 shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800'
            }`}
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Request Scope Addition</span>
          </button>
        </div>

        {/* Tab 1: Proposals & Quotes */}
        {activeTab === 'quotes' && (
          <div className="space-y-4">
            {customerQuotes.length === 0 ? (
              <div className="p-8 text-center bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
                <FileText className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                <h3 className="font-bold text-sm text-slate-900 dark:text-white">No active proposals pending</h3>
                <p className="text-xs text-slate-500 mt-1">
                  When the production team drafts a quote, it will appear here for review and digital signature.
                </p>
              </div>
            ) : (
              customerQuotes.map((q) => (
                <div
                  key={q.id}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-xs space-y-4"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
                    <div>
                      <span className="text-[10px] font-mono uppercase font-bold text-slate-400 dark:text-slate-500">
                        Proposal #{q.id}
                      </span>
                      <h3 className="font-bold text-base text-slate-900 dark:text-white">{q.title}</h3>
                    </div>
                    <div className="flex items-center gap-2">
                      <span
                        className={`px-2.5 py-1 rounded-lg text-xs font-bold uppercase ${
                          q.status === 'accepted'
                            ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                            : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                        }`}
                      >
                        {q.status === 'accepted' ? 'Signed & Confirmed' : 'Ready for Signature'}
                      </span>
                    </div>
                  </div>

                  {/* Itemized Table */}
                  <div className="rounded-xl border border-slate-100 dark:border-slate-800 overflow-hidden text-xs">
                    <table className="w-full text-left">
                      <thead className="bg-slate-50 dark:bg-slate-950 text-slate-500 dark:text-slate-400 font-bold uppercase text-[10px]">
                        <tr>
                          <th className="p-3">Scope Deliverable</th>
                          <th className="p-3 text-center">Qty</th>
                          <th className="p-3 text-right">Price</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                        {q.items.map((it, idx) => (
                          <tr key={idx} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30">
                            <td className="p-3 font-medium text-slate-900 dark:text-white">{it.description}</td>
                            <td className="p-3 text-center font-mono text-slate-600 dark:text-slate-400">{it.quantity}</td>
                            <td className="p-3 text-right font-mono font-bold text-slate-900 dark:text-white">
                              {formatCurrency(it.total, policy.currency)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Summary & Sign Block */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs">
                    <div>
                      <div className="text-slate-500 dark:text-slate-400 text-[11px]">
                        Required Deposit: <strong>{formatCurrency(q.depositRequired, policy.currency)}</strong> (
                        {policy.minimumDepositPercent}%) • Terms: {q.paymentTermsDays} Days Net
                      </div>
                      <div className="font-mono text-xl font-black text-slate-900 dark:text-white mt-1">
                        Total: {formatCurrency(q.totalAmount, policy.currency)}
                      </div>
                    </div>

                    {q.status !== 'accepted' ? (
                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          placeholder="Your Full Name"
                          value={signatureName}
                          onChange={(e) => setSignatureName(e.target.value)}
                          className="px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-xs text-slate-900 dark:text-white"
                        />
                        <button
                          onClick={() => handleSignQuote(q.id)}
                          className="px-4 py-2 rounded-xl font-bold text-xs bg-emerald-600 hover:bg-emerald-500 text-white shadow-xs flex items-center gap-1.5"
                        >
                          <PenTool className="w-3.5 h-3.5" />
                          <span>Approve & Sign</span>
                        </button>
                      </div>
                    ) : (
                      <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Accepted electronically</span>
                      </div>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* Tab 2: Active Jobs */}
        {activeTab === 'jobs' && (
          <div className="space-y-4">
            {customerJobs.map((j) => (
              <div
                key={j.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-xs space-y-4"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-mono uppercase font-bold text-slate-400 dark:text-slate-500">
                      Project #{j.id}
                    </span>
                    <h3 className="font-bold text-base text-slate-900 dark:text-white">{j.title}</h3>
                  </div>
                  <span className="px-2.5 py-1 rounded-lg text-xs font-bold uppercase bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300">
                    {j.status.replace('_', ' ')}
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                    <span className="text-[10px] uppercase font-bold text-slate-400">Target Date</span>
                    <div className="font-mono font-bold text-slate-900 dark:text-white mt-0.5">
                      {new Date(j.scheduledStart).toLocaleDateString()}
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                    <span className="text-[10px] uppercase font-bold text-slate-400">Confirmed Value</span>
                    <div className="font-mono font-bold text-slate-900 dark:text-white mt-0.5">
                      {formatCurrency(j.revenue, policy.currency)}
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                    <span className="text-[10px] uppercase font-bold text-slate-400">Scope Additions</span>
                    <div className="font-mono font-bold text-emerald-600 dark:text-emerald-400 mt-0.5">
                      {j.scopeChanges.length} requested
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab 3: Request Scope Addition */}
        {activeTab === 'new_request' && (
          <form
            onSubmit={handleSendScopeRequest}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-xs space-y-4 text-xs"
          >
            <div className="border-b border-slate-100 dark:border-slate-800 pb-3">
              <h3 className="font-bold text-base text-slate-900 dark:text-white">Request Scope Expansion</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Need additional equipment, technicians, or timeline changes? Submit your request directly to the lead.
              </p>
            </div>

            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Select Project</label>
              <select
                value={selectedJobId}
                onChange={(e) => setSelectedJobId(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white"
              >
                {customerJobs.map((j) => (
                  <option key={j.id} value={j.id}>
                    {j.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Scope Request Title</label>
              <input
                type="text"
                placeholder="e.g. Add 4 Extra Wireless Pinspots for VIP tables"
                value={scopeTitle}
                onChange={(e) => setScopeTitle(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white"
                required
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Details & Special Requirements</label>
              <textarea
                rows={3}
                placeholder="Explain the required additions and target delivery time..."
                value={scopeDescription}
                onChange={(e) => setScopeDescription(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white"
              />
            </div>

            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl font-bold bg-slate-900 dark:bg-emerald-500 text-white dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-emerald-400 shadow-xs flex items-center gap-2"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Submit Scope Request to Operator</span>
            </button>
          </form>
        )}
      </main>
    </div>
  );
};
