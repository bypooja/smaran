'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { PatientHeader } from '@/components/layout/PatientHeader';
import { Button, Card, Badge } from '@/components/ui/Button';
import { VoicePromptButton } from '@/components/ui/VoicePromptButton';
import {
  PhotoAlbumIcon,
  CheckIcon,
  RefreshCwIcon,
  TrophyIcon,
  ArrowLeftIcon,
  SparklesIcon,
} from '@/components/ui/Icons';
import { soundFX } from '@/lib/sound';
import toast from 'react-hot-toast';

const QUESTIONS = [
  {
    id: 1,
    category: 'Sacred Household Items',
    prompt: 'Which sacred brass lamp is lit during morning evening sandhya prayers?',
    options: ['Kuthuvilakku (Brass Diya)', 'Clay Kulhad Cup', 'Steel Filter Coffee Tumbler'],
    correctIndex: 0,
    voice: 'Which sacred brass lamp is lit during prayers?',
  },
  {
    id: 2,
    category: 'Family Keepstakes',
    prompt: 'What traditional flower garland is lovingly woven for festive celebrations?',
    options: ['Rose Jasmine Strand', 'Marigold (Genda) Garland', 'Tulsi Leaf Rosary'],
    correctIndex: 1,
    voice: 'What orange flower garland is woven for festivals?',
  },
  {
    id: 3,
    category: 'Heritage Traditions',
    prompt: 'Which traditional silk saree is famously crafted in Karnataka with golden zari?',
    options: ['Mysore Silk Saree', 'Bandhani Print Dupatta', 'Chanderi Cotton'],
    correctIndex: 0,
    voice: 'Which traditional silk saree is famously crafted in Karnataka?',
  },
];

export default function ObjectRecognitionPage() {
  const [currentQ, setCurrentQ] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState(null);
  const [score, setScore] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);

  const handleSelect = (idx) => {
    setSelectedOpt(idx);
    soundFX.playTap();

    const q = QUESTIONS[currentQ];
    if (idx === q.correctIndex) {
      soundFX.playSuccess();
      setScore(s => s + 1);
      toast.success('Spot on! Excellent memory.');
    } else {
      toast('Good effort! Let us try the next keepsake.');
    }

    setTimeout(() => {
      if (currentQ + 1 < QUESTIONS.length) {
        setCurrentQ(q => q + 1);
        setSelectedOpt(null);
      } else {
        setIsCompleted(true);
      }
    }, 1200);
  };

  const restartGame = () => {
    setCurrentQ(0);
    setSelectedOpt(null);
    setScore(0);
    setIsCompleted(false);
  };

  const q = QUESTIONS[currentQ];

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F7] w-full">
      <PatientHeader />

      <main className="flex-1 max-w-4xl mx-auto px-3 sm:px-6 py-4 sm:py-6 pb-28 md:pb-12 w-full space-y-4 sm:space-y-6 touch-pan-y">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <Link href="/patient" className="shrink-0">
              <Button size="sm" variant="outline" icon={ArrowLeftIcon} className="px-2.5 py-1.5">
                Back
              </Button>
            </Link>
            <div className="min-w-0">
              <h1 className="text-lg sm:text-2xl font-black text-[#1E2A24] font-outfit truncate">
                Object & Keepsake Recall
              </h1>
              <p className="text-[10px] sm:text-xs text-[#5A6B62] truncate">Recognize familiar cultural items and artifacts</p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <VoicePromptButton
              text={q?.voice || 'Choose the matching keepsake from the options.'}
              label="Guide"
              size="sm"
            />
            <Button size="sm" variant="outline" onClick={restartGame} icon={RefreshCwIcon} className="px-2.5 py-1.5">
              Reset
            </Button>
          </div>
        </div>

        {/* Status bar */}
        <div className="bg-white rounded-xl p-2.5 sm:p-3.5 border border-[#E2ECE7] flex items-center justify-between shadow-2xs">
          <span className="text-xs sm:text-sm font-bold text-[#2D7A62]">
            Question {currentQ + 1} of {QUESTIONS.length}
          </span>
          <Badge variant="teal" size="sm">
            {q?.category}
          </Badge>
        </div>

        {/* Question & Options */}
        {q && (
          <Card className="p-5 sm:p-8 space-y-4 sm:space-y-6 border-2 border-[#A8D7C4] shadow-xs">
            <h2 className="text-base sm:text-xl font-extrabold text-[#1E2A24] font-outfit leading-relaxed">
              {q.prompt}
            </h2>

            <div className="space-y-2.5 pt-2 touch-pan-y">
              {q.options.map((opt, idx) => {
                const isChosen = selectedOpt === idx;
                const isCorrect = idx === q.correctIndex;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => handleSelect(idx)}
                    disabled={selectedOpt !== null}
                    className={`w-full p-4 rounded-xl border-2 text-left font-bold text-xs sm:text-base transition-all select-none cursor-pointer touch-manipulation ${
                      selectedOpt !== null
                        ? isCorrect
                          ? 'bg-[#E8F5E9] border-[#2E7D32] text-[#2E7D32]'
                          : isChosen
                          ? 'bg-[#FFEBEE] border-[#D32F2F] text-[#D32F2F]'
                          : 'bg-white border-[#E2ECE7] opacity-50'
                        : 'bg-white border-[#E2ECE7] hover:border-[#2D7A62] text-[#1E2A24] hover:bg-[#FAF9F7]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span>{opt}</span>
                      {selectedOpt !== null && isCorrect && <CheckIcon className="w-5 h-5 text-[#2E7D32]" />}
                    </div>
                  </button>
                );
              })}
            </div>
          </Card>
        )}

        {/* Completion Modal */}
        {isCompleted && (
          <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
            <Card className="max-w-md w-full p-6 sm:p-8 text-center space-y-4 border-4 border-[#2D7A62] shadow-2xl animate-scale-up">
              <div className="w-14 h-14 rounded-full bg-[#E8F5E9] text-[#2E7D32] mx-auto flex items-center justify-center">
                <TrophyIcon className="w-8 h-8 text-[#2E7D32]" />
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-[#1E2A24] font-outfit">
                Superb Keepsake Recognition!
              </h3>
              <p className="text-xs sm:text-sm text-[#5A6B62]">
                You correctly identified {score} of {QUESTIONS.length} cultural objects.
              </p>
              <div className="flex gap-3 justify-center pt-2">
                <Button size="md" variant="outline" onClick={restartGame}>
                  Play Again
                </Button>
                <Link href="/patient">
                  <Button size="md" variant="primary">
                    Sanctuary Home
                  </Button>
                </Link>
              </div>
            </Card>
          </div>
        )}
      </main>
    </div>
  );
}