'use client';

import { motion } from 'framer-motion';
import { Terminal, Play } from 'lucide-react';

interface TerminalOutputProps {
  output?: string | null;
  isVisible: boolean;
  label?: string;
}

export default function TerminalOutput({
  output,
  isVisible,
  label = 'Vystup programu',
}: TerminalOutputProps) {
  if (!isVisible || output === undefined || output === null) return null;

  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: 'auto' }}
      transition={{ duration: 0.3 }}
      className="mt-4 rounded-lg overflow-hidden border border-gray-700"
    >
      {/* Terminal header */}
      <div className="flex items-center gap-2 px-3 py-1.5 bg-gray-900 border-b border-gray-700">
        <Terminal className="w-3.5 h-3.5 text-gray-400" />
        <span className="text-xs text-gray-400 font-mono">{label}</span>
        <div className="ml-auto flex items-center gap-1">
          <Play className="w-3 h-3 text-green-500" />
          <span className="text-xs text-green-500 font-mono">Spusteno</span>
        </div>
      </div>

      {/* Terminal body */}
      <div className="bg-black p-4 font-mono text-sm min-h-[60px]">
        {output ? (
          <pre className="text-green-400 whitespace-pre-wrap leading-relaxed">
            {output}
          </pre>
        ) : (
          <span className="text-gray-600 italic">(zadny vystup)</span>
        )}
        <div className="mt-2 flex items-center text-gray-600">
          <span className="mr-1">$</span>
          <span className="w-2 h-4 bg-gray-600 animate-pulse" />
        </div>
      </div>
    </motion.div>
  );
}
