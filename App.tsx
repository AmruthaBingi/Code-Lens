
import React, { useState, useCallback, useEffect } from 'react';
import Editor from '@monaco-editor/react';
import { 
  Play, 
  RotateCcw, 
  Cpu, 
  Code2, 
  ChevronRight, 
  Layers, 
  BrainCircuit, 
  Baby,
  Github,
  AlertCircle,
  Loader2
} from 'lucide-react';
import { AppState, SupportedLanguage, CodeAnalysis } from './types';
import { analyzeCode } from './services/geminiService';
import ExplanationPanel from './components/ExplanationPanel';
import FlowGraph from './components/FlowGraph';
import ComplexityStats from './components/ComplexityStats';

const DEFAULT_CODE = `function findMax(arr) {
  if (arr.length === 0) return null;
  let max = arr[0];
  
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) {
      max = arr[i];
    }
  }
  
  return max;
}`;

const App: React.FC = () => {
  const [state, setState] = useState<AppState>({
    code: DEFAULT_CODE,
    language: 'javascript',
    isEli10: false,
    analysis: null,
    isAnalyzing: false,
    error: null,
  });

  const [activeTab, setActiveTab] = useState<'explanation' | 'flow' | 'complexity'>('explanation');

  const handleCodeChange = (value: string | undefined) => {
    setState(prev => ({ ...prev, code: value || '' }));
  };

  const handleAnalyze = async () => {
    setState(prev => ({ ...prev, isAnalyzing: true, error: null }));
    try {
      const result = await analyzeCode(state.code, state.language, state.isEli10);
      setState(prev => ({ ...prev, analysis: result, isAnalyzing: false }));
    } catch (err: any) {
      setState(prev => ({ 
        ...prev, 
        isAnalyzing: false, 
        error: err.message || "Failed to analyze code. Please try again." 
      }));
    }
  };

  const toggleEli10 = () => {
    setState(prev => ({ ...prev, isEli10: !prev.isEli10 }));
  };

  const resetCode = () => {
    setState(prev => ({ ...prev, code: DEFAULT_CODE, analysis: null }));
  };

  return (
    <div className="flex flex-col h-screen bg-slate-950">
      {/* Header */}
      <header className="h-16 border-b border-slate-800 flex items-center justify-between px-6 bg-slate-900/50 backdrop-blur-md z-20">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-900/20">
            <BrainCircuit className="text-white" size={24} />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
              CodeLens AI <span className="text-xs bg-slate-800 px-2 py-0.5 rounded text-slate-400 font-normal">v1.0</span>
            </h1>
            <p className="text-xs text-slate-400">Deep logic analysis powered by Gemini 3</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex bg-slate-800 p-1 rounded-lg">
            {(['javascript', 'typescript', 'python'] as SupportedLanguage[]).map((lang) => (
              <button
                key={lang}
                onClick={() => setState(prev => ({ ...prev, language: lang }))}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all ${
                  state.language === lang 
                    ? 'bg-slate-700 text-white shadow-sm' 
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {lang.charAt(0).toUpperCase() + lang.slice(1)}
              </button>
            ))}
          </div>

          <button
            onClick={toggleEli10}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              state.isEli10 
                ? 'bg-amber-500/20 text-amber-500 border border-amber-500/50' 
                : 'bg-slate-800 text-slate-300 border border-slate-700'
            }`}
          >
            <Baby size={18} />
            ELI10 Mode
          </button>

          <div className="h-6 w-[1px] bg-slate-700" />
          
          <button
            onClick={handleAnalyze}
            disabled={state.isAnalyzing}
            className="flex items-center gap-2 px-6 py-2 bg-blue-600 hover:bg-blue-500 disabled:bg-slate-700 text-white rounded-lg font-semibold transition-all shadow-lg shadow-blue-900/20"
          >
            {state.isAnalyzing ? (
              <>
                <Loader2 className="animate-spin" size={18} />
                Analyzing...
              </>
            ) : (
              <>
                <Play size={18} fill="currentColor" />
                Explain Code
              </>
            )}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow flex overflow-hidden">
        {/* Editor Side */}
        <div className="w-1/2 flex flex-col border-r border-slate-800">
          <div className="h-10 bg-slate-900 flex items-center justify-between px-4 border-b border-slate-800">
            <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
              <Code2 size={14} />
              main.{state.language === 'python' ? 'py' : 'js'}
            </div>
            <button 
              onClick={resetCode}
              className="text-slate-500 hover:text-slate-300 p-1 transition-colors"
              title="Reset Code"
            >
              <RotateCcw size={14} />
            </button>
          </div>
          <div className="flex-grow bg-[#1e1e1e]">
            <Editor
              height="100%"
              theme="vs-dark"
              language={state.language}
              value={state.code}
              onChange={handleCodeChange}
              options={{
                fontSize: 14,
                fontFamily: 'Fira Code',
                minimap: { enabled: false },
                scrollBeyondLastLine: false,
                lineNumbers: 'on',
                renderLineHighlight: 'all',
                padding: { top: 16 },
                automaticLayout: true,
              }}
            />
          </div>
        </div>

        {/* Results Side */}
        <div className="w-1/2 flex flex-col bg-slate-950 relative overflow-hidden">
          {state.error && (
            <div className="absolute inset-x-0 top-0 z-10 p-4 bg-red-900/80 backdrop-blur-md border-b border-red-500/50 flex items-center gap-3 text-red-100">
              <AlertCircle size={20} />
              <span className="text-sm">{state.error}</span>
            </div>
          )}

          {!state.analysis && !state.isAnalyzing ? (
            <div className="flex-grow flex flex-col items-center justify-center text-center p-8">
              <div className="w-20 h-20 bg-slate-900 rounded-3xl flex items-center justify-center mb-6 border border-slate-800">
                <ChevronRight className="text-blue-500" size={40} />
              </div>
              <h2 className="text-2xl font-bold text-white mb-2">Ready for analysis</h2>
              <p className="text-slate-400 max-w-sm mb-8">
                Paste your code in the editor and click "Explain Code" to get deep structural insights, flow charts, and performance analysis.
              </p>
              <div className="grid grid-cols-2 gap-4 w-full max-w-md">
                <div className="p-4 bg-slate-900/50 border border-slate-800 rounded-xl">
                  <Cpu className="text-purple-500 mb-2" size={24} />
                  <h3 className="text-sm font-bold text-white mb-1">Complexity</h3>
                  <p className="text-xs text-slate-500">Automated Big O time & space estimates.</p>
                </div>
                <div className="p-4 bg-slate-900/50 border border-slate-800 rounded-xl">
                  <Layers className="text-emerald-500 mb-2" size={24} />
                  <h3 className="text-sm font-bold text-white mb-1">Visual Flow</h3>
                  <p className="text-xs text-slate-500">Logic execution maps via D3 graph visualization.</p>
                </div>
              </div>
            </div>
          ) : state.isAnalyzing ? (
             <div className="flex-grow flex flex-col items-center justify-center text-center p-8 space-y-4">
                <div className="relative">
                   <div className="w-24 h-24 border-4 border-blue-500/20 border-t-blue-500 rounded-full animate-spin"></div>
                   <BrainCircuit className="absolute inset-0 m-auto text-blue-400 animate-pulse" size={32} />
                </div>
                <div>
                   <h2 className="text-xl font-bold text-white">Gemini is thinking...</h2>
                   <p className="text-slate-400 text-sm animate-pulse">Running AST logic traversal & semantic mapping</p>
                </div>
             </div>
          ) : (
            <>
              {/* Tab Navigation */}
              <div className="flex border-b border-slate-800 bg-slate-900/30 px-4">
                {[
                  { id: 'explanation', label: 'Explanation', icon: <MessageSquare size={14} /> },
                  { id: 'flow', label: 'Flow Graph', icon: <Layers size={14} /> },
                  { id: 'complexity', label: 'Complexity', icon: <Cpu size={14} /> },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`flex items-center gap-2 px-6 py-3 text-sm font-medium border-b-2 transition-all ${
                      activeTab === tab.id 
                        ? 'border-blue-500 text-blue-400 bg-blue-500/5' 
                        : 'border-transparent text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {tab.icon}
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Tab Content */}
              <div className="flex-grow overflow-y-auto p-6 scroll-smooth">
                {activeTab === 'explanation' && state.analysis && (
                  <ExplanationPanel 
                    explanations={state.analysis.lineExplanations} 
                    summary={state.analysis.summary} 
                  />
                )}
                {activeTab === 'flow' && state.analysis && (
                  <FlowGraph 
                    nodes={state.analysis.flow.nodes} 
                    edges={state.analysis.flow.edges} 
                  />
                )}
                {activeTab === 'complexity' && state.analysis && (
                  <ComplexityStats 
                    time={state.analysis.complexity.time} 
                    space={state.analysis.complexity.space} 
                    reasoning={state.analysis.complexity.reasoning} 
                  />
                )}
              </div>
            </>
          )}
        </div>
      </main>

      {/* Footer / Status Bar */}
      <footer className="h-8 border-t border-slate-800 bg-slate-900 flex items-center justify-between px-4 text-[10px] text-slate-500 uppercase tracking-widest font-bold">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]"></div>
            Engine Online
          </div>
          <div>Encoding: UTF-8</div>
          <div>Model: Gemini 3 Pro Preview</div>
        </div>
        <div className="flex items-center gap-4">
          <a href="#" className="hover:text-slate-300 flex items-center gap-1">
            <Github size={12} />
            Source
          </a>
        </div>
      </footer>
    </div>
  );
};

// Internal MessageSquare icon for tabs since I forgot to import it at top level
const MessageSquare = ({ size, className }: { size: number, className?: string }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
  </svg>
);

export default App;
