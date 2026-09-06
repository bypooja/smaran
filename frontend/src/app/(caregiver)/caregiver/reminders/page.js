'use client';

import React, { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { smaranApi } from '@/lib/api';
import { Button, Card, Badge } from '@/components/ui/Button';
import {
  BellIcon,
  ClockIcon,
  PlusIcon,
  CheckIcon,
  VolumeUpIcon,
  TrashIcon,
} from '@/components/ui/Icons';
import toast from 'react-hot-toast';

const TIME_PRESETS = [
  { label: 'Morning Pills (08:00 AM)', hour: '08', minute: '00', period: 'AM' },
  { label: 'Breakfast (09:00 AM)', hour: '09', minute: '00', period: 'AM' },
  { label: 'Hydration (11:00 AM)', hour: '11', minute: '00', period: 'AM' },
  { label: 'Lunch (01:00 PM)', hour: '01', minute: '00', period: 'PM' },
  { label: 'Afternoon Med (02:30 PM)', hour: '02', minute: '30', period: 'PM' },
  { label: 'Evening Tea (05:00 PM)', hour: '05', minute: '00', period: 'PM' },
  { label: 'Dinner Pills (08:00 PM)', hour: '08', minute: '00', period: 'PM' },
  { label: 'Bedtime (09:30 PM)', hour: '09', minute: '30', period: 'PM' },
];

export default function CaregiverRemindersPage() {
  const { activePatient } = useAuth();
  const [reminders, setReminders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // Modal Form State
  const [newTitle, setNewTitle] = useState('');
  const [selectedHour, setSelectedHour] = useState('08');
  const [selectedMinute, setSelectedMinute] = useState('00');
  const [selectedPeriod, setSelectedPeriod] = useState('AM');
  const [newCategory, setNewCategory] = useState('Medication');
  const [newVoice, setNewVoice] = useState('');

  const patientName = activePatient?.name || 'Loved One';

  const loadReminders = React.useCallback(async () => {
    if (!activePatient?.id) return;
    try {
      setLoading(true);
      const res = await smaranApi.getPatientReminders(activePatient.id);
      setReminders(res?.reminders || []);
    } catch {
      setReminders([]);
    } finally {
      setLoading(false);
    }
  }, [activePatient?.id]);

  useEffect(() => {
    loadReminders();
  }, [loadReminders]);

  const handleApplyPreset = (preset) => {
    setSelectedHour(preset.hour);
    setSelectedMinute(preset.minute);
    setSelectedPeriod(preset.period);
  };

  const formattedTime = `${selectedHour}:${selectedMinute} ${selectedPeriod}`;

  const handleSpeakPreview = (text) => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.85;
      utterance.pitch = 1.0;
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!newTitle.trim()) {
      toast.error('Please enter a reminder title');
      return;
    }

    const timeStr = `${selectedHour}:${selectedMinute} ${selectedPeriod}`;
    const defaultVoice = `${patientName}, it is time for ${newTitle.trim()}. Please take it with a glass of water.`;
    const finalVoice = newVoice.trim() || defaultVoice;

    try {
      setSubmitting(true);
      const res = await smaranApi.addReminder({
        patient_id: activePatient?.id || 'PAT-DB22D9',
        title: newTitle.trim(),
        time_str: timeStr,
        category: newCategory,
        voice_prompt: finalVoice,
      });

      if (res?.reminder) {
        setReminders([res.reminder, ...reminders]);
      } else {
        await loadReminders();
      }

      setShowAddModal(false);
      setNewTitle('');
      setNewVoice('');
      setSelectedHour('08');
      setSelectedMinute('00');
      setSelectedPeriod('AM');
      toast.success('New spoken reminder schedule saved to database!');
    } catch {
      toast.error('Failed to schedule reminder. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id, title) => {
    if (!window.confirm(`Are you sure you want to delete the reminder for "${title}"?`)) return;
    try {
      await smaranApi.deleteReminder(id);
      setReminders((prev) => prev.filter((r) => r.id !== id));
      toast.success('Reminder schedule removed.');
    } catch {
      toast.error('Failed to delete reminder.');
    }
  };

  return (
    <div className="space-y-8 max-w-6xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1E2A24] font-outfit">
            Medications & Spoken Reminders
          </h1>
          <p className="text-sm text-[#5A6B62]">
            Configured spoken audio alerts delivered with gentle voice prompts for {patientName}
          </p>
        </div>

        <Button onClick={() => setShowAddModal(true)} variant="primary" icon={PlusIcon}>
          Add Reminder Schedule
        </Button>
      </div>

      {loading ? (
        <div className="p-8 text-center bg-white rounded-2xl border border-[#D3ECE2]">
          <p className="text-xs text-[#5A6B62]">Loading reminders schedule...</p>
        </div>
      ) : reminders.length === 0 ? (
        <Card className="p-8 sm:p-12 text-center bg-white border-2 border-dashed border-[#A8D7C4] rounded-2xl shadow-xs space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-[#EBF5F1] text-[#2D7A62] flex items-center justify-center mx-auto">
            <ClockIcon className="w-7 h-7" />
          </div>
          <div className="space-y-1">
            <h2 className="text-lg font-black text-[#1E2A24] font-outfit">
              No Reminders Scheduled Yet for {patientName}
            </h2>
            <p className="text-xs text-[#5A6B62] max-w-md mx-auto leading-relaxed">
              Add medication times, water hydration nudges, or gentle daily routines. These will be spoken aloud to {patientName} on their tablet with audio cues.
            </p>
          </div>
          <Button onClick={() => setShowAddModal(true)} variant="primary" icon={PlusIcon}>
            Schedule First Reminder
          </Button>
        </Card>
      ) : (
        <div className="space-y-4">
          {reminders.map((rem) => (
            <Card
              key={rem.id}
              className="p-5 sm:p-6 border-2 border-[#E2ECE7] bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-[#8FC4A5] transition-all rounded-2xl shadow-2xs"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#EBF5F1] text-[#2D7A62] flex items-center justify-center shrink-0 border border-[#A8D7C4]">
                  <ClockIcon className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className="text-xs font-bold font-mono px-2.5 py-0.5 rounded-md bg-[#FAF9F7] border border-[#E2ECE7] text-[#1E5A47]">
                      {rem.time_str || rem.time}
                    </span>
                    <Badge variant={rem.category === 'Medication' ? 'teal' : 'peach'} size="sm">
                      {rem.category || 'Medication'}
                    </Badge>
                  </div>
                  <h3 className="text-base font-bold text-[#1E2A24]">{rem.title}</h3>
                  <div className="flex items-center gap-2 text-xs text-[#2D7A62] mt-1.5 bg-[#F4F9F6] px-3 py-1.5 rounded-lg border border-[#D3ECE2]">
                    <VolumeUpIcon className="w-4 h-4 shrink-0" />
                    <span className="italic">"{rem.voice_prompt || rem.voicePrompt || `Time for ${rem.title}`}"</span>
                    <button
                      type="button"
                      onClick={() => handleSpeakPreview(rem.voice_prompt || rem.voicePrompt || `Time for ${rem.title}`)}
                      className="ml-auto text-[11px] font-bold text-[#2D7A62] hover:underline shrink-0"
                    >
                      ▶ Play
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                <button
                  type="button"
                  onClick={() => handleDelete(rem.id, rem.title)}
                  className="p-2.5 rounded-xl text-[#C62828] hover:bg-[#FFEBEE] transition-all cursor-pointer"
                  title="Delete Reminder"
                >
                  <TrashIcon className="w-4 h-4" />
                </button>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Add Reminder Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
          <Card className="w-full max-w-lg max-h-[90vh] flex flex-col p-5 sm:p-7 bg-white border-2 border-[#2D7A62] shadow-2xl animate-in fade-in zoom-in rounded-2xl my-auto overflow-hidden">
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-[#E2ECE7] pb-3 shrink-0">
              <div>
                <h3 className="text-xl font-black font-outfit text-[#1E2A24]">New Spoken Reminder</h3>
                <p className="text-xs text-[#5A6B62]">Creates an automated spoken voice alert for {patientName}</p>
              </div>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="w-8 h-8 rounded-full bg-[#FAF9F7] hover:bg-[#E2ECE7] text-[#5A6B62] flex items-center justify-center font-bold cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* Scrollable Form Body */}
            <form onSubmit={handleAdd} className="space-y-4 overflow-y-auto pr-1.5 flex-1 mt-3">
              <div>
                <label className="block text-xs font-bold text-[#1E2A24] mb-1">
                  Reminder Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#A8D7C4] text-sm focus:outline-hidden focus:ring-2 focus:ring-[#2D7A62]"
                  placeholder="e.g. Afternoon Calcium Tablet"
                />
              </div>

              {/* Time Selection with Dropdowns */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-xs font-bold text-[#1E2A24]">
                    Scheduled Time: <span className="text-[#2D7A62] font-mono">{formattedTime}</span>
                  </label>
                  <span className="text-[10px] text-[#5A6B62]">Select hour, minute & AM/PM</span>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  {/* Hour Dropdown */}
                  <div>
                    <label className="block text-[10px] text-[#5A6B62] mb-0.5">Hour</label>
                    <select
                      value={selectedHour}
                      onChange={(e) => setSelectedHour(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-[#A8D7C4] text-sm font-mono font-bold bg-white focus:ring-2 focus:ring-[#2D7A62]"
                    >
                      {['01','02','03','04','05','06','07','08','09','10','11','12'].map((h) => (
                        <option key={h} value={h}>{h}</option>
                      ))}
                    </select>
                  </div>

                  {/* Minute Dropdown */}
                  <div>
                    <label className="block text-[10px] text-[#5A6B62] mb-0.5">Minute</label>
                    <select
                      value={selectedMinute}
                      onChange={(e) => setSelectedMinute(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-[#A8D7C4] text-sm font-mono font-bold bg-white focus:ring-2 focus:ring-[#2D7A62]"
                    >
                      {['00','05','10','15','20','25','30','35','40','45','50','55'].map((m) => (
                        <option key={m} value={m}>{m}</option>
                      ))}
                    </select>
                  </div>

                  {/* AM / PM Dropdown */}
                  <div>
                    <label className="block text-[10px] text-[#5A6B62] mb-0.5">Period</label>
                    <select
                      value={selectedPeriod}
                      onChange={(e) => setSelectedPeriod(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-[#A8D7C4] text-sm font-bold bg-white focus:ring-2 focus:ring-[#2D7A62]"
                    >
                      <option value="AM">AM (Morning)</option>
                      <option value="PM">PM (Afternoon / Night)</option>
                    </select>
                  </div>
                </div>

                {/* Quick Presets */}
                <div className="mt-2.5">
                  <span className="text-[10px] font-bold text-[#5A6B62] uppercase tracking-wider block mb-1">
                    Quick Preset Times:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {TIME_PRESETS.map((preset) => (
                      <button
                        key={preset.label}
                        type="button"
                        onClick={() => handleApplyPreset(preset)}
                        className="text-[11px] px-2 py-1 rounded-md bg-[#FAF9F7] hover:bg-[#EBF5F1] text-[#1E5A47] border border-[#E2ECE7] hover:border-[#2D7A62] font-semibold transition-all cursor-pointer"
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1E2A24] mb-1">Category</label>
                <select
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#A8D7C4] text-sm font-bold bg-white focus:ring-2 focus:ring-[#2D7A62]"
                >
                  <option value="Medication">💊 Medication Schedule</option>
                  <option value="Hydration">💧 Hydration / Water Reminder</option>
                  <option value="Activity">🚶 Gentle Walking / Physical Activity</option>
                  <option value="Brain Training">🧠 Brain Memory Game Session</option>
                  <option value="Meal">🍲 Meal / Nutrition Time</option>
                </select>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-xs font-bold text-[#1E2A24]">
                    Spoken Audio Prompt
                  </label>
                  <button
                    type="button"
                    onClick={() => handleSpeakPreview(newVoice || `${patientName}, it is time for ${newTitle || 'your medication'}. Please take it with water.`)}
                    className="text-[11px] font-bold text-[#2D7A62] hover:underline flex items-center gap-1"
                  >
                    <VolumeUpIcon className="w-3.5 h-3.5" /> Listen Preview
                  </button>
                </div>
                <textarea
                  rows={3}
                  value={newVoice}
                  onChange={(e) => setNewVoice(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#A8D7C4] text-sm focus:ring-2 focus:ring-[#2D7A62]"
                  placeholder={`e.g. ${patientName} ji, please take your afternoon calcium tablet with a glass of water.`}
                />
                <p className="text-[11px] text-[#5A6B62] mt-0.5">
                  Leave empty to auto-generate: <em>"{patientName}, it is time for {newTitle || 'your reminder'}."</em>
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-3 sticky bottom-0 bg-white pb-1 border-t border-[#E2ECE7]">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setShowAddModal(false)}
                  disabled={submitting}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  variant="primary"
                  disabled={submitting}
                >
                  {submitting ? 'Saving...' : 'Schedule Reminder'}
                </Button>
              </div>
            </form>
          </Card>
        </div>
      )}
    </div>
  );
}
