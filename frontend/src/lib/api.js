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
export const mockData = {
  patient: {
    id: 'PAT-101',
    name: 'Ramachandra Rao',
    age: 76,
    primary_language: 'en',
    cognitive_stage: 'Mild Cognitive Impairment (Early Stage)',
    diopter: '+1.5',
    streak_days: 14,
    avatarUrl: '/logo.png',
  },
  cognitiveScores: [
    { name: 'Visual Recall & Faces', score: 84, trend: '+4%', status: 'Optimal' },
    { name: 'Attention & Focus', score: 68, trend: '-3%', status: 'Monitoring' },
    { name: 'Executive Function', score: 79, trend: '+6%', status: 'Good' },
    { name: 'Orientation & Routine', score: 88, trend: '+1%', status: 'Optimal' },
    { name: 'Language & Recognition', score: 71, trend: '-2%', status: 'Needs Support' },
  ],
  cognitiveDomains: [
    { name: 'Visual Recall & Faces', score: 84, trend: '+4%', status: 'Optimal' },
    { name: 'Attention & Focus', score: 68, trend: '-3%', status: 'Monitoring' },
    { name: 'Executive Function', score: 79, trend: '+6%', status: 'Good' },
    { name: 'Orientation & Routine', score: 88, trend: '+1%', status: 'Optimal' },
    { name: 'Language & Recognition', score: 71, trend: '-2%', status: 'Needs Support' },
  ],
  weeklyTrends: [
    { day: 'Mon', score: 72, target: 70, reactionTime: 2.4 },
    { day: 'Tue', score: 75, target: 70, reactionTime: 2.2 },
    { day: 'Wed', score: 74, target: 70, reactionTime: 2.3 },
    { day: 'Thu', score: 79, target: 70, reactionTime: 1.9 },
    { day: 'Fri', score: 77, target: 70, reactionTime: 2.1 },
    { day: 'Sat', score: 81, target: 70, reactionTime: 1.8 },
    { day: 'Sun', score: 84, target: 70, reactionTime: 1.7 },
  ],
  reminders: [
    { id: 1, title: 'Morning Blood Pressure Medicine (Amlodipine 5mg)', time: '08:30 AM', category: 'Medication', taken: true, voicePrompt: 'Good morning Ramachandra ji. Please take your blood pressure medicine with warm water.' },
    { id: 2, title: 'Gentle Garden Walk & Sunshine', time: '10:00 AM', category: 'Activity', taken: true, voicePrompt: 'Time for a peaceful 15 minute stroll in the garden.' },
    { id: 3, title: 'Hydration & Coconut Water', time: '12:00 PM', category: 'Health', taken: false, voicePrompt: 'Time to drink a fresh glass of coconut water.' },
    { id: 4, title: 'Memory Match Game Session', time: '04:30 PM', category: 'Brain Training', taken: false, voicePrompt: 'Lets spend 5 minutes recalling our favorite family pictures.' },
    { id: 5, title: 'Night Multivitamin & Dinner', time: '08:00 PM', category: 'Medication', taken: false, voicePrompt: 'Dinner time with family followed by calcium tablet.' },
  ],
  alerts: [
    { id: 'alt-1', severity: 'medium', title: 'Slowed Reaction Time Detected', desc: 'Reaction time increased by 35% on Pattern Tap Game at 11:15 AM today.', time: '2 hours ago', resolved: false },
    { id: 'alt-2', severity: 'low', title: 'Missed Hydration Reminder', desc: '12:00 PM hydration prompt was dismissed without confirmation.', time: '1 hour ago', resolved: false },
    { id: 'alt-3', severity: 'high', title: 'Night Wandering Sensor Trigger (Resolved)', desc: 'Living room motion detected at 02:45 AM. Re-oriented back to bed safely.', time: 'Yesterday', resolved: true },
  ],
  memories: [
    { id: 'mem-1', title: 'Granddaughters Graduation Day', year: '2023', location: 'Bengaluru', person: 'Ananya (Granddaughter)', relation: 'Granddaughter', description: 'Ananya receiving her gold medal in Architecture from Indian Institute of Science.', audioStory: 'Do you remember how proud you were when Ananya waved from the podium in her black gown?' },
    { id: 'mem-2', title: '50th Wedding Anniversary in Mysuru', year: '2019', location: 'Mysuru Palace Gardens', person: 'Savitri (Wife)', relation: 'Wife', description: 'Celebrating 50 golden years together surrounded by all children and grandchildren.', audioStory: 'You and Savitri wore silk Mysore sarees and dhotis, cutting the jasmine-scented cake.' },
    { id: 'mem-3', title: 'Family Diwali Celebration', year: '2022', location: 'Home Courtyard', person: 'Entire Family', relation: 'Family', description: 'Lighting 108 earthen diyas in the ancestral courtyard with laughter.', audioStory: 'You taught little Arjun how to safely hold the sparkler under the mango tree.' },
    { id: 'mem-4', title: 'Retirement as Chief Civil Engineer', year: '2010', location: 'Railway Headquarters', person: 'Colleagues & Pooja', relation: 'Daughter Pooja', description: 'Honoring 38 years of distinguished public service building railway bridges.', audioStory: 'Your department presented the brass locomotive trophy that sits in your study library.' },
  ],
};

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

  getPatientClinicalProfile: async (patientId) => {
    const res = await apiClient.get(`/api/v1/caregiver/patients/${patientId}`);
    return res.data;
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

  getCaregiverOverview: async () => {
    return mockData;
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