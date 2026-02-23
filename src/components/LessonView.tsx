'use client';

import { Lesson } from '@/lib/types';
import { motion } from 'framer-motion';
import { BookOpen } from 'lucide-react';

interface LessonViewProps {
  lesson: Lesson;
}

export default function LessonView({ lesson }: LessonViewProps) {
  return (
    <div className="mb-6 p-4 bg-blue-950/20 border border-blue-900/40 rounded-xl">
      {/* Header */}
      <div className="flex items-center gap-2 mb-4">
        <BookOpen className="w-4 h-4 text-blue-400" />
        <h3 className="text-sm font-semibold text-blue-300">
          {lesson.title}
        </h3>
      </div>

      {/* Step-by-step guidance */}
      <div className="space-y-3">
        {lesson.steps.map((step, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -5 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.03 }}
            className="flex gap-3 items-start"
          >
            <div className="w-5 h-5 rounded-full bg-blue-900/50 flex items-center justify-center flex-shrink-0 mt-0.5">
              <span className="text-[10px] text-blue-400 font-bold">
                {i + 1}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-gray-300 leading-relaxed">
                {step.text}
              </p>
              {step.highlight && (
                <code className="inline-block mt-1 px-2 py-0.5 bg-gray-900 border border-gray-700 rounded text-sm text-emerald-300 font-mono">
                  {step.highlight}
                </code>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Summary */}
      {lesson.summary && (
        <div className="mt-4 pt-3 border-t border-blue-900/30">
          <p className="text-sm text-blue-200/70">{lesson.summary}</p>
        </div>
      )}
    </div>
  );
}
