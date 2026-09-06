'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Button, Card, Badge } from '@/components/ui/Button';
import {
  PhotoAlbumIcon,
  PlusIcon,
  HeartIcon,
  VolumeUpIcon,
} from '@/components/ui/Icons';
import { mockData } from '@/lib/api';
import toast from 'react-hot-toast';

export default function CaregiverFamilyPhotosPage() {
  const [memories, setMemories] = useState(mockData.memories);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newPerson, setNewPerson] = useState('');
  const [newYear, setNewYear] = useState('2023');
  const [newStory, setNewStory] = useState('');

  const handleAdd = (e) => {
    e.preventDefault();
    if (!newTitle) return;
    const item = {
      id: `mem-${Date.now()}`,
      title: newTitle,
      year: newYear,
      location: 'Bengaluru',
      person: newPerson || 'Family Member',
      relation: 'Family',
      description: 'Cherished family moment added for memory game sessions.',
      audioStory: newStory || 'Remember this joyful family memory together.',
    };
    setMemories([item, ...memories]);
    setShowAddModal(false);
    setNewTitle('');
    setNewPerson('');
    setNewStory('');
    toast.success('New family memory added for Ramachandra ji!');
  };

  return (
    <div className="space-y-8 max-w-6xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1E2A24] font-outfit">
            Nostalgic Family Photo Album
          </h1>
          <p className="text-sm text-[#5A6B62]">
            These photos and audio stories populate Ramachandra ji’s Memory Match games and bedtime recall album
          </p>
        </div>

        <Button onClick={() => setShowAddModal(true)} variant="primary" icon={PlusIcon}>
          Add New Memory Photo
        </Button>
      </div>

      {/* Memory Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {memories.map((mem) => (
          <Card key={mem.id} className="p-6 border-2 border-[#E2ECE7] bg-white space-y-4 hover:border-[#8FC4A5] transition-all">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-xs font-bold text-[#2D7A62] bg-[#EBF5F1] px-2.5 py-1 rounded-full inline-block mb-2">
                  {mem.year} • {mem.location}
                </span>
                <h2 className="text-lg font-bold font-outfit text-[#1E2A24]">{mem.title}</h2>
                <span className="text-xs font-semibold text-[#A75A24] block mt-0.5">Person: {mem.person}</span>
              </div>
              <div className="w-10 h-10 rounded-xl bg-[#FFF6EF] text-[#A75A24] flex items-center justify-center shrink-0">
                <PhotoAlbumIcon className="w-5 h-5" />
              </div>
            </div>

            <p className="text-xs sm:text-sm text-[#5A6B62] leading-relaxed">
              {mem.description}
            </p>

            <div className="p-3.5 rounded-2xl bg-[#FAF9F7] border border-[#E2ECE7] flex items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-2 text-[#2D7A62] font-semibold min-w-0">
                <VolumeUpIcon className="w-4 h-4 shrink-0" />
                <span className="truncate italic">"{mem.audioStory}"</span>
              </div>
              <Badge variant="teal" size="sm">Active in Game</Badge>
            </div>
          </Card>
        ))}
      </div>

      {/* Add Memory Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <Card className="w-full max-w-lg p-6 sm:p-8 bg-white border-2 border-[#2D7A62] shadow-2xl space-y-5 animate-in fade-in zoom-in">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold font-outfit text-[#1E2A24]">Upload New Family Photo</h3>
              <button onClick={() => setShowAddModal(false)} className="text-gray-500 font-bold p-1">✕</button>
            </div>

            <form onSubmit={handleAdd} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#1E2A24] mb-1">Memory Title</label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-[#E2ECE7] text-sm"
                  placeholder="e.g. Diwalipuja with Grandchildren"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#1E2A24] mb-1">Person in Photo</label>
                  <input
                    type="text"
                    value={newPerson}
                    onChange={(e) => setNewPerson(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-[#E2ECE7] text-sm"
                    placeholder="e.g. Ananya (Granddaughter)"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#1E2A24] mb-1">Year</label>
                  <input
                    type="text"
                    value={newYear}
                    onChange={(e) => setNewYear(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-[#E2ECE7] text-sm"
                    placeholder="2022"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1E2A24] mb-1">Spoken Voice Prompt / Story</label>
                <textarea
                  rows={3}
                  value={newStory}
                  onChange={(e) => setNewStory(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-[#E2ECE7] text-sm"
                  placeholder="e.g. Do you remember when Ananya lit the courtyard diyas with you?"
                />
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <Button type="button" variant="outline" onClick={() => setShowAddModal(false)}>Cancel</Button>
                <Button type="submit" variant="primary">Save & Add to Game</Button>
              </div>
            </form>
          </Card>
        </div>
      )}
    </div>
  );
}