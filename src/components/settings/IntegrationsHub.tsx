import React, { useState } from 'react';
import { useMargin } from '../../context/MarginContext';
import {
  Layers,
  CheckCircle2,
  AlertTriangle,
  RefreshCw,
  Zap,
  Shield,
  CreditCard,
  Building2,
  Receipt,
  FileCheck,
  ArrowUpRight,
  Sparkles,
  ExternalLink,
  Code,
  Copy,
  Check,
  Radio,
  Sliders,
  Send,
} from 'lucide-react';
import { formatCurrency } from '../../lib/economics';

export const IntegrationsHub: React.FC = () => {
  const {
    integrations,
    updateIntegrationSettings,
    webhookLogs,
    simulateWebhookEvent,
    policy,
    addToast,
  } = useMargin();

  const [copiedEndpoint, setCopiedEndpoint] = useState(false);
  const [isSimulating, setIsSimulating] = useState(false);
  const [activeFilter, setActiveFilter] = useState<'ALL' | 'Stripe' | 'QuickBooks' | 'Xero'>('ALL');

  const webhookEndpoint = 'https://engine.margin.ai/api/v1/webhooks/accounting';
  const webhookSecret = 'whsec_99a81fc32d8479e02bb';

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedEndpoint(true);
    setTimeout(() => setCopiedEndpoint(false), 2000);
    addToast({
      type: 'info',
      title: 'Copied to Clipboard',
      message: 'Webhook configuration key ready to paste.',
    });
  };

  const handleTriggerSimulation = (source: 'QuickBooks' | 'Xero' | 'Stripe', eventType: string) => {
    setIsSimulating(true);
    setTimeout(() => {
      simulateWebhookEvent(source, eventType);
      setIsSimulating(false);
    }, 450);
  };

  const filteredLogs = webhookLogs.filter((log) => {
    if (activeFilter === 'ALL') return true;
    return log.source === activeFilter;
  });

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-6xl mx-auto space-y-6 sm:space-y-8">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4 transition-colors">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">
              ERP & Accounting Webhook Integrations
            </h2>
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/10 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Live 2-Way Sync Active
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Real-time synchronization with QuickBooks, Xero, and Stripe to auto-ingest bank expenses, reconcile invoices, and guard cash flows.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => handleTriggerSimulation('Stripe', 'charge.captured')}
            disabled={isSimulating}
            className="px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-900 dark:bg-white text-white dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-slate-100 shadow-xs flex items-center gap-1.5 transition-transform active:scale-95 min-h-[38px]"
          >
            {isSimulating ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Zap className="w-3.5 h-3.5 text-emerald-400 dark:text-emerald-600" />}
            <span>Simulate Live Webhook</span>
          </button>
        </div>
      </div>

      {/* Integration Platform Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {/* QuickBooks Card */}
        <div className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col justify-between space-y-4 transition-colors">
          <div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold text-base border border-emerald-500/20">
                  <Building2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">QuickBooks Online</h3>
                  <div className="text-[10px] text-slate-400">Realm: {integrations.quickbooks.realmId}</div>
                </div>
              </div>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300">
                CONNECTED
              </span>
            </div>

            <p className="text-xs text-slate-600 dark:text-slate-300 mt-3 leading-relaxed">
              Auto-pushes approved margin-protected quotes as Estimates and ingests credit card & bank feed expenses directly into active job ledgers.
            </p>

            <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2.5">
              <label className="flex items-center justify-between text-xs cursor-pointer select-none">
                <span className="text-slate-700 dark:text-slate-300 font-medium">Auto-push Approved Quotes</span>
                <input
                  type="checkbox"
                  checked={integrations.quickbooks.autoPushQuotes}
                  onChange={(e) => updateIntegrationSettings('quickbooks', { autoPushQuotes: e.target.checked })}
                  className="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 h-4 w-4"
                />
              </label>

              <label className="flex items-center justify-between text-xs cursor-pointer select-none">
                <span className="text-slate-700 dark:text-slate-300 font-medium">Bank Feed Expense Ingestion</span>
                <input
                  type="checkbox"
                  checked={integrations.quickbooks.ingestBankFeeds}
                  onChange={(e) => updateIntegrationSettings('quickbooks', { ingestBankFeeds: e.target.checked })}
                  className="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 h-4 w-4"
                />
              </label>
            </div>
          </div>

          <div className="pt-2 flex items-center justify-between">
            <span className="text-[10px] text-slate-400">Sync: {integrations.quickbooks.lastSync}</span>
            <button
              onClick={() => handleTriggerSimulation('QuickBooks', 'bank_feed.expense_matched')}
              className="text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1"
            >
              <span>Test QBO Sync</span>
              <ArrowUpRight className="w-3 h-3" />
            </button>
          </div>
        </div>

        {/* Xero Card */}
        <div className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col justify-between space-y-4 transition-colors">
          <div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-sky-500/10 dark:bg-sky-950/40 text-sky-600 dark:text-sky-400 flex items-center justify-center font-bold text-base border border-sky-500/20">
                  <Receipt className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">Xero Accounting</h3>
                  <div className="text-[10px] text-slate-400 truncate max-w-[130px]">{integrations.xero.tenantName}</div>
                </div>
              </div>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-sky-100 dark:bg-sky-950 text-sky-700 dark:text-sky-300">
                CONNECTED
              </span>
            </div>

            <p className="text-xs text-slate-600 dark:text-slate-300 mt-3 leading-relaxed">
              Bi-directional bill matching with subcontractor accounts payable. Auto-reconciles supplier invoices against initial quote estimates.
            </p>

            <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2.5">
              <label className="flex items-center justify-between text-xs cursor-pointer select-none">
                <span className="text-slate-700 dark:text-slate-300 font-medium">Auto-Reconcile Supplier Bills</span>
                <input
                  type="checkbox"
                  checked={integrations.xero.autoReconcileBills}
                  onChange={(e) => updateIntegrationSettings('xero', { autoReconcileBills: e.target.checked })}
                  className="rounded border-slate-300 text-sky-600 focus:ring-sky-500 h-4 w-4"
                />
              </label>

              <label className="flex items-center justify-between text-xs cursor-pointer select-none">
                <span className="text-slate-700 dark:text-slate-300 font-medium">Accounts Payable Surcharge Alert</span>
                <input
                  type="checkbox"
                  checked={integrations.xero.syncAccountsPayable}
                  onChange={(e) => updateIntegrationSettings('xero', { syncAccountsPayable: e.target.checked })}
                  className="rounded border-slate-300 text-sky-600 focus:ring-sky-500 h-4 w-4"
                />
              </label>
            </div>
          </div>

          <div className="pt-2 flex items-center justify-between">
            <span className="text-[10px] text-slate-400">Sync: {integrations.xero.lastSync}</span>
            <button
              onClick={() => handleTriggerSimulation('Xero', 'bill.created_from_supplier')}
              className="text-xs font-bold text-sky-600 dark:text-sky-400 hover:underline flex items-center gap-1"
            >
              <span>Test Xero Bill Sync</span>
              <ArrowUpRight className="w-3 h-3" />
            </button>
          </div>
        </div>

        {/* Stripe Card */}
        <div className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col justify-between space-y-4 transition-colors">
          <div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-indigo-500/10 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold text-base border border-indigo-500/20">
                  <CreditCard className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">Stripe Commercial Billing</h3>
                  <div className="text-[10px] text-slate-400">{integrations.stripe.accountId}</div>
                </div>
              </div>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300">
                ACTIVE
              </span>
            </div>

            <p className="text-xs text-slate-600 dark:text-slate-300 mt-3 leading-relaxed">
              Generates secure 30%/50% deposit payment links and executes milestone gates to halt load-in until cleared funds arrive.
            </p>

            <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2.5">
              <label className="flex items-center justify-between text-xs cursor-pointer select-none">
                <span className="text-slate-700 dark:text-slate-300 font-medium">Auto-Generate Deposit Links</span>
                <input
                  type="checkbox"
                  checked={integrations.stripe.autoGenerateDepositLinks}
                  onChange={(e) => updateIntegrationSettings('stripe', { autoGenerateDepositLinks: e.target.checked })}
                  className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 h-4 w-4"
                />
              </label>

              <label className="flex items-center justify-between text-xs cursor-pointer select-none">
                <span className="text-slate-700 dark:text-slate-300 font-medium">Enforce Load-in Deposit Gate</span>
                <input
                  type="checkbox"
                  checked={integrations.stripe.enforceLoadInPaymentGate}
                  onChange={(e) => updateIntegrationSettings('stripe', { enforceLoadInPaymentGate: e.target.checked })}
                  className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 h-4 w-4"
                />
              </label>
            </div>
          </div>

          <div className="pt-2 flex items-center justify-between">
            <span className="text-[10px] text-slate-400">Sync: {integrations.stripe.lastSync}</span>
            <button
              onClick={() => handleTriggerSimulation('Stripe', 'payment_intent.succeeded')}
              className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
            >
              <span>Test Deposit Trigger</span>
              <ArrowUpRight className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>

      {/* Developer Webhook Configuration & Secret Box */}
      <div className="p-5 sm:p-6 rounded-3xl bg-slate-900 text-white border border-slate-800 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2.5">
            <Code className="w-5 h-5 text-emerald-400" />
            <div>
              <h4 className="font-extrabold text-sm">Real-time Webhook Receiver Configuration</h4>
              <p className="text-xs text-slate-400">Configure your ERP or Stripe dashboard to stream payload events to MARGIN.</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-[11px] font-mono text-emerald-400 bg-emerald-950/60 px-3 py-1 rounded-xl border border-emerald-800/80">
            <Shield className="w-3.5 h-3.5" />
            <span>HMAC SHA-256 Verified</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
          <div>
            <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Webhook Ingestion Endpoint</label>
            <div className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-300">
              <span className="truncate flex-1">{webhookEndpoint}</span>
              <button
                onClick={() => copyToClipboard(webhookEndpoint)}
                className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
                title="Copy Endpoint"
              >
                {copiedEndpoint ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>

          <div>
            <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Signing Secret (Auto-Rotated)</label>
            <div className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-300">
              <span className="truncate flex-1">{webhookSecret}</span>
              <button
                onClick={() => copyToClipboard(webhookSecret)}
                className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
                title="Copy Secret"
              >
                <Copy className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Webhook Event Stream */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-xs uppercase font-extrabold tracking-wider text-slate-900 dark:text-white">
              Live Webhook & Bank Feed Event Stream
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Inspecting real-time transaction ingestion and automated commercial actions.
            </p>
          </div>

          {/* Filters */}
          <div className="flex items-center gap-1.5 bg-white dark:bg-slate-900 p-1 rounded-xl border border-slate-200 dark:border-slate-800 text-xs">
            {(['ALL', 'Stripe', 'QuickBooks', 'Xero'] as const).map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-3 py-1.5 rounded-lg font-semibold transition-colors ${
                  activeFilter === filter
                    ? 'bg-slate-900 text-white dark:bg-emerald-500 dark:text-slate-950'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Logs List */}
        <div className="space-y-3">
          {filteredLogs.map((log) => (
            <div
              key={log.id}
              className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4 transition-colors"
            >
              <div className="flex items-start gap-3.5">
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center font-black text-xs shrink-0 ${
                    log.source === 'Stripe'
                      ? 'bg-indigo-100 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800'
                      : log.source === 'QuickBooks'
                      ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800'
                      : 'bg-sky-100 dark:bg-sky-950/60 text-sky-700 dark:text-sky-400 border border-sky-200 dark:border-sky-800'
                  }`}
                >
                  {log.source === 'Stripe' ? 'S' : log.source === 'QuickBooks' ? 'QB' : 'X'}
                </div>

                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-xs text-slate-900 dark:text-white">{log.source}</span>
                    <span className="font-mono text-[11px] text-slate-400">[{log.event}]</span>
                    <span
                      className={`px-2 py-0.2 rounded text-[9px] font-bold uppercase ${
                        log.status === 'PROCESSED'
                          ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300'
                          : 'bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300'
                      }`}
                    >
                      {log.status}
                    </span>
                  </div>

                  <p className="text-xs text-slate-700 dark:text-slate-300 mt-1">{log.payloadSummary}</p>

                  <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 flex items-center gap-2">
                    <strong className="text-slate-700 dark:text-slate-300">Action:</strong>
                    <span>{log.actionTaken}</span>
                  </div>
                </div>
              </div>

              <div className="text-right shrink-0 md:self-center">
                {log.amount && (
                  <div className="font-mono font-black text-sm text-slate-900 dark:text-white">
                    {formatCurrency(log.amount, policy.currency)}
                  </div>
                )}
                <div className="text-[10px] text-slate-400 mt-0.5">{log.timestamp}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
