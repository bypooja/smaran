'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '@/context/AuthContext';
import { smaranApi } from '@/lib/api';
import Link from 'next/link';
import { PatientHeader } from '@/components/layout/PatientHeader';
import { Button, Card } from '@/components/ui/Button';
import { VoicePromptButton } from '@/components/ui/VoicePromptButton';
import {
  SparklesIcon,
  RefreshCwIcon,
  TrophyIcon,
  ArrowLeftIcon,
  HeartIcon,
} from '@/components/ui/Icons';
import { soundFX } from '@/lib/sound';
import toast from 'react-hot-toast';

const CARD_ITEMS = [
  { id: 'diya', name: 'Golden Diya', color: '#D97706', bg: '#FEF3C7', hint: 'Oil lamp used in prayers' },
  { id: 'peacock', name: 'Peacock Feather', color: '#059669', bg: '#D1FAE5', hint: 'Sacred green-blue feather' },
  { id: 'marigold', name: 'Marigold Flower', color: '#EA580C', bg: '#FFEDD5', hint: 'Orange festive garland flower' },
  { id: 'chai', name: 'Clay Chai Cup', color: '#9A3412', bg: '#FEE2E2', hint: 'Warm morning ginger tea' },
  { id: 'mango', name: 'Alphonso Mango', color: '#CA8A04', bg: '#FEF08A', hint: 'Sweet golden summer fruit' },
  { id: 'lotus', name: 'Pink Lotus', color: '#DB2777', bg: '#FCE7F3', hint: 'Serene temple water lily' },
];

function CardGraphic({ type, color }) {
  if (type === 'diya') {
    return (
      <svg className="w-7 h-7 sm:w-10 sm:h-10" viewBox="0 0 24 24" fill={color} stroke={color} strokeWidth="1.5">
        <path d="M12 2c0 3-2 5-2 7 0 2.21 1.79 4 4 4s4-1.79 4-4c0-2-2-4-2-7-1 1-2 2-4 0Z" />
        <path d="M3 14c0 4 4 7 9 7s9-3 9-7H3Z" fill={color} opacity="0.8" />
      </svg>
    );
  }
  if (type === 'peacock') {
    return (
      <svg className="w-7 h-7 sm:w-10 sm:h-10" viewBox="0 0 24 24" fill={color} stroke={color} strokeWidth="1.5">
        <path d="M12 2C7 2 3 7 3 12c0 4 3 8 9 10 6-2 9-6 9-10 0-5-4-10-9-10Z" />
        <circle cx="12" cy="11" r="3" fill="#FFFFFF" />
      </svg>
    );
  }
  if (type === 'marigold') {
    return (
      <svg className="w-7 h-7 sm:w-10 sm:h-10" viewBox="0 0 24 24" fill={color} stroke={color} strokeWidth="1.5">
        <circle cx="12" cy="12" r="8" fill={color} opacity="0.3" />
        <circle cx="12" cy="12" r="5" fill={color} />
        <circle cx="12" cy="6" r="2" fill={color} />
        <circle cx="12" cy="18" r="2" fill={color} />
        <circle cx="6" cy="12" r="2" fill={color} />
        <circle cx="18" cy="12" r="2" fill={color} />
      </svg>
    );
  }
  if (type === 'chai') {
    return (
      <svg className="w-7 h-7 sm:w-10 sm:h-10" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2">
        <path d="M18 8h1a4 4 0 0 1 0 8h-1" />
        <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8Z" fill={color} opacity="0.3" />
        <line x1="6" y1="1" x2="6" y2="4" />
        <line x1="10" y1="1" x2="10" y2="4" />
        <line x1="14" y1="1" x2="14" y2="4" />
      </svg>
    );
  }
  if (type === 'mango') {
    return (
      <svg className="w-7 h-7 sm:w-10 sm:h-10" viewBox="0 0 24 24" fill={color} stroke={color} strokeWidth="1.5">
        <path d="M12 3c-4 0-8 4-8 10 0 5 4 8 8 8 5 0 8-4 8-9 0-6-4-9-8-9Z" fill={color} opacity="0.8" />
        <path d="M12 3V1" stroke="#2D7A62" strokeWidth="2" />
      </svg>
    );
  }
  return (
    <svg className="w-7 h-7 sm:w-10 sm:h-10" viewBox="0 0 24 24" fill={color} stroke={color} strokeWidth="1.5">
      <path d="M12 3c-2 4-4 8-4 12 0 4 3 6 4 6s4-2 4-6c0-4-2-8-4-12Z" fill={color} opacity="0.8" />
      <path d="M7 12c-2 2-3 5-3 7 0 2 2 3 4 3 2 0 3-2 3-5 0-2-2-4-4-5Z" fill={color} opacity="0.5" />
      <path d="M17 12c2 2 3 5 3 7 0 2-2 3-4 3-2 0-3-2-3-5 0-2 2-4 4-5Z" fill={color} opacity="0.5" />
    </svg>
  );
}

