'use client';

import React from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { useAccessibility } from '@/context/AccessibilityContext';
import { PatientHeader } from '@/components/layout/PatientHeader';
import { Button, Card, Badge } from '@/components/ui/Button';
import { DiopterSelector } from '@/components/ui/DiopterSelector';
import { VoicePromptButton } from '@/components/ui/VoicePromptButton';
import {
  TrophyIcon,
  PhoneIcon,
  ArrowLeftIcon,
} from '@/components/ui/Icons';

export default function PatientProfilePage() {
  const { user } = useAuth();
  const { highContrast, toggleHighContrast, voiceAssist, setVoiceAssist } = useAccessibility();

  const streak = user?.streak_days || user?.streakDays || 1;
  const rawName = user?.name || 'Kamla';
  const displayName = rawName.charAt(0).toUpperCase() + rawName.slice(1);
  const patientAge = user?.age || 70;

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F7]">
      <PatientHeader />

      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 pb-24 md:pb-12 w-full space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link href="/patient">
              <Button size="sm" variant="outline" icon={ArrowLeftIcon}>
                Back
              </Button>
            </Link>
            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold text-[#1E2A24] font-outfit">
                My Sanctuary Profile
              </h1>
              <p className="text-xs text-[#5A6B62]">Your personal comfort and accessibility settings</p>
            </div>
          </div>

          <VoicePromptButton
            text={`Profile settings for ${displayName}. You have kept a ${streak} day consistent streak.`}
            label="Read Profile"
            size="sm"
          />
        </div>

        {/* Profile Card */}
        <Card className="p-5 sm:p-8 space-y-5 border-2 border-[#A8D7C4]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E2ECE7]">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-[#EBF5F1] text-[#2D7A62] border-2 border-[#2D7A62] flex items-center justify-center text-xl font-black font-outfit">
                {displayName.slice(0, 2).toUpperCase()}
              </div>
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-[#1E2A24]">{displayName}</h2>
                <div className="flex items-center gap-2 mt-0.5">
                  <Badge variant="teal" size="sm">Patient ID: {user?.id || 'PAT-RAMESH-101'}</Badge>
                  <Badge variant="peach" size="sm">Age {patientAge}</Badge>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-[#2E7D32] bg-[#E8F5E9] px-3 py-1 rounded-full flex items-center gap-1.5">
                <TrophyIcon className="w-4 h-4 text-[#2E7D32]" />
                <span>{streak} {streak === 1 ? 'Day' : 'Days'} Streak</span>
              </span>
            </div>
          </div>

          {/* Vision Calibration on Profile */}
          <div className="space-y-3">
            <h3 className="text-base font-bold text-[#1E2A24] font-outfit">
              Vision & Font Magnification
            </h3>
            <DiopterSelector />
          </div>

          {/* High Contrast & Speech */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <button
              type="button"
              onClick={toggleHighContrast}
              className={`p-4 rounded-xl border-2 text-left transition-all ${
                highContrast ? 'border-[#2D7A62] bg-[#EBF5F1] font-bold' : 'border-[#E2ECE7] bg-white'
              }`}
            >
              <div className="text-xs sm:text-sm font-bold text-[#1E2A24]">High Contrast Mode</div>
              <p className="text-[11px] text-[#5A6B62] mt-0.5">Maximum legibility & bold borders</p>
            </button>

            <button
              type="button"
              onClick={() => setVoiceAssist(!voiceAssist)}
              className={`p-4 rounded-xl border-2 text-left transition-all ${
                voiceAssist ? 'border-[#2D7A62] bg-[#EBF5F1] font-bold' : 'border-[#E2ECE7] bg-white'
              }`}
            >
              <div className="text-xs sm:text-sm font-bold text-[#1E2A24]">Spoken Voice Assistant</div>
              <p className="text-[11px] text-[#5A6B62] mt-0.5">{voiceAssist ? 'Enabled' : 'Disabled'}</p>
            </button>
          </div>

          {/* Caregiver Emergency Phone */}
          <div className="p-4 rounded-xl bg-[#FFF6EF] border border-[#F9C5A0] flex items-center justify-between gap-3">
            <div>
              <span className="text-[10px] font-bold text-[#A75A24] uppercase">Connected Family Caregiver:</span>
              <div className="text-xs sm:text-sm font-bold text-[#1E2A24]">{user?.caregiverName || 'Family Caregiver'}</div>
            </div>

            <a
              href={`tel:${user?.caregiverPhone || ''}`}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#2D7A62] text-white text-xs font-bold shadow-xs hover:bg-[#23634F] transition-all"
            >
              <PhoneIcon className="w-4 h-4 text-white" />
              <span>Call Caregiver</span>
            </a>
          </div>
        </Card>
      </main>
    </div>
  );
}
