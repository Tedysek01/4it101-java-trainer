'use client';

import { useState, useEffect } from 'react';
import { Exercise } from '@/lib/types';
import JavaEditor from '@/components/JavaEditor';
import TerminalOutput from '@/components/TerminalOutput';

interface PredictOutputProps {
  exercise: Exercise;
  onSubmit: (output: string) => void;
  isCorrect: boolean | null;
}

export default function PredictOutput({
  exercise,
  onSubmit,
  isCorrect,
}: PredictOutputProps) {
  const [output, setOutput] = useState('');

  useEffect(() => {
    setOutput('');
  }, [exercise.id]);

  const handleSubmit = () => {
    onSubmit(output);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div>
      {/* Read-only code display using Monaco */}
      {exercise.code && (
        <div className="mb-4">
          <JavaEditor
            value={exercise.code}
            readOnly
            height="200px"
            borderColor="default"
          />
        </div>
      )}

      {/* Terminal-style output input */}
      <div className="rounded-lg overflow-hidden border border-gray-700">
        <div className="flex items-center gap-2 px-3 py-1.5 bg-gray-900 border-b border-gray-700">
          <span className="text-xs text-gray-400 font-mono">
            Co vypise tento program?
          </span>
        </div>
        <div className="bg-black p-4">
          <div className="flex items-start gap-2">
            <span className="text-green-500 font-mono text-sm select-none">$</span>
            <textarea
              value={output}
              onChange={(e) => setOutput(e.target.value)}
              onKeyDown={handleKeyDown}
              className={`flex-1 bg-transparent font-mono text-sm text-green-400 outline-none resize-none min-h-[60px] placeholder:text-gray-600
                ${
                  isCorrect === true
                    ? 'text-green-400'
                    : isCorrect === false
                      ? 'text-red-400'
                      : 'text-green-400'
                }`}
              placeholder="Napis ocekavany vystup..."
              spellCheck={false}
            />
          </div>
        </div>
      </div>

      {/* Show expected output on wrong answer */}
      {isCorrect === false && exercise.expectedOutput && (
        <TerminalOutput
          output={exercise.expectedOutput}
          isVisible
          label="Spravny vystup"
        />
      )}

      <button
        onClick={handleSubmit}
        disabled={!output.trim()}
        className="mt-4 px-6 py-2.5 bg-blue-600 hover:bg-blue-500 disabled:bg-gray-700 disabled:text-gray-500 text-white rounded-lg font-medium transition-colors"
      >
        Zkontrolovat
      </button>
    </div>
  );
}