export default function MemoryMatchPage() {
  const { user } = useAuth();
  const startTimeRef = useRef(Date.now());
  const [cards, setCards] = useState([]);
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);
  const [moves, setMoves] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);
  const [hint, setHint] = useState('');

  const initGame = () => {
    const deck = [...CARD_ITEMS, ...CARD_ITEMS].map((item, index) => ({
      uid: `${item.id}-${index}`,
      ...item,
    }));
    const shuffled = deck.sort(() => Math.random() - 0.5);
    setCards(shuffled);
    setFlipped([]);
    setMatched([]);
    setMoves(0);
    setIsCompleted(false);
    setHint('Find 2 cards that match!');
  };

  useEffect(() => {
    initGame();
  }, []);

  const handleCardClick = (index) => {
    if (flipped.length === 2 || flipped.includes(index) || matched.includes(cards[index].id)) {
      return;
    }

    soundFX.playCardFlip();
    const newFlipped = [...flipped, index];
    setFlipped(newFlipped);

    if (newFlipped.length === 2) {
      setMoves(prev => prev + 1);
      const firstCard = cards[newFlipped[0]];
      const secondCard = cards[newFlipped[1]];

      if (firstCard.id === secondCard.id) {
        soundFX.playSuccess();
        setMatched(prev => [...prev, firstCard.id]);
        setHint(`Matched the ${firstCard.name}!`);
        setFlipped([]);

        if (matched.length + 1 === CARD_ITEMS.length) {
          setIsCompleted(true);
          toast.success('Outstanding! You matched all pairs!');
          try {
            const pid = user?.id || 'PAT-DB22D9';
            const elapsed = Math.max(2, Math.round((Date.now() - startTimeRef.current) / 1000));
            const calcScore = Math.max(75, Math.min(100, Math.round(100 - (moves - CARD_ITEMS.length) * 3)));
            const reactionMs = Math.round((elapsed / Math.max(1, moves)) * 1000);
            smaranApi.recordGameSession({
              patient_id: pid,
              game_type: 'memory_match',
              difficulty: 'easy',
              score: calcScore,
              reaction_time_ms: reactionMs
            });
            // 1. Update primary games dictionary for patient home page
            try {
              const gamesKey = `smaran_games_${pid}_${new Date().toDateString()}`;
              const prevGames = JSON.parse(localStorage.getItem(gamesKey) || '{}');
              prevGames['memory-match'] = { score: calcScore, isDone: true, completedAt: new Date().toISOString() };
              localStorage.setItem(gamesKey, JSON.stringify(prevGames));
            } catch (e) {}
            // 2. Also set legacy activity key
            const todayKey = `smaran_done_activity_${pid}_${new Date().toISOString().slice(0,10)}_memory_match`;
            localStorage.setItem(todayKey, 'true');
            // 3. Dispatch real-time events for other components and tabs
            if (typeof window !== 'undefined') {
              window.dispatchEvent(new Event('storage'));
              window.dispatchEvent(new CustomEvent('smaran_game_completed', {
                detail: { gameId: 'memory-match', score: calcScore, patientId: pid }
              }));
            }
          } catch (err) {
            console.error('Session record err:', err);
          }
        }
      } else {
        setHint('Try another pair');
        setTimeout(() => {
          setFlipped([]);
        }, 1100);
      }
    }
  };

  const handleHint = () => {
    soundFX.playHint();
    const unmatchedCards = cards.filter(c => !matched.includes(c.id));
    if (unmatchedCards.length > 0) {
      setHint(`Hint: Look for the "${unmatchedCards[0].name}"`);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F7] w-full">
      <PatientHeader />

      <main className="flex-1 max-w-5xl mx-auto px-3 sm:px-6 py-4 sm:py-6 pb-28 md:pb-12 w-full space-y-4 sm:space-y-5 touch-pan-y">
        {/* Game Title & Controls Bar */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <Link href="/patient" className="shrink-0">
              <Button size="sm" variant="outline" icon={ArrowLeftIcon} className="px-2.5 py-1.5">
                Back
              </Button>
            </Link>
            <div className="min-w-0">
              <h1 className="text-lg sm:text-2xl font-black text-[#1E2A24] font-outfit truncate">
                Memory Match
              </h1>
              <p className="text-[10px] sm:text-xs text-[#5A6B62] truncate">Match pairs of familiar items</p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <VoicePromptButton
              text={`Memory Match Game. You matched ${matched.length} of ${CARD_ITEMS.length} pairs.`}
              label="Guide"
              size="sm"
            />
            <Button size="sm" variant="peach" onClick={handleHint} icon={SparklesIcon} className="px-2.5 py-1.5">
              Hint
            </Button>
            <Button size="sm" variant="outline" onClick={initGame} icon={RefreshCwIcon} className="px-2.5 py-1.5">
              Reset
            </Button>
          </div>
        </div>

        {/* Status Bar */}
        <div className="bg-white rounded-xl p-2.5 sm:p-3.5 border border-[#E2ECE7] flex items-center justify-between shadow-2xs">
          <div className="flex items-center gap-2 text-xs sm:text-sm font-bold">
            <span className="text-[#2D7A62]">
              Matched: <span className="text-sm sm:text-lg font-black">{matched.length}</span> / {CARD_ITEMS.length}
            </span>
            <span className="text-[#5A6B62] hidden sm:inline">
              Turns: <span className="text-xs font-bold text-[#1E2A24]">{moves}</span>
            </span>
          </div>

          <div className="text-[11px] sm:text-xs font-semibold text-[#A75A24] bg-[#FFF6EF] px-2.5 py-0.5 rounded-lg border border-[#F9C5A0]">
            {hint}
          </div>
        </div>

        {/* Interactive Cards Grid */}
        <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 sm:gap-3.5 touch-pan-y">
          {cards.map((card, index) => {
            const isFlipped = flipped.includes(index) || matched.includes(card.id);
            const isMatchedCard = matched.includes(card.id);

            return (
              <button
                key={card.uid}
                type="button"
                onClick={() => handleCardClick(index)}
                className={`aspect-square rounded-2xl p-1.5 sm:p-3 flex flex-col items-center justify-center text-center transition-all duration-200 border-2 select-none touch-manipulation cursor-pointer ${
                  isFlipped
                    ? isMatchedCard
                      ? 'bg-[#E8F5E9] border-[#2E7D32] shadow-2xs scale-[0.98]'
                      : 'bg-white border-[#2D7A62] shadow-md ring-2 ring-[#2D7A62]/15 scale-102'
                    : 'bg-gradient-to-br from-[#2D7A62] to-[#1E5A47] border-[#A8D7C4] text-white hover:scale-[1.01] shadow-2xs active:scale-95'
                }`}
              >
                {isFlipped ? (
                  <div className="space-y-0.5 sm:space-y-1 flex flex-col items-center animate-fade-in">
                    <CardGraphic type={card.id} color={card.color} />
                    <span className="text-[10px] sm:text-xs font-bold text-[#1E2A24] line-clamp-1">
                      {card.name}
                    </span>
                    {isMatchedCard && (
                      <span className="text-[8px] font-extrabold text-[#2E7D32] bg-white px-1 py-0.2 rounded-full shadow-2xs">
                        Matched
                      </span>
                    )}
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center space-y-0.5">
                    <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-white/10 flex items-center justify-center text-[#F9C5A0]">
                      <HeartIcon className="w-4 h-4 sm:w-5 sm:h-5 fill-[#F9C5A0]" />
                    </div>
                    <span className="text-[9px] sm:text-[10px] font-extrabold text-[#E0F2E8] tracking-widest uppercase">
                      SMARAN
                    </span>
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Completion Modal */}
        {isCompleted && (
          <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
            <Card className="max-w-md w-full p-6 sm:p-8 text-center space-y-4 border-4 border-[#2D7A62] shadow-2xl animate-scale-up">
              <div className="w-14 h-14 rounded-full bg-[#E8F5E9] text-[#2E7D32] mx-auto flex items-center justify-center">
                <TrophyIcon className="w-8 h-8 text-[#2E7D32]" />
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-[#1E2A24] font-outfit">
                Wonderful Achievement!
              </h3>
              <p className="text-xs sm:text-sm text-[#5A6B62] leading-relaxed">
                You matched all {CARD_ITEMS.length} pairs in {moves} turns. Your memory is active and glowing!
              </p>
              <div className="flex gap-3 justify-center pt-2">
                <Button size="md" variant="outline" onClick={initGame}>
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