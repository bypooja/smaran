'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { soundFX } from '@/lib/sound';
import { smaranApi } from '@/lib/api';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [token, setToken] = useState(null);
  const [user, setUser] = useState({
    id: 'PAT-101',
    name: 'Ramachandra Rao',
    age: 76,
    role: 'patient', // 'patient' or 'caregiver'
    email: 'pooja.rao@care.in',
    caregiverName: 'Pooja Rao',
    caregiverPhone: '+91 98450 12345',
    diopter: '+1.5',
    cognitiveStage: 'Mild Cognitive Impairment (Early Stage)',
    streakDays: 14,
    avatarUrl: '/logo.png',
  });

  const [linkedPatients, setLinkedPatients] = useState([
    {
      id: 'PAT-101',
      name: 'Ramachandra Rao',
      age: 76,
      primary_language: 'en',
      cognitive_stage: 'Mild Cognitive Impairment (Early Stage)',
      diopter: '+1.5',
      streak_days: 14,
      role_type: 'PRIMARY',
    },
    {
      id: 'PAT-102',
      name: 'Kamala Devi',
      age: 72,
      primary_language: 'hi',
      cognitive_stage: 'Mild Memory Decline',
      diopter: '+2.0',
      streak_days: 5,
      role_type: 'PRIMARY',
    },
  ]);

  const [activePatient, setActivePatient] = useState({
    id: 'PAT-101',
    name: 'Ramachandra Rao',
    age: 76,
    primary_language: 'en',
    cognitive_stage: 'Mild Cognitive Impairment (Early Stage)',
    diopter: '+1.5',
    streak_days: 14,
  });

  // Re-hydrate session from localStorage on mount
  useEffect(() => {
    try {
      const savedToken = localStorage.getItem('smaran_jwt_token');
      const savedUser = localStorage.getItem('smaran_user_session');
      const savedPatients = localStorage.getItem('smaran_linked_patients');
      const savedActivePat = localStorage.getItem('smaran_active_patient');

      if (savedToken) setToken(savedToken);
      if (savedUser) setUser(JSON.parse(savedUser));
      if (savedPatients) setLinkedPatients(JSON.parse(savedPatients));
      if (savedActivePat) setActivePatient(JSON.parse(savedActivePat));
    } catch {
      // Ignore parse error
    }
  }, []);

  const saveSession = (newToken, newUser, patients = [], newActivePat = null) => {
    setToken(newToken);
    setUser(newUser);
    if (patients && patients.length > 0) {
      setLinkedPatients(patients);
      const chosen = newActivePat || patients[0];
      setActivePatient(chosen);
      localStorage.setItem('smaran_linked_patients', JSON.stringify(patients));
      localStorage.setItem('smaran_active_patient', JSON.stringify(chosen));
    }
    if (newToken) localStorage.setItem('smaran_jwt_token', newToken);
    if (newUser) localStorage.setItem('smaran_user_session', JSON.stringify(newUser));
  };

  const loginCaregiver = async (email, password) => {
    try {
      const res = await smaranApi.caregiverLogin(email, password);
      soundFX.playSuccess();
      saveSession(res.access_token, res.caregiver, res.linked_patients);
      return { success: true, data: res };
    } catch (err) {
      soundFX.playTap();
      const msg = err.response?.data?.detail || 'Failed to sign in. Please verify your credentials.';
      return { success: false, error: msg };
    }
  };

  const loginPatient = async (patientId, pin) => {
    try {
      const res = await smaranApi.patientLogin(patientId, pin);
      soundFX.playSuccess();
      saveSession(res.access_token, res.patient, [res.patient], res.patient);
      return { success: true, data: res };
    } catch (err) {
      soundFX.playTap();
      const msg = err.response?.data?.detail || 'Invalid Patient ID or PIN. Please ask your caregiver.';
      return { success: false, error: msg };
    }
  };

  const registerPatient = async (payload) => {
    try {
      const res = await smaranApi.patientRegister(payload);
      soundFX.playSuccess();
      saveSession(res.access_token, res.patient, [res.patient], res.patient);
      return { success: true, data: res };
    } catch (err) {
      soundFX.playTap();
      const msg = err.response?.data?.detail || 'Patient registration failed. Please try again.';
      return { success: false, error: msg };
    }
  };

  const registerCaregiver = async (payload) => {
    try {
      const res = await smaranApi.caregiverRegister(payload);
      soundFX.playSuccess();
      saveSession(res.access_token, res.caregiver, res.linked_patients, res.patient);
      return { success: true, data: res };
    } catch (err) {
      soundFX.playTap();
      const msg = err.response?.data?.detail || 'Registration failed. Please try again.';
      return { success: false, error: msg };
    }
  };

  const addPatient = async (patientData) => {
    try {
      const res = await smaranApi.addPatientToCaregiver(patientData);
      soundFX.playSuccess();
      setLinkedPatients(res.linked_patients);
      localStorage.setItem('smaran_linked_patients', JSON.stringify(res.linked_patients));
      if (res.patient) {
        setActivePatient(res.patient);
        localStorage.setItem('smaran_active_patient', JSON.stringify(res.patient));
      }
      return { success: true, data: res };
    } catch (err) {
      const msg = err.response?.data?.detail || 'Failed to add patient.';
      return { success: false, error: msg };
    }
  };

  const switchActivePatient = (patient) => {
    soundFX.playTap();
    setActivePatient(patient);
    localStorage.setItem('smaran_active_patient', JSON.stringify(patient));
  };

  const switchRole = (newRole) => {
    soundFX.playTap();
    const updatedUser = {
      ...user,
      role: newRole,
      name: newRole === 'caregiver' ? 'Pooja Rao (Caregiver)' : (activePatient?.name || 'Ramachandra Rao'),
    };
    setUser(updatedUser);
    localStorage.setItem('smaran_user_session', JSON.stringify(updatedUser));
  };

  const logout = () => {
    soundFX.playTap();
    setToken(null);
    setUser(null);
    setLinkedPatients([]);
    setActivePatient(null);
    localStorage.removeItem('smaran_jwt_token');
    localStorage.removeItem('smaran_user_session');
    localStorage.removeItem('smaran_linked_patients');
    localStorage.removeItem('smaran_active_patient');
  };

  return (
    <AuthContext.Provider
      value={{
        token,
        user,
        setUser,
        linkedPatients,
        activePatient,
        switchActivePatient,
        loginCaregiver,
        loginPatient,
        registerCaregiver,
        registerPatient,
        addPatient,
        switchRole,
        logout,
        isCaregiver: user?.role === 'caregiver',
        isPatient: user?.role === 'patient',
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}