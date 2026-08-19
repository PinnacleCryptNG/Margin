// Pre-rendered SVG Vector Showcase Mockups for MARGIN
// Clean, instant 100% reliable image generation without browser canvas stalling

export interface ShowcaseSnap {
  id: string;
  name: string;
  category: string;
  description: string;
  svgContent: string;
  dataUrl?: string;
}

const svgToDataUrl = (svgString: string) => {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgString)}`;
};

export const getVectorSnapshots = (): ShowcaseSnap[] => {
  const snaps: Array<Omit<ShowcaseSnap, 'dataUrl'>> = [
    {
      id: 'snap_dashboard',
      name: 'Executive Commercial Control Room',
      category: 'Executive Overview',
      description: 'Real-time pipeline, locked margin health, cash runway, and policy compliance gauges.',
      svgContent: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 750" width="1200" height="750" style="background:#090d16;font-family:system-ui,-apple-system,sans-serif;">
        <defs>
          <linearGradient id="cardGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#141c2e"/>
            <stop offset="100%" stop-color="#0d1322"/>
          </linearGradient>
          <linearGradient id="emeraldGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#10b981"/>
            <stop offset="100%" stop-color="#059669"/>
          </linearGradient>
        </defs>

        <!-- Header -->
        <rect x="0" y="0" width="1200" height="70" fill="#0d1322" stroke="#1e293b" stroke-width="1"/>
        <circle cx="45" cy="35" r="14" fill="#10b981"/>
        <text x="70" y="42" fill="#ffffff" font-size="20" font-weight="900" letter-spacing="1">MARGIN</text>
        <text x="160" y="42" fill="#64748b" font-size="13" font-weight="600">COMMERCIAL OPERATING SYSTEM</text>
        <rect x="990" y="20" width="170" height="32" rx="8" fill="#10b981" fill-opacity="0.15" stroke="#10b981" stroke-width="1"/>
        <text x="1015" y="41" fill="#10b981" font-size="12" font-weight="700">● 25% POLICY ENFORCED</text>

        <!-- KPI Row -->
        <!-- Card 1 -->
        <rect x="40" y="100" width="260" height="130" rx="16" fill="url(#cardGrad)" stroke="#1e293b" stroke-width="1"/>
        <text x="65" y="135" fill="#94a3b8" font-size="12" font-weight="600">TOTAL QUOTED PIPELINE</text>
        <text x="65" y="180" fill="#ffffff" font-size="32" font-weight="800">$184,200</text>
        <text x="65" y="208" fill="#10b981" font-size="12" font-weight="700">↑ +14.2% vs last month</text>

        <!-- Card 2 -->
        <rect x="330" y="100" width="260" height="130" rx="16" fill="url(#cardGrad)" stroke="#1e293b" stroke-width="1"/>
        <text x="355" y="135" fill="#94a3b8" font-size="12" font-weight="600">REALIZED NET PROFIT</text>
        <text x="355" y="180" fill="#10b981" font-size="32" font-weight="800">$48,930</text>
        <text x="355" y="208" fill="#64748b" font-size="12" font-weight="600">26.5% Weighted Margin</text>

        <!-- Card 3 -->
        <rect x="620" y="100" width="260" height="130" rx="16" fill="url(#cardGrad)" stroke="#1e293b" stroke-width="1"/>
        <text x="645" y="135" fill="#94a3b8" font-size="12" font-weight="600">WORKING CAPITAL RUNWAY</text>
        <text x="645" y="180" fill="#38bdf8" font-size="32" font-weight="800">84 Days</text>
        <text x="645" y="208" fill="#38bdf8" font-size="12" font-weight="600">Safe Load-in Buffer</text>

        <!-- Card 4 -->
        <rect x="910" y="100" width="250" height="130" rx="16" fill="url(#cardGrad)" stroke="#1e293b" stroke-width="1"/>
        <text x="935" y="135" fill="#94a3b8" font-size="12" font-weight="600">REJECTED DEFICIT BIDS</text>
        <text x="935" y="180" fill="#f43f5e" font-size="32" font-weight="800">-$14,200</text>
        <text x="935" y="208" fill="#f43f5e" font-size="12" font-weight="700">Protected Cash Loss</text>

        <!-- Main Chart & Telemetry Area -->
        <rect x="40" y="260" width="700" height="440" rx="16" fill="url(#cardGrad)" stroke="#1e293b" stroke-width="1"/>
        <text x="70" y="300" fill="#ffffff" font-size="16" font-weight="800">Job Margin Distribution vs 25% Policy Floor</text>
        <line x1="70" y1="330" x2="700" y2="330" stroke="#334155" stroke-dasharray="4"/>
        <text x="70" y="325" fill="#10b981" font-size="11">Company Policy Floor (25.0%)</text>
        
        <!-- Bars -->
        <rect x="100" y="420" width="60" height="230" rx="6" fill="#10b981"/>
        <text x="110" y="405" fill="#ffffff" font-size="12" font-weight="700">31.2%</text>
        <text x="95" y="675" fill="#94a3b8" font-size="11">Gala 2026</text>

        <rect x="220" y="470" width="60" height="180" rx="6" fill="#10b981"/>
        <text x="230" y="455" fill="#ffffff" font-size="12" font-weight="700">26.8%</text>
        <text x="210" y="675" fill="#94a3b8" font-size="11">Tech Summit</text>

        <rect x="340" y="490" width="60" height="160" rx="6" fill="#f59e0b"/>
        <text x="350" y="475" fill="#ffffff" font-size="12" font-weight="700">22.4%</text>
        <text x="330" y="675" fill="#94a3b8" font-size="11">Automotive</text>

        <rect x="460" y="550" width="60" height="100" rx="6" fill="#f43f5e"/>
        <text x="470" y="535" fill="#ffffff" font-size="12" font-weight="700">14.1%</text>
        <text x="450" y="675" fill="#94a3b8" font-size="11">Fashion Wk</text>

        <rect x="580" y="390" width="60" height="260" rx="6" fill="#10b981"/>
        <text x="590" y="375" fill="#ffffff" font-size="12" font-weight="700">34.5%</text>
        <text x="575" y="675" fill="#94a3b8" font-size="11">Global Expo</text>

        <!-- Right Side Alerts -->
        <rect x="760" y="260" width="400" height="440" rx="16" fill="url(#cardGrad)" stroke="#1e293b" stroke-width="1"/>
        <text x="790" y="300" fill="#ffffff" font-size="16" font-weight="800">Commercial Sentinel Feed</text>
        
        <!-- Alert 1 -->
        <rect x="785" y="330" width="350" height="95" rx="12" fill="#1e293b" stroke="#f43f5e" stroke-width="1"/>
        <text x="805" y="360" fill="#f43f5e" font-size="13" font-weight="800">⚠️ Underpriced Bid Intercepted</text>
        <text x="805" y="385" fill="#94a3b8" font-size="11">Sterling &amp; Co Gala proposed $3,200.</text>
        <text x="805" y="405" fill="#cbd5e1" font-size="11" font-weight="600">Fixed Cost: $3,930 | Deficit: -$730</text>

        <!-- Alert 2 -->
        <rect x="785" y="445" width="350" height="95" rx="12" fill="#1e293b" stroke="#10b981" stroke-width="1"/>
        <text x="805" y="475" fill="#10b981" font-size="13" font-weight="800">✓ Stripe 30% Deposit Confirmed</text>
        <text x="805" y="500" fill="#94a3b8" font-size="11">Apex Robotics Job #JOB-881 ($4,500)</text>
        <text x="805" y="520" fill="#cbd5e1" font-size="11" font-weight="600">Load-in Gate Status: UNLOCKED</text>

        <!-- Alert 3 -->
        <rect x="785" y="560" width="350" height="115" rx="12" fill="#1e293b" stroke="#38bdf8" stroke-width="1"/>
        <text x="805" y="590" fill="#38bdf8" font-size="13" font-weight="800">🔍 OCR Freight Surcharge Flagged</text>
        <text x="805" y="615" fill="#94a3b8" font-size="11">Delivery Docket #INV-491 +$160 variance.</text>
        <text x="805" y="635" fill="#cbd5e1" font-size="11" font-weight="600">Recalculated Margin: 25.3% → 22.0%</text>
      </svg>`,
    },
    {
      id: 'snap_sentinel',
      name: 'Opportunity Pricing & Risk Sentinel',
      category: 'AI Pricing Engine',
      description: 'Deterministic expense breakdown and Gemini 3.7 Flash policy checks.',
      svgContent: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 750" width="1200" height="750" style="background:#090d16;font-family:system-ui,-apple-system,sans-serif;">
        <rect x="0" y="0" width="1200" height="70" fill="#0d1322" stroke="#1e293b" stroke-width="1"/>
        <text x="45" y="43" fill="#ffffff" font-size="18" font-weight="900">ENQUIRIES &amp; PRICING SENTINEL</text>
        <rect x="1000" y="18" width="160" height="34" rx="8" fill="#10b981" fill-opacity="0.2" stroke="#10b981" stroke-width="1"/>
        <text x="1025" y="40" fill="#10b981" font-size="12" font-weight="700">● SENTINEL ACTIVE</text>

        <!-- Left Table Area -->
        <rect x="40" y="100" width="620" height="610" rx="16" fill="#141c2e" stroke="#1e293b" stroke-width="1"/>
        <text x="70" y="145" fill="#ffffff" font-size="18" font-weight="800">Sterling &amp; Co — Luxury Banquet 2026</text>
        <text x="70" y="170" fill="#64748b" font-size="12">Client Budget Target: $3,200.00 (Fixed Proposal)</text>

        <!-- Cost Breakdown Table -->
        <rect x="70" y="195" width="560" height="340" rx="12" fill="#0d1322" stroke="#1e293b" stroke-width="1"/>
        <text x="90" y="225" fill="#94a3b8" font-size="12" font-weight="700">ITEM DESCRIPTION</text>
        <text x="380" y="225" fill="#94a3b8" font-size="12" font-weight="700">QTY / HRS</text>
        <text x="540" y="225" fill="#94a3b8" font-size="12" font-weight="700">DIRECT COST</text>
        <line x1="70" y1="240" x2="630" y2="240" stroke="#1e293b"/>

        <text x="90" y="275" fill="#ffffff" font-size="13">Lead AV &amp; Audio Engineer (10hr)</text>
        <text x="380" y="275" fill="#cbd5e1" font-size="13">1 @ $950</text>
        <text x="560" y="275" fill="#ffffff" font-size="13" font-weight="700">$950.00</text>

        <text x="90" y="320" fill="#ffffff" font-size="13">Stagehand Riggers (2 Crew, 8hr)</text>
        <text x="380" y="320" fill="#cbd5e1" font-size="13">2 @ $675</text>
        <text x="550" y="320" fill="#ffffff" font-size="13" font-weight="700">$1,350.00</text>

        <text x="90" y="365" fill="#ffffff" font-size="13">L-Acoustics PA &amp; Digital Console</text>
        <text x="380" y="365" fill="#cbd5e1" font-size="13">Package A</text>
        <text x="560" y="365" fill="#ffffff" font-size="13" font-weight="700">$880.00</text>

        <text x="90" y="410" fill="#ffffff" font-size="13">Dedicated 5T Sprinter Van Logistics</text>
        <text x="380" y="410" fill="#cbd5e1" font-size="13">2 Trips</text>
        <text x="560" y="410" fill="#ffffff" font-size="13" font-weight="700">$350.00</text>

        <text x="90" y="455" fill="#ffffff" font-size="13">Consumables &amp; Sundries</text>
        <text x="380" y="455" fill="#cbd5e1" font-size="13">Fixed</text>
        <text x="560" y="455" fill="#ffffff" font-size="13" font-weight="700">$400.00</text>
        <line x1="70" y1="480" x2="630" y2="480" stroke="#1e293b"/>

        <text x="90" y="515" fill="#94a3b8" font-size="13" font-weight="800">TOTAL BASE DIRECT EXPENSES</text>
        <text x="545" y="515" fill="#f43f5e" font-size="15" font-weight="900">$3,930.00</text>

        <!-- Bottom Warning -->
        <rect x="70" y="560" width="560" height="120" rx="12" fill="#f43f5e" fill-opacity="0.1" stroke="#f43f5e" stroke-width="1"/>
        <text x="95" y="595" fill="#f43f5e" font-size="15" font-weight="800">⚠️ IMMEDIATE COMMERCIAL VIOLATION</text>
        <text x="95" y="625" fill="#cbd5e1" font-size="12">Accepting client's $3,200 price guarantees a -$730.00 cash deficit (-22.8% margin).</text>
        <text x="95" y="650" fill="#94a3b8" font-size="12">Required price to maintain 25% policy floor: <tspan fill="#10b981" font-weight="800">$5,240.00</tspan></text>

        <!-- Right Side AI Analysis -->
        <rect x="690" y="100" width="470" height="610" rx="16" fill="#141c2e" stroke="#1e293b" stroke-width="1"/>
        <text x="720" y="145" fill="#38bdf8" font-size="16" font-weight="800">✨ Gemini 3.7 Flash Risk Sentinel</text>
        
        <!-- Option 1 -->
        <rect x="720" y="175" width="410" height="150" rx="12" fill="#10b981" fill-opacity="0.1" stroke="#10b981" stroke-width="1"/>
        <text x="740" y="205" fill="#10b981" font-size="14" font-weight="800">OPTION A: PROTECTED FLOOR QUOTE</text>
        <text x="740" y="235" fill="#ffffff" font-size="24" font-weight="900">$4,950.00</text>
        <text x="890" y="235" fill="#10b981" font-size="13" font-weight="700">20.6% Margin ($1,020 Profit)</text>
        <text x="740" y="270" fill="#94a3b8" font-size="11">Keeps full equipment &amp; staffing spec while safeguarding margin.</text>
        <rect x="740" y="285" width="150" height="28" rx="6" fill="#10b981"/>
        <text x="760" y="304" fill="#090d16" font-size="11" font-weight="800">SELECT &amp; LOCK QUOTE</text>

        <!-- Option 2 -->
        <rect x="720" y="340" width="410" height="140" rx="12" fill="#0d1322" stroke="#1e293b" stroke-width="1"/>
        <text x="740" y="370" fill="#cbd5e1" font-size="13" font-weight="700">OPTION B: DESCOPE ACOUSTICS</text>
        <text x="740" y="400" fill="#ffffff" font-size="22" font-weight="800">$3,800.00</text>
        <text x="880" y="400" fill="#38bdf8" font-size="13" font-weight="700">24.1% Margin ($915 Profit)</text>
        <text x="740" y="435" fill="#94a3b8" font-size="11">Replaces secondary stagehands with house-crew support.</text>

        <!-- Option 3 -->
        <rect x="720" y="495" width="410" height="95" rx="12" fill="#0d1322" stroke="#1e293b" stroke-width="1"/>
        <text x="740" y="525" fill="#f43f5e" font-size="13" font-weight="700">OPTION C: FORMAL WALK-AWAY</text>
        <text x="740" y="555" fill="#94a3b8" font-size="11">Issues automated professional declination to protect agency working capital.</text>
      </svg>`,
    },
    {
      id: 'snap_ocr',
      name: 'AI Multimodal OCR Docket Scanner',
      category: 'Expense Ledger & OCR',
      description: 'Real-time invoice ingestion and automatic margin leakage detection.',
      svgContent: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 750" width="1200" height="750" style="background:#090d16;font-family:system-ui,-apple-system,sans-serif;">
        <rect x="0" y="0" width="1200" height="70" fill="#0d1322" stroke="#1e293b" stroke-width="1"/>
        <text x="45" y="43" fill="#ffffff" font-size="18" font-weight="900">AI DOCUMENT SCANNER &amp; VARIANCE DETECTOR</text>
        <text x="1020" y="43" fill="#38bdf8" font-size="12" font-weight="700">GEMINI FLASH VISION</text>

        <!-- Left Scanned Receipt -->
        <rect x="40" y="100" width="450" height="610" rx="16" fill="#141c2e" stroke="#1e293b" stroke-width="1"/>
        <text x="70" y="140" fill="#94a3b8" font-size="12" font-weight="700">INPUT DOCUMENT (OCR PARSED)</text>
        
        <rect x="70" y="165" width="390" height="510" rx="10" fill="#f8fafc"/>
        <text x="100" y="210" fill="#0f172a" font-size="16" font-weight="900">APEX FREIGHT &amp; LOGISTICS</text>
        <text x="100" y="235" fill="#475569" font-size="11">Tax Invoice #INV-8839 • Delivery Date: 16-Aug</text>
        <line x1="100" y1="255" x2="430" y2="255" stroke="#cbd5e1"/>

        <text x="100" y="290" fill="#0f172a" font-size="12">Standard 5T Van Hire (Metro)</text>
        <text x="380" y="290" fill="#0f172a" font-size="12" font-weight="700">$320.00</text>

        <rect x="95" y="320" width="340" height="60" rx="6" fill="#fee2e2" stroke="#ef4444" stroke-width="1"/>
        <text x="105" y="345" fill="#b91c1c" font-size="12" font-weight="800">⚠️ AFTER-HOURS DOCK SURCHARGE</text>
        <text x="105" y="365" fill="#7f1d1d" font-size="11">Late night load-in fee (unbudgeted)</text>
        <text x="380" y="355" fill="#b91c1c" font-size="13" font-weight="900">+$160.00</text>

        <line x1="100" y1="400" x2="430" y2="400" stroke="#cbd5e1"/>
        <text x="100" y="435" fill="#0f172a" font-size="14" font-weight="900">TOTAL BILLED AMOUNT:</text>
        <text x="370" y="435" fill="#0f172a" font-size="16" font-weight="900">$480.00</text>

        <!-- Right Recalculation Engine -->
        <rect x="520" y="100" width="640" height="610" rx="16" fill="#141c2e" stroke="#1e293b" stroke-width="1"/>
        <text x="550" y="145" fill="#ffffff" font-size="18" font-weight="800">Live Budget Recalculation &amp; Margin Impact</text>

        <!-- Margin Shift Comparison -->
        <rect x="550" y="180" width="280" height="120" rx="12" fill="#0d1322" stroke="#1e293b" stroke-width="1"/>
        <text x="575" y="215" fill="#94a3b8" font-size="11" font-weight="600">INITIAL QUOTED MARGIN</text>
        <text x="575" y="260" fill="#10b981" font-size="32" font-weight="900">25.3%</text>
        <text x="575" y="285" fill="#64748b" font-size="11">Target Floor Satisfied</text>

        <rect x="850" y="180" width="280" height="120" rx="12" fill="#0d1322" stroke="#f43f5e" stroke-width="1"/>
        <text x="875" y="215" fill="#f43f5e" font-size="11" font-weight="700">RECALCULATED LIVE MARGIN</text>
        <text x="875" y="260" fill="#f43f5e" font-size="32" font-weight="900">22.0%</text>
        <text x="875" y="285" fill="#f43f5e" font-size="11">-3.3% Leakage Detected</text>

        <!-- Action Items -->
        <rect x="550" y="325" width="580" height="230" rx="12" fill="#0d1322" stroke="#1e293b" stroke-width="1"/>
        <text x="575" y="360" fill="#38bdf8" font-size="14" font-weight="800">Autonomous Commercial Mitigations</text>

        <text x="575" y="395" fill="#ffffff" font-size="13" font-weight="700">1. Draft Client Variation Notice (+$160.00)</text>
        <text x="575" y="415" fill="#94a3b8" font-size="11">Venue delayed dock access until 22:00. Pre-drafted addendum ready to send.</text>

        <text x="575" y="455" fill="#ffffff" font-size="13" font-weight="700">2. Absorb via $400 Sundries Cushion</text>
        <text x="575" y="475" fill="#94a3b8" font-size="11">Remaining contingency drops to $240.00. No client dispute required.</text>

        <text x="575" y="515" fill="#ffffff" font-size="13" font-weight="700">3. Update Subcontractor Baseline Model</text>
        <text x="575" y="535" fill="#94a3b8" font-size="11">Learner agent registers +$160 night loading for this venue in future bids.</text>
      </svg>`,
    },
    {
      id: 'snap_integrations',
      name: 'ERP & Banking Webhook Hub',
      category: 'Sync & Infrastructure',
      description: 'Two-way sync for QuickBooks, Xero, Stripe, and HMAC security.',
      svgContent: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 750" width="1200" height="750" style="background:#090d16;font-family:system-ui,-apple-system,sans-serif;">
        <rect x="0" y="0" width="1200" height="70" fill="#0d1322" stroke="#1e293b" stroke-width="1"/>
        <text x="45" y="43" fill="#ffffff" font-size="18" font-weight="900">ERP &amp; FINANCIAL WEBHOOK INTEGRATIONS</text>
        <text x="1000" y="43" fill="#10b981" font-size="12" font-weight="700">● 3/3 SYSTEMS CONNECTED</text>

        <!-- 3 Cards -->
        <!-- QuickBooks -->
        <rect x="40" y="100" width="360" height="200" rx="16" fill="#141c2e" stroke="#1e293b" stroke-width="1"/>
        <circle cx="75" cy="140" r="16" fill="#2ca01c"/>
        <text x="105" y="145" fill="#ffffff" font-size="16" font-weight="800">QuickBooks Online</text>
        <text x="75" y="180" fill="#94a3b8" font-size="12">Estimates &amp; Invoices Sync: Enabled</text>
        <text x="75" y="205" fill="#94a3b8" font-size="12">Chart of Accounts: Direct Sync</text>
        <rect x="75" y="235" width="140" height="26" rx="6" fill="#10b981" fill-opacity="0.2"/>
        <text x="90" y="252" fill="#10b981" font-size="11" font-weight="700">✓ 2-Way Sync Active</text>

        <!-- Xero -->
        <rect x="420" y="100" width="360" height="200" rx="16" fill="#141c2e" stroke="#1e293b" stroke-width="1"/>
        <circle cx="455" cy="140" r="16" fill="#13b5ea"/>
        <text x="485" y="145" fill="#ffffff" font-size="16" font-weight="800">Xero Accounting</text>
        <text x="455" y="180" fill="#94a3b8" font-size="12">Bills &amp; Expenses Pull: Real-time</text>
        <text x="455" y="205" fill="#94a3b8" font-size="12">Job Tracking Categories: Mapped</text>
        <rect x="455" y="235" width="140" height="26" rx="6" fill="#10b981" fill-opacity="0.2"/>
        <text x="470" y="252" fill="#10b981" font-size="11" font-weight="700">✓ Ledger Connected</text>

        <!-- Stripe -->
        <rect x="800" y="100" width="360" height="200" rx="16" fill="#141c2e" stroke="#1e293b" stroke-width="1"/>
        <circle cx="835" cy="140" r="16" fill="#635bff"/>
        <text x="865" y="145" fill="#ffffff" font-size="16" font-weight="800">Stripe Payments</text>
        <text x="835" y="180" fill="#94a3b8" font-size="12">Deposit Links: Auto-Generated</text>
        <text x="835" y="205" fill="#94a3b8" font-size="12">Webhook: payment_intent.succeeded</text>
        <rect x="835" y="235" width="160" height="26" rx="6" fill="#635bff" fill-opacity="0.2"/>
        <text x="850" y="252" fill="#a5b4fc" font-size="11" font-weight="700">✓ Load-in Gate Guard</text>

        <!-- Webhook Audit Feed -->
        <rect x="40" y="320" width="1120" height="390" rx="16" fill="#141c2e" stroke="#1e293b" stroke-width="1"/>
        <text x="70" y="360" fill="#ffffff" font-size="16" font-weight="800">Real-Time Commercial Event Audit Stream</text>
        
        <rect x="70" y="385" width="1060" height="60" rx="8" fill="#0d1322" stroke="#1e293b" stroke-width="1"/>
        <circle cx="100" cy="415" r="8" fill="#10b981"/>
        <text x="125" y="418" fill="#ffffff" font-size="13" font-weight="700">stripe.payment_intent.succeeded</text>
        <text x="450" y="418" fill="#94a3b8" font-size="12">$1,485.00 deposit received for #JOB-881 (Sterling &amp; Co)</text>
        <text x="960" y="418" fill="#10b981" font-size="12" font-weight="700">LOAD-IN UNLOCKED</text>

        <rect x="70" y="460" width="1060" height="60" rx="8" fill="#0d1322" stroke="#1e293b" stroke-width="1"/>
        <circle cx="100" cy="490" r="8" fill="#38bdf8"/>
        <text x="125" y="493" fill="#ffffff" font-size="13" font-weight="700">quickbooks.estimate.created</text>
        <text x="450" y="493" fill="#94a3b8" font-size="12">Estimate #EST-2026-081 synced to QB Ledger ($4,950.00)</text>
        <text x="980" y="493" fill="#38bdf8" font-size="12" font-weight="700">SYNCHRONIZED</text>

        <rect x="70" y="535" width="1060" height="60" rx="8" fill="#0d1322" stroke="#1e293b" stroke-width="1"/>
        <circle cx="100" cy="565" r="8" fill="#f59e0b"/>
        <text x="125" y="568" fill="#ffffff" font-size="13" font-weight="700">xero.bill.received</text>
        <text x="450" y="568" fill="#94a3b8" font-size="12">Vendor Invoice #INV-491 logged ($480.00 freight &amp; dock)</text>
        <text x="970" y="568" fill="#f59e0b" font-size="12" font-weight="700">VARIANCE FLAGGED</text>
      </svg>`,
    },
    {
      id: 'snap_autopsy',
      name: 'Post-Mortem Profit Autopsy & Memory Loop',
      category: 'Continuous Intelligence',
      description: 'Variance analysis between quoted vs actuals and feedback loop.',
      svgContent: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 750" width="1200" height="750" style="background:#090d16;font-family:system-ui,-apple-system,sans-serif;">
        <rect x="0" y="0" width="1200" height="70" fill="#0d1322" stroke="#1e293b" stroke-width="1"/>
        <text x="45" y="43" fill="#ffffff" font-size="18" font-weight="900">PROFIT AUTOPSY &amp; CONTINUOUS LEARNING</text>
        <text x="1000" y="43" fill="#10b981" font-size="12" font-weight="700">MEMORY LOOP ACTIVE</text>

        <!-- Final Outcome Banner -->
        <rect x="40" y="100" width="1120" height="120" rx="16" fill="#10b981" fill-opacity="0.1" stroke="#10b981" stroke-width="1"/>
        <text x="70" y="145" fill="#10b981" font-size="16" font-weight="800">✓ FINAL POST-MORTEM RESULT: STERLING &amp; CO GALA</text>
        <text x="70" y="185" fill="#ffffff" font-size="28" font-weight="900">+$1,220.00 Net Realized Profit</text>
        <text x="500" y="185" fill="#10b981" font-size="20" font-weight="800">(24.6% Protected Margin)</text>
        <text x="850" y="185" fill="#38bdf8" font-size="14" font-weight="700">Net Value Saved: +$1,950.00</text>

        <!-- Left Breakdown -->
        <rect x="40" y="240" width="540" height="470" rx="16" fill="#141c2e" stroke="#1e293b" stroke-width="1"/>
        <text x="70" y="280" fill="#ffffff" font-size="16" font-weight="800">Quoted vs Actual Spend Comparison</text>

        <text x="70" y="330" fill="#94a3b8" font-size="13">Category</text>
        <text x="260" y="330" fill="#94a3b8" font-size="13">Quoted</text>
        <text x="370" y="330" fill="#94a3b8" font-size="13">Actual</text>
        <text x="470" y="330" fill="#94a3b8" font-size="13">Variance</text>
        <line x1="70" y1="345" x2="550" y2="345" stroke="#1e293b"/>

        <text x="70" y="385" fill="#ffffff" font-size="13">Technician Labor</text>
        <text x="260" y="385" fill="#cbd5e1" font-size="13">$2,300</text>
        <text x="370" y="385" fill="#cbd5e1" font-size="13">$2,300</text>
        <text x="470" y="385" fill="#10b981" font-size="13" font-weight="700">$0 (0%)</text>

        <text x="70" y="435" fill="#ffffff" font-size="13">Equipment Rental</text>
        <text x="260" y="435" fill="#cbd5e1" font-size="13">$880</text>
        <text x="370" y="435" fill="#cbd5e1" font-size="13">$790</text>
        <text x="470" y="435" fill="#10b981" font-size="13" font-weight="700">-$90 (-10%)</text>

        <text x="70" y="485" fill="#ffffff" font-size="13">Transport &amp; Freight</text>
        <text x="260" y="485" fill="#cbd5e1" font-size="13">$350</text>
        <text x="370" y="485" fill="#cbd5e1" font-size="13">$480</text>
        <text x="470" y="485" fill="#f43f5e" font-size="13" font-weight="700">+$130 (+37%)</text>

        <text x="70" y="535" fill="#ffffff" font-size="13">Contingency Used</text>
        <text x="260" y="535" fill="#cbd5e1" font-size="13">$400</text>
        <text x="370" y="535" fill="#cbd5e1" font-size="13">$160</text>
        <text x="470" y="535" fill="#10b981" font-size="13" font-weight="700">-$240 Saved</text>

        <!-- Right Autonomous Learning -->
        <rect x="610" y="240" width="550" height="470" rx="16" fill="#141c2e" stroke="#1e293b" stroke-width="1"/>
        <text x="640" y="280" fill="#38bdf8" font-size="16" font-weight="800">🧠 Autonomous Continuous Memory Updates</text>

        <rect x="640" y="310" width="490" height="110" rx="12" fill="#0d1322" stroke="#1e293b" stroke-width="1"/>
        <text x="665" y="345" fill="#ffffff" font-size="14" font-weight="700">1. Baseline Freight Rate Auto-Calibrated</text>
        <text x="665" y="375" fill="#94a3b8" font-size="12">Increased future logistics unit rate for 300+ guest venues from $350 → <tspan fill="#38bdf8" font-weight="700">$480</tspan>.</text>

        <rect x="640" y="435" width="490" height="110" rx="12" fill="#0d1322" stroke="#1e293b" stroke-width="1"/>
        <text x="665" y="470" fill="#ffffff" font-size="14" font-weight="700">2. Client Scorecard Upgraded: Sterling &amp; Co</text>
        <text x="665" y="500" fill="#94a3b8" font-size="12">Client accepted protected floor pricing ($4,950). Health rating upgraded to <tspan fill="#10b981" font-weight="700">Grade A (Profitable)</tspan>.</text>

        <rect x="640" y="560" width="490" height="120" rx="12" fill="#10b981" fill-opacity="0.15" stroke="#10b981" stroke-width="1"/>
        <text x="665" y="595" fill="#10b981" font-size="14" font-weight="800">Ready to export to Investor Pitch Deck</text>
        <text x="665" y="625" fill="#cbd5e1" font-size="12">All metrics validated by deterministic math engine.</text>
      </svg>`,
    },
  ];

  return snaps.map((s) => ({
    ...s,
    dataUrl: svgToDataUrl(s.svgContent),
  }));
};
