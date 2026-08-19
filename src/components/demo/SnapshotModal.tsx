import React, { useState, useEffect } from 'react';
import {
  Camera,
  Download,
  CheckCircle2,
  Layers,
  Sparkles,
  X,
  RefreshCw,
  ExternalLink,
  Eye,
  Sliders,
  DollarSign,
  TrendingUp,
  Image as ImageIcon,
  Zap,
} from 'lucide-react';
import { useMargin } from '../../context/MarginContext';
import { getVectorSnapshots, ShowcaseSnap } from '../../lib/vectorSnapshots';

interface SnapshotModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SnapshotModal: React.FC<SnapshotModalProps> = ({ isOpen, onClose }) => {
  const { addToast } = useMargin();
  const [snapshots, setSnapshots] = useState<ShowcaseSnap[]>([]);
  const [selectedSnapshot, setSelectedSnapshot] = useState<ShowcaseSnap | null>(null);

  useEffect(() => {
    if (isOpen) {
      const defaultSnaps = getVectorSnapshots();
      setSnapshots(defaultSnaps);
      if (defaultSnaps.length > 0) {
        setSelectedSnapshot(defaultSnaps[0]);
      }
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const downloadImage = (dataUrl: string, name: string) => {
    const link = document.createElement('a');
    link.href = dataUrl;
    link.download = `MARGIN_${name.replace(/[^a-zA-Z0-9]/g, '_')}.svg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    addToast({
      type: 'success',
      title: 'Snapshot Downloaded!',
      message: `${name} saved directly as crisp vector image.`,
    });
  };

  const downloadAllAsBatch = () => {
    snapshots.forEach((img, idx) => {
      setTimeout(() => {
        downloadImage(img.dataUrl || '', img.name);
      }, idx * 250);
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/85 backdrop-blur-md overflow-y-auto">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl w-full max-w-5xl shadow-2xl overflow-hidden my-4 sm:my-8 transition-colors flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="p-4 sm:p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 dark:bg-emerald-950/50 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
              <Camera className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white">
                  MARGIN Project Media & Snapshot Gallery
                </h3>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800 flex items-center gap-1">
                  <Zap className="w-3 h-3 text-emerald-500" /> Instant HD
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Ready-to-use high resolution project media and mockups across all 5 commercial views.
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

        {/* Action Controls */}
        <div className="p-4 sm:p-5 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/50 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-600 dark:text-slate-400">
              {snapshots.length} Pre-rendered Vector Mockups Available
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={downloadAllAsBatch}
              className="px-4 py-2.5 rounded-xl text-xs font-bold bg-emerald-500 text-slate-950 hover:bg-emerald-400 flex items-center gap-1.5 shadow-sm transition-transform active:scale-95 min-h-[38px]"
            >
              <Download className="w-4 h-4" />
              <span>Download All 5 Mockups</span>
            </button>
          </div>
        </div>

        {/* Main Body Grid */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {snapshots.map((snap) => (
              <div
                key={snap.id}
                className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-3 shadow-xs hover:border-emerald-500/40 transition-colors flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="relative rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-950 aspect-[16/10] group">
                    <img
                      src={snap.dataUrl}
                      alt={snap.name}
                      className="w-full h-full object-contain p-1 transition-transform duration-300 group-hover:scale-102"
                    />
                    <div className="absolute inset-0 bg-slate-950/60 opacity-0 group-hover:opacity-100 flex items-center justify-center gap-2 transition-opacity">
                      <button
                        onClick={() => downloadImage(snap.dataUrl || '', snap.name)}
                        className="px-3.5 py-2 rounded-xl text-xs font-bold bg-emerald-500 text-slate-950 hover:bg-emerald-400 flex items-center gap-1.5 shadow-lg"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Download Vector Image</span>
                      </button>
                    </div>
                  </div>

                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                      {snap.category}
                    </div>
                    <div className="text-sm font-bold text-slate-900 dark:text-white">
                      {snap.name}
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
                      {snap.description}
                    </p>
                  </div>
                </div>

                <div className="pt-2 flex items-center justify-between border-t border-slate-200/60 dark:border-slate-800/60">
                  <span className="text-[11px] font-mono text-slate-400">1200x750 Scalable</span>
                  <button
                    onClick={() => downloadImage(snap.dataUrl || '', snap.name)}
                    className="px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-200 dark:bg-slate-800 hover:bg-emerald-500 hover:text-slate-950 text-slate-800 dark:text-slate-200 flex items-center gap-1.5 transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 sm:p-5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-slate-950/50">
          <div className="text-xs text-slate-500">
            Total Ready Assets: <strong className="text-slate-900 dark:text-white font-mono">{snapshots.length} images</strong>
          </div>

          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
