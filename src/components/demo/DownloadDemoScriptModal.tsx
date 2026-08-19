import React from 'react';
import { Download, FileText, CheckCircle2, Shield, Sparkles, Building2, Zap } from 'lucide-react';
import { useMargin } from '../../context/MarginContext';

export const DownloadDemoScriptModal: React.FC<{ isOpen: boolean; onClose: () => void }> = ({
  isOpen,
  onClose,
}) => {
  const { policy, addToast } = useMargin();

  if (!isOpen) return null;

  const downloadTextFile = (format: 'markdown' | 'json' | 'pdf_text') => {
    let filename = 'MARGIN_Commercial_Operating_System_Demo_Flow.md';
    let content = '';

    if (format === 'json') {
      filename = 'margin_demo_presentation_data.json';
      const demoData = {
        product: 'MARGIN Commercial Operating System',
        demo_title: '"This business is about to lose $730"',
        live_preview_url: 'https://ais-pre-shyvue54stgz35bjpn3orw-123668770786.europe-west2.run.app',
        steps: [
          {
            step: 1,
            title: 'The Underpriced Opportunity',
            context: 'Sterling & Co requests 300-guest luxury banquet AV & staging on a $3,200 fixed-budget target.',
            danger: 'Fixed job expenses will cost $3,930. Taking this raw request results in a $730 guaranteed cash loss (-22.8% margin).',
            action: 'Submit for MARGIN AI policy evaluation.',
          },
          {
            step: 2,
            title: 'Deterministic Job Economics Math',
            context: 'Raw expense math: Labour ($2,300) + Gear Hire ($880) + Transport ($350) + Sundries ($400) = $3,930 Base Direct Cost.',
            formula: 'Target Price = Direct Cost / (1 - 0.25 Minimum Margin Policy Floor) = $5,240 Target.',
            action: 'Calculate optimal commercial boundary.',
          },
          {
            step: 3,
            title: 'Gemini 3.7 Flash Sentinel Risk Evaluation',
            context: 'AI rejects the $3,200 proposal. Issues commercial counter-proposals.',
            options: [
              { option: 'Standard Scope at Protected Floor', price: '$4,950', margin: '20.6%', risk: 'Minimal' },
              { option: 'Descope Acoustics & Custom Stage Lighting', price: '$3,800', margin: '24.1%', risk: 'Low' },
              { option: 'Unqualified Walk-Away', price: 'Reject', margin: '0%', risk: 'Protects Capital' },
            ],
            action: 'Select Option 1 ($4,950 Protected Margin Quote).',
          },
          {
            step: 4,
            title: 'Quote Execution & Client Contract Lock',
            context: 'Approve quote #Q-2026-081 for $4,950 with 30% upfront deposit terms ($1,485).',
            action: 'Push to QuickBooks / Stripe deposit link and convert to Active Job.',
          },
          {
            step: 5,
            title: 'Active Job Sentinel & AI OCR Invoice Ingestion',
            context: 'In-flight freight bill arrives with +$160 after-hours loading dock surcharge ($480 total).',
            action: 'Scan with Gemini Flash Vision OCR. System auto-recalculates job margin from 25.3% to 22.0% and flags potential margin drift.',
          },
          {
            step: 6,
            title: 'Job Completion & Profit Autopsy Feedback Loop',
            context: 'Job closes at $4,950 revenue, $3,730 total spend, $1,220 realized net profit (24.6% margin).',
            learning: 'Learner agent updates future transport baselines for 300-guest venues to $360.',
            net_impact: 'Transformed a -$730 loss into a +$1,220 realized profit.',
          },
        ],
      };
      content = JSON.stringify(demoData, null, 2);
    } else {
      content = `# MARGIN Commercial Operating System — Live Demo & Presentation Walkthrough

**Demo Title**: *"This business is about to lose $730."*  
**Live Application URL**: [https://ais-pre-shyvue54stgz35bjpn3orw-123668770786.europe-west2.run.app](https://ais-pre-shyvue54stgz35bjpn3orw-123668770786.europe-west2.run.app)  
**System**: MARGIN (Deterministic Profit Math + Multi-Agent Commercial Safeguard Engine)

---

## 🎬 5-Minute Presentation Script & Slide-by-Slide Flow

### Step 1: The Underpriced Enquiry (The Problem)
* **What to Show**: Go to \`Enquiries & Pricing\` -> Open **Sterling & Co Gala** (\`opp_flagship\`).
* **The Pitch**:
  > *"Every production agency has received this enquiry: a high-profile luxury event with a fixed client budget of $3,200. Without MARGIN, a sales rep accepts it for relationship value. But behind the scenes, direct costs are $3,930. Accepting this job guarantees an immediate $730 cash loss (-22.8% margin)."*
* **Key Metric**: Deficit of -$730 on day one.

---

### Step 2: Deterministic Job Economics (The Math)
* **What to Show**: Click **"Calculate Fixed Math"** in the Opportunity Breakdown table.
* **The Pitch**:
  > *"MARGIN separates mathematical truth from wishful thinking. It calculates exact crew day-rates, gear rentals, and transport. To meet the agency's 25% minimum margin policy floor, the floor price must be $5,240."*
* **Cost Structure**:
  * Labour: $2,300 (Lead AV Tech + Stagehands)
  * Gear Hire: $880
  * Transport: $350
  * Sundries / Contingency: $400
  * **Direct Cost**: $3,930

---

### Step 3: Gemini 3.7 Flash Sentinel Risk Evaluation (The Intelligence)
* **What to Show**: Click **"Run Gemini Sentinel Evaluation"**.
* **The Pitch**:
  > *"Rather than a generic chatbot, MARGIN acts as a commercial gatekeeper. It evaluates the bid against company policy, flags risk parameters (weekend load-in, late deposit), and presents three qualified counter-strategies."*
* **3 Actionable Options**:
  1. **Option A (Recommended)**: Reprice full scope at **$4,950** (20.6% margin).
  2. **Option B (Descope)**: Strip custom lighting & staging down to **$3,800** (24.1% margin).
  3. **Option C (Walk Away)**: Protect working capital and reject the bid.

---

### Step 4: Quote Lock & Stripe Deposit Gate (The Execution)
* **What to Show**: Click **"Execute Quote for $4,950"** -> Approve & Convert to Job.
* **The Pitch**:
  > *"MARGIN locks the quote, automatically generates a Stripe 30% deposit link ($1,485), and establishes a strict load-in gate. No equipment leaves the warehouse until funds clear."*

---

### Step 5: AI OCR Bill Ingestion & Subcontractor Benchmarks (The Guard)
* **What to Show**: Go to \`Active Jobs\` -> Open **Sterling & Co Job** -> Click **"AI OCR Document Scan"**.
* **The Pitch**:
  > *"During execution, unexpected bills happen. When an expedited freight invoice arrives, MARGIN uses Gemini Multimodal OCR to parse the delivery receipt in seconds. It detects a +$160 after-hours loading dock fee (+50% variance) and updates the live job margin immediately."*
* **Subcontractor Benchmarking**: Show regional cost indexing comparing technician rates against local 50th-percentile medians.

---

### Step 6: Profit Autopsy & Continuous Memory Loop (The Outcome)
* **What to Show**: Go to \`Profit Autopsy\` or Step 6 of the Interactive Walkthrough.
* **The Pitch**:
  > *"At job completion, MARGIN compares predicted economics vs actual receipts. The final result: $4,950 revenue, $3,730 total spend, and $1,220 in realized, protected profit. The Learner Agent updates future baseline transport rates for 300-guest venues to $360. MARGIN doesn't just log data—it changes what happens next."*

---

## 📊 Summary Scorecard

| Metric | Without MARGIN | With MARGIN |
| :--- | :--- | :--- |
| **Accepted Price** | $3,200.00 | $4,950.00 |
| **Direct Costs** | $3,930.00 | $3,730.00 |
| **Gross Margin** | **-22.8%** | **+24.6%** |
| **Net Profit** | **-$730.00 (Loss)** | **+$1,220.00 (Profit)** |
| **Net Value Created** | — | **+$1,950.00** |

---
*Generated by MARGIN Commercial Operating System • Ready for Stakeholder & Investor Presentations*
`;
    }

    const blob = new Blob([content], { type: format === 'json' ? 'application/json' : 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    addToast({
      type: 'success',
      title: 'Demo Script Downloaded',
      message: `Downloaded ${filename} successfully.`,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs overflow-y-auto">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl w-full max-w-xl shadow-2xl overflow-hidden my-8 transition-colors">
        {/* Header */}
        <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 dark:bg-emerald-950/50 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
              <Download className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white">
                Download Demo Script & Flow Package
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Download the complete presentation script, slide-by-slide guide, and structured JSON data.
              </p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2">
            <div className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-emerald-500" />
              <span>What's Included in the Demo Package:</span>
            </div>
            <ul className="text-xs text-slate-600 dark:text-slate-400 space-y-1.5 list-disc pl-4">
              <li>Full 5-minute verbal presentation script & narrative arcs</li>
              <li>Step-by-step UI click sequence mapped to the live app</li>
              <li>Financial comparison table (-$730 loss vs +$1,220 profit)</li>
              <li>Live preview URL & technical stack documentation</li>
              <li>Machine-readable structured JSON format for automated slide tools</li>
            </ul>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <button
              onClick={() => downloadTextFile('markdown')}
              className="p-4 rounded-2xl bg-slate-900 dark:bg-white text-white dark:text-slate-950 hover:opacity-90 font-bold text-xs flex flex-col items-center justify-center gap-2 shadow-xs transition-transform active:scale-95"
            >
              <FileText className="w-5 h-5 text-emerald-400 dark:text-emerald-600" />
              <span>Download Markdown Script (.md)</span>
            </button>

            <button
              onClick={() => downloadTextFile('json')}
              className="p-4 rounded-2xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-900 dark:text-white font-bold text-xs flex flex-col items-center justify-center gap-2 border border-slate-200 dark:border-slate-700 transition-transform active:scale-95"
            >
              <Building2 className="w-5 h-5 text-indigo-500" />
              <span>Download Presentation JSON</span>
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 sm:p-6 border-t border-slate-100 dark:border-slate-800 flex items-center justify-end bg-slate-50/50 dark:bg-slate-950/50">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
