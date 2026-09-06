'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { useAccessibility } from '@/context/AccessibilityContext';
import { VoicePromptButton } from '@/components/ui/VoicePromptButton';
import { ReminderAlarmModal } from '@/components/patient/ReminderAlarmModal';
import {
  HomeIcon,
  PhotoAlbumIcon,
  BellIcon,
  UserIcon,
  PhoneIcon,
  EyeIcon,
  SunIcon,
  MoonIcon,
  CheckIcon,
} from '@/components/ui/Icons';
import toast from 'react-hot-toast';

export function PatientHeader() {
  const router = useRouter();
  const currentPath = usePathname();
  const [pathname, setPathname] = useState('');
  const { user, logout } = useAuth();
  const { diopterLevel, setDiopter, highContrast, toggleHighContrast, language, setLanguage, t, supportedLanguages } = useAccessibility();
  const [visionMenuOpen, setVisionMenuOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);

  useEffect(() => {
    if (currentPath) setPathname(currentPath);
  }, [currentPath]);

  // Clean navigation tabs translated reactively
  const navItems = [
    { label: t('todayHub', {}, 'Today Hub'), href: '/patient', icon: HomeIcon },
    { label: t('familyAlbum', {}, 'Family Album'), href: '/patient/memories', icon: PhotoAlbumIcon },
    { label: t('reminders', {}, 'Reminders'), href: '/patient/reminders', icon: BellIcon },
    { label: t('myProfile', {}, 'My Profile'), href: '/patient/profile', icon: UserIcon },
  ];

  const visionOptions = [
    { label: 'Standard (+0.0D)', value: '+0.0' },
    { label: 'Reading (+1.0D)', value: '+1.0' },
    { label: 'Comfort (+2.0D)', value: '+2.0' },
    { label: 'Large (+3.0D)', value: '+3.0' },
  ];

  return (
    <>
      {/* Real-time Reminder Pop-up Alarm Modal */}
      <ReminderAlarmModal />

      {/* Top Header Bar */}
      <header className="sticky top-0 z-40 bg-white/98 backdrop-blur-md border-b border-[#E2ECE7] shadow-xs">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-2.5 sm:py-3">
          <div className="flex items-center justify-between gap-2">
            {/* Brand Logo & Desktop Branding */}
            <Link href="/patient" className="flex items-center gap-2.5 shrink-0" title="SMARAN Sanctuary Home">
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-[#FAF9F7] p-1 border-2 border-[#2D7A62] shadow-xs flex items-center justify-center shrink-0">
                <Image src="/logo.png" alt="SMARAN" width={40} height={40} className="object-contain" priority />
              </div>
              <div className="hidden sm:block min-w-0">
                <span className="font-black text-lg sm:text-xl text-[#2D7A62] block leading-none font-outfit">
                  SMARAN
                </span>
                <span className="text-[10px] font-bold text-[#8FC4A5] uppercase tracking-wider block mt-0.5">
                  Senior Sanctuary
                </span>
              </div>
            </Link>

            {/* Accessibility & Emergency Controls */}
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              {/* Voice Prompt Assistant */}
              <VoicePromptButton
                text={`Welcome ${user?.name || 'Loved One'}. Explore your daily activities, family memories, and reminders.`}
                label="Read"
                size="sm"
              />

              {/* Language Selector Dropdown */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => {
                    setLangMenuOpen(!langMenuOpen);
                    setVisionMenuOpen(false);
                  }}
                  className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-xl border border-[#A8D7C4] bg-[#EBF5F1] text-[#1E5A47] hover:bg-[#DDF0E7] text-[11px] sm:text-xs font-bold transition-all cursor-pointer shadow-xs"
                  title={t('selectLanguage', {}, 'Select Language')}
                >
                  <span className="text-xs">🌐</span>
                  <span>{supportedLanguages.find((l) => l.code === language)?.native || 'English'}</span>
                  <svg className={`w-3 h-3 transition-transform ${langMenuOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {langMenuOpen && (
                  <div className="absolute right-0 mt-2 w-48 rounded-2xl bg-white shadow-2xl border-2 border-[#E2ECE7] p-2 z-50 animate-in fade-in zoom-in-95 space-y-1">
                    <div className="px-2 py-1 text-[10px] font-bold text-[#5A6B62] uppercase tracking-wider">
                      {t('selectLanguage', {}, 'Select Language')}
                    </div>
                    {supportedLanguages.map((langItem) => (
                      <button
                        key={langItem.code}
                        type="button"
                        onClick={() => {
                          setLanguage(langItem.code);
                          setLangMenuOpen(false);
                          toast.success(`Language set to ${langItem.native}`);
                        }}
                        className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold transition-all ${
                          language === langItem.code
                            ? 'bg-[#2D7A62] text-white shadow-xs'
                            : 'text-[#1E2A24] hover:bg-[#EBF5F1]'
                        }`}
                      >
                        <span>{langItem.native}</span>
                        <span className="text-[10px] opacity-75 font-normal">({langItem.name})</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Vision Diopter Selector Dropdown */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setVisionMenuOpen(!visionMenuOpen)}
                  className={`flex items-center gap-1 px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-xl border text-[11px] sm:text-xs font-bold transition-all cursor-pointer ${
                    highContrast || diopterLevel !== '+0.0'
                      ? 'bg-[#2D7A62] text-white border-[#2D7A62] shadow-xs'
                      : 'bg-[#EBF5F1] text-[#1E5A47] border-[#A8D7C4] hover:bg-[#DDF0E7]'
                  }`}
                  title="Vision & Diopter Scaling"
                >
                  <EyeIcon className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${highContrast || diopterLevel !== '+0.0' ? 'text-white' : 'text-[#2D7A62]'}`} />
                  <span>{diopterLevel}D</span>
                  <svg className={`w-3 h-3 transition-transform ${visionMenuOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {/* Dropdown Menu */}
                {visionMenuOpen && (
                  <div className="absolute right-0 mt-2 w-56 sm:w-64 rounded-2xl bg-white shadow-2xl border-2 border-[#E2ECE7] p-2.5 sm:p-3 z-50 animate-in fade-in zoom-in-95 space-y-2.5">
                    <div>
                      <div className="px-1 text-[10px] font-bold text-[#5A6B62] uppercase tracking-wider mb-1">
                        Font & Vision Scale
                      </div>
                      <div className="space-y-0.5">
                        {visionOptions.map((opt) => (
                          <button
                            key={opt.value}
                            type="button"
                            onClick={() => {
                              setDiopter(opt.value);
                              setVisionMenuOpen(false);
                              toast.success(`Vision scale: ${opt.label}`);
                            }}
                            className={`w-full flex items-center justify-between px-2.5 py-2 rounded-xl text-xs font-bold text-left transition-all ${
                              diopterLevel === opt.value
                                ? 'bg-[#2D7A62] text-white shadow-xs'
                                : 'text-[#1E2A24] hover:bg-[#EBF5F1]'
                            }`}
                          >
                            <span>{opt.label}</span>
                            {diopterLevel === opt.value && <CheckIcon className="w-3.5 h-3.5 text-white" />}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="pt-2 border-t border-[#E2ECE7]">
                      <button
                        type="button"
                        onClick={() => {
                          toggleHighContrast();
                          setVisionMenuOpen(false);
                          toast.success(highContrast ? 'Standard theme restored' : 'High Contrast enabled');
                        }}
                        className={`w-full flex items-center justify-between px-2.5 py-2 rounded-xl text-xs font-bold transition-all ${
                          highContrast
                            ? 'bg-[#1E2A24] text-white'
                            : 'bg-[#FAF9F7] text-[#1E2A24] border border-[#E2ECE7] hover:bg-[#EBF5F1]'
                        }`}
                      >
                        <div className="flex items-center gap-1.5">
                          {highContrast ? <SunIcon className="w-3.5 h-3.5 text-[#F9C5A0]" /> : <MoonIcon className="w-3.5 h-3.5 text-[#2D7A62]" />}
                          <span>High Contrast</span>
                        </div>
                        <span className={`text-[9px] px-1.5 py-0.2 rounded-full font-extrabold ${highContrast ? 'bg-[#2D7A62] text-white' : 'bg-gray-200 text-gray-700'}`}>
                          {highContrast ? 'ON' : 'OFF'}
                        </span>
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Call Caregiver Phone Button */}
              <a
                href={`tel:${user?.caregiverPhone || ''}`}
                className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-xl bg-[#FFF6EF] border border-[#F9C5A0] text-[#A75A24] font-bold text-xs hover:bg-[#FDE8D8] transition-all shadow-xs"
                title="Call Family Caregiver"
              >
                <PhoneIcon className="w-4 h-4 text-[#A75A24]" />
                <span className="hidden md:inline">Call Caregiver</span>
              </a>

              {/* Sign Out Button */}
              <button
                type="button"
                onClick={() => {
                  logout();
                  toast.success('Signed out safely');
                  router.push('/login');
                }}
                className="p-1.5 sm:p-2 rounded-xl text-[#5A6B62] hover:text-[#C62828] hover:bg-[#FFEBEE] transition-all cursor-pointer"
                title="Sign Out"
              >
                <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
              </button>
            </div>
          </div>

          {/* Desktop/Tablet Segmented Navigation Bar (Hidden on Mobile) */}
          <div className="hidden md:flex mt-2.5 pt-2 border-t border-[#E2ECE7] items-center">
            <nav className="w-full bg-[#FAF9F7] p-1 rounded-2xl border border-[#E2ECE7] flex items-center gap-1.5">
              {navItems.map((item) => {
                const isActive = pathname === item.href || (item.href !== '/patient' && pathname.startsWith(item.href));
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-xl font-bold text-xs sm:text-sm transition-all whitespace-nowrap select-none ${
                      isActive
                        ? 'bg-[#2D7A62] text-white shadow-xs'
                        : 'text-[#5A6B62] hover:text-[#1E2A24] hover:bg-white'
                    }`}
                  >
                    <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-[#2D7A62]'}`} />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>
      </header>

      {/* Mobile Fixed Bottom Navigation Bar (Visible only on Mobile < 768px) */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-t border-[#E2ECE7] shadow-xl py-1.5 px-2 flex items-center justify-around">
        {navItems.map((item) => {
          const isActive = pathname === item.href || (item.href !== '/patient' && pathname.startsWith(item.href));
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center justify-center py-1 px-2 rounded-xl transition-all min-w-[56px] ${
                isActive ? 'text-[#2D7A62] font-black' : 'text-[#8A9B92] hover:text-[#1E2A24] font-medium'
              }`}
            >
              <div className={`p-1 rounded-xl transition-all ${isActive ? 'bg-[#EBF5F1] text-[#2D7A62]' : ''}`}>
                <Icon className={`w-5 h-5 ${isActive ? 'text-[#2D7A62]' : 'text-[#5A6B62]'}`} />
              </div>
              <span className={`text-[10px] mt-0.5 tracking-tight ${isActive ? 'font-extrabold text-[#1E5A47]' : ''}`}>
                {item.label}
              </span>
            </Link>
          );
        })}
      </nav>
    </>
  );
}
