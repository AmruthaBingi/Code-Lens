
import React from 'react';
import { LineExplanation } from '../types';
import { MessageSquare, Star } from 'lucide-react';

interface ExplanationPanelProps {
  explanations: LineExplanation[];
  summary: string;
}

const ExplanationPanel: React.FC<ExplanationPanelProps> = ({ explanations, summary }) => {
  return (
    <div className="space-y-6">
      <div className="bg-blue-900/20 border border-blue-500/30 p-4 rounded-xl">
        <h3 className="text-blue-400 text-xs font-bold uppercase tracking-widest mb-2 flex items-center gap-2">
          <MessageSquare size={14} /> Overall Summary
        </h3>
        <p className="text-slate-200 text-sm leading-relaxed">
          {summary}
        </p>
      </div>

      <div className="space-y-3">
        <h3 className="text-slate-400 text-xs font-bold uppercase tracking-widest px-1">Line-by-Line Breakdown</h3>
        <div className="space-y-2">
          {explanations.map((exp) => (
            <div 
              key={exp.lineNumber} 
              className={`group flex items-start gap-3 p-3 rounded-lg transition-all border ${
                exp.isImportant 
                  ? 'bg-amber-900/10 border-amber-500/20' 
                  : 'bg-slate-800/20 border-slate-700/50'
              }`}
            >
              <div className={`flex-shrink-0 w-8 h-8 flex items-center justify-center rounded font-mono text-xs ${
                exp.isImportant ? 'bg-amber-500/20 text-amber-400' : 'bg-slate-700 text-slate-400'
              }`}>
                {exp.lineNumber}
              </div>
              <div className="flex-grow pt-1">
                <p className="text-sm text-slate-300 group-hover:text-white transition-colors">
                  {exp.explanation}
                </p>
              </div>
              {exp.isImportant && (
                <Star size={14} className="text-amber-500 mt-1.5 shrink-0" />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ExplanationPanel;
