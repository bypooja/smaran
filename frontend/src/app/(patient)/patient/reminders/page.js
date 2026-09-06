'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { smaranApi } from '@/lib/api';
import { PatientHeader } from '@/components/layout/PatientHeader';
import { Button, Card, Badge } from '@/components/ui/Button';
import { VoicePromptButton } from '@/components/ui/VoicePromptButton';
import {
  BellIcon,
  PillIcon,
  CheckIcon,
  ClockIcon,
  ArrowLeftIcon,
  SparklesIcon,
} from '@/components/ui/Icons';
import { soundFX } from '@/lib/sound';
import toast from 'react-hot-toast';

export default function PatientRemindersPage() {
  const { user } = useAuth();
  const [reminders, setReminders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const patientId = user?.id || 'PAT-RAMESH-101';
    smaranApi.getPatientReminders(patientId)
      .then((res) => setReminders(res?.reminders || []))
      .catch(() => setReminders([]))
      .finally(() => setLoading(false));
  }, [user?.id]);

  const toggleReminder = (id) => {
    soundFX.playTap();
    setReminders((prev) =>
      prev.map((r) => {
        if (r.id === id) {
          const updated = !r.taken;
          if (updated) {
            soundFX.playSuccess();
            toast.success(`Marked "${r.title}" as completed!`);
          }
          return { ...r, taken: updated };
        }
        return r;
      })
    );
  };

  const triggerPopUpNow = (reminder) => {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('smaran_trigger_alarm', { detail: reminder }));
    }
  };

  const completedCount = reminders.filter((r) => r.taken).length;

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F7]">
      <PatientHeader />

      <main className="flex-1 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 pb-24 md:pb-12 w-full space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link href="/patient">
              <Button size="sm" variant="outline" icon={ArrowLeftIcon}>
                Back
              </Button>
            </Link>
            <div>
              <h1 className="text-xl sm:text-2xl font-black text-[#1E2A24] font-outfit">
                Today's Care Reminders
              </h1>
              <p className="text-xs sm:text-sm text-[#5A6B62]">
                Gentle audio reminders and medication checkpoints scheduled by your caregiver
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Badge variant="teal" size="md">
              {completedCount} / {reminders.length} Done Today
            </Badge>
          </div>
        </div>

        {loading ? (
          <div className="p-8 text-center bg-white rounded-2xl border border-[#D3ECE2]">
            <p className="text-xs text-[#5A6B62]">Loading reminders...</p>
          </div>
        ) : reminders.length === 0 ? (
          <Card className="p-8 sm:p-12 text-center bg-white border-2 border-dashed border-[#A8D7C4] rounded-2xl shadow-xs space-y-3">
            <div className="w-14 h-14 rounded-2xl bg-[#EBF5F1] text-[#2D7A62] flex items-center justify-center mx-auto">
              <ClockIcon className="w-7 h-7" />
            </div>
            <h2 className="text-lg font-black text-[#1E2A24] font-outfit">No Reminders Scheduled Right Now</h2>
            <p className="text-xs text-[#5A6B62] max-w-md mx-auto">
              Your caregiver has not scheduled any pending medication or routine reminders for today. Enjoy your day!
            </p>
          </Card>
        ) : (
          <div className="space-y-3 sm:space-y-4">
            {reminders.map((r) => {
              const voicePrompt = r.voice_prompt || r.voicePrompt || `Time for ${r.title}`;
              const timeDisplay = r.time_str || r.time || '08:00 AM';
              return (
                <Card
                  key={r.id}
                  className={`p-4 sm:p-5 border-2 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl ${
                    r.taken
                      ? 'bg-[#E8F5E9]/50 border-[#C8E6C9] opacity-85'
                      : 'bg-white border-[#E2ECE7] hover:border-[#8FC4A5]'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <button
                      type="button"
                      onClick={() => toggleReminder(r.id)}
                      className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center font-bold text-sm shrink-0 transition-transform active:scale-95 cursor-pointer ${
                        r.taken
                          ? 'bg-[#2E7D32] text-white shadow-xs'
                          : 'border-2 border-[#8FC4A5] text-[#2D7A62] bg-[#FAF9F7] hover:bg-[#EBF5F1]'
                      }`}
                      title={r.taken ? 'Completed' : 'Click to complete'}
                    >
                      {r.taken ? <CheckIcon className="w-5 h-5" /> : timeDisplay.split(' ')[0]}
                    </button>

                    <div className="space-y-0.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-bold font-mono px-2 py-0.5 rounded-md bg-[#FAF9F7] border border-[#E2ECE7] text-[#1E5A47]">
                          {timeDisplay}
                        </span>
                        <Badge
                          variant={r.category === 'Medication' ? 'teal' : 'peach'}
                          size="sm"
                        >
                          {r.category || 'Medication'}
                        </Badge>
                        {r.taken && (
                          <Badge variant="success" size="sm">Completed</Badge>
                        )}
                      </div>
                      <h2 className="text-base sm:text-lg font-bold text-[#1E2A24] font-outfit">
                        {r.title}
                      </h2>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 self-end sm:self-center shrink-0">
                    <button
                      type="button"
                      onClick={() => triggerPopUpNow(r)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#FFF6EF] border border-[#F9C5A0] text-[#A75A24] text-xs font-bold hover:bg-[#FDE8D8] transition-all cursor-pointer"
                      title="Test live alarm popup and voice readout"
                    >
                      <BellIcon className="w-3.5 h-3.5 text-[#A75A24]" />
                      <span>Test Pop-up</span>
                    </button>

                    <VoicePromptButton
                      text={voicePrompt}
                      label="Listen"
                      size="sm"
                      variant="outline"
                    />
                    <Button
                      size="sm"
                      variant={r.taken ? 'outline' : 'primary'}
                      onClick={() => toggleReminder(r.id)}
                    >
                      {r.taken ? 'Mark Pending' : 'Mark Completed'}
                    </Button>
                  </div>
                </Card>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
