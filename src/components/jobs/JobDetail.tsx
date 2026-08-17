import React, { useState } from 'react';
import { useMargin } from '../../context/MarginContext';
import {
  ArrowLeft,
  Briefcase,
  AlertTriangle,
  CheckCircle2,
  Plus,
  DollarSign,
  ShieldAlert,
  RotateCcw,
  Zap,
  Clock,
  Layers,
  Sparkles,
  Check,
  ChevronRight,
  TrendingUp,
  Camera,
  UploadCloud,
} from 'lucide-react';
import { formatCurrency } from '../../lib/economics';
import { OcrExpenseScannerModal } from '../ocr/OcrExpenseScannerModal';

export const JobDetail: React.FC = () => {
  const {
    jobs,
    activeJobId,
    setActiveTab,
    resolveJobRisk,
    addExpenseToJob,
    addScopeChangeToJob,
    approveScopeChange,
    runAutopsyForJob,
    policy,
  } = useMargin();

  const [showExpenseModal, setShowExpenseModal] = useState(false);
  const [showScopeModal, setShowScopeModal] = useState(false);
  const [showOcrModal, setShowOcrModal] = useState(false);

  // Expense form state
  const [expCategory, setExpCategory] = useState<'materials' | 'labour' | 'transport' | 'suppliers' | 'other'>('suppliers');
  const [expDescription, setExpDescription] = useState('');
  const [expAmount, setExpAmount] = useState(340);
  const [expVendor, setExpVendor] = useState('');

  // Scope Change form state
  const [scopeTitle, setScopeTitle] = useState('Add 4 DMX Lighting Trusses & Gobo Projector');
  const [scopeDescription, setScopeDescription] = useState('Client requested dramatic lighting enhancement for afterparty zone.');
  const [scopeMaterials, setScopeMaterials] = useState(180);
  const [scopeLabour, setScopeLabour] = useState(120);
  const [scopeTransport, setScopeTransport] = useState(40);
  const [scopeSuppliers, setScopeSuppliers] = useState(0);

  const job = jobs.find((j) => j.id === activeJobId);

  if (!job) {
    return (
      <div className="p-8 text-center text-slate-500">
        <p>No job selected.</p>
        <button onClick={() => setActiveTab('jobs')} className="mt-4 px-4 py-2 bg-slate-900 text-white rounded-lg text-xs">
          Back to Jobs
        </button>
      </div>
    );
  }

  const handleAddExpense = (e: React.FormEvent) => {
    e.preventDefault();
    addExpenseToJob(job.id, {
      category: expCategory,
      description: expDescription.trim() || `Extra ${expCategory} surcharge`,
      amount: expAmount,
      vendor: expVendor || 'Supplier',
      incurredAt: new Date().toISOString(),
    });
    setShowExpenseModal(false);
    setExpDescription('');
  };

  const handleAddScopeChange = (e: React.FormEvent) => {
    e.preventDefault();
    addScopeChangeToJob(job.id, {
      title: scopeTitle,
      description: scopeDescription,
      requestedBy: job.customerName,
      additionalCost: {
        materials: scopeMaterials,
        labour: scopeLabour,
        transport: scopeTransport,
        suppliers: scopeSuppliers,
        other: 0,
      },
    });
    setShowScopeModal(false);
  };

  const handleRunAutopsy = async () => {
    const autopsy = await runAutopsyForJob(job.id);
    if (autopsy) {
      setActiveTab('autopsy');
    }
  };

  const activeRisks = job.activeRisks.filter((r) => r.status === 'active');

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-6xl mx-auto space-y-6 sm:space-y-8">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4 transition-colors">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setActiveTab('jobs')}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 transition-colors min-h-[40px] min-w-[40px] flex items-center justify-center shadow-xs"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold text-slate-400">JOB #{job.id.slice(-6)}</span>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">{job.title}</h2>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Client: <strong className="text-slate-700 dark:text-slate-200">{job.customerName}</strong> • Revenue:{' '}
              <strong className="text-slate-700 dark:text-slate-200">{formatCurrency(job.revenue, policy.currency)}</strong>
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setShowOcrModal(true)}
            className="px-3.5 py-2 rounded-xl text-xs font-bold bg-emerald-500 text-slate-950 hover:bg-emerald-400 shadow-xs flex items-center gap-1.5 transition-transform active:scale-95 min-h-[38px]"
          >
            <Camera className="w-3.5 h-3.5" />
            <span>AI OCR Document Scan</span>
          </button>

          <button
            onClick={() => setShowExpenseModal(true)}
            className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 flex items-center gap-1.5 transition-colors min-h-[38px] shadow-xs"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Manual Expense</span>
          </button>

          <button
            onClick={() => setShowScopeModal(true)}
            className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-emerald-500/10 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30 hover:bg-emerald-500/20 flex items-center gap-1.5 transition-colors min-h-[38px]"
          >
            <Sparkles className="w-3.5 h-3.5 text-emerald-500" />
            <span>Scope Change Engine</span>
          </button>

          {job.status !== 'completed' && (
            <button
              onClick={handleRunAutopsy}
              className="px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-900 dark:bg-white text-white dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-slate-100 shadow-xs flex items-center gap-1.5 transition-transform active:scale-95 min-h-[38px]"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Complete & Run Autopsy</span>
            </button>
          )}
        </div>
      </div>

      {/* Sentinel Alerts Strip */}
      {activeRisks.length > 0 && (
        <div className="space-y-3">
          {activeRisks.map((risk) => (
            <div
              key={risk.id}
              className="p-4 sm:p-5 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 text-rose-950 dark:text-rose-200 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-xs"
            >
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-rose-100 dark:bg-rose-900/60 text-rose-700 dark:text-rose-300 flex items-center justify-center shrink-0 border border-rose-300 dark:border-rose-800">
                  <ShieldAlert className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-extrabold text-sm text-rose-950 dark:text-rose-100 flex items-center gap-2">
                    <span>SENTINEL RISK DETECTED: {risk.title}</span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-rose-200 dark:bg-rose-900 text-rose-900 dark:text-rose-200 uppercase">
                      {risk.severity}
                    </span>
                  </div>
                  <div className="text-xs text-rose-900 dark:text-rose-300 mt-1 leading-relaxed">
                    <strong>Recommended Commercial Intervention:</strong> {risk.recommendedIntervention}
                  </div>
                </div>
              </div>

              <button
                onClick={() => resolveJobRisk(job.id, risk.id, risk.recommendedIntervention)}
                className="px-4 py-2.5 rounded-xl text-xs font-bold bg-slate-900 dark:bg-white text-white dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-slate-100 shrink-0 shadow-xs flex items-center gap-1.5 transition-transform active:scale-95 min-h-[40px]"
              >
                <span>Approve & Execute Mitigation</span>
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 dark:text-emerald-600" />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Financial Health Overview Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs transition-colors">
          <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Total Contract Revenue</div>
          <div className="font-mono text-xl sm:text-2xl font-black text-slate-900 dark:text-white mt-1">
            {formatCurrency(job.revenue, policy.currency)}
          </div>
        </div>

        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs transition-colors">
          <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Actual Incurred Spend</div>
          <div className="font-mono text-xl sm:text-2xl font-black text-slate-900 dark:text-white mt-1">
            {formatCurrency(job.actualCost, policy.currency)}
          </div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">Budget: {formatCurrency(job.estimatedCost, policy.currency)}</div>
        </div>

        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs transition-colors">
          <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Projected Profit</div>
          <div className="font-mono text-xl sm:text-2xl font-black text-slate-900 dark:text-white mt-1">
            {formatCurrency(job.revenue - job.actualCost, policy.currency)}
          </div>
        </div>

        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs transition-colors">
          <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Projected Margin</div>
          <div
            className={`font-mono text-xl sm:text-2xl font-black mt-1 ${
              job.projectedMargin < policy.minimumMarginPercent ? 'text-rose-600 dark:text-rose-400' : 'text-emerald-600 dark:text-emerald-400'
            }`}
          >
            {job.projectedMargin}%
          </div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">Min Policy: {policy.minimumMarginPercent}%</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Expenses Stream */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs uppercase font-extrabold tracking-wider text-slate-900 dark:text-white">Logged Operational Expenses</h3>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowOcrModal(true)}
                className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1"
              >
                <Camera className="w-3 h-3" />
                <span>Scan Receipt</span>
              </button>
              <span className="text-xs text-slate-400">• {job.expenses.length} Entries</span>
            </div>
          </div>

          <div className="space-y-2">
            {job.expenses.map((exp) => (
              <div
                key={exp.id}
                className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs flex items-center justify-between text-xs transition-colors"
              >
                <div>
                  <div className="font-bold text-slate-900 dark:text-white">{exp.description}</div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 flex items-center gap-2">
                    <span className="capitalize px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 font-semibold">{exp.category}</span>
                    {exp.vendor && <span>Vendor: {exp.vendor}</span>}
                    <span>• {new Date(exp.incurredAt).toLocaleDateString()}</span>
                  </div>
                </div>

                <div className="text-right">
                  <div className="font-mono font-bold text-slate-900 dark:text-white text-sm">{formatCurrency(exp.amount, policy.currency)}</div>
                  {exp.variance && exp.variance > 0 && (
                    <div className="text-[10px] font-bold text-rose-600 dark:text-rose-400">
                      +${exp.variance} over allocation
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Scope Changes Engine */}
        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs uppercase font-extrabold tracking-wider text-slate-900 dark:text-white">Scope Changes & Addendums</h3>
            <button
              onClick={() => setShowScopeModal(true)}
              className="text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline min-h-[32px] flex items-center"
            >
              + Detect Scope Change
            </button>
          </div>

          {job.scopeChanges.length === 0 ? (
            <div className="p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center text-xs text-slate-400">
              No scope changes recorded for this job.
            </div>
          ) : (
            <div className="space-y-3">
              {job.scopeChanges.map((sc) => (
                <div key={sc.id} className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-3 text-xs transition-colors">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="font-bold text-slate-900 dark:text-white">{sc.title}</div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">{sc.description}</div>
                    </div>
                    <span
                      className={`px-2.5 py-0.5 rounded-md text-[10px] font-bold uppercase border ${
                        sc.status === 'approved_by_owner'
                          ? 'bg-emerald-100 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800'
                          : 'bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-300 border-amber-300 dark:border-amber-800'
                      }`}
                    >
                      {sc.status.replace(/_/g, ' ')}
                    </span>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800 space-y-1 text-[11px]">
                    <div className="flex justify-between">
                      <span className="text-slate-500 dark:text-slate-400">Incremental Cost:</span>
                      <span className="font-mono font-bold text-slate-900 dark:text-white">${sc.totalIncrementalCost}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500 dark:text-slate-400">Min Acceptable Price:</span>
                      <span className="font-mono font-bold text-slate-900 dark:text-white">${sc.minimumAcceptablePrice}</span>
                    </div>
                    <div className="flex justify-between font-bold text-emerald-700 dark:text-emerald-400">
                      <span>Recommended Change Order:</span>
                      <span className="font-mono">${sc.recommendedPrice}</span>
                    </div>
                  </div>

                  {sc.status === 'detected' && (
                    <button
                      onClick={() => approveScopeChange(job.id, sc.id)}
                      className="w-full py-2.5 rounded-xl text-xs font-bold bg-slate-900 dark:bg-white text-white dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-slate-100 shadow-xs transition-transform active:scale-98 min-h-[38px]"
                    >
                      Approve & Add +${sc.recommendedPrice} to Contract
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Expense Modal */}
      {showExpenseModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 w-full max-w-md rounded-2xl p-6 shadow-xl border border-slate-200 dark:border-slate-800 space-y-4">
            <h3 className="text-base font-extrabold text-slate-900 dark:text-white">Log Job Expense</h3>
            <form onSubmit={handleAddExpense} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Cost Category</label>
                <select
                  value={expCategory}
                  onChange={(e) => setExpCategory(e.target.value as any)}
                  className="w-full p-2.5 border border-slate-300 dark:border-slate-700 rounded-xl bg-white dark:bg-slate-950 text-slate-900 dark:text-white"
                >
                  <option value="materials">Materials</option>
                  <option value="labour">Labour / Overtime</option>
                  <option value="transport">Logistics / Transport</option>
                  <option value="suppliers">Suppliers / Vendors</option>
                  <option value="other">Other / Consumables</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Description</label>
                <input
                  type="text"
                  placeholder="e.g. Specialty Neon Glass Surcharge Notice"
                  value={expDescription}
                  onChange={(e) => setExpDescription(e.target.value)}
                  className="w-full p-2.5 border border-slate-300 dark:border-slate-700 rounded-xl bg-white dark:bg-slate-950 text-slate-900 dark:text-white"
                  required
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Amount ($)</label>
                <input
                  type="number"
                  value={expAmount}
                  onChange={(e) => setExpAmount(Number(e.target.value))}
                  className="w-full p-2.5 border border-slate-300 dark:border-slate-700 rounded-xl bg-white dark:bg-slate-950 text-slate-900 dark:text-white font-mono font-bold text-sm"
                  required
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Vendor Name</label>
                <input
                  type="text"
                  placeholder="e.g. NeonArtisan Co"
                  value={expVendor}
                  onChange={(e) => setExpVendor(e.target.value)}
                  className="w-full p-2.5 border border-slate-300 dark:border-slate-700 rounded-xl bg-white dark:bg-slate-950 text-slate-900 dark:text-white"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowExpenseModal(false)}
                  className="px-3.5 py-2 text-slate-600 dark:text-slate-400 min-h-[38px]"
                >
                  Cancel
                </button>
                <button type="submit" className="px-4 py-2 bg-slate-900 dark:bg-white text-white dark:text-slate-950 font-bold rounded-xl shadow-xs min-h-[38px]">
                  Log Expense & Sentinel Check
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Scope Change Modal */}
      {showScopeModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 w-full max-w-lg rounded-2xl p-6 shadow-xl border border-slate-200 dark:border-slate-800 space-y-4">
            <h3 className="text-base font-extrabold text-slate-900 dark:text-white">Scope Change Engine</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Calculate the true incremental economics of added scope before quoting.
            </p>
            <form onSubmit={handleAddScopeChange} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Added Scope Item</label>
                <input
                  type="text"
                  value={scopeTitle}
                  onChange={(e) => setScopeTitle(e.target.value)}
                  className="w-full p-2.5 border border-slate-300 dark:border-slate-700 rounded-xl bg-white dark:bg-slate-950 text-slate-900 dark:text-white"
                  required
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Description</label>
                <textarea
                  rows={2}
                  value={scopeDescription}
                  onChange={(e) => setScopeDescription(e.target.value)}
                  className="w-full p-2.5 border border-slate-300 dark:border-slate-700 rounded-xl bg-white dark:bg-slate-950 text-slate-900 dark:text-white"
                />
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block font-bold text-slate-600 dark:text-slate-400 mb-1">Extra Materials</label>
                  <input
                    type="number"
                    value={scopeMaterials}
                    onChange={(e) => setScopeMaterials(Number(e.target.value))}
                    className="w-full p-2 border border-slate-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-950 text-slate-900 dark:text-white font-mono"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-600 dark:text-slate-400 mb-1">Extra Labour</label>
                  <input
                    type="number"
                    value={scopeLabour}
                    onChange={(e) => setScopeLabour(Number(e.target.value))}
                    className="w-full p-2 border border-slate-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-950 text-slate-900 dark:text-white font-mono"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-600 dark:text-slate-400 mb-1">Extra Transport</label>
                  <input
                    type="number"
                    value={scopeTransport}
                    onChange={(e) => setScopeTransport(Number(e.target.value))}
                    className="w-full p-2 border border-slate-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-950 text-slate-900 dark:text-white font-mono"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowScopeModal(false)}
                  className="px-3.5 py-2 text-slate-600 dark:text-slate-400 min-h-[38px]"
                >
                  Cancel
                </button>
                <button type="submit" className="px-4 py-2 bg-emerald-500 text-slate-950 font-bold rounded-xl shadow-xs min-h-[38px]">
                  Calculate Change Order Economics
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      {/* AI OCR Bill & Receipt Scanner Modal */}
      <OcrExpenseScannerModal
        isOpen={showOcrModal}
        onClose={() => setShowOcrModal(false)}
        jobId={job.id}
      />
    </div>
  );
};
