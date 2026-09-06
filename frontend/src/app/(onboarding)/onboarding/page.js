'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAccessibility } from '@/context/AccessibilityContext';
import { useAuth } from '@/context/AuthContext';
import { Navbar, Footer } from '@/components/layout/Navbar';
import { Button, Card, Badge, ProgressBar } from '@/components/ui/Button';
import { DiopterSelector } from '@/components/ui/DiopterSelector';
import { VoicePromptButton } from '@/components/ui/VoicePromptButton';
import {
  CheckIcon,
  SparklesIcon,
  VolumeHighIcon,
  EyeIcon,
  ArrowRightIcon,
  ArrowLeftIcon,
  SunIcon,
  MoonIcon,
} from '@/components/ui/Icons';
import toast from 'react-hot-toast';

export default function OnboardingPage() {
  const router = useRouter();
  const {
    diopterLevel,
    setDiopter,
    voiceAssist,
    setVoiceAssist,
    language,
    setLanguage,
    speak,
    highContrast,
    toggleHighContrast,
  } = useAccessibility();

  const { user, setUser } = useAuth();

  const [step, setStep] = useState(1);
  const totalSteps = 4;

  const [formData, setFormData] = useState({
    patientName: user?.name || '',
    age: user?.age || '',
    caregiverName: user?.caregiverName || '',
    caregiverPhone: user?.caregiverPhone || '',
    preferredTime: 'Morning (09:00 AM)',
  });

  const languages = [
    { code: 'en', name: 'English', native: 'English', sample: 'Welcome to SMARAN. This is your peaceful daily memory sanctuary.' },
    { code: 'hi', name: 'Hindi', native: 'हिंदी', sample: 'स्मरण में आपका हार्दिक स्वागत है। यह आपका शांत और सुखद स्मृति धाम है।' },
    { code: 'kn', name: 'Kannada', native: 'ಕನ್ನಡ', sample: 'ಸ್ಮರಣ್‌ಗೆ ಸುಸ್ವಾಗತ. ಇದು ನಿಮ್ಮ ನೆಮ್ಮದಿಯ ದಿನನಿತ್ಯದ ನೆನಪಿನ ಆಶ್ರಯ.' },
    { code: 'te', name: 'Telugu', native: 'తెలుగు', sample: 'స్మరణ్‌కు స్వాగతం. ఇది మీ ప్రశాంతమైన రోజువారీ జ్ఞాపకాల ఆలయం.' },
    { code: 'ta', name: 'Tamil', native: 'தமிழ்', sample: 'ஸ்மரன் உங்களை அன்புடன் வரவேற்கிறது. இது உங்கள் மன அமைதிக்கான நினைவு இல்லம்.' },
  ];

  const previewFontSizes = {
    '+0.0': 'text-base',
    '+1.0': 'text-xl',
    '+2.0': 'text-2xl font-bold',
    '+3.0': 'text-3xl font-extrabold',
  };

  const previewScaleLabels = {
    '+0.0': '100% Standard Scale',
    '+1.0': '110% Reading Magnification',
    '+2.0': '120% High Comfort Scale',
    '+3.0': '130% Vision Boost Scale',
  };

  const handleLanguageSelect = (lang) => {
    setLanguage(lang.code);
    speak(lang.sample);
    toast.success(`Language set to ${lang.name} (${lang.native})`);
  };

  const handleNext = () => {
    if (step < totalSteps) {
      setStep(prev => prev + 1);
    } else {
      const updatedUser = {
        ...(user || {}),
        name: formData.patientName || 'Loved One',
        age: parseInt(formData.age) || 70,
        caregiverName: formData.caregiverName,
        caregiverPhone: formData.caregiverPhone,
        role: 'patient',
      };
      setUser(updatedUser);
      try {
        localStorage.setItem('smaran_user_session', JSON.stringify(updatedUser));
      } catch {
        // Ignore
      }
      toast.success('Sanctuary customized successfully! Entering your home.');
      router.push('/patient');
    }
  };

  const handleBack = () => {
    if (step > 1) setStep(prev => prev - 1);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F7]">
      <Navbar />

      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12 w-full">
        {/* Progress Header */}
        <div className="mb-6 sm:mb-8">
          <div className="flex items-center justify-between text-xs sm:text-sm font-bold text-[#5A6B62] mb-2.5">
            <span>Step {step} of {totalSteps}</span>
            <span className="text-[#2D7A62]">
              {step === 1 && 'Language & Cultural Cadence'}
              {step === 2 && 'Vision & Diopter Calibration'}
              {step === 3 && 'Audio & Spoken Guidance'}
              {step === 4 && 'Patient & Family Profile'}
            </span>
          </div>
          <ProgressBar progress={(step / totalSteps) * 100} color="teal" height="h-2.5" />
        </div>

        {/* Step 1: Language */}
        {step === 1 && (
          <Card className="p-6 sm:p-10 space-y-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <Badge variant="teal" size="sm" className="mb-2">Step 1</Badge>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1E2A24] font-outfit">
                  Select Your Mother Tongue
                </h2>
                <p className="text-sm text-[#5A6B62] mt-1">
                  Choose the primary language for voice prompts, memory storytelling, and soothing reminders.
                </p>
              </div>
              <VoicePromptButton
                text="Please select the language you feel most comfortable speaking and listening to."
                size="md"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
              {languages.map((lang) => {
                const isSelected = language === lang.code;
                return (
                  <button
                    key={lang.code}
                    type="button"
                    onClick={() => handleLanguageSelect(lang)}
                    className={`p-4 rounded-2xl border-2 text-left transition-all flex items-center justify-between cursor-pointer ${
                      isSelected
                        ? 'border-[#2D7A62] bg-[#EBF5F1] shadow-xs scale-101'
                        : 'border-[#E2ECE7] bg-white hover:border-[#A8D7C4]'
                    }`}
                  >
                    <div>
                      <span className="text-base font-extrabold text-[#1E2A24] block font-outfit">
                        {lang.name}
                      </span>
                      <span className="text-xs font-bold text-[#2D7A62]">{lang.native}</span>
                    </div>
                    {isSelected ? (
                      <div className="w-6 h-6 rounded-full bg-[#2D7A62] text-white flex items-center justify-center">
                        <CheckIcon className="w-4 h-4" />
                      </div>
                    ) : (
                      <div className="w-6 h-6 rounded-full border border-[#E2ECE7]" />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="p-4 bg-[#FFF6EF] rounded-2xl border border-[#F9C5A0] flex items-center justify-between">
              <div className="text-xs text-[#A75A24] font-semibold">
                Tap any language card to hear an immediate audio sample.
              </div>
              <Button
                size="sm"
                variant="peach"
                onClick={() => speak(languages.find(l => l.code === language)?.sample || 'Welcome to SMARAN')}
              >
                Replay Sample
              </Button>
            </div>
          </Card>
        )}

        {/* Step 2: Vision & Diopter Calibration */}
        {step === 2 && (
          <Card className="p-6 sm:p-10 space-y-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <Badge variant="teal" size="sm" className="mb-2">Step 2</Badge>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1E2A24] font-outfit">
                  Vision & Reading Size Calibration
                </h2>
                <p className="text-sm text-[#5A6B62] mt-1">
                  Adjust the live font size until the test prayer and reminder text below is effortlessly legible.
                </p>
              </div>
              <VoicePromptButton
                text="Adjust the reading size until the text on screen is comfortable for your eyes."
                size="md"
              />
            </div>

            <div className="space-y-4">
              <label className="block text-sm font-bold text-[#1E2A24]">
                Select Reading Diopter / Font Scale:
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {['+0.0', '+1.0', '+2.0', '+3.0'].map((val) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => {
                      setDiopter(val);
                      toast.success(`Vision scale: ${val}D`);
                    }}
                    className={`p-3.5 rounded-2xl border-2 text-center transition-all cursor-pointer ${
                      diopterLevel === val
                        ? 'border-[#2D7A62] bg-[#2D7A62] text-white font-extrabold shadow-xs'
                        : 'border-[#E2ECE7] bg-white text-[#1E2A24] hover:bg-[#FAF9F7]'
                    }`}
                  >
                    <div className="text-lg font-black font-outfit">{val} D</div>
                    <div className={`text-[10px] mt-0.5 ${diopterLevel === val ? 'text-[#D3ECE2]' : 'text-[#5A6B62]'}`}>
                      {val === '+0.0' && 'Standard'}
                      {val === '+1.0' && 'Reading'}
                      {val === '+2.0' && 'Comfort'}
                      {val === '+3.0' && 'Large'}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Live Reading Test Box */}
            <div className="p-6 rounded-2xl bg-[#F4F9F6] border-2 border-[#A8D7C4] space-y-3">
              <div className="flex items-center justify-between border-b border-[#A8D7C4] pb-2">
                <span className="text-xs font-bold text-[#1E5A47] uppercase tracking-wider">
                  Live Reading Test ({previewScaleLabels[diopterLevel] || 'Custom'})
                </span>
                <span className="text-xs font-bold text-[#2D7A62] bg-white px-2 py-0.5 rounded-lg border border-[#A8D7C4]">
                  Active: {diopterLevel}D
                </span>
              </div>
              <p className={`text-[#1E2A24] transition-all leading-relaxed ${previewFontSizes[diopterLevel] || 'text-base'}`}>
                ॐ नमस्ते अस्तु भगवन विश्वेश्वराय नमः
                <br />
                "May your morning begin with peace, gentle light, and warm blessings from your family."
              </p>
              <div className="text-xs text-[#5A6B62]">
                Can you read this comfortably without straining? If not, select a higher diopter level (+2.0D or +3.0D).
              </div>
            </div>

            {/* High Contrast Mode Toggle */}
            <div className="flex items-center justify-between p-4 rounded-2xl bg-white border border-[#E2ECE7]">
              <div>
                <div className="text-sm font-bold text-[#1E2A24]">WCAG AAA High-Contrast Mode</div>
                <div className="text-xs text-[#5A6B62]">Enhances black-and-white edge clarity for cataract or low-vision seniors</div>
              </div>
              <button
                type="button"
                onClick={toggleHighContrast}
                className={`px-3.5 py-1.5 rounded-xl border font-bold text-xs flex items-center gap-1.5 transition-all cursor-pointer ${
                  highContrast
                    ? 'bg-[#1E2A24] text-white border-[#1E2A24]'
                    : 'bg-[#FAF9F7] text-[#1E2A24] border-[#E2ECE7]'
                }`}
              >
                {highContrast ? <SunIcon className="w-3.5 h-3.5 text-[#F9C5A0]" /> : <MoonIcon className="w-3.5 h-3.5 text-[#2D7A62]" />}
                <span>{highContrast ? 'ON' : 'OFF'}</span>
              </button>
            </div>
          </Card>
        )}

        {/* Step 3: Audio & Voice */}
        {step === 3 && (
          <Card className="p-6 sm:p-10 space-y-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <Badge variant="teal" size="sm" className="mb-2">Step 3</Badge>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1E2A24] font-outfit">
                  Audio & Voice Guidance
                </h2>
                <p className="text-sm text-[#5A6B62] mt-1">
                  Enable spoken explanations and auditory reassurance across games and reminders.
                </p>
              </div>
              <VoicePromptButton
                text="The voice assistant will read out instructions and memory stories in a slow, clear tone."
                size="md"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setVoiceAssist(true)}
                className={`p-5 rounded-2xl border-2 text-left transition-all cursor-pointer ${
                  voiceAssist
                    ? 'border-[#2D7A62] bg-[#EBF5F1] shadow-xs'
                    : 'border-[#E2ECE7] bg-white hover:bg-[#FAF9F7]'
                }`}
              >
                <div className="w-10 h-10 rounded-xl bg-[#2D7A62] text-white flex items-center justify-center mb-3">
                  <VolumeHighIcon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-[#1E2A24]">Voice Prompts Enabled (Recommended)</h3>
                <p className="text-xs text-[#5A6B62] mt-1">
                  Speaks all game clues, daily schedules, and memory stories with gentle encouragement.
                </p>
              </button>

              <button
                type="button"
                onClick={() => setVoiceAssist(false)}
                className={`p-5 rounded-2xl border-2 text-left transition-all cursor-pointer ${
                  !voiceAssist
                    ? 'border-[#2D7A62] bg-[#EBF5F1] shadow-xs'
                    : 'border-[#E2ECE7] bg-white hover:bg-[#FAF9F7]'
                }`}
              >
                <div className="w-10 h-10 rounded-xl bg-gray-200 text-gray-700 flex items-center justify-center mb-3">
                  <EyeIcon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-[#1E2A24]">Visual-Only Mode</h3>
                <p className="text-xs text-[#5A6B62] mt-1">
                  Disables automatic speech synthesis; relies strictly on high-contrast cards and large fonts.
                </p>
              </button>
            </div>

            <div className="p-4 rounded-2xl bg-[#FFF6EF] border border-[#F9C5A0] flex items-center justify-between">
              <div className="text-xs text-[#A75A24] font-semibold">
                Test audio prompt volume and clarity right now:
              </div>
              <Button
                size="sm"
                variant="peach"
                onClick={() => speak('Testing SMARAN audio engine. Sound is crisp, slow, and clear for seniors.')}
              >
                Test Voice
              </Button>
            </div>
          </Card>
        )}

        {/* Step 4: Patient Profile */}
        {step === 4 && (
          <Card className="p-6 sm:p-10 space-y-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <Badge variant="teal" size="sm" className="mb-2">Step 4</Badge>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1E2A24] font-outfit">
                  Sanctuary Profile Customization
                </h2>
                <p className="text-sm text-[#5A6B62] mt-1">
                  Personalize the greeting and emergency contact details for one-touch caregiver calling.
                </p>
              </div>
              <VoicePromptButton
                text="Please confirm your name and emergency caregiver phone number before entering."
                size="md"
              />
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#1E2A24] mb-1.5">Senior Loved One Name</label>
                  <input
                    type="text"
                    required
                    value={formData.patientName}
                    onChange={(e) => setFormData({ ...formData, patientName: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border-2 border-[#E2ECE7] focus:border-[#2D7A62] text-xs sm:text-sm font-semibold"
                    placeholder="e.g. Senior Name"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#1E2A24] mb-1.5">Age</label>
                  <input
                    type="number"
                    value={formData.age}
                    onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border-2 border-[#E2ECE7] focus:border-[#2D7A62] text-xs sm:text-sm font-semibold"
                    placeholder="e.g. 76"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#1E2A24] mb-1.5">Primary Family Caregiver Name</label>
                  <input
                    type="text"
                    value={formData.caregiverName}
                    onChange={(e) => setFormData({ ...formData, caregiverName: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border-2 border-[#E2ECE7] focus:border-[#2D7A62] text-xs sm:text-sm font-semibold"
                    placeholder="e.g. Caregiver Name"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#1E2A24] mb-1.5">Caregiver Phone (For Call Button)</label>
                  <input
                    type="tel"
                    value={formData.caregiverPhone}
                    onChange={(e) => setFormData({ ...formData, caregiverPhone: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border-2 border-[#E2ECE7] focus:border-[#2D7A62] text-xs sm:text-sm font-semibold"
                    placeholder="+91 98450 12345"
                  />
                </div>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-[#F4F9F6] border border-[#A8D7C4] text-xs text-[#1E5A47] space-y-1">
              <div className="font-bold">Sanctuary Summary:</div>
              <div>Language: {languages.find(l => l.code === language)?.name} ({languages.find(l => l.code === language)?.native})</div>
              <div>Vision Magnification: {diopterLevel} Diopter Scale ({highContrast ? 'High Contrast ON' : 'Standard Contrast'})</div>
              <div>Voice Assistant: {voiceAssist ? 'Active' : 'Disabled'}</div>
            </div>
          </Card>
        )}

        {/* Navigation Buttons */}
        <div className="flex items-center justify-between pt-6">
          <Button
            type="button"
            variant="outline"
            size="md"
            icon={ArrowLeftIcon}
            onClick={handleBack}
            disabled={step === 1}
          >
            Previous Step
          </Button>

          <Button
            type="button"
            variant="primary"
            size="md"
            icon={ArrowRightIcon}
            iconPosition="right"
            onClick={handleNext}
          >
            {step === totalSteps ? 'Complete & Enter Sanctuary' : 'Next Step'}
          </Button>
        </div>
      </main>

      <Footer />
    </div>
  );
}
