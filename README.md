# 🔍 CodeLens AI Playground

**CodeLens AI** is a high-fidelity code analysis and visualization playground. It leverages the cutting-edge reasoning capabilities of **Gemini 3 Pro** to deconstruct complex algorithms into digestible logic, visual execution maps, and performance metrics.

---

## ✨ Key Capabilities

### 🧠 Intelligent Decomposition
- **Deep Semantic Breakdown**: Goes beyond simple comments. CodeLens understands *why* a line exists in the context of the whole algorithm.
- **ELI10 Mode**: A specialized "Explain Like I'm 10" toggle that replaces dense technical jargon (like "lexical scope" or "time complexity") with intuitive real-world analogies.

### 📊 Logical Flow Mapping
- **D3-Powered Visuals**: Generates a dynamic, interactive force-directed graph of your code's execution path.
- **Branch Visualization**: Clearly identifies entry points, decision nodes (if/else), processing steps, and terminal states.

### ⚡ Performance Profiling
- **Big O Estimator**: Provides high-accuracy Time and Space complexity analysis.
- **Logical Justification**: Explains the mathematical reasoning behind the complexity estimates based on loop nesting and data structure usage.

---

## 🛠️ Technical Architecture

- **Core**: React 19 + TypeScript (Strict Mode)
- **AI Integration**: `@google/genai` (utilizing Gemini 3 Pro with a dedicated thinking budget for AST-level logic traversal).
- **Editor Engine**: Monaco Editor (VS Code core) for syntax highlighting and professional developer experience.
- **Visualization**: D3.js for SVG-based graph rendering.
- **Styling**: Tailwind CSS + Slate/Zinc design system for a premium "Dark Mode" aesthetic.

---

## 🚀 Getting Started

1.  **Select Your Language**: Support for JavaScript, TypeScript, and Python out of the box.
2.  **Paste Your Logic**: Drop in any function or algorithm snippet.
3.  **Configure the Lens**: Choose between **Technical Pro** (default) or **ELI10** (Analogies) modes.
4.  **Execute Analysis**: Click **"Explain Code"** and watch the AI map out your logic in real-time.

---

## 🛡️ Privacy & Performance

- **On-Demand Analysis**: Code is analyzed via secure API calls; no data is stored permanently.
- **Optimized Prompts**: Uses advanced `responseSchema` and `thinkingConfig` to ensure structured, reliable, and deeply reasoned JSON outputs.
