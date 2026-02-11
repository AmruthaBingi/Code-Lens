
import React from 'react';
import { Clock, Database, Info } from 'lucide-react';

interface ComplexityProps {
  time: string;
  space: string;
  reasoning: string;
}

const ComplexityStats: React.FC<ComplexityProps> = ({ time, space, reasoning }) => {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700 hover:border-blue-500/50 transition-colors">
          <div className="flex items-center gap-2 text-blue-400 mb-2">
            <Clock size={18} />
            <span className="text-xs font-bold uppercase tracking-wider">Time Complexity</span>
          </div>
          <div className="text-2xl font-mono text-white">{time}</div>
        </div>
        <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700 hover:border-purple-500/50 transition-colors">
          <div className="flex items-center gap-2 text-purple-400 mb-2">
            <Database size={18} />
            <span className="text-xs font-bold uppercase tracking-wider">Space Complexity</span>
          </div>
          <div className="text-2xl font-mono text-white">{space}</div>
        </div>
      </div>
      <div className="bg-slate-800/30 p-4 rounded-xl border border-slate-700 flex gap-3">
        <Info size={20} className="text-slate-400 shrink-0" />
        <p className="text-sm text-slate-300 italic">{reasoning}</p>
      </div>
    </div>
  );
};

export default ComplexityStats;
