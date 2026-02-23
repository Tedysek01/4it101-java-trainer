'use client';

import { useState, useCallback, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Exercise } from '@/lib/types';
import {
  getExercise,
  getNextExercise,
  getPrevExercise,
  getSection,
  sections,
} from '@/data/exercises';
import { validateExercise } from '@/lib/validator';
import {
  markExerciseComplete,
  recordAttempt,
  loadProgress,
  isSectionComplete,
  getSectionProgress,
} from '@/lib/progress';
import FillBlankEditor from './editors/FillBlankEditor';
import WriteCodeEditor from './editors/WriteCodeEditor';
import FixBugEditor from './editors/FixBugEditor';
import MultipleChoice from './editors/MultipleChoice';
import PredictOutput from './editors/PredictOutput';
import OrderCode from './editors/OrderCode';
import HintPanel from './HintPanel';
import CelebrationModal from './CelebrationModal';
import LessonView from './LessonView';
import JavaEditor from './JavaEditor';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Home,
  CheckCircle2,
  XCircle,
  BookOpen,
} from 'lucide-react';
import toast from 'react-hot-toast';

interface ExerciseShellProps {
  exerciseId: number;
}

const typeLabels: Record<string, string> = {
  'fill-blank': 'Doplň kód',
  'multiple-choice': 'Vyber odpověď',
  'fix-bug': 'Oprav chybu',
  'write-code': 'Napiš kód',
  'predict-output': 'Předpověz výstup',
  'order-code': 'Seřaď kód',
};

