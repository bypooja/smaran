'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { usePathname } from 'next/navigation';
import { soundFX } from '@/lib/sound';
import { t as translateFn, supportedLanguages, translateForSpeech } from '@/lib/translations';

const AccessibilityContext = createContext();

export function AccessibilityProvider({ children }) {
  const pathname = usePathname();
  const [diopterLevel, setDiopterLevel] = useState('+0.0');
  const [fontSizeScale, setFontSizeScale] = useState('normal');
  const [highContrast, setHighContrast] = useState(false);
  const [voiceAssist, setVoiceAssist] = useState(true);
  const [language, setLanguageState] = useState('en');
  const [currentPatientId, setCurrentPatientId] = useState(null);

  // Load saved language and patient-specific vision settings dynamically
  useEffect(() => {
    try {
      // 1. Re-hydrate language preference
      const savedLang = localStorage.getItem('smaran_language');
      if (savedLang && ['en', 'hi', 'as', 'bn'].includes(savedLang)) {
        setLanguageState(savedLang);
      }

      const activePat = localStorage.getItem('smaran_active_patient');
      const userSession = localStorage.getItem('smaran_user_session');
      let patId = null;

      if (userSession) {
        const u = JSON.parse(userSession);
        if (u.role === 'patient' && u.id) {
          patId = u.id;
          if (!savedLang && u.primary_language && ['en', 'hi', 'as', 'bn'].includes(u.primary_language)) {
            setLanguageState(u.primary_language);
          }
        } else if (activePat) {
          const parsed = JSON.parse(activePat);
          patId = parsed.id || null;
        }
      } else if (activePat) {
        const parsed = JSON.parse(activePat);
        patId = parsed.id || null;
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

  // Set Language with persistence
  const setLanguage = useCallback((newLang) => {
    if (!['en', 'hi', 'as', 'bn'].includes(newLang)) return;
    setLanguageState(newLang);
    try {
      localStorage.setItem('smaran_language', newLang);
    } catch {
      // Ignore storage errors
    }
  }, []);

  // Translation helper bound to current language
  const t = useCallback(
    (key, params = {}, defaultText = '') => {
      return translateFn(key, language, params, defaultText);
    },
    [language]
  );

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

  // Pre-load speech synthesis voices so they are ready on demand
  useEffect(() => {
    if (typeof window === 'undefined' || !window.speechSynthesis) return;
    const loadVoices = () => {
      try {
        window.speechSynthesis.getVoices();
      } catch (e) {}
    };
    loadVoices();
    if (typeof window.speechSynthesis.onvoiceschanged !== 'undefined') {
      window.speechSynthesis.onvoiceschanged = loadVoices;
    }
  }, []);

  const speak = (text, optionsOrLang) => {
    if (!voiceAssist || typeof window === 'undefined' || !window.speechSynthesis) return;
    try {
      window.speechSynthesis.cancel();

      let targetLang = language;
      let onEndCallback = null;
      let onStartCallback = null;

      if (typeof optionsOrLang === 'string') {
        targetLang = optionsOrLang;
      } else if (optionsOrLang && typeof optionsOrLang === 'object') {
        if (optionsOrLang.langOverride) targetLang = optionsOrLang.langOverride;
        if (optionsOrLang.onEnd) onEndCallback = optionsOrLang.onEnd;
        if (optionsOrLang.onStart) onStartCallback = optionsOrLang.onStart;
      }

      // Automatically translate text into targetLang for authentic native speech
      const textToSpeak = translateForSpeech(text, targetLang);

      const utterance = new SpeechSynthesisUtterance(textToSpeak);
      utterance.rate = 0.82; // Gentle, slow, clear pacing for elderly
      utterance.pitch = 1.0;

      // Select matching browser voice for the chosen language
      const voices = window.speechSynthesis.getVoices() || [];
      let matchingVoice = null;
      let langCode = 'en-IN';

      if (targetLang === 'hi') {
        langCode = 'hi-IN';
        matchingVoice =
          voices.find((v) => v.lang && (v.lang.startsWith('hi') || v.lang.toLowerCase() === 'hi-in')) ||
          voices.find((v) => v.name && v.name.toLowerCase().includes('hindi'));
      } else if (targetLang === 'bn') {
        langCode = 'bn-IN';
        matchingVoice =
          voices.find((v) => v.lang && (v.lang.startsWith('bn') || v.lang.toLowerCase().startsWith('bn'))) ||
          voices.find((v) => v.name && (v.name.toLowerCase().includes('bengali') || v.name.toLowerCase().includes('bangla')));
      } else if (targetLang === 'as') {
        langCode = 'as-IN';
        // Try native Assamese voice; if not present, use Bengali voice (shares Eastern Indic phonology & script)
        matchingVoice =
          voices.find((v) => v.lang && v.lang.startsWith('as')) ||
          voices.find((v) => v.name && v.name.toLowerCase().includes('assamese')) ||
          voices.find((v) => v.lang && (v.lang.startsWith('bn') || v.lang.toLowerCase().startsWith('bn'))) ||
          voices.find((v) => v.name && (v.name.toLowerCase().includes('bengali') || v.name.toLowerCase().includes('bangla')));
        if (!matchingVoice) {
          matchingVoice = voices.find((v) => v.lang && v.lang.startsWith('hi'));
        }
      } else {
        langCode = 'en-IN';
        matchingVoice =
          voices.find((v) => v.lang === 'en-IN' || v.lang === 'en_IN') ||
          voices.find((v) => v.lang && v.lang.startsWith('en'));
      }

      if (matchingVoice) {
        utterance.voice = matchingVoice;
        utterance.lang = matchingVoice.lang || langCode;
      } else {
        utterance.lang = langCode;
      }

      if (onStartCallback) {
        utterance.onstart = onStartCallback;
      }
      if (onEndCallback) {
        utterance.onend = onEndCallback;
        utterance.onerror = onEndCallback;
      }

      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
      }

      // Small delay prevents Chrome cancellation race conditions
      setTimeout(() => {
        try {
          if (window.speechSynthesis.paused) {
            window.speechSynthesis.resume();
          }
          window.speechSynthesis.speak(utterance);
        } catch (err) {
          console.warn('Speech synthesis speak call failed', err);
        }
      }, 30);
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
        t,
        supportedLanguages,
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