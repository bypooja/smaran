'use client';

import React from 'react';
import { useAccessibility } from '@/context/AccessibilityContext';
import { SunIcon, MoonIcon } from '@/components/ui/Icons';

export function HighContrastToggle({ className = '' }) {
  const { highContrast, toggleHighContrast } = useAccessibility();

  return (
    <button
      type="button"
      onClick={toggleHighContrast}
      className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-2xl border-2 transition-all font-semibold text-sm cursor-pointer select-none ${
        highContrast
          ? 'bg-black text-white border-black ring-2 ring-yellow-400'
          : 'bg-[#EBF5F1] text-[#2D7A62] border-[#A8D7C4] hover:bg-[#D3ECE2]'
      } ${className}`}
      title="Toggle High Contrast Mode"
      aria-label="High Contrast Mode"
    >
      {highContrast ? (
        <>
          <SunIcon className="w-5 h-5 text-yellow-300" />
          <span>High Contrast ON</span>
        </>
      ) : (
        <>
          <MoonIcon className="w-5 h-5 text-[#2D7A62]" />
          <span>High Contrast</span>
        </>
      )}
    </button>
  );
}