export default function ExerciseShell({ exerciseId }: ExerciseShellProps) {
  const router = useRouter();
  const exercise = getExercise(exerciseId);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [feedbackMessage, setFeedbackMessage] = useState('');
  const [hintsUsed, setHintsUsed] = useState(0);
  const [showCelebration, setShowCelebration] = useState(false);
  const [isAlreadyComplete, setIsAlreadyComplete] = useState(false);

  useEffect(() => {
    const progress = loadProgress();
    setIsAlreadyComplete(!!progress.exercises[exerciseId]?.completed);
    setIsCorrect(null);
    setFeedbackMessage('');
    setHintsUsed(0);
  }, [exerciseId]);

  if (!exercise) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-400 text-lg">Cvičení nenalezeno</p>
          <button
            onClick={() => router.push('/')}
            className="mt-4 text-blue-400 hover:text-blue-300"
          >
            Zpět na mapu
          </button>
        </div>
      </div>
    );
  }

  const section = getSection(exercise.sectionId);
  const prev = getPrevExercise(exerciseId);
  const next = getNextExercise(exerciseId);

  const handleSubmit = (input: string | string[] | Record<string, string>) => {
    const result = validateExercise(exercise, input);
    setIsCorrect(result.success);
    setFeedbackMessage(result.message);

    if (result.success) {
      const progress = markExerciseComplete(exerciseId, hintsUsed);
      setIsAlreadyComplete(true);
      toast.success('Správně!', { duration: 2000 });

      // Check if section just completed
      if (section && isSectionComplete(section.id)) {
        setTimeout(() => setShowCelebration(true), 500);
      }
    } else {
      recordAttempt(exerciseId);
      toast.error(result.message, { duration: 3000 });
    }
  };

  const handleHintUsed = (level: number) => {
    setHintsUsed(Math.max(hintsUsed, level));
  };

  const nextSection = section
    ? sections.find((s) => s.id === section.id + 1)
    : undefined;

  return (
    <div className="min-h-screen bg-gray-950">
      {/* Top navigation bar */}
      <nav className="border-b border-gray-800 bg-gray-900/50 backdrop-blur-sm sticky top-0 z-40">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
          <button
            onClick={() => router.push('/')}
            className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
          >
            <Home className="w-4 h-4" />
            <span className="text-sm hidden sm:inline">Mapa</span>
          </button>

          <div className="flex items-center gap-1 text-sm">
            <span className="text-gray-500">
              {section?.title}
            </span>
            <span className="text-gray-600 mx-1">/</span>
            <span className="text-gray-300 font-medium">
              {exercise.id}. {exercise.title}
            </span>
            {isAlreadyComplete && (
              <CheckCircle2 className="w-4 h-4 text-green-500 ml-1" />
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => prev && router.push(`/exercise/${prev.id}`)}
              disabled={!prev}
              className="p-2 text-gray-400 hover:text-white disabled:text-gray-700 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => next && router.push(`/exercise/${next.id}`)}
              disabled={!next}
              className="p-2 text-gray-400 hover:text-white disabled:text-gray-700 transition-colors"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </nav>

      {/* Main content */}
      <main className="max-w-4xl mx-auto px-4 py-8">
        <motion.div
          key={exerciseId}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {/* Exercise header */}
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-medium px-2 py-1 rounded bg-gray-800 text-gray-400">
                {typeLabels[exercise.type] || exercise.type}
              </span>
              <span
                className={`text-xs font-medium px-2 py-1 rounded ${
                  exercise.difficulty === 'easy'
                    ? 'bg-green-950 text-green-400'
                    : exercise.difficulty === 'medium'
                      ? 'bg-amber-950 text-amber-400'
                      : 'bg-red-950 text-red-400'
                }`}
              >
                {exercise.difficulty === 'easy'
                  ? 'Snadné'
                  : exercise.difficulty === 'medium'
                    ? 'Střední'
                    : 'Těžké'}
              </span>
            </div>
            <h1 className="text-2xl font-bold text-white mb-2">
              {exercise.id}. {exercise.title}
            </h1>
          </div>

          {/* Description */}
          <div className="mb-6">
            <p className="text-gray-300 leading-relaxed whitespace-pre-wrap">
              {exercise.description}
            </p>
          </div>

          {/* Inline lesson — guidance on what to write and why */}
          {exercise.lesson && <LessonView lesson={exercise.lesson} />}

          {/* Code display for types that show reference code above the editor */}
          {exercise.type !== 'fill-blank' &&
            exercise.type !== 'predict-output' &&
            exercise.type !== 'fix-bug' &&
            exercise.type !== 'order-code' &&
            exercise.code && (
              <div className="mb-6">
                <JavaEditor
                  value={exercise.code}
                  readOnly
                  height="200px"
                />
              </div>
            )}

          {/* Editor */}
          <div className="mb-6">
            {exercise.type === 'fill-blank' && (
              <FillBlankEditor
                exercise={exercise}
                onSubmit={(answers) => handleSubmit(answers)}
                isCorrect={isCorrect}
              />
            )}
            {exercise.type === 'write-code' && (
              <WriteCodeEditor
                exercise={exercise}
                onSubmit={(code) => handleSubmit(code)}
                isCorrect={isCorrect}
              />
            )}
            {exercise.type === 'fix-bug' && (
              <FixBugEditor
                exercise={exercise}
                onSubmit={(code) => handleSubmit(code)}
                isCorrect={isCorrect}
              />
            )}
            {exercise.type === 'multiple-choice' && (
              <MultipleChoice
                exercise={exercise}
                onSubmit={(selected) => handleSubmit(selected)}
                isCorrect={isCorrect}
              />
            )}
            {exercise.type === 'predict-output' && (
              <PredictOutput
                exercise={exercise}
                onSubmit={(output) => handleSubmit(output)}
                isCorrect={isCorrect}
              />
            )}
            {exercise.type === 'order-code' && (
              <OrderCode
                exercise={exercise}
                onSubmit={(order) => handleSubmit(order)}
                isCorrect={isCorrect}
              />
            )}
          </div>

          {/* Feedback */}
          {isCorrect !== null && (
            <motion.div
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              className={`p-4 rounded-lg mb-6 flex items-start gap-3 ${
                isCorrect
                  ? 'bg-green-950/50 border border-green-800/50'
                  : 'bg-red-950/50 border border-red-800/50'
              }`}
            >
              {isCorrect ? (
                <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
              ) : (
                <XCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
              )}
              <p
                className={`text-sm ${
                  isCorrect ? 'text-green-300' : 'text-red-300'
                }`}
              >
                {feedbackMessage}
              </p>
            </motion.div>
          )}

          {/* Next exercise button on success */}
          {isCorrect && next && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <button
                onClick={() => router.push(`/exercise/${next.id}`)}
                className="flex items-center gap-2 px-6 py-3 bg-green-700 hover:bg-green-600 text-white rounded-lg font-medium transition-colors"
              >
                Další cvičení: {next.title}
                <ArrowRight className="w-4 h-4" />
              </button>
            </motion.div>
          )}

          {/* Hints */}
          <HintPanel hints={exercise.hints} onHintUsed={handleHintUsed} />
        </motion.div>
      </main>

      {/* Celebration modal */}
      {section && (
        <CelebrationModal
          isOpen={showCelebration}
          sectionTitle={section.title}
          nextSectionTitle={nextSection?.title}
          onClose={() => setShowCelebration(false)}
          onNextSection={
            nextSection
              ? () => {
                  setShowCelebration(false);
                  const nextEx = nextSection.exerciseIds[0];
                  router.push(`/exercise/${nextEx}`);
                }
              : undefined
          }
        />
      )}
    </div>
  );
}
