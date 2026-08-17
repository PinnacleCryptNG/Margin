import React, { useState } from 'react';
import { useMargin } from '../../context/MarginContext';
import { Settings, ShieldCheck, DollarSign, Percent, Clock, Check, Save } from 'lucide-react';

export const CommercialPolicySettings: React.FC = () => {
  const { policy, updatePolicy, addToast } = useMargin();

  const [minMargin, setMinMargin] = useState(policy.minimumMarginPercent);
  const [targetMargin, setTargetMargin] = useState(policy.targetMarginPercent);
  const [minDeposit, setMinDeposit] = useState(policy.minimumDepositPercent);
  const [paymentTerms, setPaymentTerms] = useState(policy.paymentTermsDays);
  const [currency, setCurrency] = useState(policy.currency);
  const [industry, setIndustry] = useState(policy.industry);
  const [name, setName] = useState(policy.name);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updatePolicy({
      name,
      industry,
      minimumMarginPercent: minMargin,
      targetMarginPercent: targetMargin,
      minimumDepositPercent: minDeposit,
      paymentTermsDays: paymentTerms,
      currency,
    });
    addToast({
      type: 'success',
      title: 'Commercial Policy Updated',
      message: `Minimum acceptable margin locked at ${minMargin}%. All evaluation rules refreshed.`,
    });
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-4xl mx-auto space-y-6 sm:space-y-8">
      <div className="border-b border-slate-200 dark:border-slate-800 pb-5 transition-colors">
        <div className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5 mb-1">
          <Settings className="w-3.5 h-3.5" />
          <span>Commercial Policy & Margin Guardrails</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
          Configure Your Business Commercial Rules
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
          These deterministic thresholds dictate when MARGIN accepts, flags for negotiation, or rejects incoming work.
        </p>
      </div>

      <form onSubmit={handleSave} className="bg-white dark:bg-slate-900 p-5 sm:p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-6 transition-colors">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold uppercase text-slate-700 dark:text-slate-300 mb-1">Company / Business Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 py-2.5 bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-xl text-xs font-medium text-slate-900 dark:text-white min-h-[40px]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-slate-700 dark:text-slate-300 mb-1">Industry Vertical</label>
            <select
              value={industry}
              onChange={(e) => setIndustry(e.target.value)}
              className="w-full px-3 py-2.5 bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-xl text-xs font-medium text-slate-900 dark:text-white min-h-[40px]"
            >
              <option value="Event Production & Staging">Event Production & Staging</option>
              <option value="Architectural Fabrication & Fitouts">Architectural Fabrication & Fitouts</option>
              <option value="Bespoke Floral & Hospitality">Bespoke Floral & Hospitality</option>
              <option value="Audio Visual & Staging Systems">Audio Visual & Staging Systems</option>
              <option value="Creative Agency & Brand Activations">Creative Agency & Brand Activations</option>
            </select>
          </div>
        </div>

        {/* Core Margin Targets */}
        <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-4">
          <div className="font-extrabold text-xs uppercase tracking-wider text-slate-900 dark:text-white flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            Deterministic Margin Guardrails
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Minimum Acceptable Margin (%)
              </label>
              <input
                type="number"
                value={minMargin}
                onChange={(e) => setMinMargin(Number(e.target.value))}
                className="w-full px-3 py-2.5 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl text-sm font-mono font-bold text-slate-900 dark:text-white min-h-[40px]"
                min="5"
                max="70"
              />
              <span className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 block">
                Any enquiry below this margin triggers mandatory NEGOTIATE / REJECT logic.
              </span>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Target Margin (%)
              </label>
              <input
                type="number"
                value={targetMargin}
                onChange={(e) => setTargetMargin(Number(e.target.value))}
                className="w-full px-3 py-2.5 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl text-sm font-mono font-bold text-slate-900 dark:text-white min-h-[40px]"
                min="10"
                max="80"
              />
              <span className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 block">
                Target benchmark for standard, non-peak proposals.
              </span>
            </div>
          </div>
        </div>

        {/* Commercial Cash Protection Terms */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-bold uppercase text-slate-700 dark:text-slate-300 mb-1">
              Minimum Required Deposit (%)
            </label>
            <input
              type="number"
              value={minDeposit}
              onChange={(e) => setMinDeposit(Number(e.target.value))}
              className="w-full px-3 py-2.5 bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-xl text-xs font-mono font-semibold text-slate-900 dark:text-white min-h-[40px]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-slate-700 dark:text-slate-300 mb-1">
              Payment Terms (Days Net)
            </label>
            <input
              type="number"
              value={paymentTerms}
              onChange={(e) => setPaymentTerms(Number(e.target.value))}
              className="w-full px-3 py-2.5 bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-xl text-xs font-mono font-semibold text-slate-900 dark:text-white min-h-[40px]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-slate-700 dark:text-slate-300 mb-1">
              Currency Symbol
            </label>
            <select
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              className="w-full px-3 py-2.5 bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-xl text-xs font-medium text-slate-900 dark:text-white min-h-[40px]"
            >
              <option value="$">USD ($)</option>
              <option value="£">GBP (£)</option>
              <option value="€">EUR (€)</option>
              <option value="A$">AUD (A$)</option>
              <option value="C$">CAD (C$)</option>
            </select>
          </div>
        </div>

        <div className="flex justify-end pt-3 border-t border-slate-100 dark:border-slate-800">
          <button
            type="submit"
            className="px-5 py-2.5 rounded-xl text-xs font-bold bg-slate-900 dark:bg-white text-white dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-slate-100 shadow-xs flex items-center gap-2 transition-transform active:scale-95 min-h-[40px]"
          >
            <Save className="w-4 h-4 text-emerald-400 dark:text-emerald-600" />
            <span>Save & Apply Commercial Policy</span>
          </button>
        </div>
      </form>
    </div>
  );
};
