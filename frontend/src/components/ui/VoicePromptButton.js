'use client';

import React, { useState } from 'react';
import { useAccessibility } from '@/context/AccessibilityContext';
import { VolumeHighIcon, VolumeMuteIcon } from '@/components/ui/Icons';
import { soundFX } from '@/lib/sound';

export function VoicePromptButton({
  text,
  label = 'Read Aloud',
  size = 'md',
  variant = 'peach',
  className = '',
}) {
  const { speak, stopSpeaking } = useAccessibility();
  const [isPlaying, setIsPlaying] = useState(false);

  const handleToggleSpeak = (e) => {
    e.stopPropagation();
    soundFX.playTap();
    if (isPlaying) {
      stopSpeaking();
      setIsPlaying(false);
    } else {
      setIsPlaying(true);
      speak(text);
      const duration = Math.max(2000, (text.split(' ').length / 2.5) * 1000);
      setTimeout(() => {
        setIsPlaying(false);
      }, duration);
    }
  };

  const variantStyles = {
    peach: 'bg-[#FFF6EF] text-[#A75A24] border-2 border-[#F9C5A0] hover:bg-[#FDE8D8]',
    teal: 'bg-[#EBF5F1] text-[#2D7A62] border-2 border-[#A8D7C4] hover:bg-[#D3ECE2]',
    ghost: 'bg-white/80 text-[#2D7A62] hover:bg-white border border-[#E2ECE7]',
  };

  const sizeStyles = {
    sm: 'px-3 py-1.5 text-xs gap-1.5 min-h-[38px] rounded-xl',
    md: 'px-4 py-2.5 text-sm font-semibold gap-2 min-h-[46px] rounded-2xl',
    lg: 'px-6 py-3.5 text-base font-bold gap-3 min-h-[54px] rounded-2xl shadow-sm',
  };

  return (
    <button
      type="button"
      onClick={handleToggleSpeak}
      className={`inline-flex items-center justify-center font-medium transition-all duration-200 cursor-pointer select-none active:scale-95 ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
      title="Click to hear this read aloud"
      aria-label="Voice reading assist"
    >
      {isPlaying ? (
        <VolumeMuteIcon className="w-5 h-5 animate-pulse text-[#2D7A62]" />
      ) : (
        <VolumeHighIcon className="w-5 h-5 text-[#2D7A62]" />
      )}
      <span>{isPlaying ? 'Listening...' : label}</span>
    </button>
  );
}
