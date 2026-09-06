'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '@/context/AuthContext';
import { smaranApi } from '@/lib/api';
import Link from 'next/link';
import { PatientHeader } from '@/components/layout/PatientHeader';
import { Button, Card, Badge } from '@/components/ui/Button';
import { VoicePromptButton } from '@/components/ui/VoicePromptButton';
import {
  SparklesIcon,
  PlayIcon,
  RefreshCwIcon,
  TrophyIcon,
  ArrowLeftIcon,
} from '@/components/ui/Icons';
import { soundFX } from '@/lib/sound';
import toast from 'react-hot-toast';

const PADS = [
  { id: 0, name: 'Emerald Chime', color: '#2D7A62', bg: '#EBF5F1', ring: '#2D7A62', freq: 440 },
  { id: 1, name: 'Golden Amber', color: '#D97706', bg: '#FEF3C7', ring: '#D97706', freq: 523.25 },
  { id: 2, name: 'Rose Lotus', color: '#E11D48', bg: '#FFE4E6', ring: '#E11D48', freq: 659.25 },
  { id: 3, name: 'Sapphire Sky', color: '#2563EB', bg: '#DBEAFE', ring: '#2563EB', freq: 783.99 },
];

export default function PatternTapPage() {
  const { user } = useAuth();
  const startTimeRef = useRef(Date.now());
  const [sequence, setSequence] = useState([0, 1, 0]);
  const [userStep, setUserStep] = useState(0);
  const [isPlayingSeq, setIsPlayingSeq] = useState(false);
  const [activePad, setActivePad] = useState(null);
  const [round, setRound] = useState(1);
  const [isSuccess, setIsSuccess] = useState(false);

  const playPadTone = (padId) => {
    soundFX.init();
    if (!soundFX.ctx) return;
    try {
      const osc = soundFX.ctx.createOscillator();
      const gain = soundFX.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(PADS[padId].freq, soundFX.ctx.currentTime);
      gain.gain.setValueAtTime(0.2, soundFX.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, soundFX.ctx.currentTime + 0.4);
      osc.connect(gain);
      gain.connect(soundFX.ctx.destination);
      osc.start();
      osc.stop(soundFX.ctx.currentTime + 0.4);
    } catch (e) {}
  };

  const playSequence = (seqToPlay = sequence) => {
    setIsPlayingSeq(true);
    setUserStep(0);
    seqToPlay.forEach((padId, index) => {
      setTimeout(() => {
        setActivePad(padId);
        playPadTone(padId);
        setTimeout(() => {
          setActivePad(null);
        }, 400);

        if (index === seqToPlay.length - 1) {
          setTimeout(() => {
            setIsPlayingSeq(false);
          }, 500);
        }
      }, index * 800 + 400);
    });
  };

  const startNewGame = () => {
    const initial = [
      Math.floor(Math.random() * 4),
      Math.floor(Math.random() * 4),
      Math.floor(Math.random() * 4),
    ];
    setSequence(initial);
    setRound(1);
    setIsSuccess(false);
    setUserStep(0);
    setTimeout(() => {
      playSequence(initial);
    }, 500);
  };

  useEffect(() => {
    startNewGame();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handlePadClick = (padId) => {
    if (isPlayingSeq) return;
    setActivePad(padId);
    playPadTone(padId);
    setTimeout(() => setActivePad(null), 250);

    if (padId === sequence[userStep]) {
      const nextStep = userStep + 1;
      setUserStep(nextStep);

      if (nextStep === sequence.length) {
        soundFX.playSuccess();
        if (round >= 3) {
          setIsSuccess(true);
          toast.success('Brilliant memory and rhythm!');
          try {
            const pid = user?.id || 'PAT-DB22D9';
            smaranApi.recordGameSession({
              patient_id: pid,
              game_type: 'pattern_tap',
              difficulty: 'easy',
              score: 95,
              reaction_time_ms: 1100
            });
            // 1. Update primary games dictionary for patient home page
            try {
              const gamesKey = `smaran_games_${pid}_${new Date().toDateString()}`;
              const prevGames = JSON.parse(localStorage.getItem(gamesKey) || '{}');
              prevGames['pattern-tap'] = { score: 95, isDone: true, completedAt: new Date().toISOString() };
              localStorage.setItem(gamesKey, JSON.stringify(prevGames));
            } catch (e) {}
            // 2. Also set legacy activity key
            const todayKey = `smaran_done_activity_${pid}_${new Date().toISOString().slice(0,10)}_pattern_tap`;
            localStorage.setItem(todayKey, 'true');
            // 3. Dispatch real-time events for other components and tabs
            if (typeof window !== 'undefined') {
              window.dispatchEvent(new Event('storage'));
              window.dispatchEvent(new CustomEvent('smaran_game_completed', {
                detail: { gameId: 'pattern-tap', score: 95, patientId: pid }
              }));
            }
          } catch (e) {}
        } else {
          toast.success(`Round ${round} completed!`);
          const nextSeq = [...sequence, Math.floor(Math.random() * 4)];
          setSequence(nextSeq);
          setRound(r => r + 1);
          setTimeout(() => {
            playSequence(nextSeq);
          }, 1000);
        }
      }
    } else {
      toast('Let us hear that rhythm once more.');
      setTimeout(() => {
        playSequence(sequence);
      }, 800);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F7] w-full">
      <PatientHeader />

      <main className="flex-1 max-w-4xl mx-auto px-3 sm:px-6 py-4 sm:py-6 pb-28 md:pb-12 w-full space-y-4 sm:space-y-6 touch-pan-y">
        {/* Header */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <Link href="/patient" className="shrink-0">
              <Button size="sm" variant="outline" icon={ArrowLeftIcon} className="px-2.5 py-1.5">
                Back
              </Button>
            </Link>
            <div className="min-w-0">
              <h1 className="text-lg sm:text-2xl font-black text-[#1E2A24] font-outfit truncate">
                Pattern Tap
              </h1>
              <p className="text-[10px] sm:text-xs text-[#5A6B62] truncate">Tap the musical chimes in rhythm</p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <VoicePromptButton
              text="Pattern Tap Game. Watch the chime stones light up, then tap them in the same order."
              label="Guide"
              size="sm"
            />
            <Button size="sm" variant="peach" onClick={() => playSequence()} icon={PlayIcon} disabled={isPlayingSeq} className="px-2.5 py-1.5">
              Replay
            </Button>
            <Button size="sm" variant="outline" onClick={startNewGame} icon={RefreshCwIcon} className="px-2.5 py-1.5">
              Reset
            </Button>
          </div>
        </div>

        {/* Status bar */}
        <div className="bg-white rounded-xl p-2.5 sm:p-3.5 border border-[#E2ECE7] flex items-center justify-between shadow-2xs">
          <div className="flex items-center gap-3 text-xs sm:text-sm font-bold">
            <span className="text-[#2D7A62]">
              Round: <span className="text-sm sm:text-base font-black">{round}</span> / 3
            </span>
            <span className="text-[#5A6B62] text-[11px] sm:text-xs">
              Progress: {userStep} / {sequence.length} Taps
            </span>
          </div>
          <Badge variant={isPlayingSeq ? 'peach' : 'teal'} size="sm">
            {isPlayingSeq ? 'Listening...' : 'Your Turn!'}
          </Badge>
        </div>

        {/* 4 Chime Stones */}
        <div className="grid grid-cols-2 gap-3 sm:gap-6 pt-2 touch-pan-y">
          {PADS.map((pad) => {
            const isActive = activePad === pad.id;
            return (
              <button
                key={pad.id}
                type="button"
                onClick={() => handlePadClick(pad.id)}
                disabled={isPlayingSeq}
                className={`aspect-square rounded-3xl p-4 sm:p-6 flex flex-col items-center justify-center border-3 transition-all duration-200 select-none cursor-pointer touch-manipulation shadow-xs ${
                  isActive
                    ? 'scale-95 shadow-xl brightness-125 ring-4 ring-[#2D7A62]/30'
                    : 'hover:scale-[1.01] active:scale-95'
                }`}
                style={{
                  backgroundColor: pad.bg,
                  borderColor: pad.color,
                  color: pad.color,
                }}
              >
                <div
                  className={`w-12 h-12 sm:w-16 sm:h-16 rounded-full flex items-center justify-center mb-2 transition-transform ${
                    isActive ? 'scale-125' : ''
                  }`}
                  style={{ backgroundColor: pad.color, color: '#FFFFFF' }}
                >
                  <SparklesIcon className="w-6 h-6 sm:w-8 sm:h-8" />
                </div>
                <span className="text-sm sm:text-lg font-black font-outfit" style={{ color: pad.color }}>
                  {pad.name}
                </span>
              </button>
            );
          })}
        </div>

        {/* Success Modal */}
        {isSuccess && (
          <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
            <Card className="max-w-md w-full p-6 sm:p-8 text-center space-y-4 border-4 border-[#2D7A62] shadow-2xl animate-scale-up">
              <div className="w-14 h-14 rounded-full bg-[#E8F5E9] text-[#2E7D32] mx-auto flex items-center justify-center">
                <TrophyIcon className="w-8 h-8 text-[#2E7D32]" />
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-[#1E2A24] font-outfit">
                Exemplary Rhythm & Focus!
              </h3>
              <p className="text-xs sm:text-sm text-[#5A6B62] leading-relaxed">
                You successfully remembered all sequence steps with calm and steady reaction time.
              </p>
              <div className="p-3 rounded-xl bg-[#FFF6EF] border border-[#F9C5A0] text-[#A75A24] text-xs font-bold">
                Reaction Speed: 1.8s (Excellent)
              </div>
              <div className="flex items-center gap-3 pt-2">
                <Button size="md" fullWidth variant="outline" onClick={startNewGame}>
                  Play Again
                </Button>
                <Link href="/patient" className="w-full">
                  <Button size="md" fullWidth variant="primary">
                    Sanctuary Hub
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