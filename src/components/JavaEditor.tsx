'use client';

import { useRef, useCallback } from 'react';
import Editor, { OnMount } from '@monaco-editor/react';
import type { editor } from 'monaco-editor';

interface JavaEditorProps {
  value: string;
  onChange?: (value: string) => void;
  readOnly?: boolean;
  height?: string;
  borderColor?: 'default' | 'success' | 'error' | 'warning';
}

const borderColors = {
  default: 'border-gray-700',
  success: 'border-green-600',
  error: 'border-red-600',
  warning: 'border-red-900',
};

export default function JavaEditor({
  value,
  onChange,
  readOnly = false,
  height = '300px',
  borderColor = 'default',
}: JavaEditorProps) {
  const editorRef = useRef<editor.IStandaloneCodeEditor | null>(null);

  const handleMount: OnMount = useCallback((editor, monaco) => {
    editorRef.current = editor;

    // Define custom dark theme matching the app
    monaco.editor.defineTheme('java-trainer-dark', {
      base: 'vs-dark',
      inherit: true,
      rules: [
        { token: 'keyword', foreground: 'c678dd', fontStyle: 'bold' },
        { token: 'type', foreground: 'e5c07b' },
        { token: 'string', foreground: '98c379' },
        { token: 'number', foreground: 'd19a66' },
        { token: 'comment', foreground: '5c6370', fontStyle: 'italic' },
        { token: 'delimiter', foreground: 'abb2bf' },
        { token: 'identifier', foreground: 'e06c75' },
      ],
      colors: {
        'editor.background': '#0a0a1a',
        'editor.foreground': '#e2e8f0',
        'editor.lineHighlightBackground': '#1e293b40',
        'editor.selectionBackground': '#334155',
        'editorCursor.foreground': '#60a5fa',
        'editorLineNumber.foreground': '#475569',
        'editorLineNumber.activeForeground': '#94a3b8',
        'editor.inactiveSelectionBackground': '#1e293b80',
        'editorIndentGuide.background': '#1e293b',
        'editorIndentGuide.activeBackground': '#334155',
        'editorGutter.background': '#0a0a1a',
      },
    });

    monaco.editor.setTheme('java-trainer-dark');

    // Auto-size if needed
    editor.layout();
  }, []);

  const handleChange = useCallback(
    (val: string | undefined) => {
      if (onChange && val !== undefined) {
        onChange(val);
      }
    },
    [onChange]
  );

  return (
    <div
      className={`rounded-lg overflow-hidden border-2 transition-colors ${borderColors[borderColor]}`}
    >
      {/* Editor header bar */}
      <div className="flex items-center justify-between px-3 py-1.5 bg-[#0a0a1a] border-b border-gray-800">
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-500/70" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
          <div className="w-3 h-3 rounded-full bg-green-500/70" />
        </div>
        <span className="text-xs text-gray-500 font-mono">
          {readOnly ? 'Main.java (jen pro cteni)' : 'Main.java'}
        </span>
      </div>

      <Editor
        height={height}
        language="java"
        value={value}
        onChange={handleChange}
        options={{
          readOnly,
          minimap: { enabled: false },
          fontSize: 14,
          fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
          lineNumbers: 'on',
          scrollBeyondLastLine: false,
          automaticLayout: true,
          tabSize: 4,
          insertSpaces: true,
          wordWrap: 'on',
          renderLineHighlight: 'line',
          cursorBlinking: 'smooth',
          cursorSmoothCaretAnimation: 'on',
          smoothScrolling: true,
          padding: { top: 8, bottom: 8 },
          bracketPairColorization: { enabled: true },
          guides: {
            bracketPairs: true,
            indentation: true,
          },
          folding: true,
          glyphMargin: false,
          overviewRulerBorder: false,
          scrollbar: {
            verticalScrollbarSize: 6,
            horizontalScrollbarSize: 6,
          },
          contextmenu: false,
        }}
        onMount={handleMount}
        loading={
          <div className="flex items-center justify-center bg-[#0a0a1a]" style={{ height }}>
            <div className="text-gray-500 text-sm">Nacitam editor...</div>
          </div>
        }
      />
    </div>
  );
}
