'use client';

import React from 'react';
import { soundFX } from '@/lib/sound';

export function Button({
  children,
  onClick,
  variant = 'primary', // 'primary', 'secondary', 'peach', 'outline', 'ghost', 'danger'
  size = 'md', // 'sm', 'md', 'lg', 'xl'
  fullWidth = false,
  disabled = false,
  className = '',
  icon: Icon,
  iconPosition = 'left',
  type = 'button',
  ...props
}) {
  const handleClick = (e) => {
    if (disabled) return;
    soundFX.playTap();
    if (onClick) onClick(e);
  };

  const baseStyles = 'inline-flex items-center justify-center font-semibold rounded-2xl transition-all duration-200 touch-target focus:outline-none focus:ring-4 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed select-none active:scale-[0.98] cursor-pointer';

  const sizeStyles = {
    sm: 'text-sm px-4 py-2.5 gap-2 min-h-[44px]',
    md: 'text-base px-6 py-3 gap-2.5 min-h-[48px]',
    lg: 'text-lg px-8 py-4 gap-3 min-h-[56px] tracking-wide',
    xl: 'text-xl px-10 py-5 gap-4 min-h-[64px] font-bold shadow-md',
  };

  const variantStyles = {
    primary: 'bg-[#2D7A62] text-white hover:bg-[#23634F] active:bg-[#1C5040] focus:ring-[#8FC4A5] shadow-sm',
    secondary: 'bg-[#8FC4A5] text-[#1E2A24] hover:bg-[#7AB893] active:bg-[#68A882] focus:ring-[#8FC4A5]',
    peach: 'bg-[#F9C5A0] text-[#1E2A24] hover:bg-[#E8A87C] active:bg-[#D99566] focus:ring-[#F9C5A0] shadow-sm font-bold',
    outline: 'border-2 border-[#2D7A62] text-[#2D7A62] hover:bg-[#EBF5F1] active:bg-[#D3ECE2] focus:ring-[#8FC4A5]',
    outlinePeach: 'border-2 border-[#E8A87C] text-[#9C5A2A] hover:bg-[#FFF6EF] focus:ring-[#F9C5A0]',
    ghost: 'text-[#2D7A62] hover:bg-[#EBF5F1] active:bg-[#D3ECE2] focus:ring-[#8FC4A5]',
    danger: 'bg-[#D32F2F] text-white hover:bg-[#B71C1C] focus:ring-red-300',
    white: 'bg-white text-[#2D7A62] hover:bg-[#FAF9F7] shadow-md border border-[#E2ECE7]',
  };

  return (
    <button
      type={type}
      onClick={handleClick}
      disabled={disabled}
      className={`${baseStyles} ${sizeStyles[size] || sizeStyles.md} ${variantStyles[variant] || variantStyles.primary} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      {Icon && iconPosition === 'left' && <Icon className="w-5 h-5 shrink-0" />}
      <span>{children}</span>
      {Icon && iconPosition === 'right' && <Icon className="w-5 h-5 shrink-0" />}
    </button>
  );
}

export function Card({
  children,
  className = '',
  hoverEffect = false,
  onClick,
  ...props
}) {
  return (
    <div
      onClick={onClick}
      className={`bg-white rounded-3xl border border-[#E2ECE7] p-6 card-shadow ${hoverEffect ? 'card-shadow-hover cursor-pointer' : ''} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

export function Badge({
  children,
  variant = 'teal',
  size = 'md',
  icon: Icon,
  className = '',
}) {
  const variantStyles = {
    teal: 'bg-[#EBF5F1] text-[#2D7A62] border border-[#A8D7C4]',
    sage: 'bg-[#EBF6F0] text-[#1E5A47] border border-[#B5DEC6]',
    peach: 'bg-[#FFF6EF] text-[#A75A24] border border-[#F9C5A0]',
    success: 'bg-[#E8F5E9] text-[#2E7D32] border border-[#C8E6C9]',
    warning: 'bg-[#FFF3E0] text-[#E65100] border border-[#FFE0B2]',
    danger: 'bg-[#FFEBEE] text-[#C62828] border border-[#FFCDD2]',
  };

  const sizeStyles = {
    sm: 'text-xs px-2.5 py-1',
    md: 'text-sm px-3.5 py-1.5 font-medium',
    lg: 'text-base px-4 py-2 font-semibold',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full font-medium ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
    >
      {Icon && <Icon className="w-4 h-4 shrink-0" />}
      {children}
    </span>
  );
}

export function ProgressBar({ progress = 0, color = 'teal', height = 'h-3', className = '' }) {
  const colorMap = {
    teal: 'bg-[#2D7A62]',
    peach: 'bg-[#F9C5A0]',
    sage: 'bg-[#8FC4A5]',
    success: 'bg-[#2E7D32]',
  };

  return (
    <div className={`w-full bg-[#EBF5F1] rounded-full overflow-hidden ${height} ${className}`}>
      <div
        className={`${colorMap[color] || colorMap.teal} h-full rounded-full transition-all duration-500 ease-out`}
        style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
      />
    </div>
  );
}
