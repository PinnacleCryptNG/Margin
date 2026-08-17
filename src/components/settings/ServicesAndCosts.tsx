import React, { useState } from 'react';
import { useMargin } from '../../context/MarginContext';
import { Layers, Plus, DollarSign, Edit2, Save, Trash2, CheckCircle2, Scale, Sparkles } from 'lucide-react';
import { formatCurrency } from '../../lib/economics';
import { SubcontractorBenchmarkModal } from '../benchmarks/SubcontractorBenchmarkModal';

export const ServicesAndCosts: React.FC = () => {
  const { services, updateServicePrice, policy } = useMargin();
  const [editingServiceId, setEditingServiceId] = useState<string | null>(null);
  const [editPrice, setEditPrice] = useState<number>(0);
  const [benchmarkService, setBenchmarkService] = useState<{ role: string; rate: number } | null>(null);

  const handleStartEdit = (serviceId: string, currentPrice: number) => {
    setEditingServiceId(serviceId);
    setEditPrice(currentPrice);
  };

  const handleSave = (serviceId: string) => {
    updateServicePrice(serviceId, editPrice);
    setEditingServiceId(null);
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-6xl mx-auto space-y-6 sm:space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5 transition-colors">
        <div>
          <div className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5 mb-1">
            <Layers className="w-3.5 h-3.5" />
            <span>Service Catalog & Unit Economics</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
            Commercial Service Baselines & Cost Structures
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Configured unit economics used by MARGIN to automatically estimate raw job expenses.
          </p>
        </div>

        <button
          onClick={() => setBenchmarkService({ role: 'Lead AV Rigging Technician', rate: 650 })}
          className="px-4 py-2.5 rounded-xl text-xs font-bold bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 shadow-xs flex items-center gap-2 transition-transform active:scale-95 shrink-0"
        >
          <Scale className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
          <span>Regional Subcontractor Benchmark</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
        {services.map((svc) => {
          const totalCost = (Object.values(svc.defaultCostBreakdown) as number[]).reduce((a: number, b: number) => a + b, 0);
          const margin = svc.basePrice > 0 ? Math.round(((svc.basePrice - totalCost) / svc.basePrice) * 1000) / 10 : 0;
          const isEditing = editingServiceId === svc.id;

          return (
            <div key={svc.id} className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4 transition-colors">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-bold text-base text-slate-900 dark:text-white">{svc.name}</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{svc.description}</p>
                </div>
                <span className="px-2.5 py-1 rounded-lg text-[10px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 uppercase">
                  {svc.category}
                </span>
              </div>

              {/* Price & Target Margin */}
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800 flex items-center justify-between">
                <div>
                  <div className="text-[10px] uppercase font-bold text-slate-400">Baseline Catalog Price</div>
                  {isEditing ? (
                    <div className="flex items-center gap-2 mt-1.5">
                      <input
                        type="number"
                        value={editPrice}
                        onChange={(e) => setEditPrice(Number(e.target.value))}
                        className="w-28 px-2.5 py-1.5 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg text-xs font-mono font-bold text-slate-900 dark:text-white"
                      />
                      <button
                        onClick={() => handleSave(svc.id)}
                        className="px-3 py-1.5 bg-emerald-500 text-slate-950 rounded-lg text-xs font-bold shadow-xs hover:bg-emerald-400 min-h-[32px]"
                      >
                        Save
                      </button>
                    </div>
                  ) : (
                    <div className="font-mono text-xl font-black text-slate-900 dark:text-white mt-0.5">
                      {formatCurrency(svc.basePrice, policy.currency)}
                    </div>
                  )}
                </div>

                <div className="text-right">
                  <div className="text-[10px] uppercase font-bold text-slate-400">Catalog Margin</div>
                  <div className={`font-mono text-xl font-black mt-0.5 ${margin < policy.minimumMarginPercent ? 'text-rose-600 dark:text-rose-400' : 'text-emerald-600 dark:text-emerald-400'}`}>
                    {margin}%
                  </div>
                </div>
              </div>

              {/* Cost Component Breakdown */}
              <div className="space-y-1.5 text-xs text-slate-600 dark:text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-800">
                <div className="text-[11px] font-bold uppercase text-slate-400 dark:text-slate-500 mb-1">Standard Cost Breakdown</div>
                <div className="flex justify-between"><span>Direct Materials:</span> <span className="font-mono text-slate-900 dark:text-white font-medium">${svc.defaultCostBreakdown.materials}</span></div>
                <div className="flex justify-between"><span>Crew Labour:</span> <span className="font-mono text-slate-900 dark:text-white font-medium">${svc.defaultCostBreakdown.labour}</span></div>
                <div className="flex justify-between"><span>Transport & Logistics:</span> <span className="font-mono text-slate-900 dark:text-white font-medium">${svc.defaultCostBreakdown.transport}</span></div>
                <div className="flex justify-between"><span>Suppliers / Rentals:</span> <span className="font-mono text-slate-900 dark:text-white font-medium">${svc.defaultCostBreakdown.suppliers}</span></div>
                <div className="flex justify-between"><span>Sundries / Admin:</span> <span className="font-mono text-slate-900 dark:text-white font-medium">${svc.defaultCostBreakdown.other}</span></div>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-1">
                {!isEditing && (
                  <button
                    onClick={() => handleStartEdit(svc.id, svc.basePrice)}
                    className="py-2 px-3 rounded-xl border border-slate-200 dark:border-slate-800 text-xs font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center justify-center gap-1.5 transition-colors min-h-[38px]"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                    <span>Adjust Price</span>
                  </button>
                )}
                <button
                  onClick={() => setBenchmarkService({ role: svc.name, rate: svc.defaultCostBreakdown.labour || 650 })}
                  className="py-2 px-3 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 text-xs font-bold text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 flex items-center justify-center gap-1.5 transition-colors min-h-[38px]"
                >
                  <Scale className="w-3.5 h-3.5" />
                  <span>Market Index</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {benchmarkService && (
        <SubcontractorBenchmarkModal
          isOpen={!!benchmarkService}
          onClose={() => setBenchmarkService(null)}
          initialRole={benchmarkService.role}
          initialRate={benchmarkService.rate}
        />
      )}
    </div>
  );
};
