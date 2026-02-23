'use client';

import { useState } from 'react';
import { Hint } from '@/lib/types';
import { Lightbulb, ChevronDown, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface HintPanelProps {
  hints: Hint[];
  onHintUsed: (level: number) => void;
}

export default function HintPanel({ hints, onHintUsed }: HintPanelProps) {
  const [revealedLevel, setRevealedLevel] = useState(0);
  const [isOpen, setIsOpen] = useState(false);

  const revealNext = () => {
    const next = revealedLevel + 1;
    if (next <= hints.length) {
      setRevealedLevel(next);
      setIsOpen(true);
      onHintUsed(next);
    }
  };

  const hintLabels = ['Malá nápověda', 'Velká nápověda', 'Ukázat řešení'];

  return (
    <div className="mt-4">
      <button
        onClick={() => {
          if (revealedLevel === 0) {
            revealNext();
          } else {
            setIsOpen(!isOpen);
          }
        }}
        className="flex items-center gap-2 text-sm text-amber-400 hover:text-amber-300 transition-colors"
      >
        <Lightbulb className="w-4 h-4" />
        {revealedLevel === 0 ? 'Potřebuji nápovědu' : 'Nápovědy'}
        {revealedLevel > 0 &&
          (isOpen ? (
            <ChevronUp className="w-4 h-4" />
          ) : (
            <ChevronDown className="w-4 h-4" />
          ))}
      </button>

      <AnimatePresence>
        {isOpen && revealedLevel > 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="mt-3 space-y-2">
              {hints
                .filter((h) => h.level <= revealedLevel)
                .map((hint) => (
                  <motion.div
                    key={hint.level}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className={`p-3 rounded-lg text-sm ${
                      hint.level === 3
                        ? 'bg-red-900/30 border border-red-800/50 text-red-200'
                        : hint.level === 2
                          ? 'bg-amber-900/30 border border-amber-800/50 text-amber-200'
                          : 'bg-blue-900/30 border border-blue-800/50 text-blue-200'
                    }`}
                  >
                    <span className="font-medium">
                      {hintLabels[hint.level - 1]}:
                    </span>{' '}
                    <span className="whitespace-pre-wrap">{hint.text}</span>
                  </motion.div>
                ))}

              {revealedLevel < hints.length && (
                <button
                  onClick={revealNext}
                  className="text-xs text-gray-400 hover:text-gray-300 transition-colors mt-1"
                >
                  {hintLabels[revealedLevel] || 'Další nápověda'} →
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
