import React from 'react';
import { useMargin } from '../../context/MarginContext';
import {
  Bot,
  CheckCircle2,
  Clock,
  Zap,
  ShieldCheck,
  Brain,
  Activity,
  Layers,
} from 'lucide-react';

export const AgentObservability: React.FC = () => {
  const { agentLogs } = useMargin();

  return (
    <div className="p-8 max-w-6xl mx-auto space-y-6">
      {/* Top Header */}
      <div className="border-b border-slate-200 pb-5">
        <div className="text-xs font-bold uppercase tracking-wider text-purple-600 flex items-center gap-1.5 mb-1">
          <Bot className="w-3.5 h-3.5" />
          31. Autonomous Agent Observability & Audit Trail
        </div>
        <h2 className="text-2xl font-black text-slate-900 tracking-tight">
          Inspect Every Commercial Calculation & Autonomous Agent Decision
        </h2>
        <p className="text-xs text-slate-500 mt-1">
          Complete transparent trace of deterministic calculations, model latencies, confidence metrics, and human-in-the-loop approvals.
        </p>
      </div>

      {/* Agents Active Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { name: 'PRISM', role: 'Commercial Reasoning & Quotes', color: 'text-purple-600 bg-purple-50' },
          { name: 'SENTINEL', role: 'Live Cost Variance & Risk', color: 'text-rose-600 bg-rose-50' },
          { name: 'COLLECTOR', role: 'Milestones & Terms Enforcement', color: 'text-amber-600 bg-amber-50' },
          { name: 'LEARNER', role: 'Profit Autopsy & Rule Injection', color: 'text-emerald-600 bg-emerald-50' },
        ].map((ag) => (
          <div key={ag.name} className="p-4 rounded-xl bg-white border border-slate-200 shadow-xs">
            <div className={`w-7 h-7 rounded-lg font-black text-xs flex items-center justify-center ${ag.color}`}>
              {ag.name[0]}
            </div>
            <div className="font-extrabold text-xs text-slate-900 mt-2">{ag.name} AGENT</div>
            <div className="text-[11px] text-slate-500 mt-0.5">{ag.role}</div>
          </div>
        ))}
      </div>

      {/* Observability Log Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <h3 className="text-xs uppercase font-extrabold tracking-wider text-slate-900">
            Real-Time Execution Telemetry
          </h3>
          <span className="text-xs text-slate-400 font-mono">{agentLogs.length} Events Recorded</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-semibold border-b border-slate-200/80">
              <tr>
                <th className="py-3 px-4">Agent</th>
                <th className="py-3 px-4">Action / Event</th>
                <th className="py-3 px-4">Entity</th>
                <th className="py-3 px-4">Result / Decision</th>
                <th className="py-3 px-4 text-center">Confidence</th>
                <th className="py-3 px-4 text-right">Latency</th>
                <th className="py-3 px-4 text-center">Human Approval</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {agentLogs.map((log) => (
                <tr key={log.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-3.5 px-4 font-mono font-bold text-slate-900">
                    <span className="px-2 py-0.5 rounded bg-slate-100 border border-slate-200">
                      {log.agent}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-slate-800 font-medium">{log.action}</td>
                  <td className="py-3.5 px-4 text-slate-500 font-mono text-[11px]">{log.entityId}</td>
                  <td className="py-3.5 px-4 font-semibold text-slate-900">{log.resultSummary}</td>
                  <td className="py-3.5 px-4 text-center font-mono font-bold text-emerald-700">
                    {Math.round(log.confidence * 100)}%
                  </td>
                  <td className="py-3.5 px-4 text-right font-mono text-slate-500">{log.latencyMs}ms</td>
                  <td className="py-3.5 px-4 text-center">
                    {log.humanConfirmed ? (
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800">
                        APPROVED
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 text-slate-600">
                        AUTOMATED
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
