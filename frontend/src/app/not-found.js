'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Button, Card } from '@/components/ui/Button';
import { HomeIcon, ArrowLeftIcon, HeartIcon } from '@/components/ui/Icons';
import { VoicePromptButton } from '@/components/ui/VoicePromptButton';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#FAF9F7] px-4 py-12">
      <Card className="max-w-md w-full p-8 sm:p-10 text-center space-y-6 border-2 border-[#E2ECE7] shadow-xl">
        <div className="w-16 h-16 rounded-3xl bg-[#EBF5F1] text-[#2D7A62] mx-auto flex items-center justify-center border-2 border-[#A8D7C4]">
          <HeartIcon className="w-8 h-8 fill-[#2D7A62]" />
        </div>

        <div className="space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#8FC4A5]">Page Not Found</span>
          <h1 className="text-3xl font-extrabold text-[#1E2A24] font-outfit">
            Let's Guide You Home
          </h1>
          <p className="text-sm text-[#5A6B62] leading-relaxed">
            The screen you are looking for is resting. Please tap below to return safely to your daily sanctuary.
          </p>
        </div>

        <VoicePromptButton
          text="This page is not found. Please tap the green button to return to your home sanctuary."
          label="Listen"
          size="sm"
        />

        <div className="pt-2 flex flex-col gap-3">
          <Link href="/patient" className="w-full">
            <Button size="lg" fullWidth variant="primary" icon={HomeIcon}>
              Return to Patient Hub
            </Button>
          </Link>
          <Link href="/" className="w-full">
            <Button size="md" fullWidth variant="outline">
              SMARAN Home
            </Button>
          </Link>
        </div>
      </Card>
    </div>
  );
}
