'use client';

import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { smaranApi } from '@/lib/api';
import Link from 'next/link';
import { PatientHeader } from '@/components/layout/PatientHeader';
import { Button, Card, Badge } from '@/components/ui/Button';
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

const ROUTINE_TASKS = [
  { id: 'tea', title: '1. Morning Ginger Tea & Puja Prayers', desc: 'Lighting the brass lamp with serene devotional music', time: '07:30 AM', order: 1 },
  { id: 'bath', title: '2. Warm Bath & Fresh Cotton Kurta', desc: 'Freshening up for a peaceful new day', time: '08:15 AM', order: 2 },
  { id: 'meds', title: '3. Healthy Breakfast & Morning Medicine', desc: 'Warm idlis and blood pressure tablet with water', time: '09:00 AM', order: 3 },
  { id: 'walk', title: '4. Gentle Courtyard Walk & Sunshine', desc: '15 minutes of gentle walking in fresh garden air', time: '10:00 AM', order: 4 },
];

export default function DailyRoutinePage() {
  const { user } = useAuth();
  const [items, setItems] = useState([
    ROUTINE_TASKS[2],
    ROUTINE_TASKS[0],
    ROUTINE_TASKS[3],
    ROUTINE_TASKS[1],
  ]);
  const [isDone, setIsDone] = useState(false);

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
      toast.success('Perfect sequence! Your daily rhythm is in harmony.');
      try {
        const pid = user?.id || 'PAT-DB22D9';
            smaranApi.recordGameSession({
              patient_id: pid,
              game_type: 'daily_routine',
              difficulty: 'easy',
              score: 100,
              reaction_time_ms: 1450
            });
            // 1. Update primary games dictionary for patient home page
            try {
              const gamesKey = `smaran_games_${pid}_${new Date().toDateString()}`;
              const prevGames = JSON.parse(localStorage.getItem(gamesKey) || '{}');
              prevGames['daily-routine'] = { score: 100, isDone: true, completedAt: new Date().toISOString() };
              localStorage.setItem(gamesKey, JSON.stringify(prevGames));
            } catch (e) {}
            // 2. Also set legacy activity key
            const todayKey = `smaran_done_activity_${pid}_${new Date().toISOString().slice(0,10)}_daily_routine`;
            localStorage.setItem(todayKey, 'true');
            // 3. Dispatch real-time events for other components and tabs
            if (typeof window !== 'undefined') {
              window.dispatchEvent(new Event('storage'));
              window.dispatchEvent(new CustomEvent('smaran_game_completed', {
                detail: { gameId: 'daily-routine', score: 100, patientId: pid }
              }));
            }
      } catch (e) {}
    } else {
      soundFX.playTap();
      toast('Not quite the right order yet. Keep trying!');
    }
  };

  const resetGame = () => {
    setItems([
      ROUTINE_TASKS[2],
      ROUTINE_TASKS[0],
      ROUTINE_TASKS[3],
      ROUTINE_TASKS[1],
    ]);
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
                Back
              </Button>
            </Link>
            <div className="min-w-0">
              <h1 className="text-lg sm:text-2xl font-black text-[#1E2A24] font-outfit truncate">
                Daily Routine Sequence
              </h1>
              <p className="text-[10px] sm:text-xs text-[#5A6B62] truncate">Arrange morning activities in happy order</p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <VoicePromptButton
              text="Arrange your morning activities into their natural chronological order from morning to afternoon."
              label="Guide"
              size="sm"
            />
            <Button size="sm" variant="outline" onClick={resetGame} icon={RefreshCwIcon} className="px-2.5 py-1.5">
              Reset
            </Button>
          </div>
        </div>

        <div className="space-y-3 touch-pan-y">
          {items.map((item, index) => (
            <Card
              key={item.id}
              className="p-3.5 sm:p-5 border-2 border-[#E2ECE7] flex items-center justify-between gap-3 rounded-2xl shadow-xs"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-[#EBF5F1] text-[#2D7A62] font-black text-sm sm:text-base flex items-center justify-center shrink-0">
                  {index + 1}
                </div>
                <div className="min-w-0">
                  <h3 className="text-xs sm:text-sm font-bold text-[#1E2A24] truncate">{item.title}</h3>
                  <p className="text-[10px] sm:text-xs text-[#5A6B62] line-clamp-1">{item.desc}</p>
                </div>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => moveUp(index)}
                  disabled={index === 0}
                  className="p-1.5 rounded-lg border border-[#E2ECE7] text-xs font-bold disabled:opacity-30 cursor-pointer hover:bg-[#EBF5F1]"
                  title="Move earlier"
                >
                  ▲
                </button>
                <button
                  type="button"
                  onClick={() => moveDown(index)}
                  disabled={index === items.length - 1}
                  className="p-1.5 rounded-lg border border-[#E2ECE7] text-xs font-bold disabled:opacity-30 cursor-pointer hover:bg-[#EBF5F1]"
                  title="Move later"
                >
                  ▼
                </button>
              </div>
            </Card>
          ))}
        </div>

        <div className="pt-2 flex justify-center">
          <Button size="md" variant="primary" onClick={checkOrder} icon={CheckIcon}>
            Check Sequence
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
                Peaceful Routine Mastered!
              </h3>
              <p className="text-xs sm:text-sm text-[#5A6B62]">
                Your temporal sequence memory is well-balanced and sharp.
              </p>
              <div className="flex gap-3 justify-center pt-2">
                <Button size="md" variant="outline" onClick={resetGame}>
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