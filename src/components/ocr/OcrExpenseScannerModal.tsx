import React, { useState } from 'react';
import { useMargin } from '../../context/MarginContext';
import {
  FileText,
  UploadCloud,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  X,
  Layers,
  DollarSign,
  ArrowRight,
  RefreshCw,
  Eye,
  Camera,
} from 'lucide-react';
import { formatCurrency } from '../../lib/economics';
import { OcrExtractedInvoice } from '../../lib/types';
import confetti from 'canvas-confetti';

interface OcrExpenseScannerModalProps {
  isOpen: boolean;
  onClose: () => void;
  jobId: string;
}

export const OcrExpenseScannerModal: React.FC<OcrExpenseScannerModalProps> = ({
  isOpen,
  onClose,
  jobId,
}) => {
  const { policy, addExpenseToJob, processOcrInvoice, addToast, jobs } = useMargin();
  const job = jobs.find((j) => j.id === jobId);

  const [isProcessing, setIsProcessing] = useState(false);
  const [extractedData, setExtractedData] = useState<OcrExtractedInvoice | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const [uploadedPreview, setUploadedPreview] = useState<string | null>(null);
  const [activeSampleType, setActiveSampleType] = useState<string>('freight_shock');

  if (!isOpen || !job) return null;

  const handleScanSample = async (sampleKey: string) => {
    setActiveSampleType(sampleKey);
    setIsProcessing(true);
    setExtractedData(null);
    setUploadedPreview(null);

    const result = await processOcrInvoice({ sampleType: sampleKey });
    setIsProcessing(false);
    if (result) {
      setExtractedData(result);
      addToast({
        type: 'success',
        title: 'OCR Scan Complete',
        message: `Extracted $${result.totalAmount} from ${result.vendorName}.`,
      });
    } else {
      addToast({
        type: 'error',
        title: 'OCR Processing Failed',
        message: 'Could not extract bill data. Please retry or enter manually.',
      });
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async () => {
      const base64 = reader.result as string;
      setUploadedPreview(base64);
      setIsProcessing(true);
      setExtractedData(null);

      const result = await processOcrInvoice({
        imageBase64: base64,
        mimeType: file.type || 'image/jpeg',
      });
      setIsProcessing(false);
      if (result) {
        setExtractedData(result);
        addToast({
          type: 'success',
          title: 'Document Parsed with Gemini OCR',
          message: `Parsed $${result.totalAmount} invoice from ${result.vendorName}`,
        });
      }
    };
    reader.readAsDataURL(file);
  };

  const handleCommitExpense = () => {
    if (!extractedData) return;

    addExpenseToJob(job.id, {
      category: extractedData.category,
      description: `${extractedData.vendorName} (${extractedData.description || 'OCR Scanned Invoice'})`,
      amount: extractedData.totalAmount,
      vendor: extractedData.vendorName,
      incurredAt: extractedData.invoiceDate ? new Date(extractedData.invoiceDate).toISOString() : new Date().toISOString(),
    });

    confetti({ particleCount: 30, spread: 60, origin: { y: 0.8 } });

    addToast({
      type: 'success',
      title: 'Expense Ingested to Job',
      message: `Added $${extractedData.totalAmount} to ${job.title}. Margin updated in real time.`,
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs overflow-y-auto">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl w-full max-w-3xl shadow-2xl overflow-hidden my-8 transition-colors">
        {/* Header */}
        <div className="p-5 sm:p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 dark:bg-emerald-950/50 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
              <Camera className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white">AI OCR Document Scanner</h3>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800">
                  Gemini Flash Vision
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Drop supplier receipts, delivery dockets, and subcontractor invoices to auto-log job spend in seconds.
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

        {/* Content */}
        <div className="p-5 sm:p-6 space-y-6">
          {/* Quick Preset Receipt Scenarios */}
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-emerald-500" />
              <span>Or Test One-Click Real Supplier Invoices</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <button
                type="button"
                onClick={() => handleScanSample('freight_shock')}
                disabled={isProcessing}
                className={`p-3 rounded-2xl border text-left text-xs transition-all ${
                  activeSampleType === 'freight_shock' && extractedData
                    ? 'border-emerald-500 bg-emerald-50/50 dark:bg-emerald-950/20 shadow-xs'
                    : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 bg-slate-50/50 dark:bg-slate-950/40'
                }`}
              >
                <div className="font-bold text-slate-900 dark:text-white flex items-center justify-between">
                  <span>Apex Logistics</span>
                  <span className="font-mono text-emerald-600 dark:text-emerald-400">$480.00</span>
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">Expedited Flatbed + Dock Fee</div>
                <div className="text-[10px] font-semibold text-rose-500 mt-0.5">Flag: +$160 Surcharge</div>
              </button>

              <button
                type="button"
                onClick={() => handleScanSample('overtime_crew')}
                disabled={isProcessing}
                className={`p-3 rounded-2xl border text-left text-xs transition-all ${
                  activeSampleType === 'overtime_crew' && extractedData
                    ? 'border-emerald-500 bg-emerald-50/50 dark:bg-emerald-950/20 shadow-xs'
                    : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 bg-slate-50/50 dark:bg-slate-950/40'
                }`}
              >
                <div className="font-bold text-slate-900 dark:text-white flex items-center justify-between">
                  <span>Metro Crewing</span>
                  <span className="font-mono text-emerald-600 dark:text-emerald-400">$640.00</span>
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">4hr Rigging Overtime Bill</div>
                <div className="text-[10px] font-semibold text-amber-500 mt-0.5">Flag: 1.5x Penalty Rate</div>
              </button>

              <button
                type="button"
                onClick={() => handleScanSample('materials_lumber')}
                disabled={isProcessing}
                className={`p-3 rounded-2xl border text-left text-xs transition-all ${
                  activeSampleType === 'materials_lumber' && extractedData
                    ? 'border-emerald-500 bg-emerald-50/50 dark:bg-emerald-950/20 shadow-xs'
                    : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 bg-slate-50/50 dark:bg-slate-950/40'
                }`}
              >
                <div className="font-bold text-slate-900 dark:text-white flex items-center justify-between">
                  <span>Direct Timber Ltd</span>
                  <span className="font-mono text-emerald-600 dark:text-emerald-400">$890.00</span>
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">Baltic Birch & Acrylic Sheets</div>
                <div className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 mt-0.5">Materials Category</div>
              </button>
            </div>
          </div>

          {/* Upload Dropzone */}
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setDragActive(true);
            }}
            onDragLeave={() => setDragActive(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragActive(false);
              const file = e.dataTransfer.files?.[0];
              if (file) {
                const reader = new FileReader();
                reader.onload = async () => {
                  setUploadedPreview(reader.result as string);
                  setIsProcessing(true);
                  const result = await processOcrInvoice({
                    imageBase64: reader.result as string,
                    mimeType: file.type || 'image/jpeg',
                  });
                  setIsProcessing(false);
                  if (result) setExtractedData(result);
                };
                reader.readAsDataURL(file);
              }
            }}
            className={`border-2 border-dashed rounded-3xl p-6 sm:p-8 text-center transition-all ${
              dragActive
                ? 'border-emerald-500 bg-emerald-50/40 dark:bg-emerald-950/30'
                : 'border-slate-300 dark:border-slate-700 hover:border-emerald-500/60 bg-slate-50/50 dark:bg-slate-950/50'
            }`}
          >
            <input
              type="file"
              id="ocr-file-input"
              accept="image/*,.pdf"
              onChange={handleFileUpload}
              className="hidden"
            />
            <label
              htmlFor="ocr-file-input"
              className="cursor-pointer flex flex-col items-center justify-center"
            >
              <div className="w-12 h-12 rounded-2xl bg-white dark:bg-slate-800 shadow-xs flex items-center justify-center text-slate-600 dark:text-slate-300 mb-3 border border-slate-200 dark:border-slate-700">
                <UploadCloud className="w-6 h-6 text-emerald-500" />
              </div>
              <div className="font-bold text-sm text-slate-900 dark:text-white">
                Drag & drop bill or <span className="text-emerald-500 hover:underline">browse files</span>
              </div>
              <div className="text-xs text-slate-400 mt-1">
                Supports PNG, JPG, JPEG, and PDF receipts up to 10MB
              </div>
            </label>
          </div>

          {/* Processing State */}
          {isProcessing && (
            <div className="p-6 rounded-2xl bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex items-center justify-center gap-3 text-sm font-semibold text-slate-700 dark:text-slate-300">
              <RefreshCw className="w-5 h-5 text-emerald-500 animate-spin" />
              <span>Gemini Flash Vision is extracting line items, supplier entity, and variances...</span>
            </div>
          )}

          {/* Extracted Data Card */}
          {extractedData && !isProcessing && (
            <div className="p-5 sm:p-6 rounded-2xl bg-slate-50 dark:bg-slate-950/80 border border-emerald-500/30 space-y-4 shadow-xs">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-500">Verified Extraction</div>
                  <div className="text-base font-extrabold text-slate-900 dark:text-white">{extractedData.vendorName}</div>
                  <div className="text-xs text-slate-400">
                    Invoice #{extractedData.invoiceNumber || 'INV-2026'} • Date: {extractedData.invoiceDate || 'Today'}
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-[10px] uppercase font-bold text-slate-400">Extracted Amount</div>
                  <div className="font-mono text-xl sm:text-2xl font-black text-emerald-600 dark:text-emerald-400">
                    {formatCurrency(extractedData.totalAmount, policy.currency)}
                  </div>
                  <span className="inline-block mt-0.5 px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                    Category: {extractedData.category}
                  </span>
                </div>
              </div>

              {/* Line Items Table */}
              {extractedData.lineItems && extractedData.lineItems.length > 0 && (
                <div className="space-y-1.5">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Itemized Breakdown</div>
                  <div className="divide-y divide-slate-200 dark:divide-slate-800 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden text-xs">
                    {extractedData.lineItems.map((item, idx) => (
                      <div key={idx} className="p-2.5 flex items-center justify-between">
                        <div className="text-slate-800 dark:text-slate-200 font-medium">
                          {item.itemDescription}
                          {item.quantity && item.unitPrice && (
                            <span className="text-slate-400 text-[11px] ml-2">
                              ({item.quantity} × ${item.unitPrice})
                            </span>
                          )}
                        </div>
                        <div className="font-mono font-bold text-slate-900 dark:text-white">
                          ${item.total}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Flagged Surcharges & Risk Notice */}
              {extractedData.flaggedRisks && extractedData.flaggedRisks.length > 0 && (
                <div className="p-3.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-900 text-amber-900 dark:text-amber-200 text-xs flex items-start gap-2.5">
                  <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="font-bold">Sentinel Margin Alert:</strong> {extractedData.flaggedRisks.join(' • ')}
                  </div>
                </div>
              )}

              {/* Job Impact Analysis */}
              <div className="p-3.5 rounded-xl bg-emerald-500/5 dark:bg-emerald-950/20 border border-emerald-500/20 flex items-center justify-between text-xs">
                <div className="text-slate-600 dark:text-slate-400">
                  Target Job: <strong className="text-slate-900 dark:text-white">{job.title}</strong>
                </div>
                <div className="text-slate-600 dark:text-slate-400">
                  New Cumulative Spend:{' '}
                  <strong className="font-mono text-slate-900 dark:text-white">
                    {formatCurrency(job.actualCost + extractedData.totalAmount, policy.currency)}
                  </strong>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="p-5 sm:p-6 border-t border-slate-100 dark:border-slate-800 flex items-center justify-end gap-3 bg-slate-50/50 dark:bg-slate-950/50">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
          >
            Cancel
          </button>

          <button
            type="button"
            disabled={!extractedData || isProcessing}
            onClick={handleCommitExpense}
            className="px-5 py-2.5 rounded-xl text-xs font-bold bg-emerald-500 text-slate-950 hover:bg-emerald-400 disabled:opacity-50 disabled:cursor-not-allowed shadow-md flex items-center gap-2 transition-transform active:scale-95"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>Commit to Job Spend</span>
          </button>
        </div>
      </div>
    </div>
  );
};
