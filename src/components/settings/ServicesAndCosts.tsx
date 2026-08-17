import React, { useState } from 'react';
import { useMargin } from '../../context/MarginContext';
import { Layers, Plus, DollarSign, Edit2, Save, Trash2, CheckCircle2 } from 'lucide-react';
import { formatCurrency } from '../../lib/economics';

export const ServicesAndCosts: React.FC = () => {
  const { services, updateServicePrice, policy } = useMargin();
  const [editingServiceId, setEditingServiceId] = useState<string | null>(null);
  const [editPrice, setEditPrice] = useState<number>(0);

  const handleStartEdit = (serviceId: string, currentPrice: number) => {
    setEditingServiceId(serviceId);
    setEditPrice(currentPrice);
  };

  const handleSave = (serviceId: string) => {
    updateServicePrice(serviceId, editPrice);
    setEditingServiceId(null);
  };

  return (
    <div className="p-8 max-w-6xl mx-auto space-y-6">
      <div className="border-b border-slate-200 pb-5">
        <div className="text-xs font-bold uppercase tracking-wider text-emerald-600 flex items-center gap-1.5 mb-1">
          <Layers className="w-3.5 h-3.5" />
          Service Catalog & Unit Economics
        </div>
        <h2 className="text-2xl font-black text-slate-900 tracking-tight">
          Commercial Service Baselines & Cost Structures
        </h2>
        <p className="text-xs text-slate-500 mt-1">
          Configured unit economics used by MARGIN to automatically estimate raw job expenses.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {services.map((svc) => {
          const totalCost = (Object.values(svc.defaultCostBreakdown) as number[]).reduce((a: number, b: number) => a + b, 0);
          const margin = svc.basePrice > 0 ? Math.round(((svc.basePrice - totalCost) / svc.basePrice) * 1000) / 10 : 0;
          const isEditing = editingServiceId === svc.id;

          return (
            <div key={svc.id} className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-4">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-bold text-base text-slate-900">{svc.name}</h3>
                  <p className="text-xs text-slate-500 mt-0.5">{svc.description}</p>
                </div>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 text-slate-600 uppercase">
                  {svc.category}
                </span>
              </div>

              {/* Price & Target Margin */}
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                <div>
                  <div className="text-[10px] uppercase font-bold text-slate-400">Baseline Catalog Price</div>
                  {isEditing ? (
                    <div className="flex items-center gap-2 mt-1">
                      <input
                        type="number"
                        value={editPrice}
                        onChange={(e) => setEditPrice(Number(e.target.value))}
                        className="w-28 px-2 py-1 bg-white border rounded text-xs font-mono font-bold"
                      />
                      <button
                        onClick={() => handleSave(svc.id)}
                        className="px-2 py-1 bg-emerald-600 text-white rounded text-xs font-bold"
                      >
                        Save
                      </button>
                    </div>
                  ) : (
                    <div className="font-mono text-xl font-black text-slate-900 mt-0.5">
                      {formatCurrency(svc.basePrice, policy.currency)}
                    </div>
                  )}
                </div>

                <div className="text-right">
                  <div className="text-[10px] uppercase font-bold text-slate-400">Catalog Margin</div>
                  <div className={`font-mono text-xl font-black mt-0.5 ${margin < policy.minimumMarginPercent ? 'text-rose-600' : 'text-emerald-600'}`}>
                    {margin}%
                  </div>
                </div>
              </div>

              {/* Cost Component Breakdown */}
              <div className="space-y-1.5 text-xs text-slate-600 pt-2 border-t border-slate-100">
                <div className="text-[11px] font-bold uppercase text-slate-400 mb-1">Standard Cost Breakdown</div>
                <div className="flex justify-between"><span>Direct Materials:</span> <span className="font-mono">${svc.defaultCostBreakdown.materials}</span></div>
                <div className="flex justify-between"><span>Crew Labour:</span> <span className="font-mono">${svc.defaultCostBreakdown.labour}</span></div>
                <div className="flex justify-between"><span>Transport & Logistics:</span> <span className="font-mono">${svc.defaultCostBreakdown.transport}</span></div>
                <div className="flex justify-between"><span>Suppliers / Rentals:</span> <span className="font-mono">${svc.defaultCostBreakdown.suppliers}</span></div>
                <div className="flex justify-between"><span>Sundries / Admin:</span> <span className="font-mono">${svc.defaultCostBreakdown.other}</span></div>
              </div>

              {!isEditing && (
                <button
                  onClick={() => handleStartEdit(svc.id, svc.basePrice)}
                  className="w-full py-1.5 rounded-lg border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 flex items-center justify-center gap-1.5"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                  <span>Adjust Baseline Pricing</span>
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
