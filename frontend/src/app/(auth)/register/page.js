'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { Button, Card } from '@/components/ui/Button';
import {
  ArrowLeftIcon,
  CheckCircleIcon,
  ShieldCheckIcon,
  HeartIcon,
  UserIcon,
  EyeIcon,
  EyeHiddenIcon,
} from '@/components/ui/Icons';
import toast from 'react-hot-toast';

export default function RegisterPage() {
  const router = useRouter();
  const { registerCaregiver, registerPatient } = useAuth();
  const [registerType, setRegisterType] = useState('self'); // 'self' or 'caregiver'
  const [loading, setLoading] = useState(false);
  const [showSelfPin, setShowSelfPin] = useState(false);
  const [showCgPassword, setShowCgPassword] = useState(false);
  const [showPatientPin, setShowPatientPin] = useState(false);
  const [showExistingPin, setShowExistingPin] = useState(false);

  // --- Senior Self-Registration State ---
  const [selfName, setSelfName] = useState('');
  const [selfAge, setSelfAge] = useState('');
  const [selfPin, setSelfPin] = useState('');
  const [selfLanguage, setSelfLanguage] = useState('en');
  const [selfDiopter, setSelfDiopter] = useState('+0.0');
  const [selfCaregiverName, setSelfCaregiverName] = useState('');
  const [selfCaregiverPhone, setSelfCaregiverPhone] = useState('');

  // --- Caregiver Registration State ---
  const [cgName, setCgName] = useState('');
  const [cgEmail, setCgEmail] = useState('');
  const [cgPassword, setCgPassword] = useState('');
  const [cgPhone, setCgPhone] = useState('');
  const [cgRelationship, setCgRelationship] = useState('Son / Daughter');

  // Caregiver -> Patient Linking / Creation
  const [addPatientNow, setAddPatientNow] = useState(true);
  const [patientMode, setPatientMode] = useState('new'); // 'new' or 'existing'
  const [patientName, setPatientName] = useState('');
  const [patientAge, setPatientAge] = useState('');
  const [patientPin, setPatientPin] = useState('');
  const [patientLanguage, setPatientLanguage] = useState('en');
  const [cognitiveStage, setCognitiveStage] = useState('Mild Cognitive Impairment (Early Stage)');
  const [patientDiopter, setPatientDiopter] = useState('+1.5');
  const [existingPatientId, setExistingPatientId] = useState('');
  const [existingPatientPin, setExistingPatientPin] = useState('');

  // Success Modal State
  const [createdInfo, setCreatedInfo] = useState(null);

  // --- Submit Handler: Senior Self-Registration ---
  const handleSelfSubmit = async (e) => {
    e.preventDefault();
    if (!selfName.trim()) {
      toast.error('Please enter your full name');
      return;
    }
    if (!selfPin || selfPin.length !== 4) {
      toast.error('Please enter a 4-digit safety PIN');
      return;
    }
    setLoading(true);
    try {
      const res = await registerPatient({
        name: selfName.trim(),
        age: parseInt(selfAge) || 70,
        pin: selfPin,
        primary_language: selfLanguage,
        cognitive_stage: 'Stage 2 (Mild Memory Loss)',
        diopter: selfDiopter,
        caregiver_name: selfCaregiverName.trim() || undefined,
        caregiver_phone: selfCaregiverPhone.trim() || undefined,
      });

      if (res && res.success && res.data && res.data.patient) {
        setCreatedInfo({
          type: 'self',
          patientId: res.data.patient.id,
          name: res.data.patient.name,
          pin: selfPin,
        });
        toast.success('Welcome to SMARAN! Sanctuary created successfully.');
      }
    } catch (err) {
      console.error(err);
      toast.error(err?.response?.data?.detail || err.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  // --- Submit Handler: Caregiver Registration (with Patient) ---
  const handleCaregiverSubmit = async (e) => {
    e.preventDefault();
    if (!cgName.trim()) {
      toast.error('Please enter your caregiver name');
      return;
    }
    if (!cgEmail.trim() || !cgPassword.trim()) {
      toast.error('Please enter caregiver email and password');
      return;
    }

    if (addPatientNow) {
      if (patientMode === 'new') {
        if (!patientName.trim()) {
          toast.error('Please enter the senior patient full name');
          return;
        }
        if (!patientPin || patientPin.length !== 4) {
          toast.error('Please assign a 4-digit PIN for the senior');
          return;
        }
      } else {
        if (!existingPatientId.trim() || !existingPatientPin.trim()) {
          toast.error('Please provide existing Patient ID and PIN');
          return;
        }
      }
    }

    setLoading(true);
    try {
      const payload = {
        name: cgName.trim(),
        email: cgEmail.trim(),
        password: cgPassword,
        phone: cgPhone.trim() || '+91 98765 43210',
        relationship: cgRelationship,
        add_patient_now: addPatientNow,
        is_patient_registered: patientMode === 'existing',
      };

      if (addPatientNow) {
        if (patientMode === 'new') {
          payload.patient_name = patientName.trim();
          payload.patient_age = parseInt(patientAge) || 72;
          payload.patient_pin = patientPin;
          payload.primary_language = patientLanguage;
          payload.cognitive_stage = cognitiveStage;
          payload.diopter = patientDiopter;
        } else {
          payload.existing_patient_id = existingPatientId.trim().toUpperCase();
          payload.existing_patient_pin = existingPatientPin.trim();
        }
      }

      const res = await registerCaregiver(payload);
      if (res.success) {
        setCreatedInfo({
          type: 'caregiver',
          email: cgEmail.trim(),
          patientId: res.data?.patient?.id || res.data?.linked_patients?.[0]?.id || null,
          patientName: res.data?.patient?.name || res.data?.linked_patients?.[0]?.name || patientName.trim() || null,
          patientPin: patientMode === 'new' ? patientPin : null,
        });
        toast.success('Caregiver account and loved one profile created successfully!');
      } else {
        toast.error(res.error || 'Registration failed');
      }
    } catch (err) {
      console.error(err);
      toast.error(err?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  const enterSanctuary = () => {
    if (createdInfo?.type === 'self') {
      router.push('/patient');
    } else {
      router.push('/caregiver');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#FAF9F7] px-4 py-10 sm:py-16">
      <div className="w-full max-w-lg space-y-4">
        {/* Top Navigation */}
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white border border-[#E2ECE7] text-xs font-bold text-[#5A6B62] hover:text-[#2D7A62] hover:border-[#A8D7C4] transition-all shadow-2xs cursor-pointer"
          >
            <ArrowLeftIcon className="w-3.5 h-3.5" />
            <span>Back</span>
          </Link>
          <Link href="/login" className="text-xs font-bold text-[#2D7A62] hover:underline">
            Already registered? Sign In
          </Link>
        </div> 

        <Card className="w-full p-6 sm:p-9 border-2 border-[#E2ECE7] shadow-xl space-y-5">
          {/* Header */}
          <div className="text-center space-y-2">
            <Link href="/" className="inline-flex items-center gap-3 justify-center mb-1">
              <div className="w-12 h-12 rounded-2xl bg-white p-1 border-2 border-[#2D7A62] shadow-2xs flex items-center justify-center">
                <Image src="/logo.png" alt="SMARAN" width={44} height={44} className="object-contain" priority />
              </div>
            </Link>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1E2A24] font-outfit">
              Create SMARAN Account
            </h1>
            <p className="text-xs sm:text-sm text-[#5A6B62]">
              Cognitive memory sanctuary & clinical caregiver portal
            </p>
          </div>

          {/* Role Toggle Selector */}
          <div className="grid grid-cols-2 gap-2 p-1.5 bg-[#EBF5F1] rounded-2xl border border-[#A8D7C4]">
            <button
              type="button"
              onClick={() => setRegisterType('self')}
              className={`py-2 text-xs sm:text-sm font-bold rounded-xl transition-all cursor-pointer ${
                registerType === 'self'
                  ? 'bg-[#2D7A62] text-white shadow-xs'
                  : 'text-[#1E5A47] hover:bg-white/60'
              }`}
            >
              Senior Patient (Self)
            </button>
            <button
              type="button"
              onClick={() => setRegisterType('caregiver')}
              className={`py-2 text-xs sm:text-sm font-bold rounded-xl transition-all cursor-pointer ${
                registerType === 'caregiver'
                  ? 'bg-[#2D7A62] text-white shadow-xs'
                  : 'text-[#1E5A47] hover:bg-white/60'
              }`}
            >
              Family Caregiver
            </button>
          </div>

          {/* ===================== TAB 1: SENIOR SELF-REGISTRATION ===================== */}
          {registerType === 'self' ? (
            <form onSubmit={handleSelfSubmit} className="space-y-4">
              <div className="p-3 rounded-xl bg-[#EBF5F1] border border-[#A8D7C4] text-xs text-[#1E5A47] font-medium flex items-start gap-2">
                <ShieldCheckIcon className="w-4 h-4 text-[#2D7A62] shrink-0 mt-0.5" />
                <span>
                  <strong>Senior Self-Setup:</strong> We will auto-generate your unique Patient ID and PIN pass for quick and safe sign-in.
                </span>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1E2A24] mb-1.5">
                  Senior Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={selfName}
                  onChange={(e) => setSelfName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border-2 border-[#E2ECE7] focus:border-[#2D7A62] focus:outline-none text-xs sm:text-sm font-medium"
                  placeholder="e.g. Senior Name"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#1E2A24] mb-1.5">
                    Age
                  </label>
                  <input
                    type="number"
                    value={selfAge}
                    onChange={(e) => setSelfAge(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border-2 border-[#E2ECE7] focus:border-[#2D7A62] focus:outline-none text-xs sm:text-sm font-medium"
                    placeholder="e.g. 72"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#1E2A24] mb-1.5">
                    4-Digit Safety PIN *
                  </label>
                  <div className="relative">
                    <input
                      type={showSelfPin ? "text" : "password"}
                      maxLength={4}
                      required
                      value={selfPin}
                      onChange={(e) => setSelfPin(e.target.value.replace(/\D/g, ''))}
                      className="w-full px-3.5 py-2.5 pr-10 rounded-xl border-2 border-[#E2ECE7] focus:border-[#2D7A62] focus:outline-none tracking-widest font-mono text-base font-bold text-center"
                      placeholder="4 Digits"
                    />
                    <button
                      type="button"
                      onClick={() => setShowSelfPin(!showSelfPin)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#5A6B62] hover:text-[#1E2A24] cursor-pointer p-1"
                      aria-label={showSelfPin ? "Hide PIN" : "Show PIN"}
                    >
                      {showSelfPin ? <EyeHiddenIcon className="w-4 h-4" /> : <EyeIcon className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#1E2A24] mb-1.5">
                    Preferred Language
                  </label>
                  <select
                    value={selfLanguage}
                    onChange={(e) => setSelfLanguage(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border-2 border-[#E2ECE7] focus:border-[#2D7A62] focus:outline-none text-xs sm:text-sm font-medium bg-white"
                  >
                    <option value="en">English</option>
                    <option value="hi">हिंदी (Hindi)</option>
                    <option value="kn">ಕನ್ನಡ (Kannada)</option>
                    <option value="te">తెలుగు (Telugu)</option>
                    <option value="ta">தமிழ் (Tamil)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#1E2A24] mb-1.5">
                    Vision Text Scale
                  </label>
                  <select
                    value={selfDiopter}
                    onChange={(e) => setSelfDiopter(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border-2 border-[#E2ECE7] focus:border-[#2D7A62] focus:outline-none text-xs sm:text-sm font-medium bg-white"
                  >
                    <option value="+0.0">Standard (+0.0D)</option>
                    <option value="+1.0">Medium Large (+1.0D)</option>
                    <option value="+1.5">Large Comfort (+1.5D)</option>
                    <option value="+2.0">Extra Large (+2.0D)</option>
                    <option value="+2.5">Max Large (+2.5D)</option>
                  </select>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-white border border-[#E2ECE7] space-y-2">
                <span className="block text-xs font-bold text-[#5A6B62]">
                  Optional: Family Emergency Contact
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <input
                    type="text"
                    value={selfCaregiverName}
                    onChange={(e) => setSelfCaregiverName(e.target.value)}
                    placeholder="Caregiver Name"
                    className="w-full px-3 py-2 rounded-lg border border-[#E2ECE7] text-xs font-medium focus:border-[#2D7A62] focus:outline-none"
                  />
                  <input
                    type="tel"
                    value={selfCaregiverPhone}
                    onChange={(e) => setSelfCaregiverPhone(e.target.value)}
                    placeholder="Caregiver Phone"
                    className="w-full px-3 py-2 rounded-lg border border-[#E2ECE7] text-xs font-medium focus:border-[#2D7A62] focus:outline-none"
                  />
                </div>
              </div>

              <Button type="submit" size="md" fullWidth variant="primary" disabled={loading}>
                {loading ? 'Creating Sanctuary Profile...' : 'Create Senior Sanctuary Account'}
              </Button>
            </form>
          ) : (
            /* ===================== TAB 2: CAREGIVER REGISTRATION ===================== */
            <form onSubmit={handleCaregiverSubmit} className="space-y-4">
              <div className="p-3 rounded-xl bg-[#EBF5F1] border border-[#A8D7C4] text-xs text-[#1E5A47] font-medium flex items-start gap-2">
                <HeartIcon className="w-4 h-4 text-[#2D7A62] shrink-0 mt-0.5" />
                <span>
                  <strong>Caregiver Account:</strong> Access clinical oversight, medication schedules, and cognitive wellness analytics.
                </span>
              </div>

              {/* Caregiver Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#1E2A24] mb-1.5">
                    Caregiver Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={cgName}
                    onChange={(e) => setCgName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border-2 border-[#E2ECE7] focus:border-[#2D7A62] focus:outline-none text-xs sm:text-sm font-medium"
                    placeholder="e.g. Caregiver Name"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#1E2A24] mb-1.5">
                    Relationship
                  </label>
                  <select
                    value={cgRelationship}
                    onChange={(e) => setCgRelationship(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border-2 border-[#E2ECE7] focus:border-[#2D7A62] focus:outline-none text-xs sm:text-sm font-medium bg-white"
                  >
                    <option value="Son / Daughter">Son / Daughter</option>
                    <option value="Spouse">Spouse</option>
                    <option value="Grandchild">Grandchild</option>
                    <option value="Sibling">Sibling</option>
                    <option value="Professional Nurse / Caregiver">Professional Nurse / Caregiver</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#1E2A24] mb-1.5">
                    Caregiver Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={cgEmail}
                    onChange={(e) => setCgEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border-2 border-[#E2ECE7] focus:border-[#2D7A62] focus:outline-none text-xs sm:text-sm font-medium"
                    placeholder="caregiver@example.com"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#1E2A24] mb-1.5">
                    Account Password *
                  </label>
                  <div className="relative">
                    <input
                      type={showCgPassword ? "text" : "password"}
                      required
                      value={cgPassword}
                      onChange={(e) => setCgPassword(e.target.value)}
                      className="w-full px-3.5 py-2.5 pr-10 rounded-xl border-2 border-[#E2ECE7] focus:border-[#2D7A62] focus:outline-none text-xs sm:text-sm font-medium"
                      placeholder="Min 6 characters"
                    />
                    <button
                      type="button"
                      onClick={() => setShowCgPassword(!showCgPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#5A6B62] hover:text-[#1E2A24] cursor-pointer p-1"
                      aria-label={showCgPassword ? "Hide password" : "Show password"}
                    >
                      {showCgPassword ? <EyeHiddenIcon className="w-4 h-4" /> : <EyeIcon className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1E2A24] mb-1.5">
                  Phone Number
                </label>
                <input
                  type="tel"
                  value={cgPhone}
                  onChange={(e) => setCgPhone(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border-2 border-[#E2ECE7] focus:border-[#2D7A62] focus:outline-none text-xs sm:text-sm font-medium"
                  placeholder="e.g. +91 98765 43210"
                />
              </div>

              {/* --- DEDICATED PATIENT ONBOARDING SECTION --- */}
              <div className="pt-2">
                <div className="p-4 rounded-2xl bg-white border-2 border-[#A8D7C4] space-y-3.5 shadow-2xs">
                  <div className="flex items-center justify-between">
                    <label className="flex items-center gap-2.5 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={addPatientNow}
                        onChange={(e) => setAddPatientNow(e.target.checked)}
                        className="w-4 h-4 rounded text-[#2D7A62] focus:ring-[#2D7A62] accent-[#2D7A62]"
                      />
                      <span className="text-xs sm:text-sm font-extrabold text-[#1E2A24]">
                        Add / Link Senior Loved One Profile Now
                      </span>
                    </label>
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-[#EBF5F1] text-[#1E5A47]">
                      Recommended
                    </span>
                  </div>

                  {addPatientNow && (
                    <div className="space-y-3.5 pt-1 border-t border-[#E2ECE7]">
                      {/* Patient Mode: Create New vs Link Existing */}
                      <div className="grid grid-cols-2 gap-2 p-1 bg-[#F4F8F6] rounded-xl border border-[#D5E6DE]">
                        <button
                          type="button"
                          onClick={() => setPatientMode('new')}
                          className={`py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                            patientMode === 'new'
                              ? 'bg-white text-[#2D7A62] shadow-2xs border border-[#A8D7C4]'
                              : 'text-[#5A6B62] hover:text-[#1E2A24]'
                          }`}
                        >
                          Create New Senior Profile
                        </button>
                        <button
                          type="button"
                          onClick={() => setPatientMode('existing')}
                          className={`py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                            patientMode === 'existing'
                              ? 'bg-white text-[#2D7A62] shadow-2xs border border-[#A8D7C4]'
                              : 'text-[#5A6B62] hover:text-[#1E2A24]'
                          }`}
                        >
                          Link Existing Patient ID
                        </button>
                      </div>

                      {patientMode === 'new' ? (
                        /* Create New Patient Subform */
                        <div className="space-y-3">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            <div>
                              <label className="block text-[11px] font-bold text-[#1E2A24] mb-1">
                                Senior Full Name *
                              </label>
                              <input
                                type="text"
                                required={addPatientNow && patientMode === 'new'}
                                value={patientName}
                                onChange={(e) => setPatientName(e.target.value)}
                                placeholder="e.g. Senior Name"
                                className="w-full px-3 py-2 rounded-xl border border-[#E2ECE7] text-xs font-medium focus:border-[#2D7A62] focus:outline-none"
                              />
                            </div>
                            <div className="grid grid-cols-2 gap-2">
                              <div>
                                <label className="block text-[11px] font-bold text-[#1E2A24] mb-1">
                                  Age
                                </label>
                                <input
                                  type="number"
                                  value={patientAge}
                                  onChange={(e) => setPatientAge(e.target.value)}
                                  placeholder="72"
                                  className="w-full px-3 py-2 rounded-xl border border-[#E2ECE7] text-xs font-medium focus:border-[#2D7A62] focus:outline-none"
                                />
                              </div>
                              <div>
                                <label className="block text-[11px] font-bold text-[#1E2A24] mb-1">
                                  4-Digit PIN *
                                </label>
                                <div className="relative">
                                  <input
                                    type={showPatientPin ? "text" : "password"}
                                    maxLength={4}
                                    required={addPatientNow && patientMode === 'new'}
                                    value={patientPin}
                                    onChange={(e) => setPatientPin(e.target.value.replace(/\D/g, ''))}
                                    placeholder="1234"
                                    className="w-full px-3 py-2 pr-8 rounded-xl border border-[#E2ECE7] text-xs font-mono font-bold tracking-widest text-center focus:border-[#2D7A62] focus:outline-none"
                                  />
                                  <button
                                    type="button"
                                    onClick={() => setShowPatientPin(!showPatientPin)}
                                    className="absolute right-2 top-1/2 -translate-y-1/2 text-[#5A6B62] hover:text-[#1E2A24] cursor-pointer p-1"
                                    aria-label={showPatientPin ? "Hide PIN" : "Show PIN"}
                                  >
                                    {showPatientPin ? <EyeHiddenIcon className="w-3.5 h-3.5" /> : <EyeIcon className="w-3.5 h-3.5" />}
                                  </button>
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            <div>
                              <label className="block text-[11px] font-bold text-[#1E2A24] mb-1">
                                Native Language
                              </label>
                              <select
                                value={patientLanguage}
                                onChange={(e) => setPatientLanguage(e.target.value)}
                                className="w-full px-3 py-2 rounded-xl border border-[#E2ECE7] text-xs font-medium focus:border-[#2D7A62] focus:outline-none bg-white"
                              >
                                <option value="en">English</option>
                                <option value="hi">हिंदी (Hindi)</option>
                                <option value="kn">ಕನ್ನಡ (Kannada)</option>
                                <option value="te">తెలుగు (Telugu)</option>
                                <option value="ta">தமிழ் (Tamil)</option>
                              </select>
                            </div>
                            <div>
                              <label className="block text-[11px] font-bold text-[#1E2A24] mb-1">
                                Cognitive Stage
                              </label>
                              <select
                                value={cognitiveStage}
                                onChange={(e) => setCognitiveStage(e.target.value)}
                                className="w-full px-3 py-2 rounded-xl border border-[#E2ECE7] text-xs font-medium focus:border-[#2D7A62] focus:outline-none bg-white"
                              >
                                <option value="Mild Cognitive Impairment (Early Stage)">Stage 1-2: Early Stage MCI</option>
                                <option value="Moderate Dementia">Stage 3-4: Moderate Dementia</option>
                                <option value="Advanced Care">Stage 5+: Advanced Care</option>
                              </select>
                            </div>
                          </div>
                        </div>
                      ) : (
                        /* Link Existing Patient Subform */
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          <div>
                            <label className="block text-[11px] font-bold text-[#1E2A24] mb-1">
                              Existing Patient ID *
                            </label>
                            <input
                              type="text"
                              required={addPatientNow && patientMode === 'existing'}
                              value={existingPatientId}
                              onChange={(e) => setExistingPatientId(e.target.value)}
                              placeholder="e.g. PAT-101"
                              className="w-full px-3 py-2 rounded-xl border border-[#E2ECE7] text-xs font-mono font-bold uppercase focus:border-[#2D7A62] focus:outline-none"
                            />
                          </div>
                          <div>
                            <label className="block text-[11px] font-bold text-[#1E2A24] mb-1">
                              Senior 4-Digit PIN *
                            </label>
                            <div className="relative">
                              <input
                                type={showExistingPin ? "text" : "password"}
                                maxLength={4}
                                required={addPatientNow && patientMode === 'existing'}
                                value={existingPatientPin}
                                onChange={(e) => setExistingPatientPin(e.target.value.replace(/\D/g, ''))}
                                placeholder="4-Digit PIN"
                                className="w-full px-3 py-2 pr-8 rounded-xl border border-[#E2ECE7] text-xs font-mono font-bold tracking-widest text-center focus:border-[#2D7A62] focus:outline-none"
                              />
                              <button
                                type="button"
                                onClick={() => setShowExistingPin(!showExistingPin)}
                                className="absolute right-2 top-1/2 -translate-y-1/2 text-[#5A6B62] hover:text-[#1E2A24] cursor-pointer p-1"
                                aria-label={showExistingPin ? "Hide PIN" : "Show PIN"}
                              >
                                {showExistingPin ? <EyeHiddenIcon className="w-3.5 h-3.5" /> : <EyeIcon className="w-3.5 h-3.5" />}
                              </button>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>

              <Button type="submit" size="md" fullWidth variant="primary" disabled={loading}>
                {loading ? 'Creating Caregiver & Patient Account...' : 'Create Caregiver & Loved One Account'}
              </Button>
            </form>
          )}

          <div className="pt-3 border-t border-[#E2ECE7] text-center text-xs text-[#5A6B62] space-y-1.5">
            <div>
              Already have an account?{' '}
              <Link href="/login" className="font-bold text-[#2D7A62] hover:underline">
                Sign in with Patient ID or Email
              </Link>
            </div>
          </div>
        </Card>
      </div>

      {/* Success Modal */}
      {createdInfo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="max-w-md w-full bg-white rounded-3xl p-6 sm:p-8 border-2 border-[#E2ECE7] shadow-2xl text-center animate-in fade-in zoom-in-95 duration-200 space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-[#EBF5F1] border-2 border-[#2D7A62] text-[#2D7A62] flex items-center justify-center mx-auto shadow-2xs">
              <CheckCircleIcon className="w-7 h-7" />
            </div>

            <div className="space-y-1">
              <h3 className="text-xl sm:text-2xl font-extrabold text-[#1E2A24] font-outfit">
                {createdInfo.type === 'self' ? 'Welcome to SMARAN!' : 'Caregiver & Loved One Ready!'}
              </h3>
              <p className="text-xs text-[#5A6B62]">
                {createdInfo.type === 'self'
                  ? 'Your personal memory sanctuary is ready.'
                  : 'Your caregiver portal and loved one profile are activated.'}
              </p>
            </div>

            {createdInfo.type === 'self' ? (
              <div className="p-4 rounded-2xl bg-[#EBF5F1] border border-[#A8D7C4] text-left space-y-2">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#1E5A47]">
                  Your Sanctuary Sign-In Pass
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#5A6B62]">Patient ID:</span>
                  <span className="font-mono font-extrabold text-base text-[#2D7A62]">
                    {createdInfo.patientId}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#5A6B62]">4-Digit PIN:</span>
                  <span className="font-mono font-extrabold text-base text-[#1E2A24]">
                    {createdInfo.pin}
                  </span>
                </div>
                <p className="text-[11px] text-[#5A6B62] pt-1">
                  Keep this ID & PIN safe to sign in anytime.
                </p>
              </div>
            ) : (
              <div className="p-4 rounded-2xl bg-[#EBF5F1] border border-[#A8D7C4] text-left space-y-2.5">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#1E5A47]">
                  Caregiver & Patient Credentials
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#5A6B62]">Caregiver Email:</span>
                  <span className="font-bold text-xs text-[#1E2A24]">{createdInfo.email}</span>
                </div>
                {createdInfo.patientId && (
                  <div className="flex items-center justify-between pt-1 border-t border-[#D5E6DE]">
                    <span className="text-xs font-semibold text-[#5A6B62]">
                      {createdInfo.patientName ? `${createdInfo.patientName} (ID)` : 'Linked Patient ID'}:
                    </span>
                    <span className="font-mono font-extrabold text-xs text-[#2D7A62]">
                      {createdInfo.patientId}
                    </span>
                  </div>
                )}
                {createdInfo.patientPin && (
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#5A6B62]">Senior 4-Digit PIN:</span>
                    <span className="font-mono font-bold text-xs text-[#1E2A24]">
                      {createdInfo.patientPin}
                    </span>
                  </div>
                )}
              </div>
            )}

            <Button
              onClick={enterSanctuary}
              size="md"
              fullWidth
              variant="primary"
            >
              {createdInfo.type === 'self' ? 'Enter Sanctuary Now' : 'Go to Caregiver Dashboard'}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
