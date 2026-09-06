'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { PatientHeader } from '@/components/layout/PatientHeader';
import { Button, Card, Badge } from '@/components/ui/Button';
import { VoicePromptButton } from '@/components/ui/VoicePromptButton';
import {
  PhotoAlbumIcon,
  SparklesIcon,
  HeartIcon,
  ArrowLeftIcon,
} from '@/components/ui/Icons';
import { mockData } from '@/lib/api';

export default function MemoriesPage() {
  const [selectedMemory, setSelectedMemory] = useState(mockData.memories[0]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F7]">
      <PatientHeader />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 pb-24 md:pb-12 w-full space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link href="/patient">
              <Button size="sm" variant="outline" icon={ArrowLeftIcon}>
                Back
              </Button>
            </Link>
            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold text-[#1E2A24] font-outfit">
                Nostalgic Family Album
              </h1>
              <p className="text-xs text-[#5A6B62]">Cherished golden moments, family milestones, and spoken stories</p>
            </div>
          </div>

          <VoicePromptButton
            text="Welcome to your family memory album. Tap on any story to listen to the audio memory."
            label="Album Guide"
            size="sm"
          />
        </div>

        {/* Highlighted Memory Story Box */}
        {selectedMemory && (
          <Card className="p-5 sm:p-8 bg-gradient-to-r from-white via-[#FFF6EF] to-white border-2 border-[#F9C5A0] shadow-md">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
              <div className="lg:col-span-1 aspect-video sm:aspect-square rounded-2xl bg-[#EBF5F1] border-2 border-[#A8D7C4] p-4 flex flex-col items-center justify-center text-center space-y-2">
                <div className="w-12 h-12 rounded-xl bg-white shadow-xs flex items-center justify-center text-[#2D7A62]">
                  <PhotoAlbumIcon className="w-8 h-8" />
                </div>
                <div className="font-extrabold text-base text-[#1E2A24] font-outfit">
                  {selectedMemory.title}
                </div>
                <Badge variant="teal" size="sm">
                  {selectedMemory.year} • {selectedMemory.location}
                </Badge>
              </div>

              <div className="lg:col-span-2 space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="peach" size="sm">
                    {selectedMemory.person}
                  </Badge>
                  <span className="text-xs text-[#5A6B62]">
                    Relation: <strong className="text-[#1E2A24]">{selectedMemory.relation}</strong>
                  </span>
                </div>

                <p className="text-sm text-[#5A6B62] leading-relaxed">
                  {selectedMemory.description}
                </p>

                <div className="p-3.5 rounded-xl bg-white border border-[#F9C5A0] space-y-1">
                  <span className="text-[10px] font-bold text-[#A75A24] uppercase">Spoken Memory Audio:</span>
                  <p className="text-xs italic text-[#1E2A24] leading-relaxed">
                    "{selectedMemory.audioStory}"
                  </p>
                </div>

                <div className="pt-2">
                  <VoicePromptButton
                    text={selectedMemory.audioStory}
                    label="Listen to Audio Story"
                    size="md"
                    variant="peach"
                  />
                </div>
              </div>
            </div>
          </Card>
        )}

        {/* Memory Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {mockData.memories.map((mem) => {
            const isSelected = selectedMemory?.id === mem.id;
            return (
              <Card
                key={mem.id}
                hoverEffect
                onClick={() => setSelectedMemory(mem)}
                className={`p-4 sm:p-5 border-2 cursor-pointer transition-all space-y-2.5 ${
                  isSelected
                    ? 'border-[#2D7A62] bg-[#EBF5F1]/30 ring-2 ring-[#2D7A62]/20'
                    : 'border-[#E2ECE7] hover:border-[#8FC4A5]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <Badge variant={isSelected ? 'teal' : 'peach'} size="sm">
                    {mem.year}
                  </Badge>
                  <span className="text-xs text-[#5A6B62] font-semibold">{mem.location}</span>
                </div>

                <h3 className="text-sm sm:text-base font-bold text-[#1E2A24] font-outfit line-clamp-1">
                  {mem.title}
                </h3>

                <p className="text-xs text-[#5A6B62] line-clamp-2 leading-relaxed">
                  {mem.description}
                </p>

                <div className="pt-2 border-t border-[#E2ECE7] flex items-center justify-between text-xs">
                  <span className="text-[11px] font-bold text-[#2D7A62]">{mem.person}</span>
                  <span className="text-[11px] font-bold text-[#A75A24]">Tap to Open →</span>
                </div>
              </Card>
            );
          })}
        </div>
      </main>
    </div>
  );
}