import React, { useState } from 'react';
import { useMargin } from '../../context/MarginContext';
import {
  Sliders,
  Sparkles,
  TrendingUp,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  Percent,
  Play,
  RotateCcw,
  Zap,
} from 'lucide-react';
import { formatPercent } from '../../lib/economics';
import confetti from 'canvas-confetti';

export const ScenarioSimulator: React.FC = () => {
  const { simulations, runSimulation, applySimulationStrategy, policy } = useMargin();

  const [priceAdj, setPriceAdj] = useState(10);
  const [costInfl, setCostInfl] = useState(0);
  const [customTitle, setCustomTitle] = useState('Increase prices by 10% on customized staging packages');
  const [isRunning, setIsRunning] = useState(false);
  const [activeSimResultId, setActiveSimResultId] = useState<string>(simulations[0]?.id || '');

  const activeSim = simulations.find((s) => s.id === activeSimResultId) || simulations[0];

  const handleRunCustomSim = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsRunning(true);
    try {
      const res = await runSimulation({
        title: customTitle,
        priceAdjustmentPercent: priceAdj,
        costInflationPercent: costInfl,
      });
      setActiveSimResultId(res.id);
    } finally {
      setIsRunning(false);
    }
  };

  const handleApplyStrategy = (simId: string) => {
    applySimulationStrategy(simId);
  };

  return (
    <div className="p-8 max-w-6xl mx-auto space-y-6">
      {/* Top Header */}
      <div className="border-b border-slate-200 pb-5">
        <div className="text-xs font-bold uppercase tracking-wider text-emerald-600 flex items-center gap-1.5 mb-1">
          <Sliders className="w-3.5 h-3.5" />
          17. Commercial Scenario Simulator
        </div>
        <h2 className="text-2xl font-black text-slate-900 tracking-tight">
          Test Commercial Hypotheses Before Changing Prices
        </h2>
        <p className="text-xs text-slate-500 mt-1">
          Model the financial and capacity ramifications of rate changes, supplier inflation shocks, or volume discounting.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Interactive Control Sandbox */}
        <div className="lg:col-span-5 space-y-6">
          <form onSubmit={handleRunCustomSim} className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-5">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-900">
              Scenario Modeling Sandbox
            </h3>

            {/* Scenario Presets */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold uppercase text-slate-500">Quick Presets</label>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setPriceAdj(10);
                    setCostInfl(0);
                    setCustomTitle('+10% Price on Premium Staging Services');
                  }}
                  className="px-2.5 py-1 text-xs font-semibold rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800"
                >
                  +10% Premium Price
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setPriceAdj(5);
                    setCostInfl(15);
                    setCustomTitle('+15% Wholesale Supplier Inflation Shock');
                  }}
                  className="px-2.5 py-1 text-xs font-semibold rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800"
                >
                  +15% Supplier Shock
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setPriceAdj(-12);
                    setCostInfl(0);
                    setCustomTitle('-12% Volume Discount to Capture Corporate Share');
                  }}
                  className="px-2.5 py-1 text-xs font-semibold rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800"
                >
                  -12% Volume Discount
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Scenario Hypothesis</label>
              <input
                type="text"
                value={customTitle}
                onChange={(e) => setCustomTitle(e.target.value)}
                className="w-full px-3 py-2 border rounded-lg text-xs"
                required
              />
            </div>

            {/* Price Adjustment Slider */}
            <div className="space-y-2 p-3.5 rounded-xl bg-slate-50 border border-slate-200">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-slate-700">Client Price Adjustment:</span>
                <span className="font-mono font-bold text-slate-900">{priceAdj > 0 ? `+${priceAdj}` : priceAdj}%</span>
              </div>
              <input
                type="range"
                min="-25"
                max="30"
                step="1"
                value={priceAdj}
                onChange={(e) => setPriceAdj(Number(e.target.value))}
                className="w-full accent-emerald-600 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                <span>-25% (Deep Discount)</span>
                <span>0% (Status Quo)</span>
                <span>+30% (Premium Shift)</span>
              </div>
            </div>

            {/* Cost Inflation Slider */}
            <div className="space-y-2 p-3.5 rounded-xl bg-slate-50 border border-slate-200">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-slate-700">Supplier / Crew Inflation:</span>
                <span className="font-mono font-bold text-slate-900">{costInfl > 0 ? `+${costInfl}` : costInfl}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="30"
                step="1"
                value={costInfl}
                onChange={(e) => setCostInfl(Number(e.target.value))}
                className="w-full accent-rose-600 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                <span>0% (Stable)</span>
                <span>+15% (Moderate)</span>
                <span>+30% (Severe Shock)</span>
              </div>
            </div>

            <button
              type="submit"
              disabled={isRunning}
              className="w-full py-3 rounded-xl text-xs font-bold bg-slate-900 text-white hover:bg-slate-800 shadow-sm flex items-center justify-center gap-2 disabled:opacity-50"
            >
              <Play className="w-3.5 h-3.5 text-emerald-400 fill-emerald-400" />
              <span>{isRunning ? 'Running Simulation...' : 'Run Scenario Simulation'}</span>
            </button>
          </form>

          {/* Past Simulations List */}
          <div className="space-y-2">
            <div className="text-xs font-extrabold uppercase tracking-wider text-slate-700">Simulation Archive</div>
            {simulations.map((sim) => (
              <div
                key={sim.id}
                onClick={() => setActiveSimResultId(sim.id)}
                className={`p-3.5 rounded-xl border text-xs cursor-pointer transition-all ${
                  activeSim?.id === sim.id
                    ? 'bg-slate-900 text-white border-slate-900 font-bold'
                    : 'bg-white text-slate-800 border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="truncate">{sim.title}</span>
                  <span
                    className={`px-1.5 py-0.5 rounded text-[10px] uppercase ${
                      sim.overallImpact === 'POSITIVE'
                        ? 'bg-emerald-500 text-slate-950 font-black'
                        : 'bg-rose-500 text-white font-bold'
                    }`}
                  >
                    {sim.overallImpact}
                  </span>
                </div>
                <div className="text-[11px] opacity-75 mt-1">
                  Net Contribution: {sim.projectedContributionDeltaPercent > 0 ? '+' : ''}
                  {sim.projectedContributionDeltaPercent}%
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Output Dashboard */}
        <div className="lg:col-span-7 space-y-6">
          {activeSim ? (
            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-6">
              {/* Output Header */}
              <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Simulation Output</span>
                  <h3 className="text-lg font-black text-slate-900 mt-0.5">{activeSim.title}</h3>
                </div>

                <span
                  className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider ${
                    activeSim.overallImpact === 'POSITIVE'
                      ? 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                      : 'bg-rose-100 text-rose-900 border border-rose-300'
                  }`}
                >
                  Impact: {activeSim.overallImpact}
                </span>
              </div>

              {/* 4 Core Financial Projection Metrics */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="text-[10px] font-bold uppercase text-slate-500">Projected Revenue</div>
                  <div className="font-mono text-xl font-black text-slate-900 mt-1">
                    {formatPercent(activeSim.projectedRevenueDeltaPercent)}
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="text-[10px] font-bold uppercase text-slate-500">Conversion Rate</div>
                  <div className="font-mono text-xl font-black text-slate-900 mt-1">
                    {formatPercent(activeSim.projectedConversionDeltaPercent)}
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200">
                  <div className="text-[10px] font-bold uppercase text-emerald-800">Net Contribution</div>
                  <div className="font-mono text-xl font-black text-emerald-700 mt-1">
                    {formatPercent(activeSim.projectedContributionDeltaPercent)}
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="text-[10px] font-bold uppercase text-slate-500">Capacity Util.</div>
                  <div className="font-mono text-xl font-black text-slate-900 mt-1">
                    {formatPercent(activeSim.capacityUtilisationDeltaPercent)}
                  </div>
                </div>
              </div>

              {/* AI Strategic Assessment */}
              <div className="space-y-3">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-700">Strategic Rationale</div>
                <p className="text-xs text-slate-600 bg-slate-50 p-4 rounded-xl border border-slate-100 leading-relaxed">
                  {activeSim.summary}
                </p>
              </div>

              {/* Recommendations */}
              <div className="space-y-2">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-700">Commercial Recommendations</div>
                <div className="space-y-1.5 text-xs text-slate-600">
                  {activeSim.recommendations.map((rec, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <span className="text-emerald-600 font-bold">•</span>
                      <span>{rec}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Plan */}
              <div className="space-y-2">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-700">Action Plan</div>
                <div className="space-y-1.5 text-xs text-slate-600">
                  {activeSim.actionPlan.map((act, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <span className="text-slate-900 font-bold">{i + 1}.</span>
                      <span>{act}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Execute / Apply Strategy Button */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <div className="text-xs text-slate-500">
                  {activeSim.applied ? (
                    <span className="text-emerald-700 font-bold flex items-center gap-1">
                      <CheckCircle2 className="w-4 h-4" />
                      Pricing strategy actively deployed across catalog
                    </span>
                  ) : (
                    'Ready to propagate to live service catalog'
                  )}
                </div>

                {!activeSim.applied && (
                  <button
                    onClick={() => handleApplyStrategy(activeSim.id)}
                    className="px-5 py-2.5 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white shadow-xs flex items-center gap-2 transition-transform active:scale-95"
                  >
                    <Zap className="w-4 h-4" />
                    <span>Apply This Pricing Strategy to Business</span>
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="p-12 text-center text-slate-400 text-xs">Run or select a scenario to view projections.</div>
          )}
        </div>
      </div>
    </div>
  );
};
