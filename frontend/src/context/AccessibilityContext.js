'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { soundFX } from '@/lib/sound';

const AccessibilityContext = createContext();

export function AccessibilityProvider({ children }) {
  const pathname = usePathname();
  const [diopterLevel, setDiopterLevel] = useState('+0.0');
  const [fontSizeScale, setFontSizeScale] = useState('normal');
  const [highContrast, setHighContrast] = useState(false);
  const [voiceAssist, setVoiceAssist] = useState(true);
  const [language, setLanguage] = useState('en');
  const [currentPatientId, setCurrentPatientId] = useState('PAT-101');

  // Load patient-specific vision settings dynamically on route change or storage updates
  useEffect(() => {
    try {
      const activePat = localStorage.getItem('smaran_active_patient');
      const userSession = localStorage.getItem('smaran_user_session');
      let patId = 'PAT-101';

      if (userSession) {
        const u = JSON.parse(userSession);
        if (u.role === 'patient' && u.id) {
          patId = u.id;
        } else if (activePat) {
          const parsed = JSON.parse(activePat);
          patId = parsed.id || 'PAT-101';
        }
      } else if (activePat) {
        const parsed = JSON.parse(activePat);
        patId = parsed.id || 'PAT-101';
      }

      setCurrentPatientId(patId);

      // Load patient-specific diopter level and high contrast preference
      const savedPatientDiopter = localStorage.getItem(`smaran_diopter_${patId}`) || '+0.0';
      const savedContrast = localStorage.getItem(`smaran_high_contrast_${patId}`);
      
      setDiopterLevel(savedPatientDiopter);
      setHighContrast(savedContrast === 'true');
    } catch {
      // Ignore parse error in SSR/hydration
    }
  }, [pathname]);

  // Apply font scaling and contrast ONLY to the Patient Sanctuary (/patient/*)
  // Caregiver portal and public pages ALWAYS stay strictly at standard 100% crisp typography
  useEffect(() => {
    if (typeof document === 'undefined') return;
    const root = document.documentElement;
    const isPatientRoute = pathname && pathname.startsWith('/patient');

    if (isPatientRoute) {
      // High Contrast Mode for Senior Patient
      if (highContrast) {
        root.classList.add('high-contrast');
        document.body.classList.add('high-contrast');
      } else {
        root.classList.remove('high-contrast');
        document.body.classList.remove('high-contrast');
      }

      // Diopter scaling strictly for Senior Sanctuary
      root.classList.remove('font-scale-0', 'font-scale-1', 'font-scale-2', 'font-scale-3');
      if (diopterLevel === '+3.0') {
        root.style.fontSize = '125%';
        root.classList.add('font-scale-3');
      } else if (diopterLevel === '+2.0') {
        root.style.fontSize = '115%';
        root.classList.add('font-scale-2');
      } else if (diopterLevel === '+1.0') {
        root.style.fontSize = '108%';
        root.classList.add('font-scale-1');
      } else {
        root.style.fontSize = '100%';
        root.classList.add('font-scale-0');
      }
    } else {
      // ALWAYS reset Caregiver portal, Admin, & Public pages to standard 100% crisp typography
      root.style.fontSize = '100%';
      root.classList.remove('high-contrast', 'font-scale-0', 'font-scale-1', 'font-scale-2', 'font-scale-3');
      document.body.classList.remove('high-contrast');
    }
  }, [pathname, highContrast, diopterLevel]);

  const speak = (text) => {
    if (!voiceAssist || typeof window === 'undefined' || !window.speechSynthesis) return;
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.85; // Slow, deliberate, clear for elderly
      utterance.pitch = 1.0;
      utterance.lang = language === 'hi' ? 'hi-IN' : language === 'kn' ? 'kn-IN' : 'en-IN';
      window.speechSynthesis.speak(utterance);
    } catch (e) {
      console.warn('Speech synthesis error', e);
    }
  };

  const stopSpeaking = () => {
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
  };

  // Toggle High Contrast specifically for this active patient ID
  const toggleHighContrast = () => {
    soundFX.playTap();
    const nextVal = !highContrast;
    setHighContrast(nextVal);
    try {
      localStorage.setItem(`smaran_high_contrast_${currentPatientId}`, String(nextVal));
    } catch {
      // Ignore
    }
  };

  // Set Diopter specifically for this active patient ID
  const setDiopter = (val) => {
    soundFX.playTap();
    setDiopterLevel(val);
    try {
      localStorage.setItem(`smaran_diopter_${currentPatientId}`, val);
    } catch {
      // Ignore
    }
  };

  return (
    <AccessibilityContext.Provider
      value={{
        diopterLevel,
        setDiopter,
        fontSizeScale,
        setFontSizeScale,
        highContrast,
        toggleHighContrast,
        voiceAssist,
        setVoiceAssist,
        language,
        setLanguage,
        speak,
        stopSpeaking,
        currentPatientId,
        setCurrentPatientId,
      }}
    >
      {children}
    </AccessibilityContext.Provider>
  );
}

export function useAccessibility() {
  const context = useContext(AccessibilityContext);
  if (!context) {
    throw new Error('useAccessibility must be used within AccessibilityProvider');
  }
  return context;
}