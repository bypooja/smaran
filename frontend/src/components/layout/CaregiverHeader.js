'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import {
  ChartBarIcon,
  SettingsIcon,
  PhotoAlbumIcon,
  BellIcon,
  FileTextIcon,
  AlertTriangleIcon,
  UserIcon,
  GameControllerIcon,
  ShieldCheckIcon,
  HeartIcon,
  CheckCircleIcon,
} from '@/components/ui/Icons';
import { Button, Card } from '@/components/ui/Button';
import { useAccessibility } from '@/context/AccessibilityContext';
import toast from 'react-hot-toast';

export function CaregiverHeader() {
  const router = useRouter();
  const currentPath = usePathname();
  const [pathname, setPathname] = useState('');
  const {
    user,
    linkedPatients,
    activePatient,
    switchActivePatient,
    addPatient,
    logout,
    isPatient,
  } = useAuth();
  const { language, setLanguage, t, supportedLanguages } = useAccessibility();

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);

  // Modal form state
  const [isExisting, setIsExisting] = useState(false);
  const [newPatName, setNewPatName] = useState('');
  const [newPatAge, setNewPatAge] = useState(75);
  const [newPatPin, setNewPatPin] = useState('1234');
  const [newPatLang, setNewPatLang] = useState('en');
  const [newPatStage, setNewPatStage] = useState('Mild Cognitive Impairment (Early Stage)');
  const [newPatDiopter, setNewPatDiopter] = useState('+1.5');
  const [existingPatId, setExistingPatId] = useState('');
  const [existingPatPin, setExistingPatPin] = useState('');
  const [modalLoading, setModalLoading] = useState(false);

  // Strict RBAC Guard: If logged in as patient, immediately bounce out of caregiver dashboard
  useEffect(() => {
    if (isPatient) {
      toast.error('Access Denied: Patient accounts cannot access caregiver settings.');
      router.push('/patient');
    }
  }, [isPatient, router]);

  useEffect(() => {
    if (currentPath) setPathname(currentPath);
  }, [currentPath]);

  const handleAddPatientSubmit = async (e) => {
    e.preventDefault();
    setModalLoading(true);

    const payload = {
      is_patient_registered: isExisting,
      patient_name: newPatName,
      patient_age: parseInt(newPatAge) || 70,
      patient_pin: newPatPin,
      primary_language: newPatLang,
      cognitive_stage: newPatStage,
      diopter: newPatDiopter,
      existing_patient_id: existingPatId,
      existing_patient_pin: existingPatPin,
    };

    const res = await addPatient(payload);
    setModalLoading(false);

    if (res.success) {
      toast.success(res.data.message || 'Loved one added successfully!');
      setShowAddModal(false);
      setDropdownOpen(false);
      // Reset form
      setNewPatName('');
      setExistingPatId('');
      setExistingPatPin('');
    } else {
      toast.error(res.error || 'Failed to add loved one.');
    }
  };

  const navItems = [
    { label: t('caregiverOverview', {}, 'Overview'), href: '/caregiver', icon: UserIcon },
    { label: t('cognitiveTrends', {}, 'Cognitive Trends'), href: '/caregiver/analytics', icon: ChartBarIcon },
    { label: t('gameConfig', {}, 'Game Config'), href: '/caregiver/games-config', icon: GameControllerIcon },
    { label: t('familyAlbum', {}, 'Family Photos'), href: '/caregiver/family-photos', icon: PhotoAlbumIcon },
    { label: t('reminders', {}, 'Reminders & Meds'), href: '/caregiver/reminders', icon: BellIcon },
    { label: t('clinicalReports', {}, 'Clinical Reports'), href: '/caregiver/reports', icon: FileTextIcon },
    { label: t('safetyAlerts', {}, 'Safety Alerts'), href: '/caregiver/alerts', icon: AlertTriangleIcon },
    { label: t('settings', {}, 'Settings'), href: '/caregiver/settings', icon: SettingsIcon },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-[#E2ECE7] shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Brand & Multi-Patient Switcher */}
          <div className="flex items-center gap-4 sm:gap-6">
            <Link href="/caregiver" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#FAF9F7] p-1 border border-[#A8D7C4]">
                <Image src="/logo.png" alt="SMARAN" width={40} height={40} className="object-contain" priority />
              </div>
              <div>
                <span className="font-extrabold text-xl text-[#2D7A62] block leading-none font-outfit">SMARAN</span>
                <span className="text-xs font-bold text-[#8FC4A5] uppercase tracking-wider">Clinical Caregiver Portal</span>
              </div>
            </Link>

            {/* Dynamic Multi-Patient Switcher Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center gap-2.5 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-2xl bg-[#EBF5F1] border border-[#A8D7C4] hover:bg-[#DDF0E7] transition-all cursor-pointer text-left"
              >
                <div className="w-2.5 h-2.5 rounded-full bg-[#2E7D32] animate-pulse shrink-0" />
                <div>
                  <div className="text-[10px] uppercase font-bold text-[#5A6B62] leading-none">Active Patient</div>
                  <div className="text-xs sm:text-sm font-extrabold text-[#1E5A47] truncate max-w-[140px] sm:max-w-[200px]">
                    {activePatient?.name || 'Patient'} ({activePatient?.id || '--'})
                  </div>
                </div>
                <svg className={`w-4 h-4 text-[#2D7A62] transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {/* Dropdown Menu */}
              {dropdownOpen && (
                <div className="absolute left-0 mt-2 w-72 rounded-2xl bg-white shadow-xl border border-[#E2ECE7] p-2 z-50 animate-in fade-in zoom-in-95">
                  <div className="px-3 py-1.5 text-[11px] font-bold text-[#5A6B62] uppercase tracking-wider border-b border-[#E2ECE7]">
                    Linked Loved Ones
                  </div>

                  <div className="space-y-1 my-1.5 max-h-56 overflow-y-auto">
                    {linkedPatients && linkedPatients.length > 0 ? (
                      linkedPatients.map((pat) => (
                        <button
                          key={pat.id}
                          type="button"
                          onClick={() => {
                            switchActivePatient(pat);
                            setDropdownOpen(false);
                            toast.success(`Active patient switched to ${pat.name}`);
                          }}
                          className={`w-full flex items-center justify-between p-2.5 rounded-xl text-left transition-all ${
                            activePatient?.id === pat.id
                              ? 'bg-[#EBF5F1] text-[#1E5A47] font-bold border border-[#A8D7C4]'
                              : 'hover:bg-[#FAF9F7] text-[#1E2A24] font-medium'
                          }`}
                        >
                          <div>
                            <div className="text-xs font-bold">{pat.name}</div>
                            <div className="text-[10px] text-[#5A6B62] font-mono">{pat.id} â€¢ Age {pat.age}</div>
                          </div>
                          {activePatient?.id === pat.id && (
                            <span className="w-2 h-2 rounded-full bg-[#2D7A62]" />
                          )}
                        </button>
                      ))
                    ) : (
                      <div className="p-3 text-xs text-[#5A6B62] text-center">No patients linked yet</div>
                    )}
                  </div>

                  <div className="pt-2 border-t border-[#E2ECE7]">
                    <button
                      type="button"
                      onClick={() => {
                        setDropdownOpen(false);
                        setShowAddModal(true);
                      }}
                      className="w-full py-2 px-3 rounded-xl bg-[#2D7A62] text-white text-xs font-bold flex items-center justify-center gap-1.5 hover:bg-[#24624F] transition-all"
                    >
                      <span>+ Link Another Loved One</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="flex items-center gap-3">
            {/* Language Selector Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setLangMenuOpen(!langMenuOpen)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[#A8D7C4] bg-[#EBF5F1] text-[#1E5A47] hover:bg-[#DDF0E7] text-xs font-bold transition-all cursor-pointer shadow-xs"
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

            <button
              type="button"
              onClick={() => {
                logout();
                toast.success('Signed out securely');
                router.push('/login');
              }}
              className="p-2 rounded-xl text-[#5A6B62] hover:text-[#C62828] hover:bg-[#FFEBEE] transition-all"
              title={t('logout', {}, 'Sign Out')}
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="flex items-center gap-1 overflow-x-auto pb-2 border-t border-[#F2EFE9] pt-2">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-[#2D7A62] text-white shadow-sm'
                    : 'text-[#5A6B62] hover:text-[#1E2A24] hover:bg-[#EBF5F1]'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
                {item.badge && (
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    isActive ? 'bg-[#F9C5A0] text-[#1E2A24]' : 'bg-[#FFF3E0] text-[#E65100] border border-[#FFE0B2]'
                  }`}>
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Add / Link Another Loved One Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <Card className="w-full max-w-lg p-6 sm:p-8 bg-white border-2 border-[#2D7A62] shadow-2xl space-y-5 animate-in fade-in zoom-in">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-[#2D7A62] font-bold text-lg font-outfit">
                <HeartIcon className="w-5 h-5 text-[#2D7A62]" />
                <span>Add / Link Loved One</span>
              </div>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="text-[#5A6B62] hover:text-[#1E2A24] text-lg font-bold p-1"
              >
                âœ•
              </button>
            </div>

            <form onSubmit={handleAddPatientSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#1E2A24] mb-2">
                  Is your loved one already registered on SMARAN?
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setIsExisting(false)}
                    className={`p-3 rounded-xl border-2 text-left transition-all ${
                      !isExisting
                        ? 'border-[#2D7A62] bg-[#EBF5F1] text-[#1E5A47] font-bold'
                        : 'border-[#E2ECE7] hover:border-[#A8D7C4] text-[#5A6B62]'
                    }`}
                  >
                    <div className="text-xs">No, Create New</div>
                    <div className="text-[10px] opacity-80 mt-0.5">Generate ID & PIN</div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsExisting(true)}
                    className={`p-3 rounded-xl border-2 text-left transition-all ${
                      isExisting
                        ? 'border-[#2D7A62] bg-[#EBF5F1] text-[#1E5A47] font-bold'
                        : 'border-[#E2ECE7] hover:border-[#A8D7C4] text-[#5A6B62]'
                    }`}
                  >
                    <div className="text-xs">Yes, Already Registered</div>
                    <div className="text-[10px] opacity-80 mt-0.5">Link using ID & PIN</div>
                  </button>
                </div>
              </div>

              {!isExisting ? (
                <div className="space-y-3 pt-2 border-t border-[#E2ECE7]">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-[#1E2A24] mb-1">Full Name</label>
                      <input
                        type="text"
                        required
                        value={newPatName}
                        onChange={(e) => setNewPatName(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl border border-[#E2ECE7] focus:border-[#2D7A62] text-xs font-medium"
                        placeholder="e.g. Kamala Devi"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#1E2A24] mb-1">Age</label>
                      <input
                        type="number"
                        required
                        value={newPatAge}
                        onChange={(e) => setNewPatAge(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl border border-[#E2ECE7] focus:border-[#2D7A62] text-xs font-medium"
                        placeholder="72"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-[#1E2A24] mb-1">Stage</label>
                      <select
                        value={newPatStage}
                        onChange={(e) => setNewPatStage(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl border border-[#E2ECE7] focus:border-[#2D7A62] text-xs font-medium"
                      >
                        <option value="Mild Cognitive Impairment (Early Stage)">Mild Cognitive Impairment</option>
                        <option value="Mild Memory Decline">Mild Memory Decline</option>
                        <option value="Moderate Dementia">Moderate Dementia</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#1E2A24] mb-1">Language</label>
                      <select
                        value={newPatLang}
                        onChange={(e) => setNewPatLang(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl border border-[#E2ECE7] focus:border-[#2D7A62] text-xs font-medium bg-white"
                      >
                        <option value="en">English</option>
                        <option value="hi">हिंदी (Hindi)</option>
                        <option value="as">অসমীয়া (Assamese)</option>
                        <option value="bn">বাংলা (Bengali)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#1E2A24] mb-1">4-Digit Senior PIN</label>
                    <input
                      type="text"
                      maxLength={6}
                      required
                      value={newPatPin}
                      onChange={(e) => setNewPatPin(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-[#E2ECE7] focus:border-[#2D7A62] text-xs font-mono font-bold tracking-widest"
                      placeholder="5678"
                    />
                  </div>
                </div>
              ) : (
                <div className="space-y-3 pt-2 border-t border-[#E2ECE7]">
                  <div>
                    <label className="block text-xs font-bold text-[#1E2A24] mb-1">Existing Patient ID</label>
                    <input
                      type="text"
                      required
                      value={existingPatId}
                      onChange={(e) => setExistingPatId(e.target.value.toUpperCase())}
                      className="w-full px-3 py-2 rounded-xl border border-[#E2ECE7] focus:border-[#2D7A62] text-xs font-mono font-bold"
                      placeholder="e.g. PAT-RAMESH-101"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#1E2A24] mb-1">Patient PIN Verification</label>
                    <input
                      type="password"
                      required
                      value={existingPatPin}
                      onChange={(e) => setExistingPatPin(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-[#E2ECE7] focus:border-[#2D7A62] text-xs tracking-widest font-mono"
                      placeholder="â€¢â€¢â€¢â€¢"
                    />
                  </div>
                </div>
              )}

              <div className="grid grid-cols-2 gap-3 pt-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setShowAddModal(false)}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  variant="primary"
                  disabled={modalLoading}
                >
                  {modalLoading ? 'Linking...' : 'Link Loved One'}
                </Button>
              </div>
            </form>
          </Card>
        </div>
      )}
    </header>
  );
}