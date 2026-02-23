'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, ArrowRight, X } from 'lucide-react';
import { useEffect, useState } from 'react';

interface CelebrationModalProps {
  isOpen: boolean;
  sectionTitle: string;
  nextSectionTitle?: string;
  onClose: () => void;
  onNextSection?: () => void;
}

// Simple confetti particle
function ConfettiParticle({ delay }: { delay: number }) {
  const colors = ['#fbbf24', '#34d399', '#60a5fa', '#f472b6', '#a78bfa'];
  const color = colors[Math.floor(Math.random() * colors.length)];
  const x = Math.random() * 100;
  const rotation = Math.random() * 720 - 360;

  return (
    <motion.div
      className="absolute w-2 h-2 rounded-sm"
      style={{
        backgroundColor: color,
        left: `${x}%`,
        top: '-10px',
      }}
      initial={{ y: -20, opacity: 1, rotate: 0 }}
      animate={{
        y: 400,
        opacity: 0,
        rotate: rotation,
        x: Math.random() * 100 - 50,
      }}
      transition={{
        duration: 2 + Math.random(),
        delay,
        ease: 'easeIn',
      }}
    />
  );
}

export default function CelebrationModal({
  isOpen,
  sectionTitle,
  nextSectionTitle,
  onClose,
  onNextSection,
}: CelebrationModalProps) {
  const [particles, setParticles] = useState<number[]>([]);

  useEffect(() => {
    if (isOpen) {
      setParticles(Array.from({ length: 30 }, (_, i) => i));
    }
  }, [isOpen]);

  const messages = [
    'Skvělá práce!',
    'Výborně!',
    'Jsi borec!',
    'Tak to šlo!',
    'Parádní!',
  ];
  const message = messages[Math.floor(Math.random() * messages.length)];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Confetti */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {particles.map((i) => (
              <ConfettiParticle key={i} delay={i * 0.05} />
            ))}
          </div>

          <motion.div
            className="relative bg-gray-900 border border-gray-700 rounded-2xl p-8 max-w-md w-full text-center shadow-2xl"
            initial={{ scale: 0.8, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.8, y: 20 }}
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-300"
            >
              <X className="w-5 h-5" />
            </button>

            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
            >
              <Trophy className="w-16 h-16 mx-auto text-yellow-400 mb-4" />
            </motion.div>

            <motion.h2
              className="text-2xl font-bold text-white mb-2"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              {message}
            </motion.h2>

            <motion.p
              className="text-gray-400 mb-6"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              Dokončil jsi sekci <span className="text-white font-medium">{sectionTitle}</span>
            </motion.p>

            {nextSectionTitle && onNextSection && (
              <motion.button
                onClick={onNextSection}
                className="flex items-center gap-2 mx-auto px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-medium transition-colors"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                Pokračovat: {nextSectionTitle}
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            )}

            {!nextSectionTitle && (
              <motion.p
                className="text-lg text-emerald-400 font-bold"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                Dokončil jsi všechna cvičení! Gratulace!
              </motion.p>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
