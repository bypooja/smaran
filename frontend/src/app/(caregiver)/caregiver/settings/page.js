'use client';

import React, { useState, useEffect } from 'react';
import { Button, Card, Badge } from '@/components/ui/Button';
import {
  SettingsIcon,
  ShieldCheckIcon,
  CheckIcon,
  UserIcon,
  ClockIcon,
  TrashIcon,
  PlusIcon,
  RefreshCwIcon,
} from '@/components/ui/Icons';
import { useAuth } from '@/context/AuthContext';
import { useAccessibility } from '@/context/AccessibilityContext';
import {
  getPatientRoutineTasks,
  savePatientRoutineTasks,
  DEFAULT_ROUTINE_TASKS,
} from '@/lib/gameData';
import toast from 'react-hot-toast';

export default function CaregiverSettingsPage() {
  const { user, activePatient, linkedPatients } = useAuth();
  const { language, t } = useAccessibility();
  const [phone, setPhone] = useState(user?.caregiverPhone || '');
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [smsAlerts, setSmsAlerts] = useState(true);

  // Daily Routine Sequence Game configuration state
  const patientId = activePatient?.id || 'PAT-RAMESH-101';
  const patientName = activePatient?.name || 'Loved One';
  const [routineTasks, setRoutineTasks] = useState([]);
  const [isSavingRoutine, setIsSavingRoutine] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const loaded = getPatientRoutineTasks(patientId, language);
      setRoutineTasks(loaded);
    }
  }, [patientId, language]);

  const handleRoutineChange = (index, field, value) => {
    const updated = [...routineTasks];
    updated[index] = { ...updated[index], [field]: value };
    setRoutineTasks(updated);
  };

  const handleMoveTask = (index, direction) => {
    const newIndex = direction === 'up' ? index - 1 : index + 1;
    if (newIndex < 0 || newIndex >= routineTasks.length) return;
    const updated = [...routineTasks];
    const temp = updated[index];
    updated[index] = updated[newIndex];
    updated[newIndex] = temp;
    setRoutineTasks(updated.map((t, idx) => ({ ...t, order: idx + 1 })));
  };

  const handleAddTask = () => {
    if (routineTasks.length >= 8) {
      toast.error('Maximum 8 steps allowed for elderly ease.');
      return;
    }
    const nextOrder = routineTasks.length + 1;
    const newTask = {
      id: `custom_${Date.now()}`,
      title: `${t('newRoutineStep', {}, 'New Routine Step')} ${nextOrder}`,
      desc: t('stepDesc', {}, 'Gentle routine activity for the day'),
      time: '11:00 AM',
      order: nextOrder,
    };
    setRoutineTasks([...routineTasks, newTask]);
    toast.success('Added new routine step. Customize details and click Save Routine.');
  };

  const handleDeleteTask = (index) => {
    if (routineTasks.length <= 2) {
      toast.error('The sequence game requires at least 2 steps.');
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
    const hasEmptyTitle = routineTasks.some((t) => !t.title.trim());
    if (hasEmptyTitle) {
      toast.error('Please ensure all routine steps have a title.');
      return;
    }

    setIsSavingRoutine(true);
    const success = savePatientRoutineTasks(patientId, routineTasks);
    setIsSavingRoutine(false);

    if (success) {
      toast.success(`Daily routine sequence saved for ${patientName}! Patient game updated in real-time.`);
    } else {
      toast.error('Failed to save routine tasks.');
    }
  };

  const handleSaveSettings = (e) => {
    e.preventDefault();
    toast.success('Caregiver profile and notification preferences saved!');
  };

  return (
    <div className="space-y-8 max-w-4xl pb-16">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1E2A24] font-outfit">
          Caregiver Profile & Settings
        </h1>
        <p className="text-sm text-[#5A6B62]">
          Manage your caregiver credentials, customize {patientName}&apos;s daily routine sequence game texts, and configure alerts.
        </p>
      </div>

      {/* Caregiver Identity Card */}
      <Card className="p-6 sm:p-8 space-y-5 bg-gradient-to-br from-white to-[#F4F9F6] border-2 border-[#A8D7C4]">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-[#2D7A62] text-white flex items-center justify-center text-xl font-bold font-outfit shadow-sm">
            {(user?.name || 'CG').slice(0, 2).toUpperCase()}
          </div>
          <div>
            <h2 className="text-xl font-bold font-outfit text-[#1E2A24]">{user?.name || 'Primary Caregiver'}</h2>
            <div className="flex items-center gap-2 mt-1">
              <Badge variant="teal" size="sm">Caregiver Role</Badge>
              <Badge variant="peach" size="sm">{linkedPatients?.length || 1} Loved Ones Linked</Badge>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#E2ECE7] text-xs">
          <div>
            <span className="font-semibold text-[#5A6B62] block">Registered Email</span>
            <span className="font-bold text-[#1E2A24] text-sm">{user?.email || 'caregiver@smaran.local'}</span>
          </div>
          <div>
            <span className="font-semibold text-[#5A6B62] block">Active Monitored Patient</span>
            <span className="font-bold text-[#2D7A62] text-sm">{patientName} ({patientId})</span>
          </div>
        </div>
      </Card>

      {/* Daily Routine Sequence Game Configuration in Profile */}
      <Card id="routine" className="p-6 sm:p-8 space-y-6 border-2 border-[#2D7A62]/30 shadow-md">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E2ECE7] pb-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-[#EBF5F1] text-[#2D7A62] flex items-center justify-center">
                <ClockIcon className="w-4 h-4" />
              </div>
              <h2 className="text-lg sm:text-xl font-black text-[#1E2A24] font-outfit">
                {t('routineConfigTitle', {}, 'Daily Routine Sequence Game Configuration')}
              </h2>
            </div>
            <p className="text-xs text-[#5A6B62]">
              {t('routineConfigSubtitle', {}, `Customize sequence tasks, timings, and descriptions for ${patientName}. Changes synchronize live with the Senior Sanctuary.`)}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              icon={RefreshCwIcon}
              onClick={handleResetDefaults}
              title="Reset to default healthy routine"
            >
              {t('resetDefaults', {}, 'Reset Defaults')}
            </Button>
            <Button
              type="button"
              variant="primary"
              size="sm"
              icon={CheckIcon}
              onClick={handleSaveRoutine}
              disabled={isSavingRoutine}
            >
              {isSavingRoutine ? 'Saving...' : t('saveRoutine', {}, 'Save Routine')}
            </Button>
          </div>
        </div>

        {/* Routine Steps List */}
        <div className="space-y-3">
          {routineTasks.map((task, idx) => (
            <div
              key={task.id || idx}
              className="p-4 rounded-2xl bg-[#FAF9F7] border border-[#E2ECE7] hover:border-[#A8D7C4] transition-all space-y-3"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="w-7 h-7 rounded-xl bg-[#2D7A62] text-white text-xs font-black flex items-center justify-center shadow-2xs">
                    {idx + 1}
                  </span>
                  <span className="text-xs font-bold text-[#1E2A24]">
                    Step {idx + 1} of {routineTasks.length}
                  </span>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => handleMoveTask(idx, 'up')}
                    disabled={idx === 0}
                    className="p-1.5 px-2 rounded-lg border border-[#E2ECE7] text-[#5A6B62] hover:text-[#2D7A62] hover:bg-white disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer transition-all text-xs font-bold"
                    title={t('moveUp', {}, 'Move Up')}
                  >
                    ▲
                  </button>
                  <button
                    type="button"
                    onClick={() => handleMoveTask(idx, 'down')}
                    disabled={idx === routineTasks.length - 1}
                    className="p-1.5 px-2 rounded-lg border border-[#E2ECE7] text-[#5A6B62] hover:text-[#2D7A62] hover:bg-white disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer transition-all text-xs font-bold"
                    title={t('moveDown', {}, 'Move Down')}
                  >
                    ▼
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteTask(idx)}
                    className="p-1.5 rounded-lg border border-[#FFCDD2] text-[#C62828] hover:bg-[#FFEBEE] cursor-pointer transition-all ml-1"
                    title={t('deleteStep', {}, 'Delete Step')}
                  >
                    <TrashIcon className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="sm:col-span-2">
                  <label className="block text-[11px] font-bold text-[#5A6B62] mb-1">
                    {t('stepTitle', {}, 'Activity Name')} *
                  </label>
                  <input
                    type="text"
                    value={task.title}
                    onChange={(e) => handleRoutineChange(idx, 'title', e.target.value)}
                    placeholder="e.g. Morning Ginger Tea & Puja Prayers"
                    className="w-full px-3 py-2 rounded-xl border border-[#E2ECE7] focus:border-[#2D7A62] text-xs font-bold text-[#1E2A24]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-[#5A6B62] mb-1">
                    {t('stepTime', {}, 'Scheduled Time')}
                  </label>
                  <input
                    type="text"
                    value={task.time}
                    onChange={(e) => handleRoutineChange(idx, 'time', e.target.value)}
                    placeholder="07:30 AM"
                    className="w-full px-3 py-2 rounded-xl border border-[#E2ECE7] focus:border-[#2D7A62] text-xs font-bold text-[#1E2A24]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#5A6B62] mb-1">
                  {t('stepDesc', {}, 'Description / Calming Prompt')}
                </label>
                <input
                  type="text"
                  value={task.desc}
                  onChange={(e) => handleRoutineChange(idx, 'desc', e.target.value)}
                  placeholder="e.g. Lighting brass diya with peaceful music"
                  className="w-full px-3 py-2 rounded-xl border border-[#E2ECE7] focus:border-[#2D7A62] text-xs text-[#5A6B62]"
                />
              </div>
            </div>
          ))}
        </div>

        <div className="pt-2 flex items-center justify-between">
          <Button
            type="button"
            variant="outline"
            size="sm"
            icon={PlusIcon}
            onClick={handleAddTask}
          >
            {t('addStep', {}, 'Add Routine Step')}
          </Button>
          <Button
            type="button"
            variant="primary"
            size="sm"
            icon={CheckIcon}
            onClick={handleSaveRoutine}
            disabled={isSavingRoutine}
          >
            {isSavingRoutine ? 'Saving...' : t('saveRoutine', {}, 'Save Routine Sequence')}
          </Button>
        </div>
      </Card>

      {/* Emergency Contact & Notifications Form */}
      <form onSubmit={handleSaveSettings} className="space-y-6">
        <Card className="p-6 sm:p-8 space-y-4">
          <h2 className="text-xl font-bold font-outfit text-[#1E2A24]">
            Emergency Caregiver Contact
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#1E2A24] mb-1">Primary Caregiver</label>
              <input
                type="text"
                disabled
                value={user?.name || 'Caregiver'}
                className="w-full px-4 py-2.5 rounded-xl border border-[#E2ECE7] bg-[#FAF9F7] font-semibold text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#1E2A24] mb-1">Emergency Phone Number</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-[#E2ECE7] focus:border-[#2D7A62] font-semibold text-sm"
                placeholder="+91 98450 12345"
              />
            </div>
          </div>
        </Card>

        <Card className="p-6 sm:p-8 space-y-4">
          <h2 className="text-xl font-bold font-outfit text-[#1E2A24]">
            Real-Time Alert Notifications
          </h2>

          <div className="space-y-3">
            <label className="flex items-center gap-3 p-3.5 rounded-xl bg-white border border-[#E2ECE7] cursor-pointer">
              <input
                type="checkbox"
                checked={smsAlerts}
                onChange={(e) => setSmsAlerts(e.target.checked)}
                className="w-5 h-5 text-[#2D7A62] rounded"
              />
              <div>
                <span className="text-sm font-bold text-[#1E2A24] block">SMS Emergency Alerts</span>
                <span className="text-xs text-[#5A6B62]">Receive instant SMS if a medication is missed for 2+ hours</span>
              </div>
            </label>

            <label className="flex items-center gap-3 p-3.5 rounded-xl bg-white border border-[#E2ECE7] cursor-pointer">
              <input
                type="checkbox"
                checked={emailAlerts}
                onChange={(e) => setEmailAlerts(e.target.checked)}
                className="w-5 h-5 text-[#2D7A62] rounded"
              />
              <div>
                <span className="text-sm font-bold text-[#1E2A24] block">Weekly Cognitive Trajectory Email</span>
                <span className="text-xs text-[#5A6B62]">Receive weekly MMSE progress report digest</span>
              </div>
            </label>
          </div>
        </Card>

        <div className="pt-2">
          <Button type="submit" variant="primary" icon={CheckIcon}>
            Save All Preferences
          </Button>
        </div>
      </form>
    </div>
  );
}