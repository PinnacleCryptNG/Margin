import React from 'react';
import { useMargin } from '../../context/MarginContext';
import { Users, DollarSign, Award, Clock, Star, ArrowUpRight } from 'lucide-react';
import { formatCurrency } from '../../lib/economics';

export const CustomerLedger: React.FC = () => {
  const { customers, policy } = useMargin();

  return (
    <div className="p-8 max-w-6xl mx-auto space-y-6">
      <div className="border-b border-slate-200 pb-5">
        <div className="text-xs font-bold uppercase tracking-wider text-emerald-600 flex items-center gap-1.5 mb-1">
          <Users className="w-3.5 h-3.5" />
          Customer Memory & Relationship Value
        </div>
        <h2 className="text-2xl font-black text-slate-900 tracking-tight">
          Commercial Client Profiles & Lifetime Margin Performance
        </h2>
        <p className="text-xs text-slate-500 mt-1">
          PRISM queries customer track records to identify price elasticity, scope volatility, and payment reliability.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {customers.map((cust) => (
          <div key={cust.id} className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-4">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-bold text-base text-slate-900">{cust.name}</h3>
                {cust.company && <div className="text-xs text-slate-500">{cust.company}</div>}
              </div>
              <span className="px-2.5 py-1 rounded-lg text-xs font-bold bg-slate-900 text-white uppercase">
                {cust.tier}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2 text-center p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs">
              <div>
                <div className="text-[10px] text-slate-400 font-bold uppercase">Total Spend</div>
                <div className="font-mono font-black text-slate-900 mt-0.5">
                  {formatCurrency(cust.totalSpend, policy.currency)}
                </div>
              </div>

              <div>
                <div className="text-[10px] text-slate-400 font-bold uppercase">Avg Margin</div>
                <div className="font-mono font-black text-emerald-600 mt-0.5">
                  {cust.averageMarginPercent}%
                </div>
              </div>

              <div>
                <div className="text-[10px] text-slate-400 font-bold uppercase">Reliability</div>
                <div className="font-bold text-slate-800 capitalize mt-0.5">
                  {cust.paymentReliability}
                </div>
              </div>
            </div>

            <div className="text-xs text-slate-600 bg-slate-50/50 p-3 rounded-xl border border-slate-100 leading-relaxed">
              <strong className="text-slate-800">Behavioral Profile:</strong> {cust.notes}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
