'use client';

import { useState, useEffect } from 'react';
import { Exercise } from '@/lib/types';
import JavaEditor from '@/components/JavaEditor';
import TerminalOutput from '@/components/TerminalOutput';

interface WriteCodeEditorProps {
  exercise: Exercise;
  onSubmit: (code: string) => void;
  isCorrect: boolean | null;
}

export default function WriteCodeEditor({
  exercise,
  onSubmit,
  isCorrect,
}: WriteCodeEditorProps) {
  const [code, setCode] = useState(exercise.starterCode || '');

  useEffect(() => {
    setCode(exercise.starterCode || '');
  }, [exercise.id, exercise.starterCode]);

  const handleSubmit = () => {
    onSubmit(code);
  };

  return (
    <div>
      <JavaEditor
        value={code}
        onChange={setCode}
        borderColor={
          isCorrect === true
            ? 'success'
            : isCorrect === false
              ? 'error'
              : 'default'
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
        Zkontrolovat
      </button>
    </div>
  );
}
