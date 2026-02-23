'use client';

import { useState, useEffect, useRef } from 'react';
import { Exercise, BlankDefinition } from '@/lib/types';
import Prism from 'prismjs';
import 'prismjs/components/prism-java';

interface FillBlankEditorProps {
  exercise: Exercise;
  onSubmit: (answers: Record<string, string>) => void;
  isCorrect: boolean | null;
}

export default function FillBlankEditor({
  exercise,
  onSubmit,
  isCorrect,
}: FillBlankEditorProps) {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const codeRef = useRef<HTMLDivElement>(null);

  // Reset when exercise changes
  useEffect(() => {
    setAnswers({});
  }, [exercise.id]);

  const handleChange = (blankId: string, value: string) => {
    setAnswers((prev) => ({ ...prev, [blankId]: value }));
  };

  const handleSubmit = () => {
    onSubmit(answers);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  // Render code with blanks replaced by inputs
  const renderCode = () => {
    if (!exercise.code || !exercise.blanks) return null;

    const parts: (string | BlankDefinition)[] = [];
    let remaining = exercise.code;

    // Sort blanks by their position in the code
    const sortedBlanks = [...exercise.blanks].sort((a, b) => {
      const posA = exercise.code!.indexOf(`___${a.id}___`);
      const posB = exercise.code!.indexOf(`___${b.id}___`);
      return posA - posB;
    });

    for (const blank of sortedBlanks) {
      const placeholder = `___${blank.id}___`;
      const idx = remaining.indexOf(placeholder);
      if (idx >= 0) {
        if (idx > 0) parts.push(remaining.substring(0, idx));
        parts.push(blank);
        remaining = remaining.substring(idx + placeholder.length);
      }
    }
    if (remaining) parts.push(remaining);

    return (
      <pre className="bg-gray-950 rounded-lg p-4 overflow-x-auto text-sm leading-relaxed font-mono">
        {parts.map((part, i) => {
          if (typeof part === 'string') {
            return (
              <code
                key={i}
                className="text-gray-300"
                dangerouslySetInnerHTML={{
                  __html: Prism.highlight(
                    part,
                    Prism.languages.java,
                    'java'
                  ),
                }}
              />
            );
          }

          const blank = part;
          const value = answers[blank.id] || '';
          const inputWidth = Math.max(
            blank.placeholder.length,
            value.length,
            8
          );

          return (
            <span key={i} className="inline-block align-middle mx-1">
              <input
                type="text"
                value={value}
                onChange={(e) => handleChange(blank.id, e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={blank.placeholder}
                className={`px-2 py-0.5 rounded font-mono text-sm border-2 transition-colors outline-none
                  ${
                    isCorrect === true
                      ? 'bg-green-950 border-green-600 text-green-300'
                      : isCorrect === false
                        ? 'bg-red-950 border-red-600 text-red-300'
                        : 'bg-gray-800 border-gray-600 text-white focus:border-blue-500'
                  }`}
                style={{ width: `${inputWidth + 2}ch` }}
              />
            </span>
          );
        })}
      </pre>
    );
  };

  return (
    <div>
      {renderCode()}
      <button
        onClick={handleSubmit}
        className="mt-4 px-6 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-medium transition-colors"
      >
        Zkontrolovat
      </button>
    </div>
  );
}
