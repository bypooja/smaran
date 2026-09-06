'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useAuth } from '@/context/AuthContext';
import { smaranApi } from '@/lib/api';
import { PatientHeader } from '@/components/layout/PatientHeader';
import { Button, Card, Badge } from '@/components/ui/Button';
import { VoicePromptButton } from '@/components/ui/VoicePromptButton';
import {
  PhotoAlbumIcon,
  SparklesIcon,
  HeartIcon,
  ArrowLeftIcon,
  VolumeHighIcon,
  ClockIcon,
} from '@/components/ui/Icons';
import { soundFX } from '@/lib/sound';

export default function MemoriesPage() {
  const { user } = useAuth();
  const [memories, setMemories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedMemory, setSelectedMemory] = useState(null);

  useEffect(() => {
    const patientId = user?.id || 'PAT-RAMESH-101';
    setLoading(true);
    smaranApi.getFamilyMemories(patientId)
      .then((res) => {
        const list = res?.memories || [];
        setMemories(list);
        if (list.length > 0) {
          setSelectedMemory(list[0]);
        }
      })
      .catch((err) => {
        console.error('Error fetching family memories:', err);
        setMemories([]);
      })
      .finally(() => setLoading(false));
  }, [user?.id]);

  const handleSelectMemory = (mem) => {
    soundFX.playTap();
    setSelectedMemory(mem);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F7]">
      <PatientHeader />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 pb-24 md:pb-12 w-full space-y-6">
        {/* Top Breadcrumb & Voice Assist Guide */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link href="/patient">
              <Button size="sm" variant="outline" icon={ArrowLeftIcon}>
                Back
              </Button>
            </Link>
            <div>
              <h1 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-[#1E2A24] font-outfit">
                Nostalgic Family Album
              </h1>
              <p className="text-xs sm:text-sm text-[#5A6B62]">
                Cherished moments and loving stories uploaded by your family
              </p>
            </div>
          </div>

          <VoicePromptButton
            text="Welcome to your family memory album. Tap on any picture or story to see and hear loving moments."
            label="Album Guide"
            size="sm"
          />
        </div>

        {loading ? (
          <div className="p-12 text-center rounded-3xl bg-white border border-[#E2ECE7] space-y-3">
            <div className="w-10 h-10 border-4 border-[#2D7A62] border-t-transparent rounded-full animate-spin mx-auto" />
            <p className="text-sm font-bold text-[#5A6B62]">Opening your family album...</p>
          </div>
        ) : memories.length === 0 ? (
          /* Empty state */
          <Card className="p-8 sm:p-12 text-center space-y-4 max-w-xl mx-auto border-2 border-dashed border-[#A8D7C4] bg-white">
            <div className="w-16 h-16 rounded-3xl bg-[#EBF5F1] text-[#2D7A62] flex items-center justify-center mx-auto shadow-sm">
              <PhotoAlbumIcon className="w-9 h-9" />
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-[#1E2A24] font-outfit">
              No Family Memories Uploaded Yet
            </h3>
            <p className="text-xs sm:text-sm text-[#5A6B62] leading-relaxed max-w-md mx-auto">
              Your family caregiver can add cherished photos, voice stories, and heartwarming moments directly from their dashboard.
            </p>
          </Card>
        ) : (
          <>
            {/* Highlighted Selected Memory Story Box */}
            {selectedMemory && (
              <Card className="p-5 sm:p-8 bg-gradient-to-r from-white via-[#FFF6EF] to-white border-2 border-[#F9C5A0] shadow-md">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
                  {/* Image or Photo Container */}
                  <div className="lg:col-span-1 aspect-square rounded-2xl bg-[#FAF9F7] border-2 border-[#A8D7C4] overflow-hidden flex items-center justify-center relative shadow-inner">
                    {selectedMemory.photo_base64 ? (
                      <img
                        src={selectedMemory.photo_base64}
                        alt={selectedMemory.person_name || 'Family member'}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="flex flex-col items-center justify-center text-center p-4 space-y-2 text-[#2D7A62]">
                        <PhotoAlbumIcon className="w-12 h-12 text-[#2D7A62]" />
                        <span className="text-xs font-bold">{selectedMemory.person_name}</span>
                      </div>
                    )}
                  </div>

                  {/* Memory Story Content */}
                  <div className="lg:col-span-2 space-y-4">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge variant="peach" size="md">
                          {selectedMemory.relationship || 'Family Member'}
                        </Badge>
                        <span className="text-xs font-bold text-[#5A6B62] flex items-center gap-1">
                          <HeartIcon className="w-3.5 h-3.5 text-[#E53935]" />
                          Cherished Loved One
                        </span>
                      </div>
                      <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1E2A24] font-outfit">
                        {selectedMemory.person_name}
                      </h2>
                    </div>

                    {/* Story Paragraph */}
                    <div className="p-4 rounded-2xl bg-white border border-[#F9C5A0] space-y-1.5 shadow-xs">
                      <span className="text-[10px] font-extrabold text-[#A75A24] uppercase tracking-wider block">
                        Story & Loving Note:
                      </span>
                      <p className="text-sm sm:text-base text-[#1E2A24] leading-relaxed italic">
                        "{selectedMemory.story}"
                      </p>
                    </div>

                    {/* Audio Readout Trigger */}
                    <div className="pt-2 flex items-center gap-3">
                      <VoicePromptButton
                        text={`This is ${selectedMemory.person_name}, your loving ${selectedMemory.relationship || 'family member'}. Here is their story: ${selectedMemory.story}`}
                        label="Listen to Story Read Aloud"
                        size="md"
                        variant="peach"
                      />
                    </div>
                  </div>
                </div>
              </Card>
            )}

            {/* Gallery Grid */}
            <div className="space-y-3 pt-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg sm:text-xl font-bold text-[#1E2A24] font-outfit">
                  All Family Keepsakes ({memories.length})
                </h2>
                <span className="text-xs text-[#5A6B62]">Tap any photo to read & listen</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {memories.map((mem) => {
                  const isSelected = selectedMemory?.id === mem.id;
                  return (
                    <Card
                      key={mem.id}
                      hoverEffect
                      onClick={() => handleSelectMemory(mem)}
                      className={`p-4 sm:p-5 border-2 cursor-pointer transition-all space-y-3 ${
                        isSelected
                          ? 'border-[#2D7A62] bg-[#EBF5F1]/40 ring-2 ring-[#2D7A62]/20 shadow-md'
                          : 'border-[#E2ECE7] hover:border-[#8FC4A5] bg-white'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        {/* Thumbnail */}
                        <div className="w-16 h-16 rounded-xl bg-[#FAF9F7] border border-[#E2ECE7] shrink-0 overflow-hidden flex items-center justify-center">
                          {mem.photo_base64 ? (
                            <img
                              src={mem.photo_base64}
                              alt={mem.person_name}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <PhotoAlbumIcon className="w-7 h-7 text-[#2D7A62]" />
                          )}
                        </div>

                        <div className="min-w-0 flex-1">
                          <Badge variant={isSelected ? 'teal' : 'peach'} size="sm">
                            {mem.relationship || 'Family'}
                          </Badge>
                          <h3 className="text-base font-bold text-[#1E2A24] font-outfit truncate mt-1">
                            {mem.person_name}
                          </h3>
                        </div>
                      </div>

                      <p className="text-xs sm:text-sm text-[#5A6B62] line-clamp-2 leading-relaxed italic">
                        "{mem.story}"
                      </p>

                      <div className="pt-2 border-t border-[#E2ECE7] flex items-center justify-between text-xs">
                        <span className="text-[11px] font-bold text-[#2D7A62]">
                          {isSelected ? '✓ Viewing Now' : 'Tap to View'}
                        </span>
                        <span className="text-[11px] font-bold text-[#A75A24] flex items-center gap-1">
                          <VolumeHighIcon className="w-3.5 h-3.5" />
                          Listen Story →
                        </span>
                      </div>
                    </Card>
                  );
                })}
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
