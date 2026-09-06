'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useAccessibility } from '@/context/AccessibilityContext';
import { smaranApi } from '@/lib/api';
import { soundFX } from '@/lib/sound';
import {
  BellIcon,
  PillIcon,
  VolumeHighIcon,
  CheckIcon,
  ClockIcon,
  SparklesIcon,
} from '@/components/ui/Icons';
import toast from 'react-hot-toast';

export function ReminderAlarmModal() {
  const { user } = useAuth();
  const { speak, stopSpeaking } = useAccessibility();
  const [reminders, setReminders] = useState([]);
  const [activeReminder, setActiveReminder] = useState(null);
  const [snoozedIds, setSnoozedIds] = useState({});
  const lastCheckedMinute = useRef('');

  // Fetch active reminders for current patient
  useEffect(() => {
    const patientId = user?.id || 'PAT-RAMESH-101';
    smaranApi.getPatientReminders(patientId)
      .then((res) => {
        const list = res?.reminders || [];
        setReminders(list.filter((r) => r.is_active !== false));
      })
      .catch(() => setReminders([]));
  }, [user?.id]);

  const triggerAlarm = React.useCallback((rem) => {
    setActiveReminder(rem);
    try {
      soundFX.playSuccess();
    } catch (e) {}

    // Read aloud automatically
    const readText = rem.voice_prompt || rem.voicePrompt || `Attention dear, it is ${rem.time_str || rem.time}. Time for ${rem.title}.`;
    setTimeout(() => {
      speak(readText);
    }, 400);
  }, [speak]);

  // Listen for manual trigger events (e.g. Test Alarm button)
  useEffect(() => {
    const handleManualTrigger = (e) => {
      const rem = e.detail;
      if (rem) {
        triggerAlarm(rem);
      }
    };
    window.addEventListener('smaran_trigger_alarm', handleManualTrigger);
    return () => window.removeEventListener('smaran_trigger_alarm', handleManualTrigger);
  }, [triggerAlarm]);

  // Parse time string like "08:00 PM", "10:45 PM", "10:50 PM", "22:50" to 24h {hour, minute}
  const parseTimeString = (timeStr) => {
    if (!timeStr) return null;
    const s = timeStr.trim().toUpperCase();
    const isPM = s.includes('PM');
    const isAM = s.includes('AM');
    const cleaned = s.replace(/AM|PM/g, '').trim();
    const parts = cleaned.split(':');
    if (parts.length < 2) return null;
    let h = parseInt(parts[0], 10);
    const m = parseInt(parts[1], 10);
    if (isNaN(h) || isNaN(m)) return null;

    if (isPM && h < 12) h += 12;
    if (isAM && h === 12) h = 0;

    return { hour: h, minute: m };
  };

  // Periodic clock check (every 5 seconds)
  useEffect(() => {
    const checkClock = () => {
      const now = new Date();
      const currentHour = now.getHours();
      const currentMinute = now.getMinutes();
      const minuteKey = `${currentHour}:${currentMinute}`;

      // Only evaluate once per minute to avoid re-triggering constantly
      if (lastCheckedMinute.current === minuteKey) return;

      const nowTs = Date.now();

      reminders.forEach((r) => {
        const parsed = parseTimeString(r.time_str || r.time);
        if (!parsed) return;

        // Check if currently snoozed
        if (snoozedIds[r.id] && snoozedIds[r.id] > nowTs) return;

        // Check if already dismissed today
        const dismissedKey = `smaran_dismissed_${r.id}_${now.toDateString()}`;
        if (typeof window !== 'undefined' && sessionStorage.getItem(dismissedKey)) return;

        if (parsed.hour === currentHour && parsed.minute === currentMinute) {
          lastCheckedMinute.current = minuteKey;
          triggerAlarm(r);
        }
      });
    };

    const interval = setInterval(checkClock, 5000);
    checkClock();
    return () => clearInterval(interval);
  }, [reminders, snoozedIds]);

  const handleDismiss = () => {
    stopSpeaking();
    try {
      soundFX.playSuccess();
    } catch (e) {}

    if (activeReminder) {
      if (typeof window !== 'undefined') {
        const today = new Date().toDateString();
        sessionStorage.setItem(`smaran_dismissed_${activeReminder.id}_${today}`, 'true');
      }
      toast.success(`Completed: ${activeReminder.title}!`);
    }
    setActiveReminder(null);
  };

  const handleSnooze = () => {
    stopSpeaking();
    if (activeReminder) {
      const snoozeUntil = Date.now() + 5 * 60 * 1000; // 5 minutes
      setSnoozedIds((prev) => ({ ...prev, [activeReminder.id]: snoozeUntil }));
      toast('Reminder snoozed for 5 minutes', { icon: '⏰' });
    }
    setActiveReminder(null);
  };

  const handleRepeatVoice = () => {
    if (!activeReminder) return;
    const readText = activeReminder.voice_prompt || activeReminder.voicePrompt || `Time for ${activeReminder.title}.`;
    speak(readText);
  };

  if (!activeReminder) return null;

  const isMed = (activeReminder.category || '').toLowerCase().includes('med');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/65 backdrop-blur-md animate-in fade-in duration-200">
      <div className="w-full max-w-lg bg-white rounded-3xl shadow-2xl border-4 border-[#2D7A62] p-6 sm:p-8 space-y-6 animate-in zoom-in-95 duration-200 relative overflow-hidden">
        {/* Decorative background glow */}
        <div className="absolute top-0 right-0 -mt-8 -mr-8 w-36 h-36 rounded-full bg-[#EBF5F1] blur-2xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 -mb-8 -ml-8 w-36 h-36 rounded-full bg-[#FFF6EF] blur-2xl pointer-events-none" />

        {/* Header Alert Header */}
        <div className="flex items-center justify-between border-b border-[#E2ECE7] pb-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFF6EF] border border-[#F9C5A0] text-[#A75A24] text-xs font-black">
            <ClockIcon className="w-3.5 h-3.5 animate-pulse" />
            <span>Scheduled Right Now: {activeReminder.time_str || activeReminder.time}</span>
          </div>

          <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-[#EBF5F1] text-[#2D7A62]">
            {activeReminder.category || 'Medication'}
          </span>
        </div>

        {/* Central Icon & Title */}
        <div className="text-center space-y-3">
          <div className="mx-auto w-20 h-20 rounded-3xl bg-gradient-to-tr from-[#2D7A62] to-[#8FC4A5] text-white flex items-center justify-center shadow-lg ring-8 ring-[#EBF5F1] animate-bounce">
            {isMed ? <PillIcon className="w-10 h-10" /> : <BellIcon className="w-10 h-10" />}
          </div>

          <div className="space-y-1">
            <span className="text-xs font-bold text-[#5A6B62] uppercase tracking-wider">
              Gentle Care Reminder
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-[#1E2A24] font-outfit">
              {activeReminder.title}
            </h2>
          </div>
        </div>

        {/* Spoken Instruction Box */}
        <div className="p-4 sm:p-5 rounded-2xl bg-[#FAF9F7] border-2 border-[#E2ECE7] space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-extrabold text-[#2D7A62] uppercase tracking-wider flex items-center gap-1.5">
              <SparklesIcon className="w-3.5 h-3.5 text-[#2D7A62]" />
              Spoken Instruction:
            </span>
            <button
              type="button"
              onClick={handleRepeatVoice}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-[#EBF5F1] text-[#2D7A62] hover:bg-[#D3ECE2] text-xs font-bold transition-all cursor-pointer"
            >
              <VolumeHighIcon className="w-4 h-4 text-[#2D7A62]" />
              <span>Listen Again</span>
            </button>
          </div>

          <p className="text-sm sm:text-base text-[#1E2A24] font-medium leading-relaxed italic">
            "{activeReminder.voice_prompt || activeReminder.voicePrompt || `Time for ${activeReminder.title}.`}"
          </p>
        </div>

        {/* Action Buttons */}
        <div className="space-y-2.5 pt-2">
          <button
            type="button"
            onClick={handleDismiss}
            className="w-full py-4 px-6 rounded-2xl bg-[#2D7A62] hover:bg-[#23634F] active:scale-98 text-white font-extrabold text-base sm:text-lg flex items-center justify-center gap-3 shadow-md transition-all cursor-pointer"
          >
            <CheckIcon className="w-6 h-6 text-white" />
            <span>I Have Taken It / Done</span>
          </button>

          <button
            type="button"
            onClick={handleSnooze}
            className="w-full py-2.5 px-4 rounded-xl bg-white hover:bg-[#FAF9F7] border border-[#E2ECE7] text-[#5A6B62] font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all cursor-pointer"
          >
            <ClockIcon className="w-4 h-4 text-[#5A6B62]" />
            <span>Remind Me Again in 5 Minutes</span>
          </button>
        </div>
      </div>
    </div>
  );
}
