
export interface LineExplanation {
  lineNumber: number;
  explanation: string;
  isImportant: boolean;
}

export interface FlowNode {
  id: string;
  label: string;
  type: 'start' | 'process' | 'decision' | 'end';
}

export interface FlowEdge {
  from: string;
  to: string;
  label?: string;
}

export interface CodeAnalysis {
  summary: string;
  lineExplanations: LineExplanation[];
  complexity: {
    time: string;
    space: string;
    reasoning: string;
  };
  flow: {
    nodes: FlowNode[];
    edges: FlowEdge[];
  };
}

export type SupportedLanguage = 'javascript' | 'typescript' | 'python';

export interface AppState {
  code: string;
  language: SupportedLanguage;
  isEli10: boolean;
  analysis: CodeAnalysis | null;
  isAnalyzing: boolean;
  error: string | null;
}
