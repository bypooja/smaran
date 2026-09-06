'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { useAccessibility } from '@/context/AccessibilityContext';
import { smaranApi } from '@/lib/api';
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
  VolumeHighIcon,
} from '@/components/ui/Icons';

export default function PatientHomePage() {
  const { user } = useAuth();
  const { t } = useAccessibility();
  const [reminders, setReminders] = useState([]);
  const [memories, setMemories] = useState([]);
  const [completedGames, setCompletedGames] = useState({});
  const [dbStreak, setDbStreak] = useState(null);
  const [locationInfo, setLocationInfo] = useState({
    city: 'Bengaluru',
    phase: 'Morning Sanctuary',
  });

  // Calculate real-time greeting based on actual local time and active language
  const now = new Date();
  const hour = now.getHours();
  const greetingKey =
    hour < 12 ? 'goodMorning' : hour < 17 ? 'goodAfternoon' : hour < 21 ? 'goodEvening' : 'goodNight';
  const phaseKey =
    hour < 12 ? 'morningSanctuary' : hour < 17 ? 'afternoonSanctuary' : hour < 21 ? 'eveningSanctuary' : 'nightSanctuary';

  const timeGreeting = t(greetingKey, {}, hour < 12 ? 'Good Morning' : 'Welcome');
  const sanctuaryPhase = t(phaseKey, {}, 'Morning Sanctuary');

  // Capitalized patient name
  const rawName = user?.name || 'Kamla';
  const patientName = rawName.charAt(0).toUpperCase() + rawName.slice(1);
  const patientId = user?.id || 'PAT-RAMESH-101';
  const streak = dbStreak ?? user?.streak_days ?? user?.streakDays ?? 1;

  // Real-time live location fetching
  useEffect(() => {
    // Check cached location first
    try {
      const cached = sessionStorage.getItem('smaran_location_cache');
      if (cached) {
        const parsed = JSON.parse(cached);
        setLocationInfo((prev) => ({ ...prev, ...parsed, phase: sanctuaryPhase }));
      }
    } catch (e) { }

    // Live Geolocation API
    if (typeof window !== 'undefined' && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (pos) => {
          try {
            const lat = pos.coords.latitude;
            const lon = pos.coords.longitude;

            // Reverse geocode to get live city name
            let cityStr = 'Bengaluru';
            try {
              const gRes = await fetch(
                `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=en`
              );
              if (gRes.ok) {
                const gData = await gRes.json();
                cityStr = gData.city || gData.locality || gData.principalSubdivision || 'Bengaluru';
              }
            } catch (err) {
              console.warn('Geocoding fetch failed', err);
            }

            const updated = { city: cityStr, phase: sanctuaryPhase };
            setLocationInfo(updated);
            sessionStorage.setItem('smaran_location_cache', JSON.stringify(updated));
          } catch (e) {
            console.warn('Geolocation processing error', e);
          }
        },
        () => {
          // Fallback if permission not granted
          setLocationInfo((prev) => ({ ...prev, phase: sanctuaryPhase }));
        },
        { timeout: 6000 }
      );
    }
  }, [sanctuaryPhase]);

  // Load real reminders and memories for current patient
  useEffect(() => {
    smaranApi.getPatientReminders(patientId)
      .then((res) => setReminders(res?.reminders || []))
      .catch(() => setReminders([]));

    smaranApi.getFamilyMemories(patientId)
      .then((res) => setMemories(res?.memories || []))
      .catch(() => setMemories([]));

  }, [patientId]);

  // Real-time synchronization of completed games & streak from SQLite + localStorage
  const refreshGameStatus = React.useCallback(async () => {
    let merged = {};
    // 1. Read immediate offline/optimistic local data
    try {
      const todayKey = `smaran_games_${patientId}_${new Date().toDateString()}`;
      const saved = localStorage.getItem(todayKey);
      if (saved) {
        merged = { ...JSON.parse(saved) };
      }
    } catch (e) { }

    // 2. Fetch live data from SQLite backend
    try {
      const res = await smaranApi.getPatientTodayGames(patientId);
      if (res?.completed_games) {
        merged = { ...merged, ...res.completed_games };
        // Sync merged state back to storage
        try {
          const todayKey = `smaran_games_${patientId}_${new Date().toDateString()}`;
          localStorage.setItem(todayKey, JSON.stringify(merged));
        } catch (e) { }
      }
      if (res?.streak_days) {
        setDbStreak(res.streak_days);
      }
    } catch (e) { }

    setCompletedGames(merged);
  }, [patientId]);

  // Polling and event-driven live synchronization
  useEffect(() => {
    refreshGameStatus();

    const interval = setInterval(refreshGameStatus, 6000);
    const onFocus = () => refreshGameStatus();
    const onVisibility = () => {
      if (document.visibilityState === 'visible') refreshGameStatus();
    };

    window.addEventListener('focus', onFocus);
    window.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('storage', onFocus);
    window.addEventListener('smaran_game_completed', onFocus);

    return () => {
      clearInterval(interval);
      window.removeEventListener('focus', onFocus);
      window.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('storage', onFocus);
      window.removeEventListener('smaran_game_completed', onFocus);
    };
  }, [refreshGameStatus]);

  const allGames = [
    {
      id: 'memory-match',
      title: t('memoryMatchTitle', {}, 'Memory Match Game'),
      desc: t('memoryMatchDesc', {}, 'Pair sacred diyas, marigold flowers, and familiar items.'),
      href: '/patient/games/memory-match',
      icon: GameControllerIcon,
      voice: t('memoryMatchVoice', {}, 'Memory match game. Tap to play pairing familiar items and pictures.'),
    },
    {
      id: 'pattern-tap',
      title: t('patternTapTitle', {}, 'Pattern Tap Game'),
      desc: t('patternTapDesc', {}, 'Follow the gentle rhythm and tap the glowing chime stones.'),
      href: '/patient/games/pattern-tap',
      icon: SparklesIcon,
      voice: t('patternTapVoice', {}, 'Pattern tap game. Follow the gentle sequence of soothing tones.'),
    },
    {
      id: 'daily-routine',
      title: t('dailyRoutineTitle', {}, 'Daily Routine Organizer'),
      desc: t('dailyRoutineDesc', {}, 'Arrange your morning puja, breakfast, and walk in order.'),
      href: '/patient/games/daily-routine',
      icon: ClockIcon,
      voice: t('dailyRoutineVoice', {}, 'Daily routine game. Put your daily activities in happy order.'),
    },
    {
      id: 'object-recognition',
      title: t('objectRecTitle', {}, 'Face & Object Recognition'),
      desc: t('objectRecDesc', {}, 'Recall familiar family faces and cherished keepsakes.'),
      href: '/patient/games/object-recognition',
      icon: PhotoAlbumIcon,
      voice: t('objectRecVoice', {}, 'Face and object recognition. Identify family members and cherished keepsakes.'),
    },
  ];

  const completedCount = Object.keys(completedGames).length;
  const progressPercent = Math.round((completedCount / allGames.length) * 100);

  // Latest family memory added by caregiver
  const latestMemory = memories.length > 0 ? memories[0] : null;

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F7]">
      <PatientHeader />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 pb-24 md:pb-12 w-full space-y-6 sm:space-y-8">
        {/* Warm Real-Time Welcome Banner */}
        <div className="bg-gradient-to-r from-[#2D7A62] via-[#23634F] to-[#1E5A47] rounded-3xl p-5 sm:p-8 md:p-10 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
          <div className="space-y-2.5 max-w-2xl text-center md:text-left">
            {/* Real-time Location */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EBF5F1]/20 text-[#F9C5A0] text-xs sm:text-sm font-bold border border-white/10">
              <SparklesIcon className="w-3.5 h-3.5" />
              <span>
                {locationInfo.phase} • {locationInfo.city}
              </span>
            </div>

            {/* Dynamic Greeting with Patient Name */}
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold font-outfit text-white leading-tight">
              {timeGreeting}, {patientName} ji
            </h1>

            {/* Real-time Activity Summary & Streak */}
            <p className="text-sm sm:text-base text-[#E0F2E8] leading-relaxed">
              {completedCount > 0
                ? t('patientCompletedSummary', { completed: completedCount, total: allGames.length }, `You have completed ${completedCount} of ${allGames.length} activities today. Keep your streak shining!`)
                : t('patientWelcomeSummary', {}, 'Take your time and enjoy your gentle activities today. Keep your streak shining!')}
            </p>

            <div className="pt-2 flex flex-wrap items-center justify-center md:justify-start gap-2.5">
              <VoicePromptButton
                text={t('voiceTodaySummary', {
                  greeting: timeGreeting,
                  name: patientName,
                  city: locationInfo.city,
                  completed: completedCount,
                  reminders: reminders.length,
                }, `${timeGreeting} ${patientName} ji. Today is a peaceful day in ${locationInfo.city}. You have completed ${completedCount} brain activities, and you have ${reminders.length} reminders scheduled.`)}
                label={t('readSummary', {}, 'Read Summary')}
                size="md"
              />
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-2xl bg-white/10 text-white text-xs sm:text-sm font-bold">
                <TrophyIcon className="w-4 h-4 text-[#F9C5A0]" />
                <span>{streak} {t('daysConsistent', {}, 'Days Consistent')}</span>
              </span>
            </div>
          </div>

          {/* Dynamic Progress Box */}
          <div className="w-full sm:w-44 h-auto sm:h-44 rounded-3xl bg-white/10 backdrop-blur-sm border-2 border-white/20 p-4 flex flex-col items-center justify-center text-center shrink-0">
            <div className="text-3xl sm:text-4xl font-extrabold text-[#F9C5A0] font-outfit">
              {completedCount} / {allGames.length}
            </div>
            <span className="text-xs font-bold text-white mt-0.5">{t('activitiesDone', {}, 'Activities Done')}</span>
            <ProgressBar progress={progressPercent} color="peach" height="h-2" className="mt-2.5 w-full" />
          </div>
        </div>

        {/* Brain Training Activities Section */}
        <section className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-[#1E2A24] font-outfit">
                {t('todaysBrainActivities', {}, "Today's Brain Activities")}
              </h2>
              <p className="text-xs sm:text-sm text-[#5A6B62]">
                {t('brainActivitiesSubtitle', {}, 'Gentle, enjoyable memory exercises with zero time pressure.')}
              </p>
            </div>
            <VoicePromptButton
              text={t('brainPromptVoice', {}, 'Here are your brain exercises for today. Tap any box to start playing.')}
              size="sm"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {allGames.map((game) => {
              const Icon = game.icon;
              const isDone = Boolean(completedGames[game.id]);
              const score = completedGames[game.id]?.score;

              return (
                <Card
                  key={game.id}
                  hoverEffect
                  className={`p-5 sm:p-7 flex flex-col justify-between border-2 transition-all ${isDone ? 'border-[#A8D7C4] bg-[#EBF5F1]/30' : 'border-[#E2ECE7] hover:border-[#2D7A62]'
                    }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-[#EBF5F1] text-[#2D7A62] border border-[#A8D7C4] flex items-center justify-center shrink-0">
                        <Icon className="w-6 h-6" />
                      </div>
                      <Badge variant={isDone ? 'success' : 'peach'} size="sm">
                        {isDone ? (score ? `${t('score', {}, 'Score')}: ${score}` : t('completed', {}, 'Completed')) : t('readyToPlay', {}, 'Ready to Play')}
                      </Badge>
                    </div>

                    <div>
                      <h3 className="text-lg sm:text-xl font-bold text-[#1E2A24] font-outfit">{game.title}</h3>
                      <p className="text-xs sm:text-sm text-[#5A6B62] mt-1 leading-relaxed">{game.desc}</p>
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#E2ECE7] flex items-center justify-between gap-3">
                    <VoicePromptButton text={game.voice} label={t('listen', {}, 'Listen')} size="sm" variant="ghost" />
                    <Link href={game.href}>
                      <Button size="sm" variant={isDone ? 'outline' : 'primary'} icon={ArrowRightIcon} iconPosition="right">
                        {isDone ? t('replay', {}, 'Replay') : t('playNow', {}, 'Play Now')}
                      </Button>
                    </Link>
                  </div>
                </Card>
              );
            })}
          </div>
        </section>

        {/* Bottom Split: Reminders & Real Caregiver Memories */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          {/* Reminders Card */}
          <Card className="p-5 sm:p-7 space-y-4">
            <div className="flex items-center justify-between border-b border-[#E2ECE7] pb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#FFF6EF] text-[#A75A24] flex items-center justify-center">
                  <PillIcon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-[#1E2A24] font-outfit">{t('todaysReminders', {}, "Today's Reminders")}</h3>
                  <span className="text-[11px] text-[#5A6B62]">{t('medicationAndRoutine', {}, 'Medication & Gentle Routine')}</span>
                </div>
              </div>
              <Link href="/patient/reminders" className="text-xs font-bold text-[#2D7A62] hover:underline">
                {t('viewAll', {}, 'View All')} ({reminders.length})
              </Link>
            </div>

            <div className="space-y-2.5">
              {reminders.length === 0 ? (
                <div className="p-4 text-center rounded-xl bg-[#FAF9F7] text-xs text-[#5A6B62]">
                  {t('noRemindersToday', {}, 'No active medication or routine reminders scheduled right now.')}
                </div>
              ) : (
                reminders.slice(0, 4).map((item) => (
                  <div
                    key={item.id}
                    className="p-3 sm:p-3.5 rounded-2xl border flex items-center justify-between gap-3 bg-[#FFF6EF] border-[#F9C5A0]"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-8 h-8 rounded-xl bg-white border border-[#F9C5A0] flex items-center justify-center font-bold text-[11px] font-mono text-[#A75A24] shrink-0">
                        {(item.time_str || item.time || '08:00 AM').split(' ')[0]}
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs sm:text-sm font-bold text-[#1E2A24] truncate">{item.title}</div>
                        <span className="text-[10px] sm:text-xs text-[#5A6B62]">
                          {item.time_str || item.time} • {item.category || 'Medication'}
                        </span>
                      </div>
                    </div>
                    <VoicePromptButton
                      text={item.voice_prompt || item.voicePrompt || `Time for ${item.title}`}
                      label=""
                      size="sm"
                      variant="ghost"
                    />
                  </div>
                ))
              )}
            </div>
          </Card>

          {/* Real Family Memory Snippet from Caregiver */}
          <Card className="p-5 sm:p-7 space-y-4 bg-gradient-to-br from-white to-[#FFF6EF] border-2 border-[#F9C5A0]">
            <div className="flex items-center justify-between border-b border-[#F9C5A0]/60 pb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#FFF6EF] text-[#A75A24] flex items-center justify-center">
                  <PhotoAlbumIcon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-[#1E2A24] font-outfit">{t('cherishedMoment', {}, 'Cherished Moment')}</h3>
                  <span className="text-[11px] text-[#A75A24] font-semibold">{t('storyOfTheDay', {}, 'Story of the Day')}</span>
                </div>
              </div>
              <Link href="/patient/memories" className="text-xs font-bold text-[#A75A24] hover:underline">
                {t('openAlbum', {}, 'Open Album')} ({memories.length})
              </Link>
            </div>

            {latestMemory ? (
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  {/* Photo Thumbnail */}
                  <div className="w-16 h-16 rounded-2xl bg-white border border-[#F9C5A0] overflow-hidden shrink-0 flex items-center justify-center">
                    {latestMemory.photo_base64 ? (
                      <img
                        src={latestMemory.photo_base64}
                        alt={latestMemory.person_name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <PhotoAlbumIcon className="w-8 h-8 text-[#2D7A62]" />
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <Badge variant="peach" size="sm">
                      {latestMemory.relationship || 'Family'}
                    </Badge>
                    <h4 className="text-base font-bold text-[#1E2A24] font-outfit truncate mt-0.5">
                      {latestMemory.person_name}
                    </h4>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-[#5A6B62] leading-relaxed italic line-clamp-3">
                  "{latestMemory.story}"
                </p>

                <div className="pt-2 flex items-center justify-between gap-2 border-t border-[#F9C5A0]/40">
                  <span className="text-[11px] font-bold text-[#2D7A62] bg-[#EBF5F1] px-2.5 py-0.5 rounded-full truncate">
                    {latestMemory.relationship || 'Loved One'} • {t('familyAlbumTag', {}, 'Family Album')}
                  </span>
                  <VoicePromptButton
                    text={`This is ${latestMemory.person_name}, your loving ${latestMemory.relationship}. ${latestMemory.story}`}
                    label={t('listen', {}, 'Listen')}
                    size="sm"
                    variant="peach"
                  />
                </div>
              </div>
            ) : (
              <div className="space-y-2.5 py-3 text-center">
                <p className="text-xs sm:text-sm text-[#5A6B62] leading-relaxed italic">
                  "{t('askCaregiverPhotos', {}, 'Ask your family caregiver to upload precious family photos and stories.')}"
                </p>
                <div className="pt-2">
                  <Link href="/patient/memories">
                    <Button size="sm" variant="outline">
                      {t('exploreAlbum', {}, 'Explore Album')}
                    </Button>
                  </Link>
                </div>
              </div>
            )}
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
}
