'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { sections, exercises } from '@/data/exercises';
import {
  loadProgress,
  getSectionProgress,
  getGlobalProgress,
  isSectionUnlocked,
  isSectionComplete,
} from '@/lib/progress';
import { UserProgress } from '@/lib/types';
import ProgressBar from './ProgressBar';
import { motion } from 'framer-motion';
import {
  Lock,
  CheckCircle2,
  ChevronRight,
  Variable,
  Calculator,
  GitBranch,
  Box,
  Wrench,
  Trophy,
  RotateCcw,
} from 'lucide-react';

const iconMap: Record<string, React.ElementType> = {
  Variable,
  Calculator,
  GitBranch,
  Box,
  Wrench,
  Trophy,
};

export default function SectionMap() {
  const router = useRouter();
  const [progress, setProgress] = useState<UserProgress | null>(null);
  const [globalStats, setGlobalStats] = useState({ completed: 0, total: 44, percentage: 0 });

  useEffect(() => {
    const p = loadProgress();
    setProgress(p);
    setGlobalStats(getGlobalProgress());
  }, []);

  if (!progress) return null;

  return (
    <div className="min-h-screen bg-gray-950">
      {/* Header */}
      <header className="border-b border-gray-800 bg-gray-900/50">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-2xl font-bold text-white">
                4IT101 Java Trainer
              </h1>
              <p className="text-gray-400 text-sm mt-1">
                Interaktivni cviceni pro zaklady Javy
              </p>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold text-white">
                {globalStats.percentage}%
              </div>
              <p className="text-xs text-gray-500">dokonceno</p>
            </div>
          </div>
          <ProgressBar
            completed={globalStats.completed}
            total={globalStats.total}
            size="md"
            showCount
          />
        </div>
      </header>

      {/* Sections */}
      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="space-y-4">
          {sections.map((section, idx) => {
            const unlocked = isSectionUnlocked(section.id);
            const complete = isSectionComplete(section.id);
            const sectionProgress = getSectionProgress(section.id);
            const Icon = iconMap[section.icon] || Box;

            // Find first incomplete exercise in this section
            const firstIncomplete = section.exerciseIds.find(
              (id) => !progress.exercises[id]?.completed
            );
            const targetExercise = firstIncomplete || section.exerciseIds[0];

            return (
              <motion.div
                key={section.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
              >
                <button
                  onClick={() => {
                    if (unlocked) {
                      router.push(`/exercise/${targetExercise}`);
                    }
                  }}
                  disabled={!unlocked}
                  className={`w-full text-left p-5 rounded-xl border-2 transition-all group ${
                    complete
                      ? 'border-green-800/50 bg-green-950/20 hover:bg-green-950/30'
                      : unlocked
                        ? 'border-gray-700 bg-gray-900 hover:bg-gray-800 hover:border-gray-600'
                        : 'border-gray-800 bg-gray-900/50 opacity-60 cursor-not-allowed'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${
                        complete
                          ? 'bg-green-900/50 text-green-400'
                          : unlocked
                            ? 'bg-blue-900/50 text-blue-400'
                            : 'bg-gray-800 text-gray-600'
                      }`}
                    >
                      {!unlocked ? (
                        <Lock className="w-5 h-5" />
                      ) : complete ? (
                        <CheckCircle2 className="w-6 h-6" />
                      ) : (
                        <Icon className="w-6 h-6" />
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h2
                          className={`font-semibold ${
                            unlocked ? 'text-white' : 'text-gray-500'
                          }`}
                        >
                          {section.id}. {section.title}
                        </h2>
                        {complete && (
                          <span className="text-xs text-green-400 font-medium">
                            Hotovo
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-gray-500 mb-2">
                        {section.description}
                      </p>
                      {unlocked && (
                        <ProgressBar
                          completed={sectionProgress.completed}
                          total={sectionProgress.total}
                          size="sm"
                          showCount
                        />
                      )}
                      {!unlocked && (
                        <p className="text-xs text-gray-600">
                          Dokonci {sections[idx - 1]?.requiredToUnlock || 6} cviceni z predchozi sekce pro odemknuti
                        </p>
                      )}
                    </div>

                    {unlocked && (
                      <ChevronRight className="w-5 h-5 text-gray-600 group-hover:text-gray-400 transition-colors flex-shrink-0" />
                    )}
                  </div>

                  {/* Exercise dots */}
                  {unlocked && (
                    <div className="flex gap-1.5 mt-3 ml-16">
                      {section.exerciseIds.map((exId) => {
                        const done = progress.exercises[exId]?.completed;
                        return (
                          <div
                            key={exId}
                            className={`w-2.5 h-2.5 rounded-full ${
                              done ? 'bg-green-500' : 'bg-gray-700'
                            }`}
                            title={`Cviceni ${exId}`}
                          />
                        );
                      })}
                    </div>
                  )}
                </button>
              </motion.div>
            );
          })}
        </div>

        {/* Reset button */}
        <div className="mt-12 text-center">
          <button
            onClick={() => {
              if (confirm('Opravdu chces smazat vsechen postup?')) {
                localStorage.removeItem('4it101-progress');
                window.location.reload();
              }
            }}
            className="text-xs text-gray-600 hover:text-gray-400 transition-colors flex items-center gap-1 mx-auto"
          >
            <RotateCcw className="w-3 h-3" />
            Resetovat postup
          </button>
        </div>
      </main>
    </div>
  );
}
