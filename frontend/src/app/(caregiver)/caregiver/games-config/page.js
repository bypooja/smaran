'use client';

import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { Button, Card, Badge } from '@/components/ui/Button';
import {
  GameControllerIcon,
  SparklesIcon,
  CheckIcon,
  ShieldCheckIcon,
} from '@/components/ui/Icons';
import toast from 'react-hot-toast';

export default function CaregiverGamesConfigPage() {
  const { activePatient } = useAuth();
  const patientName = activePatient?.name || 'Ramachandra Rao';

  const [config, setConfig] = useState({
    memoryGridSize: '4',
    attentionSpeed: 'slow',
    routineComplexity: '3_steps',
    enableVoiceHints: true,
    autoDifficulty: true,
    enableSoundTones: true,
  });

  const handleSave = (e) => {
    e.preventDefault();
    toast.success(`Game settings saved successfully for ${patientName}!`);
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-[#1E2A24] font-outfit">
            Cognitive Game Configuration
          </h1>
          <p className="text-xs text-[#5A6B62]">
            Tailor game speeds, card grid sizes, and audio guidance to match your loved one's pace
          </p>
        </div>

        <Button onClick={handleSave} variant="primary" size="sm" icon={CheckIcon}>
          Save Configuration
        </Button>
      </div>

      <form onSubmit={handleSave} className="space-y-4 sm:space-y-5">
        {/* Memory Match Config */}
        <Card className="p-4 sm:p-6 space-y-4">
          <div className="flex items-center gap-2.5 text-[#2D7A62]">
            <GameControllerIcon className="w-5 h-5" />
            <h2 className="text-base sm:text-lg font-bold font-outfit text-[#1E2A24]">
              Family Memory Match Game
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            <div>
              <label className="block text-xs font-bold text-[#1E2A24] mb-1.5">
                Card Grid Size
              </label>
              <select
                value={config.memoryGridSize}
                onChange={(e) => setConfig({ ...config, memoryGridSize: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-[#E2ECE7] focus:border-[#2D7A62] font-semibold text-xs sm:text-sm"
              >
                <option value="4">4 Cards (2 Pairs - Easy & Low Fatigue)</option>
                <option value="6">6 Cards (3 Pairs - Moderate Pace)</option>
                <option value="8">8 Cards (4 Pairs - Challenge Level)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#1E2A24] mb-1.5">
                Card Preview Duration
              </label>
              <select
                defaultValue="3000"
                className="w-full px-3 py-2 rounded-xl border border-[#E2ECE7] focus:border-[#2D7A62] font-semibold text-xs sm:text-sm"
              >
                <option value="5000">5 Seconds (Gentle & Relaxed)</option>
                <option value="3000">3 Seconds (Standard Pace)</option>
                <option value="2000">2 Seconds (Quick Attention)</option>
              </select>
            </div>
          </div>
        </Card>

        {/* Pattern Tap & Attention Config */}
        <Card className="p-4 sm:p-6 space-y-4">
          <div className="flex items-center gap-2.5 text-[#2D7A62]">
            <SparklesIcon className="w-5 h-5" />
            <h2 className="text-base sm:text-lg font-bold font-outfit text-[#1E2A24]">
              Pattern Tap & Audio Chime Pacing
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            <div>
              <label className="block text-xs font-bold text-[#1E2A24] mb-1.5">
                Playback Velocity
              </label>
              <select
                value={config.attentionSpeed}
                onChange={(e) => setConfig({ ...config, attentionSpeed: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-[#E2ECE7] focus:border-[#2D7A62] font-semibold text-xs sm:text-sm"
              >
                <option value="slow">Slow & Soothing (1.5s per note)</option>
                <option value="medium">Standard Rhythm (1.0s per note)</option>
                <option value="fast">Alert (0.7s per note)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#1E2A24] mb-1.5">
                Auto-Adaptive ML Pacing
              </label>
              <div className="flex items-center justify-between p-2 rounded-xl bg-[#FAF9F7] border border-[#E2ECE7]">
                <span className="text-xs font-semibold text-[#1E2A24]">Adjust pace when tired</span>
                <input
                  type="checkbox"
                  checked={config.autoDifficulty}
                  onChange={(e) => setConfig({ ...config, autoDifficulty: e.target.checked })}
                  className="w-4 h-4 accent-[#2D7A62] cursor-pointer"
                />
              </div>
            </div>
          </div>
        </Card>
      </form>
    </div>
  );
}