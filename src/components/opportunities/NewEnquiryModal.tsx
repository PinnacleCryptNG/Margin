import React, { useState } from 'react';
import { useMargin } from '../../context/MarginContext';
import { X, Sparkles, DollarSign, Calculator, User, Layers, Calendar, ChevronRight } from 'lucide-react';
import { calculateJobEconomics, formatCurrency } from '../../lib/economics';

export const NewEnquiryModal: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
  const { customers, services, policy, addOpportunity, setActiveTab } = useMargin();

  const [selectedCustomerId, setSelectedCustomerId] = useState(customers[0]?.id || '');
  const [selectedServiceId, setSelectedServiceId] = useState(services[0]?.id || '');
  const [title, setTitle] = useState('');
  const [requestedDate, setRequestedDate] = useState(
    new Date(Date.now() + 86400000 * 20).toISOString().split('T')[0]
  );
  const [customerBudget, setCustomerBudget] = useState(5200);
  const [capacityAvailable, setCapacityAvailable] = useState(true);
  const [scopeDescription, setScopeDescription] = useState(
    'Full bespoke staging setup, lighting trusses, 25 banquet centerpiece arrangements, dedicated on-site crew.'
  );

  const [materials, setMaterials] = useState(1400);
  const [labour, setLabour] = useState(1100);
  const [transport, setTransport] = useState(300);
  const [suppliers, setSuppliers] = useState(650);
  const [other, setOther] = useState(150);

  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  // Live Economics computation
  const liveEconomics = calculateJobEconomics(
    customerBudget,
    { materials, labour, transport, suppliers, other },
    policy.minimumMarginPercent
  );

  const handleServiceChange = (srvId: string) => {
    setSelectedServiceId(srvId);
    const srv = services.find((s) => s.id === srvId);
    if (srv) {
      setCustomerBudget(srv.basePrice);
      setMaterials(srv.defaultCostBreakdown.materials);
      setLabour(srv.defaultCostBreakdown.labour);
      setTransport(srv.defaultCostBreakdown.transport);
      setSuppliers(srv.defaultCostBreakdown.suppliers);
      setOther(srv.defaultCostBreakdown.other);
      setScopeDescription(srv.description);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const oppId = await addOpportunity({
        title: title.trim() || `${services.find((s) => s.id === selectedServiceId)?.name} (${customers.find((c) => c.id === selectedCustomerId)?.name})`,
        customerId: selectedCustomerId,
        serviceId: selectedServiceId,
        requestedDate,
        customerBudget,
        capacityAvailable,
        scopeDescription,
        costBreakdown: { materials, labour, transport, suppliers, other },
      });

      onClose();
      setActiveTab('opportunity_detail');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white w-full max-w-3xl rounded-2xl shadow-xl border border-slate-200 overflow-hidden flex flex-col my-8">
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-500 text-slate-950 font-black flex items-center justify-center">
              M
            </div>
            <div>
              <h3 className="font-extrabold text-slate-900 text-base">New Commercial Enquiry</h3>
              <p className="text-[11px] text-slate-500">
                Register customer scope, configure cost estimates, and evaluate with PRISM.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-700 p-1 rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6 overflow-y-auto max-h-[78vh]">
          {/* Top Row: Customer and Service selection */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Customer / Client</label>
              <select
                value={selectedCustomerId}
                onChange={(e) => setSelectedCustomerId(e.target.value)}
                className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs font-medium text-slate-900 focus:outline-emerald-500"
              >
                {customers.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name} {c.company ? `(${c.company})` : ''} - {c.tier}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Base Service Template</label>
              <select
                value={selectedServiceId}
                onChange={(e) => handleServiceChange(e.target.value)}
                className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs font-medium text-slate-900 focus:outline-emerald-500"
              >
                {services.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name} (Base {formatCurrency(s.basePrice, policy.currency)})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Opportunity Title & Date */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2">
              <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Opportunity Title</label>
              <input
                type="text"
                placeholder="e.g. 250-Person Corporate Brand Gala Staging"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs text-slate-900 focus:outline-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Requested Date</label>
              <input
                type="date"
                value={requestedDate}
                onChange={(e) => setRequestedDate(e.target.value)}
                className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs text-slate-900 focus:outline-emerald-500"
              />
            </div>
          </div>

          {/* Stated Budget & Capacity */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 rounded-xl bg-slate-50 border border-slate-200">
            <div>
              <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                Customer Stated Budget ({policy.currency})
              </label>
              <input
                type="number"
                value={customerBudget}
                onChange={(e) => setCustomerBudget(Number(e.target.value))}
                className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm font-mono font-bold text-slate-900 focus:outline-emerald-500"
              />
              <span className="text-[10px] text-slate-500 mt-1 block">
                What the client claims they want to pay.
              </span>
            </div>

            <div className="flex flex-col justify-center">
              <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Crew / Calendar Capacity</label>
              <label className="flex items-center gap-2 cursor-pointer mt-1">
                <input
                  type="checkbox"
                  checked={capacityAvailable}
                  onChange={(e) => setCapacityAvailable(e.target.checked)}
                  className="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500"
                />
                <span className="text-xs font-semibold text-slate-800">
                  {capacityAvailable ? 'Capacity Available on Date' : 'Fully Booked / Heavy Overtime Required'}
                </span>
              </label>
            </div>
          </div>

          {/* Deterministic Cost Breakdown */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs font-extrabold uppercase tracking-wider text-slate-900 flex items-center gap-1.5">
                <Calculator className="w-3.5 h-3.5 text-slate-500" />
                Estimated Hard Cost Breakdown
              </label>
              <span className="text-xs text-slate-400">Total: {formatCurrency(liveEconomics.totalCost, policy.currency)}</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              <div>
                <label className="block text-[10px] font-bold text-slate-600 uppercase">Materials</label>
                <input
                  type="number"
                  value={materials}
                  onChange={(e) => setMaterials(Number(e.target.value))}
                  className="w-full px-2.5 py-1.5 bg-white border border-slate-300 rounded-lg text-xs font-mono font-semibold"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-600 uppercase">Labour</label>
                <input
                  type="number"
                  value={labour}
                  onChange={(e) => setLabour(Number(e.target.value))}
                  className="w-full px-2.5 py-1.5 bg-white border border-slate-300 rounded-lg text-xs font-mono font-semibold"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-600 uppercase">Transport</label>
                <input
                  type="number"
                  value={transport}
                  onChange={(e) => setTransport(Number(e.target.value))}
                  className="w-full px-2.5 py-1.5 bg-white border border-slate-300 rounded-lg text-xs font-mono font-semibold"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-600 uppercase">Suppliers</label>
                <input
                  type="number"
                  value={suppliers}
                  onChange={(e) => setSuppliers(Number(e.target.value))}
                  className="w-full px-2.5 py-1.5 bg-white border border-slate-300 rounded-lg text-xs font-mono font-semibold"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-600 uppercase">Other</label>
                <input
                  type="number"
                  value={other}
                  onChange={(e) => setOther(Number(e.target.value))}
                  className="w-full px-2.5 py-1.5 bg-white border border-slate-300 rounded-lg text-xs font-mono font-semibold"
                />
              </div>
            </div>
          </div>

          {/* Real-Time Economics Strip */}
          <div className="p-4 rounded-xl bg-slate-900 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
            <div>
              <span className="text-slate-400">Total Hard Cost: </span>
              <strong className="text-white font-mono">{formatCurrency(liveEconomics.totalCost, policy.currency)}</strong>
              <span className="mx-2 text-slate-600">•</span>
              <span className="text-slate-400">Profit at Budget: </span>
              <strong className="text-white font-mono">{formatCurrency(liveEconomics.profit, policy.currency)}</strong>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-slate-300">Margin:</span>
              <span
                className={`px-2 py-0.5 rounded font-mono font-bold ${
                  liveEconomics.marginPercent < policy.minimumMarginPercent
                    ? 'bg-rose-950 text-rose-300 border border-rose-800'
                    : 'bg-emerald-950 text-emerald-300 border border-emerald-800'
                }`}
              >
                {liveEconomics.marginPercent}% (Min: {policy.minimumMarginPercent}%)
              </span>
            </div>
          </div>

          {/* Scope details */}
          <div>
            <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Scope Details</label>
            <textarea
              rows={2}
              value={scopeDescription}
              onChange={(e) => setScopeDescription(e.target.value)}
              className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs text-slate-900 focus:outline-emerald-500"
            />
          </div>

          {/* Submit */}
          <div className="flex items-center justify-end gap-3 pt-2 border-t border-slate-200">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-lg"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-5 py-2.5 rounded-xl text-xs font-bold bg-slate-900 text-white hover:bg-slate-800 shadow-sm flex items-center gap-2 disabled:opacity-50"
            >
              <Sparkles className="w-4 h-4 text-emerald-400" />
              <span>{isSubmitting ? 'Evaluating...' : 'Create & Evaluate with PRISM'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
