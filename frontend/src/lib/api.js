import axios from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 8000,
});

// Interceptor to attach JWT token if available in localStorage
apiClient.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('smaran_jwt_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

// Rich Mock Fallback Data (Clinical & Cognitive Metrics for Indian Context)


export const smaranApi = {
  checkHealth: async () => {
    try {
      const res = await apiClient.get('/health');
      return res.data;
    } catch {
      return { status: 'offline', fallback: true };
    }
  },

  patientRegister: async (payload) => {
    const res = await apiClient.post('/api/v1/auth/patient/register', payload);
    return res.data;
  },

  caregiverRegister: async (payload) => {
    const res = await apiClient.post('/api/v1/auth/caregiver/register', payload);
    return res.data;
  },

  caregiverLogin: async (email, password) => {
    const res = await apiClient.post('/api/v1/auth/caregiver/login', { email, password });
    return res.data;
  },

  patientLogin: async (patientId, pin) => {
    const res = await apiClient.post('/api/v1/auth/patient/login', { patient_id: patientId, pin });
    return res.data;
  },

  getCaregiverPatients: async () => {
    const res = await apiClient.get('/api/v1/caregiver/patients');
    return res.data;
  },

  addPatientToCaregiver: async (patientData) => {
    const res = await apiClient.post('/api/v1/caregiver/patients/add', patientData);
    return res.data;
  },

  recordGameSession: async (sessionData) => {
    try {
      const res = await apiClient.post('/api/v1/patient/games/session', sessionData);
      return res.data;
    } catch (err) {
      console.error('[API] Failed to record game session:', err);
      return null;
    }
  },

  getPatientClinicalProfile: async (patientId) => {
    try {
      const res = await apiClient.get(`/api/v1/caregiver/patients/${patientId}`);
      return res.data;
    } catch (err) {
      console.warn('[API] getPatientClinicalProfile fallback:', err.message);
      return null;
    }
  },

  getPatientTodayGames: async (patientId) => {
    try {
      const res = await apiClient.get(`/api/v1/patient/${patientId}/games/today`);
      return res.data;
    } catch (err) {
      console.warn('[API] getPatientTodayGames fallback:', err.message);
      return null;
    }
  },

  getMemoryRound: async (difficulty = 'easy') => {
    try {
      const res = await apiClient.get(`/api/v1/games/memory/round?difficulty=${difficulty}`);
      return res.data;
    } catch {
      return {
        game_type: 'memory',
        difficulty_level: difficulty,
        photo_id: 'p5',
        options: ['Ananya (Granddaughter)', 'Rahul (Son)', 'Sunita (Grandmother)'],
        correct_name: 'Ananya (Granddaughter)',
      };
    }
  },

  submitMemoryAttempt: async (selected, correct, responseTimeMs = 1500) => {
    try {
      const res = await apiClient.post('/api/v1/games/memory/submit', {
        selected_option: selected,
        correct_option: correct,
        response_time_ms: responseTimeMs,
      });
      return res.data;
    } catch {
      return { is_correct: selected === correct, response_time_ms: responseTimeMs, score: 90 };
    }
  },

  getAttentionSequence: async (difficulty = 'easy') => {
    try {
      const res = await apiClient.get(`/api/v1/games/attention/sequence?difficulty=${difficulty}`);
      return res.data;
    } catch {
      return {
        game_type: 'attention',
        sequence: [0, 1, 2],
        sequence_length: 3,
        display_speed_ms: 1000,
      };
    }
  },

  submitAttentionAttempt: async (targetSeq, patientInput, responseTimeMs = 1800) => {
    try {
      const res = await apiClient.post('/api/v1/games/attention/submit', {
        target_sequence: targetSeq,
        patient_input: patientInput,
        response_time_ms: responseTimeMs,
      });
      return res.data;
    } catch {
      return { is_correct: JSON.stringify(targetSeq) === JSON.stringify(patientInput), response_time_ms: responseTimeMs };
    }
  },

  getRoutineRound: async (language = 'en', difficulty = 'easy') => {
    try {
      const res = await apiClient.get(`/api/v1/games/routine/round?language=${language}&difficulty=${difficulty}`);
      return res.data;
    } catch {
      return {
        game_type: 'routine',
        title: 'Morning Routine',
        shuffled_steps: ['Brush teeth and wash face', 'Wake up in the morning', 'Eat breakfast'],
        correct_order: ['Wake up in the morning', 'Brush teeth and wash face', 'Eat breakfast'],
      };
    }
  },

  submitRoutineAttempt: async (patientOrder, correctOrder, responseTimeMs = 2500) => {
    try {
      const res = await apiClient.post('/api/v1/games/routine/submit', {
        patient_order: patientOrder,
        correct_order: correctOrder,
        response_time_ms: responseTimeMs,
      });
      return res.data;
    } catch {
      return { is_correct: JSON.stringify(patientOrder) === JSON.stringify(correctOrder), response_time_ms: responseTimeMs };
    }
  },

  getObjectsRound: async (language = 'en', difficulty = 'easy') => {
    try {
      const res = await apiClient.get(`/api/v1/games/objects/round?language=${language}&difficulty=${difficulty}`);
      return res.data;
    } catch {
      return {
        game_type: 'object_recognition',
        options: ['Kuthuvilakku (Brass Diya)', 'Clay Kulhad Cup', 'Puja Brass Bell'],
        correct_name: 'Kuthuvilakku (Brass Diya)',
      };
    }
  },

  submitObjectsAttempt: async (selected, correct, responseTimeMs = 1200) => {
    try {
      const res = await apiClient.post('/api/v1/games/objects/submit', {
        selected_option: selected,
        correct_option: correct,
        response_time_ms: responseTimeMs,
      });
      return res.data;
    } catch {
      return { is_correct: selected === correct, response_time_ms: responseTimeMs };
    }
  },

  predictNextDifficulty: async (sessionHistory, currentLevel = 'easy', gameType = 'memory') => {
    try {
      const res = await apiClient.post('/api/v1/difficulty/predict', {
        session_history: sessionHistory,
        current_level: currentLevel,
        game_type: gameType,
      });
      return res.data;
    } catch {
      return { next_difficulty: currentLevel, rationale: 'Stable cognitive pace' };
    }
  },




  // ==========================================
  // FAMILY MEMORIES API
  // ==========================================
  uploadFamilyMemory: async (memoryData) => {
    const res = await apiClient.post('/api/v1/caregiver/family-memories', memoryData);
    return res.data;
  },

  getFamilyMemories: async (patientId) => {
    const res = await apiClient.get(`/api/v1/patient/${patientId}/family-memories`);
    return res.data;
  },

  deleteFamilyMemory: async (memoryId) => {
    const res = await apiClient.delete(`/api/v1/caregiver/family-memories/${memoryId}`);
    return res.data;
  },

  // ==========================================
  // REMINDERS API
  // ==========================================
  getPatientReminders: async (patientId) => {
    const res = await apiClient.get(`/api/v1/patient/${patientId}/reminders`);
    return res.data;
  },

  addReminder: async (reminderData) => {
    const res = await apiClient.post('/api/v1/caregiver/reminders', reminderData);
    return res.data;
  },

  deleteReminder: async (reminderId) => {
    const res = await apiClient.delete(`/api/v1/caregiver/reminders/${reminderId}`);
    return res.data;
  },

  // ==========================================
  // ADMIN PORTAL API CLIENT METHODS
  // ==========================================
  adminLogin: async (username, password) => {
    const res = await apiClient.post('/api/v1/admin/login', { username, password });
    return res.data;
  },

  getAdminStats: async () => {
    const res = await apiClient.get('/api/v1/admin/stats');
    return res.data;
  },

  getAdminPatients: async () => {
    const res = await apiClient.get('/api/v1/admin/patients');
    return res.data;
  },

  getAdminCaregivers: async () => {
    const res = await apiClient.get('/api/v1/admin/caregivers');
    return res.data;
  },

  getAdmins: async () => {
    const res = await apiClient.get('/api/v1/admin/admins');
    return res.data;
  },

  addAdmin: async (adminData) => {
    const res = await apiClient.post('/api/v1/admin/add-admin', adminData);
    return res.data;
  },

  deleteAdmin: async (adminId) => {
    const res = await apiClient.delete(`/api/v1/admin/admin/${adminId}`);
    return res.data;
  },

  deletePatient: async (patientId) => {
    const res = await apiClient.delete(`/api/v1/admin/patient/${patientId}`);
    return res.data;
  },

  deleteCaregiver: async (caregiverId) => {
    const res = await apiClient.delete(`/api/v1/admin/caregiver/${caregiverId}`);
    return res.data;
  },

  getAdminGameLogs: async () => {
    const res = await apiClient.get('/api/v1/admin/game-logs');
    return res.data;
  },
};

export default apiClient;