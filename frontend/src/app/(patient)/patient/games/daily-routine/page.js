'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useAccessibility } from '@/context/AccessibilityContext';
import { smaranApi } from '@/lib/api';
import { getPatientRoutineTasks } from '@/lib/gameData';
import Link from 'next/link';
import { PatientHeader } from '@/components/layout/PatientHeader';
import { Button, Card } from '@/components/ui/Button';
import { VoicePromptButton } from '@/components/ui/VoicePromptButton';
import {
  ClockIcon,
  CheckIcon,
  RefreshCwIcon,
  TrophyIcon,
  ArrowLeftIcon,
} from '@/components/ui/Icons';
import { soundFX } from '@/lib/sound';
import toast from 'react-hot-toast';

export default function DailyRoutinePage() {
  const { user } = useAuth();
  const { language, t } = useAccessibility();
  const [tasks, setTasks] = useState([]);
  const [items, setItems] = useState([]);
  const [isDone, setIsDone] = useState(false);

  const shuffleTasks = (taskList) => {
    if (!taskList || taskList.length === 0) return [];
    const shuffled = [...taskList].sort(() => Math.random() - 0.5);
    // If it happens to be in exact order, swap first two to ensure a puzzle state
    if (shuffled.length > 1 && shuffled.every((it, idx) => it.order === idx + 1)) {
      const temp = shuffled[0];
      shuffled[0] = shuffled[1];
      shuffled[1] = temp;
    }
    return shuffled;
  };

  const loadTasks = useCallback(() => {
    const pid = user?.id || user?.patient_id || 'PAT-RAMESH-101';
    const loaded = getPatientRoutineTasks(pid, language);
    setTasks(loaded);
    setItems(shuffleTasks(loaded));
    setIsDone(false);
  }, [user?.id, user?.patient_id, language]);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  // Real-time synchronization when caregiver edits routine sequence
  useEffect(() => {
    const handleRoutineChange = () => {
      loadTasks();
    };
    window.addEventListener('smaran_routine_updated', handleRoutineChange);
    window.addEventListener('storage', handleRoutineChange);
    return () => {
      window.removeEventListener('smaran_routine_updated', handleRoutineChange);
      window.removeEventListener('storage', handleRoutineChange);
    };
  }, [loadTasks]);

  const moveUp = (index) => {
    if (index === 0) return;
    soundFX.playTap();
    const newItems = [...items];
    const temp = newItems[index - 1];
    newItems[index - 1] = newItems[index];
    newItems[index] = temp;
    setItems(newItems);
  };

  const moveDown = (index) => {
    if (index === items.length - 1) return;
    soundFX.playTap();
    const newItems = [...items];
    const temp = newItems[index + 1];
    newItems[index + 1] = newItems[index];
    newItems[index] = temp;
    setItems(newItems);
  };

  const checkOrder = () => {
    const isCorrect = items.every((it, idx) => it.order === idx + 1);
    if (isCorrect) {
      soundFX.playSuccess();
      setIsDone(true);
      toast.success(t('routinePerfectToast', {}, 'Perfect sequence! Your daily rhythm is in harmony.'));
      try {
        const pid = user?.id || user?.patient_id || 'PAT-RAMESH-101';
        smaranApi.recordGameSession({
          patient_id: pid,
          game_type: 'daily_routine',
          difficulty: 'easy',
          score: 100,
          reaction_time_ms: 1450,
        });
        // Update games dictionary for patient home page
        try {
          const gamesKey = `smaran_games_${pid}_${new Date().toDateString()}`;
          const prevGames = JSON.parse(localStorage.getItem(gamesKey) || '{}');
          prevGames['daily-routine'] = { score: 100, isDone: true, completedAt: new Date().toISOString() };
          localStorage.setItem(gamesKey, JSON.stringify(prevGames));
        } catch (e) {}
        // Also set activity key
        const todayKey = `smaran_done_activity_${pid}_${new Date().toISOString().slice(0, 10)}_daily_routine`;
        localStorage.setItem(todayKey, 'true');
        // Dispatch real-time events for other components and tabs
        if (typeof window !== 'undefined') {
          window.dispatchEvent(new Event('storage'));
          window.dispatchEvent(
            new CustomEvent('smaran_game_completed', {
              detail: { gameId: 'daily-routine', score: 100, patientId: pid },
            })
          );
        }
      } catch (e) {}
    } else {
      soundFX.playTap();
      toast(t('routineTryAgainToast', {}, 'Not quite the right order yet. Keep trying!'));
    }
  };

  const resetGame = () => {
    soundFX.playTap();
    setItems(shuffleTasks(tasks));
    setIsDone(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F7] w-full">
      <PatientHeader />

      <main className="flex-1 max-w-4xl mx-auto px-3 sm:px-6 py-4 sm:py-6 pb-28 md:pb-12 w-full space-y-4 sm:space-y-6 touch-pan-y">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <Link href="/patient" className="shrink-0">
              <Button size="sm" variant="outline" icon={ArrowLeftIcon} className="px-2.5 py-1.5">
                {t('back', {}, 'Back')}
              </Button>
            </Link>
            <div className="min-w-0">
              <h1 className="text-lg sm:text-2xl font-black text-[#1E2A24] font-outfit truncate">
                {t('dailyRoutineSequence', {}, 'Daily Routine Sequence')}
              </h1>
              <p className="text-[10px] sm:text-xs text-[#5A6B62] truncate">
                {t('dailyRoutineSub', {}, 'Arrange morning activities in happy order')}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <VoicePromptButton
              text={t(
                'dailyRoutineVoice',
                {},
                'Organize your daily routine in happy chronological order. Use the up and down arrows to arrange each activity.'
              )}
              label={t('guide', {}, 'Guide')}
              size="sm"
            />
            <Button size="sm" variant="outline" onClick={resetGame} icon={RefreshCwIcon} className="px-2.5 py-1.5">
              {t('reset', {}, 'Reset')}
            </Button>
          </div>
        </div>

        {/* Interactive Routine Items List */}
        <div className="space-y-3 touch-pan-y">
          {items.map((item, index) => (
            <Card
              key={item.id || index}
              className="p-3.5 sm:p-5 border-2 border-[#E2ECE7] flex items-center justify-between gap-3 rounded-2xl shadow-xs transition-all hover:border-[#A8D7C4]"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-[#EBF5F1] text-[#2D7A62] font-black text-sm sm:text-base flex items-center justify-center shrink-0 shadow-2xs">
                  {index + 1}
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="text-xs sm:text-sm font-bold text-[#1E2A24] truncate">{item.title}</h3>
                    {item.time && (
                      <span className="text-[10px] font-semibold text-[#8FC4A5] bg-[#EBF5F1] px-2 py-0.5 rounded-md shrink-0">
                        {item.time}
                      </span>
                    )}
                  </div>
                  {item.desc && (
                    <p className="text-[10px] sm:text-xs text-[#5A6B62] line-clamp-1 mt-0.5">{item.desc}</p>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => moveUp(index)}
                  disabled={index === 0}
                  className="p-1.5 sm:p-2 rounded-lg border border-[#E2ECE7] text-xs font-bold disabled:opacity-25 cursor-pointer hover:bg-[#EBF5F1] transition-colors"
                  title={t('moveUp', {}, 'Move earlier')}
                  aria-label="Move earlier"
                >
                  ▲
                </button>
                <button
                  type="button"
                  onClick={() => moveDown(index)}
                  disabled={index === items.length - 1}
                  className="p-1.5 sm:p-2 rounded-lg border border-[#E2ECE7] text-xs font-bold disabled:opacity-25 cursor-pointer hover:bg-[#EBF5F1] transition-colors"
                  title={t('moveDown', {}, 'Move later')}
                  aria-label="Move later"
                >
                  ▼
                </button>
              </div>
            </Card>
          ))}
        </div>

        <div className="pt-2 flex justify-center">
          <Button size="md" variant="primary" onClick={checkOrder} icon={CheckIcon} className="px-6 py-2.5">
            {t('checkSequence', {}, 'Check Sequence')}
          </Button>
        </div>

        {/* Completion Modal */}
        {isDone && (
          <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
            <Card className="max-w-md w-full p-6 sm:p-8 text-center space-y-4 border-4 border-[#2D7A62] shadow-2xl animate-scale-up">
              <div className="w-14 h-14 rounded-full bg-[#E8F5E9] text-[#2E7D32] mx-auto flex items-center justify-center">
                <TrophyIcon className="w-8 h-8 text-[#2E7D32]" />
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-[#1E2A24] font-outfit">
                {t('routineMasteredTitle', {}, 'Peaceful Routine Mastered!')}
              </h3>
              <p className="text-xs sm:text-sm text-[#5A6B62]">
                {t('routineMasteredDesc', {}, 'Your temporal sequence memory is well-balanced and sharp.')}
              </p>
              <div className="flex gap-3 justify-center pt-2">
                <Button size="md" variant="outline" onClick={resetGame}>
                  {t('playAgain', {}, 'Play Again')}
                </Button>
                <Link href="/patient">
                  <Button size="md" variant="primary">
                    {t('sanctuaryHome', {}, 'Sanctuary Home')}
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