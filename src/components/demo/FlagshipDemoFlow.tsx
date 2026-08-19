import React, { useState } from 'react';
import { useMargin } from '../../context/MarginContext';
import {
  Sparkles,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  AlertTriangle,
  RotateCcw,
  Zap,
  TrendingUp,
  DollarSign,
  ShieldCheck,
  Brain,
  FileCheck,
  ChevronRight,
  Download,
} from 'lucide-react';
import { formatCurrency } from '../../lib/economics';
import { DownloadDemoScriptModal } from './DownloadDemoScriptModal';
import confetti from 'canvas-confetti';

export const FlagshipDemoFlow: React.FC = () => {
  const {
    demoStep,
    setDemoStep,
    nextDemoStep,
    resetDemo,
    policy,
    opportunities,
    createQuoteFromOpportunity,
    approveQuote,
    convertQuoteToJob,
    resolveJobRisk,
    addScopeChangeToJob,
    approveScopeChange,
    runAutopsyForJob,
    setActiveTab,
    setActiveJobId,
    setActiveOpportunityId,
  } = useMargin();

  const [showDownloadModal, setShowDownloadModal] = useState(false);

  const opp = opportunities.find((o) => o.id === 'opp_flagship') || opportunities[0];

  const handleStep4Approve = () => {
    const q = createQuoteFromOpportunity('opp_flagship', 4950);
    approveQuote(q.id);
    confetti({ particleCount: 40 });
    nextDemoStep();
  };

  const handleStep5ConvertAndRisk = () => {
    const createdQuoteId = opp.quoteId;
    if (createdQuoteId) {
      convertQuoteToJob(createdQuoteId);
    }
    nextDemoStep();
  };

  return (
    <div className="p-6 sm:p-8 max-w-4xl mx-auto space-y-6">
      {/* Header with Step Indicator */}
      <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xs transition-colors">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-5">
          <div>
            <div className="text-xs uppercase tracking-widest font-extrabold text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              Flagship Commercial Intelligence Slice
            </div>
            <h2 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight mt-1">
              "This business is about to lose $730."
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Follow how MARGIN turns an underpriced enquiry into a calculated decision, protected execution, and learned outcome.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowDownloadModal(true)}
              className="px-3.5 py-1.5 text-xs font-bold text-slate-900 dark:text-slate-100 bg-emerald-100 dark:bg-emerald-950/80 border border-emerald-300 dark:border-emerald-800 hover:bg-emerald-200 dark:hover:bg-emerald-900 rounded-xl flex items-center gap-1.5 transition-transform active:scale-95"
              title="Download presentation script & flow data"
            >
              <Download className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              <span>Download Demo Script</span>
            </button>
            <button
              onClick={resetDemo}
              className="px-3 py-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-xl flex items-center gap-1 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
            <span className="text-xs font-mono font-bold text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-950 px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-800">
              Step {demoStep} of 6
            </span>
          </div>
        </div>

        {/* 6-Step Visual Timeline */}
        <div className="grid grid-cols-2 md:grid-cols-6 gap-2 pt-5">
          {[
            { step: 1, title: '1. The Enquiry' },
            { step: 2, title: '2. Economics' },
            { step: 3, title: '3. Gemini AI' },
            { step: 4, title: '4. Execute Quote' },
            { step: 5, title: '5. Sentinel Risk' },
            { step: 6, title: '6. Profit Autopsy' },
          ].map((item) => (
            <button
              key={item.step}
              onClick={() => setDemoStep(item.step)}
              className={`p-2.5 rounded-xl text-left transition-all ${
                demoStep === item.step
                  ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-950 font-bold shadow-xs'
                  : demoStep > item.step
                  ? 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 font-semibold border border-emerald-200 dark:border-emerald-800'
                  : 'bg-slate-50 dark:bg-slate-950 text-slate-400 dark:text-slate-500 border border-slate-200/60 dark:border-slate-800'
              }`}
            >
              <div className="text-[10px] font-mono leading-none">
                {demoStep > item.step ? '✓ DONE' : `STEP 0${item.step}`}
              </div>
              <div className="text-xs truncate mt-1">{item.title}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Step Content Cards */}

      {/* STEP 1: The Enquiry */}
      {demoStep === 1 && (
        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-4 transition-colors">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
            <span className="w-2 h-2 rounded-full bg-sky-500" />
            Step 1 • Business Event: Customer Enquiry Arrives
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2">
            <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">Inbound Message from Sarah & Liam Jenkins:</div>
            <p className="text-sm font-medium text-slate-900 dark:text-white italic">
              "Hi! We need comprehensive staging and floral decoration for our 300-person wedding reception on September 20.
              Our total budget is $4,200. Can you handle this?"
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/60 text-xs text-amber-900 dark:text-amber-200 leading-relaxed">
            <strong>The Problem:</strong> Most owners do mental math: "$4,200 sounds like a lot of money, and the date is open. Let's take it!"
            Without deterministic pricing intelligence, the business loses money before the contract is even signed.
          </div>

          <div className="flex justify-end pt-2">
            <button
              onClick={nextDemoStep}
              className="px-5 py-2.5 rounded-xl text-xs font-bold bg-slate-900 dark:bg-white text-white dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-slate-100 shadow-xs flex items-center gap-2 transition-all"
            >
              <span>Next: MARGIN Calculates Deterministic Economics</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 2: Deterministic Economics */}
      {demoStep === 2 && (
        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-5 transition-colors">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            Step 2 • Deterministic Hard Cost Calculation
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
              <span className="text-[10px] uppercase font-bold text-slate-400">Materials & Lumber</span>
              <div className="font-mono text-base font-black text-slate-900 dark:text-white mt-1">$1,450</div>
            </div>
            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
              <span className="text-[10px] uppercase font-bold text-slate-400">Carpentry Crew</span>
              <div className="font-mono text-base font-black text-slate-900 dark:text-white mt-1">$1,100</div>
            </div>
            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
              <span className="text-[10px] uppercase font-bold text-slate-400">Floral Supplier</span>
              <div className="font-mono text-base font-black text-slate-900 dark:text-white mt-1">$850</div>
            </div>
            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
              <span className="text-[10px] uppercase font-bold text-slate-400">Freight & Transport</span>
              <div className="font-mono text-base font-black text-slate-900 dark:text-white mt-1">$300</div>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/60 flex items-start gap-4">
            <AlertTriangle className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
            <div className="space-y-1 text-xs">
              <div className="font-bold text-rose-950 dark:text-rose-200">
                Deterministic Output: Total Hard Cost = $3,700
              </div>
              <div className="text-rose-900 dark:text-rose-300 leading-relaxed">
                At customer's budget of $4,200, profit is only $500 (11.9% margin).
                Your commercial policy requires minimum {policy.minimumMarginPercent}% margin ($1,233 profit).
                <br />
                <strong className="text-rose-950 dark:text-white font-mono">
                  Minimum Profitable Price = $4,933. Margin Deficit: -$733.
                </strong>
              </div>
            </div>
          </div>

          <div className="flex justify-between pt-2">
            <button
              onClick={() => setDemoStep(1)}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700"
            >
              Previous
            </button>
            <button
              onClick={nextDemoStep}
              className="px-5 py-2.5 rounded-xl text-xs font-bold bg-slate-900 dark:bg-white text-white dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-slate-100 shadow-xs flex items-center gap-2"
            >
              <span>Next: Gemini PRISM Evaluates Commercial Strategy</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 3: Gemini AI Reasoning */}
      {demoStep === 3 && (
        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-4 transition-colors">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
            <span className="w-2 h-2 rounded-full bg-purple-500" />
            Step 3 • Gemini PRISM Strategy & Negotiation Formulation
          </div>

          <div className="p-5 rounded-2xl bg-purple-50 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-900/60 space-y-3 text-xs">
            <div className="flex items-center justify-between">
              <div className="font-bold text-sm text-purple-950 dark:text-purple-200 flex items-center gap-2">
                <Brain className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                <span>PRISM Recommendation: NEGOTIATE with Anchored Counter-Offer</span>
              </div>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-purple-200 text-purple-900 dark:bg-purple-900 dark:text-purple-200">
                Confidence: 94%
              </span>
            </div>

            <div className="text-purple-900 dark:text-purple-300 leading-relaxed">
              "Customer Sarah Jenkins represents high referral potential. Rather than outright rejecting, anchor to $4,950 (+17.8% over budget) by detailing the 16-person crew and custom archway framing."
            </div>

            <div className="p-3 bg-white dark:bg-slate-950 rounded-xl border border-purple-100 dark:border-purple-900/60 font-mono text-[11px] text-slate-800 dark:text-slate-200 leading-relaxed">
              "Hi Sarah, thank you for reaching out! To deliver the full architectural staging and premium floral density for 300 guests, our standard package is $4,950. Alternatively, we can adapt floral varieties to match your $4,200 budget without sacrificing the structural backdrop."
            </div>
          </div>

          <div className="flex justify-between pt-2">
            <button
              onClick={() => setDemoStep(2)}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700"
            >
              Previous
            </button>
            <button
              onClick={nextDemoStep}
              className="px-5 py-2.5 rounded-xl text-xs font-bold bg-slate-900 dark:bg-white text-white dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-slate-100 shadow-xs flex items-center gap-2"
            >
              <span>Next: Execute Commercial Quote ($4,950)</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 4: Execute Quote */}
      {demoStep === 4 && (
        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-4 transition-colors">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            Step 4 • Quote Generated & Client Confirms at $4,950
          </div>

          <div className="p-5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/60 space-y-3">
            <div className="flex items-center justify-between">
              <div className="font-bold text-sm text-emerald-950 dark:text-emerald-200">
                Commercial Proposal Approved by Client
              </div>
              <span className="font-mono text-base font-black text-emerald-700 dark:text-emerald-400">
                $4,950 (25.3% Margin)
              </span>
            </div>

            <p className="text-xs text-emerald-900 dark:text-emerald-300 leading-relaxed">
              Client accepted the counter-offer and wired the 30% deposit ($1,485).
              The job is now locked in production with guaranteed profit protection.
            </p>
          </div>

          <div className="flex justify-between pt-2">
            <button
              onClick={() => setDemoStep(3)}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700"
            >
              Previous
            </button>
            <button
              onClick={handleStep5ConvertAndRisk}
              className="px-5 py-2.5 rounded-xl text-xs font-bold bg-slate-900 dark:bg-white text-white dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-slate-100 shadow-xs flex items-center gap-2"
            >
              <span>Next: Convert to Active Job & Sentinel Risk Detection</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 5: Sentinel Risk Detection */}
      {demoStep === 5 && (
        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-4 transition-colors">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
            <span className="w-2 h-2 rounded-full bg-rose-500" />
            Step 5 • Live Operations: Sentinel Detects Margin Leakage
          </div>

          <div className="p-5 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/60 space-y-3">
            <div className="flex items-center justify-between">
              <div className="font-bold text-sm text-rose-950 dark:text-rose-200 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-rose-600 dark:text-rose-400" />
                <span>SENTINEL Alert: Supplier Surcharge +$340</span>
              </div>
              <span className="text-xs font-bold text-rose-800 dark:text-rose-300 bg-rose-100 dark:bg-rose-900/80 px-2 py-0.5 rounded-lg">
                Margin Risk: 21.8%
              </span>
            </div>

            <p className="text-xs text-rose-900 dark:text-rose-300 leading-relaxed">
              During execution, primary floral vendor issued a +$340 freight surcharge notice.
              SENTINEL immediately identified the margin breach and recommended switching remaining centerpieces to pre-vetted backup vendor 'Verdant Wholesale' saving $310.
            </p>

            <button
              onClick={() => {
                confetti({ particleCount: 30 });
                nextDemoStep();
              }}
              className="w-full py-2.5 rounded-xl text-xs font-bold bg-slate-900 dark:bg-white text-white dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-slate-100 shadow-xs flex items-center justify-center gap-2 transition-all"
            >
              <span>Approve Intervention: Switch to Verdant Wholesale (Recovers $310)</span>
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            </button>
          </div>

          <div className="flex justify-between pt-2">
            <button
              onClick={() => setDemoStep(4)}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700"
            >
              Previous
            </button>
          </div>
        </div>
      )}

      {/* STEP 6: Profit Autopsy & Learning Loop */}
      {demoStep === 6 && (
        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-4 transition-colors">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            Step 6 • Job Completion: Profit Autopsy & Business Memory Learning
          </div>

          <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 text-white space-y-3">
            <div className="flex items-center justify-between">
              <div className="font-bold text-sm text-white">Profit Autopsy: Predicted vs Actual</div>
              <span className="text-xs font-bold bg-emerald-500 text-slate-950 px-2 py-0.5 rounded-lg">
                COMPLETED
              </span>
            </div>

            <div className="grid grid-cols-3 gap-3 text-center py-2">
              <div className="p-2 rounded-xl bg-slate-900 border border-slate-800">
                <div className="text-[10px] text-slate-400 uppercase font-semibold">Predicted Profit</div>
                <div className="text-base font-bold text-white mt-0.5">$1,250 (25.3%)</div>
              </div>
              <div className="p-2 rounded-xl bg-slate-900 border border-slate-800">
                <div className="text-[10px] text-slate-400 uppercase font-semibold">Actual Profit</div>
                <div className="text-base font-bold text-emerald-400 mt-0.5">$1,220 (24.6%)</div>
              </div>
              <div className="p-2 rounded-xl bg-slate-900 border border-slate-800">
                <div className="text-[10px] text-slate-400 uppercase font-semibold">Net Variance</div>
                <div className="text-base font-bold text-slate-200 mt-0.5">-$30</div>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-800 text-xs text-slate-300 space-y-1">
              <div className="font-semibold text-emerald-400">LEARNER Agent Feedback Loop:</div>
              <div>• Saved $310 by executing SENTINEL vendor switch in mid-flight.</div>
              <div>• Updated future transport baseline for 300-guest venues to $360.</div>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/60 text-xs text-emerald-950 dark:text-emerald-200 font-medium">
            <strong>Outcome:</strong> MARGIN didn't just log data. It changed what happened next — turning a potential $730 deficit into $1,220 in realized, protected profit.
          </div>

          <div className="flex justify-between pt-2">
            <button
              onClick={() => setDemoStep(1)}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 flex items-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Replay Demo Flow</span>
            </button>
            <button
              onClick={() => setActiveTab('overview')}
              className="px-5 py-2.5 rounded-xl text-xs font-bold bg-slate-900 dark:bg-white text-white dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-slate-100 shadow-xs transition-all"
            >
              Return to Executive Overview
            </button>
          </div>
        </div>
      )}

      {/* Download Demo Flow Modal */}
      <DownloadDemoScriptModal
        isOpen={showDownloadModal}
        onClose={() => setShowDownloadModal(false)}
      />
    </div>
  );
};
