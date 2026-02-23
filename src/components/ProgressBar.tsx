'use client';

import { motion } from 'framer-motion';

interface ProgressBarProps {
  completed: number;
  total: number;
  label?: string;
  size?: 'sm' | 'md' | 'lg';
  showCount?: boolean;
}

export default function ProgressBar({
  completed,
  total,
  label,
  size = 'md',
  showCount = true,
}: ProgressBarProps) {
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

  const heights = {
    sm: 'h-1.5',
    md: 'h-2.5',
    lg: 'h-4',
  };

  return (
    <div className="w-full">
      {(label || showCount) && (
        <div className="flex justify-between items-center mb-1">
          {label && (
            <span className="text-xs text-gray-400 font-medium">{label}</span>
          )}
          {showCount && (
            <span className="text-xs text-gray-500">
              {completed}/{total}
            </span>
          )}
        </div>
      )}
      <div
        className={`w-full bg-gray-800 rounded-full ${heights[size]} overflow-hidden`}
      >
        <motion.div
          className={`${heights[size]} rounded-full ${
            percentage === 100
              ? 'bg-gradient-to-r from-green-500 to-emerald-400'
              : 'bg-gradient-to-r from-blue-600 to-blue-400'
          }`}
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
}
