'use client';

import React from 'react';
import Image from 'next/image';

export default function Loading() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center bg-[#FAF9F7] px-4 py-12 space-y-4">
      <div className="w-16 h-16 rounded-3xl bg-white p-2 border-2 border-[#2D7A62] shadow-md flex items-center justify-center animate-pulse">
        <Image src="/logo.png" alt="SMARAN" width={48} height={48} className="object-contain" priority />
      </div>
      <div className="text-center space-y-1">
        <div className="text-lg font-bold text-[#2D7A62] font-outfit">
          Preparing Your Sanctuary...
        </div>
        <p className="text-xs text-[#5A6B62]">Loading gentle memory exercises</p>
      </div>
    </div>
  );
}
