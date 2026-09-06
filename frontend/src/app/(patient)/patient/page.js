'use client';

import React from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { PatientHeader } from '@/components/layout/PatientHeader';
import { Footer } from '@/components/layout/Navbar';
import { Button, Card, Badge, ProgressBar } from '@/components/ui/Button';
import { VoicePromptButton } from '@/components/ui/VoicePromptButton';
import {
  GameControllerIcon,
  PhotoAlbumIcon,
  SparklesIcon,
  ClockIcon,
  CheckIcon,
  ArrowRightIcon,
  TrophyIcon,
  PillIcon,
} from '@/components/ui/Icons';
import { mockData } from '@/lib/api';

export default function PatientHomePage() {
  const { user } = useAuth();

  const games = [
    {
      title: 'Memory Match Game',
      desc: 'Pair sacred diyas, marigold flowers, and familiar items.',
      href: '/patient/games/memory-match',
      icon: GameControllerIcon,
      status: 'Completed',
      score: '88%',
      voice: 'Memory match game. Tap to play pairing familiar items and pictures.',
    },
    {
      title: 'Pattern Tap Game',
      desc: 'Follow the gentle rhythm and tap the glowing chime stones.',
      href: '/patient/games/pattern-tap',
      icon: SparklesIcon,
      status: 'Ready to Play',
      score: null,
      voice: 'Pattern tap game. Follow the gentle sequence of soothing tones.',
    },
    {
      title: 'Daily Routine Organizer',
      desc: 'Arrange your morning puja, breakfast, and walk in order.',
      href: '/patient/games/daily-routine',
      icon: ClockIcon,
      status: 'Ready to Play',
      score: null,
      voice: 'Daily routine game. Put your morning activities in happy order.',
    },
    {
      title: 'Object & Face Recognition',
      desc: 'Recall familiar family faces and household items.',
      href: '/patient/games/object-recognition',
      icon: PhotoAlbumIcon,
      status: 'Completed',
      score: '94%',
      voice: 'Face and object recognition. Identify family members and cherished keepsakes.',
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F7]">
      <PatientHeader />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 pb-24 md:pb-12 w-full space-y-6 sm:space-y-8">
        {/* Warm Welcome Banner */}
        <div className="bg-gradient-to-r from-[#2D7A62] via-[#23634F] to-[#1E5A47] rounded-3xl p-5 sm:p-8 md:p-10 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
          <div className="space-y-2.5 max-w-2xl text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EBF5F1]/20 text-[#F9C5A0] text-xs sm:text-sm font-bold border border-white/10">
              <SparklesIcon className="w-3.5 h-3.5" />
              <span>Morning Sanctuary • Bengaluru, 26°C</span>
            </div>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold font-outfit text-white leading-tight">
              Good Morning, {user?.name || 'Ramachandra'} ji
            </h1>
            <p className="text-sm sm:text-base text-[#E0F2E8] leading-relaxed">
              Your mind is sharp and refreshed. You have already completed 2 activities today. Keep your 14-day streak shining!
            </p>
            <div className="pt-2 flex flex-wrap items-center justify-center md:justify-start gap-2.5">
              <VoicePromptButton
                text={`Good morning ${user?.name || 'Ramachandra'} ji. Today is a peaceful day. You have completed two games and have one morning walk coming up.`}
                label="Read Summary"
                size="md"
              />
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-2xl bg-white/10 text-white text-xs sm:text-sm font-bold">
                <TrophyIcon className="w-4 h-4 text-[#F9C5A0]" />
                <span>14 Days Consistent</span>
              </span>
            </div>
          </div>

          <div className="w-full sm:w-44 h-auto sm:h-44 rounded-3xl bg-white/10 backdrop-blur-sm border-2 border-white/20 p-4 flex flex-col items-center justify-center text-center shrink-0">
            <div className="text-3xl sm:text-4xl font-extrabold text-[#F9C5A0] font-outfit">2 / 3</div>
            <span className="text-xs font-bold text-white mt-0.5">Daily Games Done</span>
            <ProgressBar progress={66} color="peach" height="h-2" className="mt-2.5 w-full" />
          </div>
        </div>

        {/* Brain Training Games Section */}
        <section className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-[#1E2A24] font-outfit">
                Today's Brain Activities
              </h2>
              <p className="text-xs sm:text-sm text-[#5A6B62]">
                Gentle, enjoyable memory exercises with zero time pressure.
              </p>
            </div>
            <VoicePromptButton
              text="Here are your brain exercises for today. Tap any box to start playing."
              size="sm"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {games.map((game) => {
              const Icon = game.icon;
              const isDone = game.status === 'Completed';
              return (
                <Card
                  key={game.title}
                  hoverEffect
                  className={`p-5 sm:p-7 flex flex-col justify-between border-2 transition-all ${
                    isDone ? 'border-[#A8D7C4] bg-[#EBF5F1]/30' : 'border-[#E2ECE7] hover:border-[#2D7A62]'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-[#EBF5F1] text-[#2D7A62] border border-[#A8D7C4] flex items-center justify-center shrink-0">
                        <Icon className="w-6 h-6" />
                      </div>
                      <Badge variant={isDone ? 'success' : 'peach'} size="sm">
                        {isDone ? `Score: ${game.score}` : 'Ready to Play'}
                      </Badge>
                    </div>

                    <div>
                      <h3 className="text-lg sm:text-xl font-bold text-[#1E2A24] font-outfit">{game.title}</h3>
                      <p className="text-xs sm:text-sm text-[#5A6B62] mt-1 leading-relaxed">{game.desc}</p>
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#E2ECE7] flex items-center justify-between gap-3">
                    <VoicePromptButton text={game.voice} label="Listen" size="sm" variant="ghost" />
                    <Link href={game.href}>
                      <Button size="sm" variant={isDone ? 'outline' : 'primary'} icon={ArrowRightIcon} iconPosition="right">
                        {isDone ? 'Replay' : 'Play Now'}
                      </Button>
                    </Link>
                  </div>
                </Card>
              );
            })}
          </div>
        </section>

        {/* Bottom Split: Reminders & Memories */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          {/* Reminders Card */}
          <Card className="p-5 sm:p-7 space-y-4">
            <div className="flex items-center justify-between border-b border-[#E2ECE7] pb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#FFF6EF] text-[#A75A24] flex items-center justify-center">
                  <PillIcon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-[#1E2A24] font-outfit">Today's Reminders</h3>
                  <span className="text-[11px] text-[#5A6B62]">Medication & Gentle Routine</span>
                </div>
              </div>
              <Link href="/patient/reminders" className="text-xs font-bold text-[#2D7A62] hover:underline">
                View All
              </Link>
            </div>

            <div className="space-y-2.5">
              {mockData.reminders.slice(0, 3).map((item) => (
                <div
                  key={item.id}
                  className={`p-3 sm:p-3.5 rounded-2xl border flex items-center justify-between gap-3 ${
                    item.taken ? 'bg-[#E8F5E9]/50 border-[#C8E6C9]' : 'bg-[#FFF6EF] border-[#F9C5A0]'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs shrink-0 ${
                      item.taken ? 'bg-[#2E7D32] text-white' : 'border-2 border-[#A75A24] text-[#A75A24]'
                    }`}>
                      {item.taken ? <CheckIcon className="w-3.5 h-3.5" /> : item.time.split(' ')[0]}
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs sm:text-sm font-bold text-[#1E2A24] truncate">{item.title}</div>
                      <span className="text-[10px] sm:text-xs text-[#5A6B62]">{item.time} • {item.category}</span>
                    </div>
                  </div>
                  <VoicePromptButton text={item.voicePrompt} label="" size="sm" variant="ghost" />
                </div>
              ))}
            </div>
          </Card>

          {/* Nostalgic Memory Snippet */}
          <Card className="p-5 sm:p-7 space-y-4 bg-gradient-to-br from-white to-[#FFF6EF] border-2 border-[#F9C5A0]">
            <div className="flex items-center justify-between border-b border-[#F9C5A0]/60 pb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#FFF6EF] text-[#A75A24] flex items-center justify-center">
                  <PhotoAlbumIcon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-[#1E2A24] font-outfit">Cherished Moment</h3>
                  <span className="text-[11px] text-[#A75A24] font-semibold">Story of the Day</span>
                </div>
              </div>
              <Link href="/patient/memories" className="text-xs font-bold text-[#A75A24] hover:underline">
                Open Album
              </Link>
            </div>

            <div className="space-y-2.5">
              <div className="text-sm sm:text-base font-bold text-[#1E2A24]">{mockData.memories[0].title}</div>
              <p className="text-xs sm:text-sm text-[#5A6B62] leading-relaxed italic line-clamp-3">
                "{mockData.memories[0].audioStory}"
              </p>
              <div className="pt-2 flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold text-[#2D7A62] bg-[#EBF5F1] px-2.5 py-0.5 rounded-full truncate">
                  {mockData.memories[0].person} • {mockData.memories[0].year}
                </span>
                <VoicePromptButton
                  text={mockData.memories[0].audioStory}
                  label="Listen"
                  size="sm"
                  variant="peach"
                />
              </div>
            </div>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
}