'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { useAccessibility } from '@/context/AccessibilityContext';
import {
  ChartBarIcon,
  SettingsIcon,
  PhotoAlbumIcon,
  BellIcon,
  FileTextIcon,
  AlertTriangleIcon,
  UserIcon,
  GameControllerIcon,
  CheckIcon,
  LogOutIcon,
  ShieldCheckIcon,
  HeartIcon,
  PlusIcon,
  CheckCircleIcon,
} from '@/components/ui/Icons';
import { Button, Card } from '@/components/ui/Button';
import toast from 'react-hot-toast';

export function CaregiverSidebar({ children }) {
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

  const [patientDropdownOpen, setPatientDropdownOpen] = useState(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);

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

  // Strict RBAC Guard: If logged in as patient, bounce out of caregiver dashboard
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
      setPatientDropdownOpen(false);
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
    { label: t('settings', {}, 'Portal Settings'), href: '/caregiver/settings', icon: SettingsIcon },
  ];

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-[#FAF9F7] w-full">
      {/* Desktop Sticky Sidebar (Hidden on Mobile) */}
      <aside className="hidden lg:flex flex-col w-64 h-screen sticky top-0 bg-white border-r border-[#E2ECE7] p-4 shadow-xs z-30 justify-between overflow-y-auto shrink-0">
        <div className="space-y-5">
          {/* Brand Logo & Portal Tag */}
          <Link href="/caregiver" className="flex items-center gap-2.5 px-1">
            <div className="w-9 h-9 rounded-xl bg-[#FAF9F7] p-1 border-2 border-[#2D7A62] shadow-xs flex items-center justify-center shrink-0">
              <Image src="/logo.png" alt="SMARAN" width={36} height={36} className="object-contain" priority />
            </div>
            <div>
              <span className="font-black text-lg text-[#2D7A62] block leading-none font-outfit">
                SMARAN
              </span>
              <span className="text-[10px] font-bold text-[#8FC4A5] uppercase tracking-wider block mt-0.5">
                Caregiver Command
              </span>
            </div>
          </Link>

          {/* Active Patient Switcher Card in Sidebar */}
          <div className="relative">
            <div className="text-[10px] font-bold text-[#5A6B62] uppercase tracking-wider px-1 mb-1.5 flex items-center justify-between">
              <span>Active Loved One</span>
              <span className="text-[10px] text-[#2D7A62] bg-[#EBF5F1] px-1.5 py-0.2 rounded-full font-bold">
                {linkedPatients?.length || 1} Linked
              </span>
            </div>

            <button
              type="button"
              onClick={() => setPatientDropdownOpen(!patientDropdownOpen)}
              className="w-full flex items-center justify-between p-2.5 rounded-xl bg-[#F4F9F6] border border-[#A8D7C4] hover:bg-[#EBF5F1] transition-all cursor-pointer text-left"
            >
              <div className="flex items-center gap-2 min-w-0">
                <div className="w-2.5 h-2.5 rounded-full bg-[#2E7D32] animate-pulse shrink-0" />
                <div className="min-w-0">
                  <div className="text-xs font-black text-[#1E5A47] truncate">
                    {activePatient?.name || 'Patient'}
                  </div>
                  <div className="text-[10px] text-[#5A6B62] font-mono">
                    {activePatient?.id || '--'} • Age {activePatient?.age || '--'}
                  </div>
                </div>
              </div>
              <svg className={`w-3.5 h-3.5 text-[#2D7A62] shrink-0 transition-transform ${patientDropdownOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {/* Dropdown for Patient Switcher */}
            {patientDropdownOpen && (
              <div className="absolute left-0 right-0 mt-1.5 rounded-xl bg-white shadow-xl border border-[#E2ECE7] p-1.5 z-50 animate-in fade-in zoom-in-95 space-y-1">
                <div className="px-2 py-1 text-[10px] font-bold text-[#5A6B62] uppercase">Switch Loved One:</div>
                <div className="space-y-0.5 max-h-48 overflow-y-auto">
                  {linkedPatients && linkedPatients.map((pat) => (
                    <button
                      key={pat.id}
                      type="button"
                      onClick={() => {
                        switchActivePatient(pat);
                        setPatientDropdownOpen(false);
                        toast.success(`Active patient switched to ${pat.name}`);
                      }}
                      className={`w-full flex items-center justify-between p-2 rounded-lg text-left transition-all ${
                        activePatient?.id === pat.id
                          ? 'bg-[#2D7A62] text-white font-bold'
                          : 'hover:bg-[#FAF9F7] text-[#1E2A24] font-medium'
                      }`}
                    >
                      <div className="text-xs">
                        <div className="font-bold">{pat.name}</div>
                        <div className={`text-[10px] ${activePatient?.id === pat.id ? 'text-[#D3ECE2]' : 'text-[#5A6B62]'}`}>
                          {pat.id}
                        </div>
                      </div>
                      {activePatient?.id === pat.id && <CheckIcon className="w-3.5 h-3.5 text-white" />}
                    </button>
                  ))}
                </div>

                <div className="pt-1.5 border-t border-[#E2ECE7]">
                  <button
                    type="button"
                    onClick={() => {
                      setPatientDropdownOpen(false);
                      setShowAddModal(true);
                    }}
                    className="w-full py-1.5 px-2 rounded-lg bg-[#EBF5F1] text-[#2D7A62] text-xs font-bold flex items-center justify-center gap-1 hover:bg-[#D5EADB] transition-all"
                  >
                    <span>+ Link Another Loved One</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Vertical Navigation Items */}
          <nav className="space-y-1">
            <div className="text-[10px] font-bold text-[#8A9B92] uppercase tracking-wider px-2 mb-1">
              Management & Analytics
            </div>
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center justify-between px-3 py-2 rounded-xl font-bold text-xs transition-all ${
                    isActive
                      ? 'bg-[#2D7A62] text-white shadow-xs'
                      : 'text-[#5A6B62] hover:text-[#1E2A24] hover:bg-[#F4F9F6]'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-[#2D7A62]'}`} />
                    <span>{item.label}</span>
                  </div>
                  {item.badge && (
                    <span className={`text-[9px] font-extrabold px-1.5 py-0.2 rounded-full ${
                      isActive ? 'bg-[#F9C5A0] text-[#1E2A24]' : 'bg-[#FFF3E0] text-[#E65100]'
                    }`}>
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer Controls */}
        <div className="pt-3 border-t border-[#E2ECE7] space-y-2.5">
          {/* Language Switcher in Sidebar */}
          <div className="flex items-center justify-between px-2 py-1.5 rounded-xl bg-[#FAF9F7] border border-[#E2ECE7]">
            <span className="text-[11px] font-bold text-[#5A6B62] flex items-center gap-1.5">
              <span>🌐</span> {t('language', {}, 'Language')}
            </span>
            <select
              value={language}
              onChange={(e) => {
                setLanguage(e.target.value);
                const chosen = supportedLanguages.find((l) => l.code === e.target.value);
                toast.success(`Language set to ${chosen?.native || e.target.value}`);
              }}
              className="px-2 py-1 rounded-lg border border-[#A8D7C4] bg-white text-[11px] font-bold text-[#1E5A47] focus:outline-none cursor-pointer"
            >
              {supportedLanguages.map((l) => (
                <option key={l.code} value={l.code}>
                  {l.native}
                </option>
              ))}
            </select>
          </div>

          {/* User Profile & Sign Out */}
          <div className="flex items-center justify-between p-2 rounded-xl bg-[#FAF9F7] border border-[#E2ECE7]">
            <div className="flex items-center gap-2 min-w-0">
              <div className="w-7 h-7 rounded-full bg-[#2D7A62] text-white font-bold text-xs flex items-center justify-center shrink-0">
                {user?.name?.charAt(0) || 'P'}
              </div>
              <div className="min-w-0">
                <div className="text-xs font-bold text-[#1E2A24] truncate">{user?.name || 'Caregiver'}</div>
                <div className="text-[10px] text-[#5A6B62] truncate">{user?.email || 'Caregiver'}</div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                logout();
                toast.success('Signed out safely');
                router.push('/login');
              }}
              className="p-1 text-[#5A6B62] hover:text-[#C62828] hover:bg-[#FFEBEE] rounded-md transition-colors cursor-pointer"
              title="Sign Out"
            >
              <LogOutIcon className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 w-full overflow-y-auto">
        {/* Mobile Top Header (Visible only on Mobile/Tablet < 1024px) */}
        <header className="lg:hidden sticky top-0 z-40 bg-white/98 backdrop-blur-md border-b border-[#E2ECE7] px-4 py-2.5 flex items-center justify-between shadow-xs">
          <Link href="/caregiver" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#FAF9F7] p-1 border border-[#2D7A62]">
              <Image src="/logo.png" alt="SMARAN" width={32} height={32} className="object-contain" priority />
            </div>
            <div>
              <span className="font-black text-base text-[#2D7A62] block leading-none font-outfit">SMARAN</span>
              <span className="text-[9px] font-bold text-[#8FC4A5] uppercase">
                {activePatient?.name ? activePatient.name.split(' ')[0] : 'Caregiver'}
              </span>
            </div>
          </Link>

          <div className="flex items-center gap-2">
            

            <button
              type="button"
              onClick={() => setMobileDrawerOpen(true)}
              className="p-1.5 rounded-lg bg-[#F4F9F6] border border-[#A8D7C4] text-[#2D7A62] cursor-pointer"
              aria-label="Open navigation menu"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </header>

        {/* Page Children Container */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 w-full max-w-7xl mx-auto space-y-6">
          {children}
        </main>
      </div>

      {/* Mobile Drawer Slide-Over */}
      {mobileDrawerOpen && (
        <div className="lg:hidden fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex">
          <div className="w-72 bg-white h-full p-4 flex flex-col justify-between shadow-2xl animate-in slide-in-from-left overflow-y-auto">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="font-black text-lg text-[#2D7A62] font-outfit">SMARAN Caregiver</div>
                <button
                  type="button"
                  onClick={() => setMobileDrawerOpen(false)}
                  className="p-1 text-gray-500 hover:text-black text-lg font-bold cursor-pointer"
                >
                  ✕
                </button>
              </div>

              {/* Active Loved One in Mobile Drawer */}
              <div className="p-2.5 bg-[#EBF5F1] rounded-xl border border-[#A8D7C4]">
                <div className="text-[10px] font-bold text-[#5A6B62] uppercase">Active Loved One</div>
                <div className="text-xs font-black text-[#1E5A47]">{activePatient?.name || 'Patient'}</div>
                <div className="text-[10px] text-[#5A6B62] font-mono">{activePatient?.id || '--'} • Age {activePatient?.age || '--'}</div>
              </div>

              <nav className="space-y-1">
                {navItems.map((item) => {
                  const isActive = pathname === item.href;
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileDrawerOpen(false)}
                      className={`flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold transition-all ${
                        isActive ? 'bg-[#2D7A62] text-white' : 'text-[#5A6B62] hover:bg-[#F4F9F6]'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <Icon className="w-4 h-4" />
                        <span>{item.label}</span>
                      </div>
                      {item.badge && (
                        <span className="text-[9px] px-1.5 py-0.2 bg-[#F9C5A0] text-[#1E2A24] rounded-full">
                          {item.badge}
                        </span>
                      )}
                    </Link>
                  );
                })}
              </nav>
            </div>

            <div className="pt-3 border-t border-[#E2ECE7] space-y-2">
              
              <button
                type="button"
                onClick={() => {
                  logout();
                  router.push('/login');
                }}
                className="w-full py-1.5 text-center text-xs font-bold text-[#C62828] hover:bg-red-50 rounded-xl cursor-pointer"
              >
                Sign Out
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add / Link Another Loved One Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <Card className="w-full max-w-lg p-5 sm:p-6 bg-white border-2 border-[#2D7A62] shadow-2xl space-y-4 animate-in fade-in zoom-in max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-[#2D7A62] font-bold text-base font-outfit">
                <span>Add / Link Loved One</span>
              </div>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="text-[#5A6B62] hover:text-[#1E2A24] text-base font-bold p-1 cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleAddPatientSubmit} className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-[#1E2A24] mb-1.5">
                  Is your loved one already registered on SMARAN?
                </label>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setIsExisting(false)}
                    className={`p-2.5 rounded-xl border-2 text-left transition-all ${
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
                    className={`p-2.5 rounded-xl border-2 text-left transition-all ${
                      isExisting
                        ? 'border-[#2D7A62] bg-[#EBF5F1] text-[#1E5A47] font-bold'
                        : 'border-[#E2ECE7] hover:border-[#A8D7C4] text-[#5A6B62]'
                    }`}
                  >
                    <div className="text-xs">Yes, Registered</div>
                    <div className="text-[10px] opacity-80 mt-0.5">Link using ID & PIN</div>
                  </button>
                </div>
              </div>

              {!isExisting ? (
                <div className="space-y-2.5 pt-2 border-t border-[#E2ECE7]">
                  <div className="grid grid-cols-2 gap-2.5">
                    <div>
                      <label className="block text-xs font-bold text-[#1E2A24] mb-1">Full Name</label>
                      <input
                        type="text"
                        required
                        value={newPatName}
                        onChange={(e) => setNewPatName(e.target.value)}
                        className="w-full px-3 py-1.5 rounded-xl border border-[#E2ECE7] focus:border-[#2D7A62] text-xs font-medium"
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
                        className="w-full px-3 py-1.5 rounded-xl border border-[#E2ECE7] focus:border-[#2D7A62] text-xs font-medium"
                        placeholder="72"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <div>
                      <label className="block text-xs font-bold text-[#1E2A24] mb-1">Stage</label>
                      <select
                        value={newPatStage}
                        onChange={(e) => setNewPatStage(e.target.value)}
                        className="w-full px-3 py-1.5 rounded-xl border border-[#E2ECE7] focus:border-[#2D7A62] text-xs font-medium"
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
                        className="w-full px-3 py-1.5 rounded-xl border border-[#E2ECE7] focus:border-[#2D7A62] text-xs font-medium bg-white"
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
                      className="w-full px-3 py-1.5 rounded-xl border border-[#E2ECE7] focus:border-[#2D7A62] text-xs font-mono font-bold tracking-widest"
                      placeholder="5678"
                    />
                  </div>
                </div>
              ) : (
                <div className="space-y-2.5 pt-2 border-t border-[#E2ECE7]">
                  <div>
                    <label className="block text-xs font-bold text-[#1E2A24] mb-1">Existing Patient ID</label>
                    <input
                      type="text"
                      required
                      value={existingPatId}
                      onChange={(e) => setExistingPatId(e.target.value.toUpperCase())}
                      className="w-full px-3 py-1.5 rounded-xl border border-[#E2ECE7] focus:border-[#2D7A62] text-xs font-mono font-bold"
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
                      className="w-full px-3 py-1.5 rounded-xl border border-[#E2ECE7] focus:border-[#2D7A62] text-xs tracking-widest font-mono"
                      placeholder="••••"
                    />
                  </div>
                </div>
              )}

              <div className="grid grid-cols-2 gap-2.5 pt-1.5">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setShowAddModal(false)}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  variant="primary"
                  size="sm"
                  disabled={modalLoading}
                >
                  {modalLoading ? 'Linking...' : 'Link Loved One'}
                </Button>
              </div>
            </form>
          </Card>
        </div>
      )}
    </div>
  );
}

// Backward-compatible alias for CaregiverHeader
export function CaregiverHeader() {
  return null;
}