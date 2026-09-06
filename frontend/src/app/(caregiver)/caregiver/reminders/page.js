'use client';

import React, { useState } from 'react';
import { Button, Card, Badge } from '@/components/ui/Button';
import {
  BellIcon,
  ClockIcon,
  PlusIcon,
  CheckIcon,
  VolumeUpIcon,
} from '@/components/ui/Icons';
import { mockData } from '@/lib/api';
import toast from 'react-hot-toast';

export default function CaregiverRemindersPage() {
  const [reminders, setReminders] = useState(mockData.reminders);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newTime, setNewTime] = useState('02:00 PM');
  const [newCategory, setNewCategory] = useState('Medication');
  const [newVoice, setNewVoice] = useState('');

  const handleAdd = (e) => {
    e.preventDefault();
    if (!newTitle) return;
    const item = {
      id: Date.now(),
      title: newTitle,
      time: newTime,
      category: newCategory,
      taken: false,
      voicePrompt: newVoice || `Ramachandra ji, it is time for ${newTitle}.`,
    };
    setReminders([...reminders, item]);
    setShowAddModal(false);
    setNewTitle('');
    setNewVoice('');
    toast.success('New reminder schedule added!');
  };

  return (
    <div className="space-y-8 max-w-6xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1E2A24] font-outfit">
            Medications & Audio Reminders
          </h1>
          <p className="text-sm text-[#5A6B62]">
            Configured spoken audio alerts delivered with gentle voice prompts in English & Hindi
          </p>
        </div>

        <Button onClick={() => setShowAddModal(true)} variant="primary" icon={PlusIcon}>
          Add Reminder Schedule
        </Button>
      </div>

      <div className="space-y-4">
        {reminders.map((rem) => (
          <Card key={rem.id} className="p-6 border-2 border-[#E2ECE7] bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-[#8FC4A5] transition-all">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[#EBF5F1] text-[#2D7A62] flex items-center justify-center shrink-0 border border-[#A8D7C4]">
                <ClockIcon className="w-6 h-6" />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-bold font-mono px-2 py-0.5 rounded-md bg-[#FAF9F7] border border-[#E2ECE7]">
                    {rem.time}
                  </span>
                  <Badge variant={rem.category === 'Medication' ? 'teal' : 'peach'} size="sm">
                    {rem.category}
                  </Badge>
                  {rem.taken && (
                    <Badge variant="success" size="sm">Completed Today</Badge>
                  )}
                </div>
                <h3 className="text-base font-bold text-[#1E2A24]">{rem.title}</h3>
                <div className="flex items-center gap-1.5 text-xs text-[#2D7A62] mt-1 italic">
                  <VolumeUpIcon className="w-3.5 h-3.5 shrink-0" />
                  <span>"{rem.voicePrompt}"</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
              <Button size="sm" variant="outline">Edit</Button>
            </div>
          </Card>
        ))}
      </div>

      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <Card className="w-full max-w-lg p-6 sm:p-8 bg-white border-2 border-[#2D7A62] shadow-2xl space-y-5 animate-in fade-in zoom-in">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold font-outfit text-[#1E2A24]">New Spoken Reminder</h3>
              <button onClick={() => setShowAddModal(false)} className="text-gray-500 font-bold p-1">✕</button>
            </div>

            <form onSubmit={handleAdd} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#1E2A24] mb-1">Reminder Name</label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-[#E2ECE7] text-sm"
                  placeholder="e.g. Afternoon Calcium Tablet"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#1E2A24] mb-1">Time</label>
                  <input
                    type="text"
                    required
                    value={newTime}
                    onChange={(e) => setNewTime(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-[#E2ECE7] text-sm"
                    placeholder="02:30 PM"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#1E2A24] mb-1">Category</label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-[#E2ECE7] text-sm"
                  >
                    <option value="Medication">Medication</option>
                    <option value="Hydration">Hydration</option>
                    <option value="Activity">Physical Activity</option>
                    <option value="Brain Training">Brain Training</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1E2A24] mb-1">Spoken Audio Prompt</label>
                <textarea
                  rows={3}
                  value={newVoice}
                  onChange={(e) => setNewVoice(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-[#E2ECE7] text-sm"
                  placeholder="e.g. Ramachandra ji, please take your afternoon calcium tablet with a glass of water."
                />
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <Button type="button" variant="outline" onClick={() => setShowAddModal(false)}>Cancel</Button>
                <Button type="submit" variant="primary">Schedule Reminder</Button>
              </div>
            </form>
          </Card>
        </div>
      )}
    </div>
  );
}