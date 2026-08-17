import React, { useState, useEffect } from 'react';
import { useMargin } from '../../context/MarginContext';
import {
  TrendingUp,
  MapPin,
  Briefcase,
  Sparkles,
  Copy,
  Check,
  X,
  AlertTriangle,
  CheckCircle2,
  DollarSign,
  ArrowRight,
  RefreshCw,
  Scale,
  Send,
  Building,
} from 'lucide-react';
import { formatCurrency } from '../../lib/economics';
import { SubcontractorBenchmarkResult } from '../../lib/types';

interface SubcontractorBenchmarkModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialRole?: string;
  initialRate?: number;
  onApplyRate?: (recommendedRate: number) => void;
}

const ROLES = [
  'Lead AV Rigging Technician',
  'Master Scenic Carpenter',
  'Audio Systems Engineer',
  'Lighting Director / DMX Programmer',
  'Lead Floral & Decor Stylist',
  'Heavy Haulage & Flatbed Logistics',
  'Live Event Stagehand Crew',
  'Custom Acrylic & Metal Fabricator',
];

const REGIONS = [
  'New York Metro',
  'Greater London',
  'San Francisco Bay Area',
  'Chicago Metro',
  'Sydney Metro',
  'Berlin / EU Central',
];

export const SubcontractorBenchmarkModal: React.FC<SubcontractorBenchmarkModalProps> = ({
  isOpen,
  onClose,
  initialRole = 'Lead AV Rigging Technician',
  initialRate = 650,
  onApplyRate,
}) => {
  const { benchmarkSupplier, policy, addToast } = useMargin();

  const [selectedRole, setSelectedRole] = useState(initialRole);
  const [selectedRegion, setSelectedRegion] = useState('New York Metro');
  const [quotedRate, setQuotedRate] = useState(initialRate);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [benchmarkData, setBenchmarkData] = useState<SubcontractorBenchmarkResult | null>(null);
  const [copiedDraft, setCopiedDraft] = useState(false);

  useEffect(() => {
    if (isOpen) {
      handleRunBenchmark();
    }
  }, [isOpen, selectedRole, selectedRegion]);

  const handleRunBenchmark = async () => {
    setIsAnalyzing(true);
    const result = await benchmarkSupplier(selectedRole, selectedRegion, quotedRate);
    setIsAnalyzing(false);
    if (result) {
      setBenchmarkData(result);
    }
  };

  const handleCopyEmail = () => {
    if (!benchmarkData) return;
    navigator.clipboard.writeText(benchmarkData.negotiationEmailDraft);
    setCopiedDraft(true);
    setTimeout(() => setCopiedDraft(false), 2000);
    addToast({
      type: 'success',
      title: 'Email Copied to Clipboard',
      message: 'Subcontractor counter-offer negotiation draft ready to send.',
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs overflow-y-auto">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl w-full max-w-3xl shadow-2xl overflow-hidden my-8 transition-colors">
        {/* Header */}
        <div className="p-5 sm:p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-indigo-500/10 dark:bg-indigo-950/50 border border-indigo-500/20 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
              <Scale className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white">
                  Subcontractor Marketplace Benchmarking
                </h3>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 border border-indigo-300 dark:border-indigo-800">
                  Regional Cost Index
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Dynamic regional cost indexing to alert you when supplier quotes exceed local market medians.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Inputs */}
        <div className="p-5 sm:p-6 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 mb-1.5 flex items-center gap-1">
                <Briefcase className="w-3.5 h-3.5" />
                <span>Trade / Subcontractor Service</span>
              </label>
              <select
                value={selectedRole}
                onChange={(e) => setSelectedRole(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white text-xs font-semibold"
              >
                {ROLES.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 mb-1.5 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5" />
                <span>Market Region</span>
              </label>
              <select
                value={selectedRegion}
                onChange={(e) => setSelectedRegion(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white text-xs font-semibold"
              >
                {REGIONS.map((reg) => (
                  <option key={reg} value={reg}>
                    {reg}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 mb-1.5 flex items-center gap-1">
                <DollarSign className="w-3.5 h-3.5" />
                <span>Quoted Rate ($/day)</span>
              </label>
              <div className="flex gap-2">
                <input
                  type="number"
                  value={quotedRate}
                  onChange={(e) => setQuotedRate(Number(e.target.value))}
                  className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white text-xs font-mono font-bold"
                />
                <button
                  type="button"
                  onClick={handleRunBenchmark}
                  disabled={isAnalyzing}
                  className="px-3 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-950 text-xs font-bold shrink-0 hover:opacity-90 flex items-center justify-center min-w-[40px]"
                  title="Refresh Benchmark"
                >
                  {isAnalyzing ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <RefreshCw className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>
          </div>

          {/* Benchmark Intelligence Cards */}
          {benchmarkData && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                  <div className="text-[10px] uppercase font-bold text-slate-400">Supplier Quote</div>
                  <div className="font-mono text-lg font-black text-slate-900 dark:text-white mt-0.5">
                    {formatCurrency(benchmarkData.quotedRate, policy.currency)}
                  </div>
                  <div className="text-[10px] text-slate-500 mt-0.5">Submitted rate</div>
                </div>

                <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                  <div className="text-[10px] uppercase font-bold text-slate-400">Regional Median</div>
                  <div className="font-mono text-lg font-black text-emerald-600 dark:text-emerald-400 mt-0.5">
                    {formatCurrency(benchmarkData.regionalMedian, policy.currency)}
                  </div>
                  <div className="text-[10px] text-slate-500 mt-0.5">50th percentile</div>
                </div>

                <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                  <div className="text-[10px] uppercase font-bold text-slate-400">Market Range (Q1-Q3)</div>
                  <div className="font-mono text-xs font-black text-slate-900 dark:text-white mt-1.5">
                    ${benchmarkData.lowerQuartile} – ${benchmarkData.upperQuartile}
                  </div>
                  <div className="text-[10px] text-slate-500 mt-0.5">{selectedRegion}</div>
                </div>

                <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                  <div className="text-[10px] uppercase font-bold text-slate-400">Rate Assessment</div>
                  <div
                    className={`font-bold text-xs mt-1.5 ${
                      benchmarkData.variancePercent > 10
                        ? 'text-rose-600 dark:text-rose-400'
                        : 'text-emerald-600 dark:text-emerald-400'
                    }`}
                  >
                    {benchmarkData.variancePercent > 0 ? `+${benchmarkData.variancePercent}%` : `${benchmarkData.variancePercent}%`} vs Median
                  </div>
                  <span
                    className={`inline-block mt-0.5 px-1.5 py-0.2 rounded text-[9px] font-black uppercase ${
                      benchmarkData.assessment === 'PREMIUM_ABOVE_MARKET'
                        ? 'bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300'
                        : 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300'
                    }`}
                  >
                    {benchmarkData.assessment.replace('_', ' ')}
                  </span>
                </div>
              </div>

              {/* Assessment Summary Box */}
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                <strong className="text-slate-900 dark:text-white">Commercial Assessment:</strong> {benchmarkData.summary}
              </div>

              {/* Counter-Offer Negotiation Draft */}
              <div className="p-4 sm:p-5 rounded-2xl bg-slate-900 text-white border border-slate-800 space-y-3 shadow-md">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-emerald-400" />
                    <span className="font-extrabold text-xs text-white">AI Supplier Counter-Offer Negotiation Strategy</span>
                  </div>
                  <button
                    onClick={handleCopyEmail}
                    className="px-3 py-1 rounded-xl text-xs font-bold bg-slate-800 hover:bg-slate-700 text-slate-200 flex items-center gap-1.5 transition-colors"
                  >
                    {copiedDraft ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedDraft ? 'Copied!' : 'Copy Draft'}</span>
                  </button>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-950 text-slate-300 font-mono text-xs leading-relaxed whitespace-pre-line border border-slate-800/80">
                  {benchmarkData.negotiationEmailDraft}
                </div>

                {/* Key Levers */}
                <div className="space-y-1.5 pt-1">
                  <div className="text-[10px] uppercase font-bold text-slate-400">High-Leverage Tradeoffs to Offer</div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {benchmarkData.keyNegotiationLevers.map((lever, i) => (
                      <div key={i} className="p-2.5 rounded-xl bg-slate-800/60 border border-slate-700/60 text-[11px] text-slate-300">
                        • {lever}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-5 sm:p-6 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-slate-950/50">
          <div className="text-xs text-slate-500 dark:text-slate-400">
            Recommended Counter Target:{' '}
            <strong className="font-mono text-emerald-600 dark:text-emerald-400 font-black">
              {benchmarkData ? formatCurrency(benchmarkData.counterOfferRate, policy.currency) : '$540'}
            </strong>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
            >
              Close
            </button>
            {onApplyRate && benchmarkData && (
              <button
                type="button"
                onClick={() => {
                  onApplyRate(benchmarkData.counterOfferRate);
                  onClose();
                }}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-emerald-500 text-slate-950 hover:bg-emerald-400 shadow-md flex items-center gap-1.5 transition-transform active:scale-95"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Apply Benchmark Rate</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
