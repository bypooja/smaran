'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { PatientHeader } from '@/components/layout/PatientHeader';
import { Button, Card, Badge } from '@/components/ui/Button';
import { VoicePromptButton } from '@/components/ui/VoicePromptButton';
import {
  BellIcon,
  PillIcon,
  CheckIcon,
  ClockIcon,
  ArrowLeftIcon,
} from '@/components/ui/Icons';
import { soundFX } from '@/lib/sound';
import { mockData } from '@/lib/api';
import toast from 'react-hot-toast';

export default function PatientRemindersPage() {
  const [reminders, setReminders] = useState(mockData.reminders);

  const toggleReminder = (id) => {
    soundFX.playTap();
    setReminders(prev =>
      prev.map(r => {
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

  const completedCount = reminders.filter(r => r.taken).length;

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
              <h1 className="text-xl sm:text-2xl font-extrabold text-[#1E2A24] font-outfit">
                Daily Care & Routine Schedule
              </h1>
              <p className="text-xs text-[#5A6B62]">Spoken reminders for medicines, hydration, and walks</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Badge variant="teal" size="md">
              {completedCount} of {reminders.length} Done Today
            </Badge>
          </div>
        </div>

        <div className="space-y-3">
          {reminders.map((item) => (
            <Card
              key={item.id}
              className={`p-4 sm:p-5 border-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl transition-all ${
                item.taken ? 'bg-[#E8F5E9]/60 border-[#C8E6C9]' : 'bg-white border-[#E2ECE7] hover:border-[#2D7A62]'
              }`}
            >
              <div className="flex items-start gap-3 min-w-0">
                <button
                  type="button"
                  onClick={() => toggleReminder(item.id)}
                  className={`w-9 h-9 sm:w-10 sm:h-10 rounded-2xl flex items-center justify-center font-bold text-xs shrink-0 transition-all cursor-pointer ${
                    item.taken
                      ? 'bg-[#2E7D32] text-white shadow-xs'
                      : 'border-2 border-[#2D7A62] text-[#2D7A62] hover:bg-[#EBF5F1]'
                  }`}
                  title={item.taken ? 'Completed' : 'Tap to mark done'}
                >
                  {item.taken ? <CheckIcon className="w-5 h-5" /> : <ClockIcon className="w-5 h-5" />}
                </button>

                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-0.5">
                    <h3 className={`text-sm sm:text-base font-bold truncate ${item.taken ? 'line-through text-[#5A6B62]' : 'text-[#1E2A24]'}`}>
                      {item.title}
                    </h3>
                    <Badge variant={item.taken ? 'success' : 'peach'} size="sm">
                      {item.category}
                    </Badge>
                  </div>
                  <p className="text-xs text-[#5A6B62]">{item.time}</p>
                </div>
              </div>

              <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                <VoicePromptButton text={item.voicePrompt} label="Speak" size="sm" />
                <Button
                  size="sm"
                  variant={item.taken ? 'outline' : 'primary'}
                  onClick={() => toggleReminder(item.id)}
                >
                  {item.taken ? 'Completed' : 'Mark Done'}
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
}