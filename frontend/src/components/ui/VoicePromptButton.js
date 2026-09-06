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
  const { speak, stopSpeaking, t } = useAccessibility();
  const [isPlaying, setIsPlaying] = useState(false);

  // Automatically localize common button labels
  let displayLabel = label;
  if (label === 'Read Aloud') {
    displayLabel = t('readAloud', {}, 'Read Aloud');
  } else if (label === 'Read') {
    displayLabel = t('read', {}, 'Read');
  } else if (label === 'Listen') {
    displayLabel = t('listen', {}, 'Listen');
  } else if (label === 'Read Summary') {
    displayLabel = t('readSummary', {}, 'Read Summary');
  }

  const handleToggleSpeak = (e) => {
    e.stopPropagation();
    soundFX.playTap();
    if (isPlaying) {
      stopSpeaking();
      setIsPlaying(false);
    } else {
      setIsPlaying(true);
      speak(text, {
        onEnd: () => setIsPlaying(false),
      });
      // Fallback timeout in case browser TTS event is delayed
      const wordCount = (text || '').split(/\s+/).length;
      const duration = Math.max(3000, (wordCount / 2) * 1000 + 2000);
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
      <span>{isPlaying ? t('listening', {}, 'Listening...') : displayLabel}</span>
    </button>
  );
}
