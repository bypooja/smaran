'use client';

import React from 'react';

export function StatCard({
  title,
  value,
  subtitle,
  trend,
  trendDirection = 'up',
  icon: Icon,
  variant = 'teal',
  className = '',
}) {
  const bgStyles = {
    teal: 'bg-[#EBF5F1] text-[#2D7A62] border-[#A8D7C4]',
    peach: 'bg-[#FFF6EF] text-[#A75A24] border-[#F9C5A0]',
    sage: 'bg-[#EBF6F0] text-[#1E5A47] border-[#B5DEC6]',
  };

  return (
    <div className={`bg-white rounded-2xl border border-[#E2ECE7] p-4 sm:p-5 shadow-xs hover:shadow-md transition-all flex flex-col justify-between ${className}`}>
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="min-w-0 flex-1">
          <span className="text-xs font-semibold text-[#5A6B62] block mb-1 truncate" title={title}>
            {title}
          </span>
          <div className="text-xl sm:text-2xl font-black text-[#1E2A24] tracking-tight font-outfit truncate">
            {value}
          </div>
        </div>
        {Icon && (
          <div className={`p-2.5 rounded-xl border shrink-0 ${bgStyles[variant]}`}>
            <Icon className="w-5 h-5 shrink-0" />
          </div>
        )}
      </div>
      {(subtitle || trend) && (
        <div className="flex items-center gap-1.5 pt-2 border-t border-[#F2EFE9] text-xs">
          {trend && (
            <span className={`text-[11px] font-bold px-1.5 py-0.5 rounded-md shrink-0 ${
              trendDirection === 'up' ? 'bg-[#E8F5E9] text-[#2E7D32]' : 'bg-[#FFEBEE] text-[#D32F2F]'
            }`}>
              {trend}
            </span>
          )}
          {subtitle && (
            <span className="text-[11px] text-[#8A9B92] truncate" title={subtitle}>
              {subtitle}
            </span>
          )}
        </div>
      )}
    </div>
  );
}