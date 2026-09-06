'use client';

import React from 'react';
import { useAccessibility } from '@/context/AccessibilityContext';
import { EyeIcon } from '@/components/ui/Icons';

export function DiopterSelector({ compact = false }) {
  const { diopterLevel, setDiopter } = useAccessibility();

  const options = [
    { label: 'Normal (+0D)', value: '+0.0', desc: 'Standard text & contrast' },
    { label: 'Reading (+1.0D)', value: '+1.0', desc: 'Slightly enlarged text' },
    { label: 'Comfort (+2.0D)', value: '+2.0', desc: 'Large font & bold targets' },
    { label: 'Vision Boost (+3.0D)', value: '+3.0', desc: 'Maximum size & high contrast' },
  ];

  if (compact) {
    return (
      <div className="inline-flex items-center bg-[#EBF5F1] p-1.5 rounded-2xl border border-[#A8D7C4]">
        <span className="text-xs font-bold text-[#2D7A62] px-2 flex items-center gap-1">
          <EyeIcon className="w-4 h-4" /> Vision:
        </span>
        {options.map((opt) => {
          const isActive = diopterLevel === opt.value;
          return (
            <button
              key={opt.value}
              type="button"
              onClick={() => setDiopter(opt.value)}
              className={`px-2.5 py-1 text-xs font-bold rounded-xl transition-all ${
                isActive
                  ? 'bg-[#2D7A62] text-white shadow-sm'
                  : 'text-[#1E5A47] hover:bg-white/60'
              }`}
            >
              {opt.value}
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
      {options.map((opt) => {
        const isActive = diopterLevel === opt.value;
        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => setDiopter(opt.value)}
            className={`p-4 rounded-2xl border-2 text-left transition-all duration-200 cursor-pointer ${
              isActive
                ? 'border-[#2D7A62] bg-[#EBF5F1] shadow-md ring-2 ring-[#2D7A62]/20'
                : 'border-[#E2ECE7] bg-white hover:border-[#8FC4A5]'
            }`}
          >
            <div className="flex items-center justify-between mb-1">
              <span className={`text-base font-bold ${isActive ? 'text-[#2D7A62]' : 'text-[#1E2A24]'}`}>
                {opt.label}
              </span>
              {isActive && (
                <span className="w-3 h-3 rounded-full bg-[#2D7A62]" />
              )}
            </div>
            <p className="text-xs text-[#5A6B62]">{opt.desc}</p>
          </button>
        );
      })}
    </div>
  );
}
