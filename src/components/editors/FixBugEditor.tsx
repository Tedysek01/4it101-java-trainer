'use client';

import { useState, useEffect } from 'react';
import { Exercise } from '@/lib/types';
import JavaEditor from '@/components/JavaEditor';
import TerminalOutput from '@/components/TerminalOutput';

interface FixBugEditorProps {
  exercise: Exercise;
  onSubmit: (code: string) => void;
  isCorrect: boolean | null;
}

export default function FixBugEditor({
  exercise,
  onSubmit,
  isCorrect,
}: FixBugEditorProps) {
  const [code, setCode] = useState(exercise.code || '');

  useEffect(() => {
    setCode(exercise.code || '');
  }, [exercise.id, exercise.code]);

  const handleSubmit = () => {
    onSubmit(code);
  };

  const handleReset = () => {
    setCode(exercise.code || '');
  };

  return (
    <div>
      <div className="flex items-center gap-2 mb-2">
        <span className="text-xs text-red-400 font-medium px-2 py-1 bg-red-950 rounded">
          Obsahuje chybu
        </span>
        <button
          onClick={handleReset}
          className="text-xs text-gray-500 hover:text-gray-300 transition-colors"
        >
          Obnovit puvodni kod
        </button>
      </div>

      <JavaEditor
        value={code}
        onChange={setCode}
        borderColor={
          isCorrect === true
            ? 'success'
            : isCorrect === false
              ? 'error'
              : 'warning'
        }
      />

      <TerminalOutput
        output={exercise.expectedOutput}
        isVisible={isCorrect === true}
      />

      <button
        onClick={handleSubmit}
        className="mt-4 px-6 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-medium transition-colors"
      >
        Zkontrolovat opravu
      </button>
    </div>
  );
}
