'use client';

import { useState, useEffect } from 'react';
import { Exercise } from '@/lib/types';
import { Check, Circle } from 'lucide-react';

interface MultipleChoiceProps {
  exercise: Exercise;
  onSubmit: (selected: string[]) => void;
  isCorrect: boolean | null;
}

export default function MultipleChoice({
  exercise,
  onSubmit,
  isCorrect,
}: MultipleChoiceProps) {
  const [selected, setSelected] = useState<string[]>([]);
  const isMulti = (exercise.correctOptions?.length || 0) > 1;

  useEffect(() => {
    setSelected([]);
  }, [exercise.id]);

  const toggleOption = (value: string) => {
    if (isMulti) {
      setSelected((prev) =>
        prev.includes(value)
          ? prev.filter((v) => v !== value)
          : [...prev, value]
      );
    } else {
      setSelected([value]);
    }
  };

  const handleSubmit = () => {
    onSubmit(selected);
  };

  return (
    <div>
      <div className="space-y-3">
        {exercise.options?.map((option) => {
          const isSelected = selected.includes(option.value);
          const isAnswer = exercise.correctOptions?.includes(option.value);

          let borderColor = 'border-gray-700 hover:border-gray-500';
          if (isCorrect === true && isSelected) {
            borderColor = 'border-green-600 bg-green-950/50';
          } else if (isCorrect === false && isSelected && !isAnswer) {
            borderColor = 'border-red-600 bg-red-950/50';
          } else if (isCorrect === false && isAnswer) {
            borderColor = 'border-green-600/50';
          } else if (isSelected) {
            borderColor = 'border-blue-500 bg-blue-950/30';
          }

          return (
            <button
              key={option.value}
              onClick={() => toggleOption(option.value)}
              className={`w-full text-left p-4 rounded-lg border-2 transition-all flex items-center gap-3 ${borderColor}`}
            >
              <div
                className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                  isSelected
                    ? 'border-blue-500 bg-blue-600'
                    : 'border-gray-600'
                }`}
              >
                {isSelected && <Check className="w-3 h-3 text-white" />}
              </div>
              <span className="text-gray-200 font-mono text-sm">
                {option.label}
              </span>
            </button>
          );
        })}
      </div>

      <button
        onClick={handleSubmit}
        disabled={selected.length === 0}
        className="mt-4 px-6 py-2.5 bg-blue-600 hover:bg-blue-500 disabled:bg-gray-700 disabled:text-gray-500 text-white rounded-lg font-medium transition-colors"
      >
        Zkontrolovat
      </button>
    </div>
  );
}
