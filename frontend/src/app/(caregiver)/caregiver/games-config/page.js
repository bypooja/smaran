'use client';

import React, { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useAccessibility } from '@/context/AccessibilityContext';
import { getPatientRoutineTasks, savePatientRoutineTasks, DEFAULT_ROUTINE_TASKS } from '@/lib/gameData';
import { Button, Card, Badge } from '@/components/ui/Button';
import {
  GameControllerIcon,
  SparklesIcon,
  CheckIcon,
  ClockIcon,
  PlusIcon,
  TrashIcon,
  RefreshCwIcon,
} from '@/components/ui/Icons';
import toast from 'react-hot-toast';

export default function CaregiverGamesConfigPage() {
  const { activePatient } = useAuth();
  const { language, t } = useAccessibility();
  const patientName = activePatient?.name || 'Loved One';
  const patientId = activePatient?.id || 'PAT-RAMESH-101';

  // Game Pacing State
  const [config, setConfig] = useState({
    memoryGridSize: '4',
    attentionSpeed: 'slow',
    routineComplexity: '3_steps',
    enableVoiceHints: true,
    autoDifficulty: true,
    enableSoundTones: true,
  });

  // Daily Routine Sequence Game Tasks State
  const [routineTasks, setRoutineTasks] = useState([]);
  const [isSavingRoutine, setIsSavingRoutine] = useState(false);

  // Load existing routine tasks for this active patient
  useEffect(() => {
    const tasks = getPatientRoutineTasks(patientId, language);
    setRoutineTasks(tasks);
  }, [patientId, language]);

  const handleSaveConfig = (e) => {
    e.preventDefault();
    toast.success(`Game pacing settings saved for ${patientName}!`);
  };

  // Routine Step Operations
  const handleTaskChange = (index, field, value) => {
    const updated = [...routineTasks];
    updated[index] = { ...updated[index], [field]: value };
    setRoutineTasks(updated);
  };

  const handleMoveUp = (index) => {
    if (index === 0) return;
    const updated = [...routineTasks];
    const temp = updated[index - 1];
    updated[index - 1] = updated[index];
    updated[index] = temp;
    setRoutineTasks(updated.map((t, idx) => ({ ...t, order: idx + 1 })));
  };

  const handleMoveDown = (index) => {
    if (index === routineTasks.length - 1) return;
    const updated = [...routineTasks];
    const temp = updated[index + 1];
    updated[index + 1] = updated[index];
    updated[index] = temp;
    setRoutineTasks(updated.map((t, idx) => ({ ...t, order: idx + 1 })));
  };

  const handleAddTask = () => {
    const nextOrder = routineTasks.length + 1;
    const newTask = {
      id: `task_${Date.now()}`,
      title: `${t('stepTitle', {}, 'Activity')} ${nextOrder}`,
      desc: t('stepDesc', {}, 'Gentle routine activity for the day'),
      time: '11:00 AM',
      order: nextOrder,
    };
    setRoutineTasks([...routineTasks, newTask]);
    toast.success('Added new routine step. Fill in the details and save.');
  };

  const handleDeleteTask = (index) => {
    if (routineTasks.length <= 2) {
      toast.error('The sequence game needs at least 2 steps.');
      return;
    }
    const updated = routineTasks.filter((_, idx) => idx !== index);
    setRoutineTasks(updated.map((t, idx) => ({ ...t, order: idx + 1 })));
  };

  const handleResetDefaults = () => {
    const defs = DEFAULT_ROUTINE_TASKS[language] || DEFAULT_ROUTINE_TASKS.en;
    setRoutineTasks(defs);
    savePatientRoutineTasks(patientId, defs);
    toast.success('Reset routine sequence to standard healthy defaults!');
  };

  const handleSaveRoutine = () => {
    // Validate that titles are not empty
    const hasEmptyTitle = routineTasks.some((t) => !t.title.trim());
    if (hasEmptyTitle) {
      toast.error('Please ensure all routine steps have a title.');
      return;
    }

    setIsSavingRoutine(true);
    const success = savePatientRoutineTasks(patientId, routineTasks);
    setIsSavingRoutine(false);

    if (success) {
      toast.success(`Daily routine sequence saved for ${patientName}! Patient game updated in real time.`);
    } else {
      toast.error('Failed to save routine tasks.');
    }
  };

  return (
    <div className="space-y-6 sm:space-y-8 max-w-4xl pb-16">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-[#1E2A24] font-outfit">
            {t('gameConfig', {}, 'Cognitive Game Configuration')}
          </h1>
          <p className="text-xs text-[#5A6B62]">
            Tailor game speeds, customize daily routine sequence tasks, and adjust difficulty for {patientName}.
          </p>
        </div>

        <Button onClick={handleSaveConfig} variant="primary" size="sm" icon={CheckIcon}>
          {t('save', {}, 'Save All')}
        </Button>
      </div>

      {/* ========================================================================= */}
      {/* FEATURE: Daily Routine Game Sequence Customizer */}
      {/* ========================================================================= */}
      <section id="routine" className="scroll-mt-6">
        <Card className="p-4 sm:p-7 space-y-5 border-2 border-[#2D7A62]/30 bg-white shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-[#E2ECE7]">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-[#EBF5F1] text-[#2D7A62] shrink-0">
                <ClockIcon className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-base sm:text-lg font-extrabold font-outfit text-[#1E2A24]">
                  {t('routineConfigTitle', {}, 'Daily Routine Game Sequence Manager')}
                </h2>
                <p className="text-[11px] sm:text-xs text-[#5A6B62]">
                  {t(
                    'routineConfigSubtitle',
                    {},
                    'Customize the step titles, descriptions, and correct sequence for your loved one’s daily routine memory exercise.'
                  )}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <Button size="sm" variant="outline" onClick={handleResetDefaults} icon={RefreshCwIcon} className="px-2.5 py-1.5 text-xs">
                {t('resetDefaults', {}, 'Reset Defaults')}
              </Button>
            </div>
          </div>

          {/* Editable Steps List */}
          <div className="space-y-3">
            {routineTasks.map((task, index) => (
              <div
                key={task.id || index}
                className="p-3.5 sm:p-4 rounded-xl border border-[#E2ECE7] bg-[#FAF9F7] space-y-3 transition-all hover:border-[#A8D7C4]"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="w-7 h-7 rounded-lg bg-[#2D7A62] text-white font-black text-xs flex items-center justify-center shadow-2xs">
                      {index + 1}
                    </span>
                    <span className="text-xs font-bold text-[#1E2A24]">
                      {t('stepOrder', {}, 'Step')} {index + 1} ({task.time || '08:00 AM'})
                    </span>
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => handleMoveUp(index)}
                      disabled={index === 0}
                      className="p-1.5 rounded-lg border border-[#E2ECE7] bg-white text-xs font-bold disabled:opacity-25 hover:bg-[#EBF5F1] cursor-pointer"
                      title={t('moveUp', {}, 'Move earlier')}
                      aria-label="Move up"
                    >
                      ▲
                    </button>
                    <button
                      type="button"
                      onClick={() => handleMoveDown(index)}
                      disabled={index === routineTasks.length - 1}
                      className="p-1.5 rounded-lg border border-[#E2ECE7] bg-white text-xs font-bold disabled:opacity-25 hover:bg-[#EBF5F1] cursor-pointer"
                      title={t('moveDown', {}, 'Move later')}
                      aria-label="Move down"
                    >
                      ▼
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteTask(index)}
                      className="p-1.5 rounded-lg border border-[#FFEBEE] bg-white text-[#D32F2F] hover:bg-[#FFEBEE] text-xs cursor-pointer ml-1"
                      title={t('deleteStep', {}, 'Delete step')}
                      aria-label="Delete step"
                    >
                      <TrashIcon className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  <div className="sm:col-span-2">
                    <label className="block text-[11px] font-bold text-[#1E2A24] mb-1">
                      {t('stepTitle', {}, 'Step Title')}
                    </label>
                    <input
                      type="text"
                      value={task.title}
                      onChange={(e) => handleTaskChange(index, 'title', e.target.value)}
                      placeholder="e.g. Morning Tea & Prayers"
                      className="w-full px-3 py-2 rounded-xl border border-[#E2ECE7] bg-white focus:border-[#2D7A62] font-semibold text-xs sm:text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-[#1E2A24] mb-1">
                      {t('stepTime', {}, 'Scheduled Time')}
                    </label>
                    <input
                      type="text"
                      value={task.time || ''}
                      onChange={(e) => handleTaskChange(index, 'time', e.target.value)}
                      placeholder="e.g. 07:30 AM"
                      className="w-full px-3 py-2 rounded-xl border border-[#E2ECE7] bg-white focus:border-[#2D7A62] font-semibold text-xs sm:text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-[#5A6B62] mb-1">
                    {t('stepDesc', {}, 'Description / Loving Details')}
                  </label>
                  <input
                    type="text"
                    value={task.desc || ''}
                    onChange={(e) => handleTaskChange(index, 'desc', e.target.value)}
                    placeholder="e.g. Lighting the brass lamp with serene devotional music"
                    className="w-full px-3 py-1.5 rounded-xl border border-[#E2ECE7] bg-white focus:border-[#2D7A62] text-xs"
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-3 border-t border-[#E2ECE7]">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleAddTask}
              icon={PlusIcon}
              className="w-full sm:w-auto"
            >
              {t('addStep', {}, '+ Add Routine Step')}
            </Button>

            <Button
              type="button"
              variant="primary"
              size="sm"
              onClick={handleSaveRoutine}
              disabled={isSavingRoutine}
              icon={CheckIcon}
              className="w-full sm:w-auto px-5"
            >
              {isSavingRoutine ? 'Saving...' : t('saveRoutine', {}, 'Save Routine Sequence')}
            </Button>
          </div>
        </Card>
      </section>

      {/* ========================================================================= */}
      {/* Other Cognitive Games Pacing Configurations */}
      {/* ========================================================================= */}
      <form onSubmit={handleSaveConfig} className="space-y-4 sm:space-y-5">
        {/* Memory Match Config */}
        <Card className="p-4 sm:p-6 space-y-4">
          <div className="flex items-center gap-2.5 text-[#2D7A62]">
            <GameControllerIcon className="w-5 h-5" />
            <h2 className="text-base sm:text-lg font-bold font-outfit text-[#1E2A24]">
              {t('memoryMatchTitle', {}, 'Family Memory Match Game')}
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
              {t('patternTapTitle', {}, 'Pattern Tap & Audio Chime Pacing')}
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
              <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#FAF9F7] border border-[#E2ECE7]">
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