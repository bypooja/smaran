// ==============================================================================
// SMARAN Cognitive Games Multi-Language Data & Routine Configuration Helpers
// English, Hindi (हिंदी), Assamese (অসমীয়া), Bengali (বাংলা)
// ==============================================================================

/**
 * Clean, non-dummy default Daily Routine tasks (No pre-numbered titles!)
 */
export const DEFAULT_ROUTINE_TASKS = {
  en: [
    {
      id: 'tea',
      title: 'Morning Tea & Sacred Prayers',
      desc: 'Lighting the brass lamp with serene devotional music',
      time: '07:30 AM',
      order: 1,
    },
    {
      id: 'bath',
      title: 'Warm Bath & Fresh Clothes',
      desc: 'Freshening up peacefully for the new day',
      time: '08:15 AM',
      order: 2,
    },
    {
      id: 'meds',
      title: 'Healthy Breakfast & Morning Medicine',
      desc: 'Warm breakfast and prescribed morning tablet with water',
      time: '09:00 AM',
      order: 3,
    },
    {
      id: 'walk',
      title: 'Pleasant Courtyard Walk & Sunshine',
      desc: '15 minutes of gentle walking in fresh garden air',
      time: '10:00 AM',
      order: 4,
    },
  ],
  hi: [
    {
      id: 'tea',
      title: 'सुबह की चाय और दैनिक पूजा',
      desc: 'दीया जलाना और शांत भक्ति संगीत सुनना',
      time: '07:30 AM',
      order: 1,
    },
    {
      id: 'bath',
      title: 'ताजगी भरा स्नान और स्वच्छ वस्त्र',
      desc: 'नए दिन के लिए शांत मन से तैयार होना',
      time: '08:15 AM',
      order: 2,
    },
    {
      id: 'meds',
      title: 'पौष्टिक नाश्ता और सुबह की दवा',
      desc: 'गरम नाश्ता और डॉक्टर द्वारा दी गई दवा लेना',
      time: '09:00 AM',
      order: 3,
    },
    {
      id: 'walk',
      title: 'आंगन में सुखद सैर और धूप',
      desc: 'ताजी हवा में फूलों के बीच टहलना',
      time: '10:00 AM',
      order: 4,
    },
  ],
  as: [
    {
      id: 'tea',
      title: 'ৰাতিপুৱাৰ চাহ আৰু প্ৰাৰ্থনা',
      desc: 'চাকি জ্বলোৱা আৰু ভজন শুনা',
      time: '07:30 AM',
      order: 1,
    },
    {
      id: 'bath',
      title: 'সতেজ স্নান আৰু পৰিষ্কাৰ কাপোৰ',
      desc: 'নতুন দিনটোৰ বাবে প্ৰস্তুত হোৱা',
      time: '08:15 AM',
      order: 2,
    },
    {
      id: 'meds',
      title: 'পুষ্টিকৰ জলপান আৰু ঔষধ',
      desc: 'উষ্ম আহাৰ আৰু নিয়মীয়া ঔষধ খোৱা',
      time: '09:00 AM',
      order: 3,
    },
    {
      id: 'walk',
      title: 'চোতালত ধীৰ খোজ আৰু ৰ’দ লোৱা',
      desc: 'ফুলনিৰ মাজত বিশুদ্ধ বতাহ সেৱন কৰা',
      time: '10:00 AM',
      order: 4,
    },
  ],
  bn: [
    {
      id: 'tea',
      title: 'সকালের চা ও পূজা প্রার্থনা',
      desc: 'প্রদীপ জ্বালানো ও শান্ত স্তোত্র পাঠ',
      time: '07:30 AM',
      order: 1,
    },
    {
      id: 'bath',
      title: 'সতেজ স্নান ও পরিষ্কার পোশাক',
      desc: 'নতুন দিনের জন্য শান্তভাবে প্রস্তুত হওয়া',
      time: '08:15 AM',
      order: 2,
    },
    {
      id: 'meds',
      title: 'পুষ্টিকর প্রাতরাশ ও সকালের ওষুধ',
      desc: 'গরম খাবার ও নিয়মিত ওষুধ গ্রহণ',
      time: '09:00 AM',
      order: 3,
    },
    {
      id: 'walk',
      title: 'উঠোনে মৃদু হাঁটা ও রোদ পোহানো',
      desc: 'বাগান ও ফুলের মাঝে বিশুদ্ধ বাতাস নেওয়া',
      time: '10:00 AM',
      order: 4,
    },
  ],
};

/**
 * Returns default localized routine tasks for a given language.
 */
export function getDefaultRoutineTasks(language = 'en') {
  const langKey = ['en', 'hi', 'as', 'bn'].includes(language) ? language : 'en';
  return DEFAULT_ROUTINE_TASKS[langKey] || DEFAULT_ROUTINE_TASKS.en;
}

/**
 * Fetches the daily routine tasks for a patient.
 * Prioritizes caregiver-customized sequence from localStorage.
 * Falls back to localized default tasks.
 */
export function getPatientRoutineTasks(patientId, language = 'en') {
  const langKey = ['en', 'hi', 'as', 'bn'].includes(language) ? language : 'en';
  if (typeof window !== 'undefined' && patientId) {
    try {
      const saved = localStorage.getItem(`smaran_routine_tasks_${patientId}`);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length >= 2) {
          return parsed.map((item, idx) => ({
            ...item,
            order: idx + 1,
          }));
        }
      }
    } catch (e) {
      console.warn('Error loading custom routine tasks', e);
    }
  }

  return DEFAULT_ROUTINE_TASKS[langKey] || DEFAULT_ROUTINE_TASKS.en;
}

/**
 * Saves customized routine sequence for a patient.
 */
export function savePatientRoutineTasks(patientId, tasks) {
  if (typeof window === 'undefined' || !patientId) return false;
  try {
    const formatted = tasks.map((t, idx) => ({
      id: t.id || `custom_${Date.now()}_${idx}`,
      title: t.title.trim(),
      desc: (t.desc || '').trim(),
      time: t.time || '08:00 AM',
      order: idx + 1,
    }));
    localStorage.setItem(`smaran_routine_tasks_${patientId}`, JSON.stringify(formatted));

    // Dispatch live sync event for patient portal & other tabs
    window.dispatchEvent(new Event('storage'));
    window.dispatchEvent(
      new CustomEvent('smaran_routine_updated', {
        detail: { patientId, tasks: formatted },
      })
    );
    return true;
  } catch (e) {
    console.error('Failed to save routine tasks', e);
    return false;
  }
}

/**
 * Memory Match Sacred Cards data localized
 */
export const MEMORY_CARDS_DATA = [
  {
    id: 'diya',
    color: '#D97706',
    bg: '#FEF3C7',
    names: {
      en: 'Golden Diya',
      hi: 'स्वर्ण दीया',
      as: 'সোণালী চাকি',
      bn: 'সোনালী প্রদীপ',
    },
    hints: {
      en: 'Oil lamp used in prayers',
      hi: 'पूजा में प्रयुक्त तेल का दीपक',
      as: 'প্ৰাৰ্থনাত ব্যৱহৃত চাকি',
      bn: 'পূজায় ব্যবহৃত তেলের প্রদীপ',
    },
  },
  {
    id: 'peacock',
    color: '#059669',
    bg: '#D1FAE5',
    names: {
      en: 'Peacock Feather',
      hi: 'मयूर पंख',
      as: 'ময়ূৰৰ পাখি',
      bn: 'ময়ূরের পালক',
    },
    hints: {
      en: 'Sacred green-blue feather',
      hi: 'पवित्र सुंदर हरा-नीला पंख',
      as: 'পৱিত্ৰ নীলা-সেউজীয়া পাখি',
      bn: 'পবিত্র সুন্দর নীল-সবুজ পালক',
    },
  },
  {
    id: 'marigold',
    color: '#EA580C',
    bg: '#FFEDD5',
    names: {
      en: 'Marigold Flower',
      hi: 'गेंदे का फूल',
      as: 'গেন্দা ফুল',
      bn: 'গাঁদা ফুল',
    },
    hints: {
      en: 'Festive garland flower',
      hi: 'उत्सव की माला का नारंगी फूल',
      as: 'উৎসৱৰ মালাৰ কমলা ফুল',
      bn: 'উৎসবের মালার উজ্জ্বল ফুল',
    },
  },
  {
    id: 'chai',
    color: '#9A3412',
    bg: '#FEE2E2',
    names: {
      en: 'Clay Chai Cup',
      hi: 'मिट्टी का कुल्हड़',
      as: 'মাটিৰ চাহৰ কাপ',
      bn: 'মাটির চায়ের ভাঁড়',
    },
    hints: {
      en: 'Warm morning ginger tea',
      hi: 'गरमा-गरम अदरक वाली चाय',
      as: 'ৰাতিপুৱাৰ উষ্ম আদা চাহ',
      bn: 'সকালের গরম আদা চা',
    },
  },
  {
    id: 'mango',
    color: '#CA8A04',
    bg: '#FEF08A',
    names: {
      en: 'Alphonso Mango',
      hi: 'मीठा रसीला आम',
      as: 'সোৱাদযুক্ত আম',
      bn: 'সুমিষ্ট পাকা আম',
    },
    hints: {
      en: 'Sweet golden summer fruit',
      hi: 'गर्मियों का मीठा फल',
      as: 'গ্ৰীষ্মৰ মিঠা সোণালী ফল',
      bn: 'গ্রীষ্মের সুস্বাদু পাকা ফল',
    },
  },
  {
    id: 'lotus',
    color: '#DB2777',
    bg: '#FCE7F3',
    names: {
      en: 'Pink Lotus',
      hi: 'गुलाबी कमल',
      as: 'গোলাপী পদুম',
      bn: 'গোলাপি পদ্ম',
    },
    hints: {
      en: 'Serene sacred temple water lily',
      hi: 'शांत पवित्र जल पुष्प',
      as: 'পৱিত্ৰ শান্ত জলপুষ্প',
      bn: 'পবিত্র শান্ত জলপদ্ম',
    },
  },
];

export function getMemoryMatchCards(language = 'en') {
  const langKey = ['en', 'hi', 'as', 'bn'].includes(language) ? language : 'en';
  return MEMORY_CARDS_DATA.map((card) => ({
    id: card.id,
    color: card.color,
    bg: card.bg,
    name: card.names[langKey] || card.names.en,
    hint: card.hints[langKey] || card.hints.en,
  }));
}

/**
 * Pattern Tap Chime Pads localized
 */
export const PATTERN_PADS_DATA = [
  {
    id: 0,
    color: '#2D7A62',
    bg: '#EBF5F1',
    ring: '#2D7A62',
    freq: 440,
    names: {
      en: 'Emerald Chime',
      hi: 'मरकत स्वर',
      as: 'মৰকত সুৰ',
      bn: 'পান্না সুর',
    },
  },
  {
    id: 1,
    color: '#D97706',
    bg: '#FEF3C7',
    ring: '#D97706',
    freq: 523.25,
    names: {
      en: 'Golden Amber',
      hi: 'स्वर्ण अम्बर',
      as: 'সোণালী সুৰ',
      bn: 'সোনালী সুর',
    },
  },
  {
    id: 2,
    color: '#E11D48',
    bg: '#FFE4E6',
    ring: '#E11D48',
    freq: 659.25,
    names: {
      en: 'Rose Lotus',
      hi: 'गुलाब कमल',
      as: 'গোলাপ পদুম',
      bn: 'গোলাপ পদ্ম',
    },
  },
  {
    id: 3,
    color: '#2563EB',
    bg: '#DBEAFE',
    ring: '#2563EB',
    freq: 783.99,
    names: {
      en: 'Sapphire Sky',
      hi: 'नीलम आकाश',
      as: 'নীল আকাশ',
      bn: 'নীল আকাশ',
    },
  },
];

export function getPatternTapPads(language = 'en') {
  const langKey = ['en', 'hi', 'as', 'bn'].includes(language) ? language : 'en';
  return PATTERN_PADS_DATA.map((pad) => ({
    id: pad.id,
    color: pad.color,
    bg: pad.bg,
    ring: pad.ring,
    freq: pad.freq,
    name: pad.names[langKey] || pad.names.en,
  }));
}

/**
 * Object Recognition default keepsake questions localized
 */
export const OBJECT_RECOGNITION_QUESTIONS = {
  en: [
    {
      id: 'k1',
      category: 'Sacred Household Items',
      prompt: 'Which sacred brass lamp is lit during morning and evening prayers?',
      options: ['Kuthuvilakku (Brass Diya)', 'Clay Kulhad Cup', 'Steel Filter Coffee Tumbler'],
      correctIndex: 0,
      voice: 'Which sacred brass lamp is lit during morning and evening prayers?',
      story: 'Traditional brass lamp spreading light, peace, and positivity in the home.',
    },
    {
      id: 'k2',
      category: 'Family Keepsakes',
      prompt: 'What traditional flower garland is lovingly woven for festive celebrations?',
      options: ['Rose Garland', 'Marigold (Genda) Garland', 'Tulsi Leaf Rosary'],
      correctIndex: 1,
      voice: 'What orange flower garland is woven for festive celebrations?',
      story: 'Festive marigold garland welcoming joy, blessing, and family into the home.',
    },
    {
      id: 'k3',
      category: 'Heritage Traditions',
      prompt: 'Which traditional silk saree is famously crafted in Karnataka with golden zari?',
      options: ['Mysore Silk Saree', 'Bandhani Print Dupatta', 'Chanderi Cotton'],
      correctIndex: 0,
      voice: 'Which traditional silk saree is famously crafted in Karnataka with golden zari?',
      story: 'Treasured heritage silk worn during weddings and auspicious celebrations.',
    },
  ],
  hi: [
    {
      id: 'k1',
      category: 'पवित्र घरेलू वस्तुएं',
      prompt: 'सुबह और शाम की पूजा में कौन सा पवित्र पीतल का दीया जलाया जाता है?',
      options: ['कुथुविळक्कु (पीतल का दीया)', 'मिट्टी का कुल्हड़', 'स्टील का गिलास'],
      correctIndex: 0,
      voice: 'सुबह और शाम की पूजा में कौन सा पवित्र पीतल का दीया जलाया जाता है?',
      story: 'पारंपरिक पीतल का दीया जो घर में प्रकाश, शांति और सकारात्मकता फैलाता है।',
    },
    {
      id: 'k2',
      category: 'पारिवारिक अनमोल धरोहर',
      prompt: 'त्योहारों और उत्सवों में कौन सी पारंपरिक फूलों की सुंदर माला बनाई जाती है?',
      options: ['गुलाब की माला', 'गेंदे के फूलों की माला', 'तुलसी की माला'],
      correctIndex: 1,
      voice: 'त्योहारों में कौन सी नारंगी फूलों की माला बनाई जाती है?',
      story: 'गेंदे के फूलों की माला जो घर में खुशियां और आशीर्वाद लेकर आती है।',
    },
    {
      id: 'k3',
      category: 'सांस्कृतिक परंपराएं',
      prompt: 'कर्नाटक में सुनहरे जरी के काम के लिए कौन सी पारंपरिक रेशमी साड़ी प्रसिद्ध है?',
      options: ['मैसूर सिल्क साड़ी', 'बांधनी दुपट्टा', 'चंदेरी सूती वस्त्र'],
      correctIndex: 0,
      voice: 'कर्नाटक में सुनहरे जरी के काम के लिए कौन सी रेशमी साड़ी प्रसिद्ध है?',
      story: 'शुभ अवसरों और पारिवारिक उत्सवों में पहना जाने वाला अनमोल पारंपरिक वस्त्र।',
    },
  ],
  as: [
    {
      id: 'k1',
      category: 'পৱিত্ৰ ঘৰুৱা সামগ্ৰী',
      prompt: 'ৰাতিপুৱা আৰু গধূলি প্ৰাৰ্থনাত কোনটো পৱিত্ৰ পিতলৰ চাকি জ্বলোৱা হয়?',
      options: ['পিতলৰ চাকি (দিয়া)', 'মাটিৰ কাপ', 'ষ্টিলৰ গিলাচ'],
      correctIndex: 0,
      voice: 'ৰাতিপুৱা আৰু গধূলি প্ৰাৰ্থনাত কোনটো পৱিত্ৰ পিতলৰ চাকি জ্বলোৱা হয়?',
      story: 'পৰম্পৰাগত পিতলৰ চাকি যিয়ে ঘৰত পোহৰ আৰু শান্তি কঢ়িয়াই আনে।',
    },
    {
      id: 'k2',
      category: 'পৰিয়ালৰ স্মৃতিচিহ্ন',
      prompt: 'উৎসৱ আৰু আনন্দৰ অনুষ্ঠানত কি ফুলৰ মালা মৰমেৰে সজোৱা হয়?',
      options: ['গোলাপৰ মালা', 'গেন্দা ফুলৰ মালা', 'তুলসীৰ মালা'],
      correctIndex: 1,
      voice: 'উৎসৱ আৰু আনন্দৰ অনুষ্ঠানত কি ফুলৰ মালা সজোৱা হয়?',
      story: 'গেন্দা ফুলৰ মালা যিয়ে ঘৰলৈ আনন্দ আৰু আশীৰ্বাদ লৈ আহে।',
    },
    {
      id: 'k3',
      category: 'সাংস্কৃতিক পৰম্পৰা',
      prompt: 'কৰ্ণাটকত সোণালী জৰীৰ কামৰ বাবে কোনখন ৰেচমী শাৰী বিখ্যাত?',
      options: ['মহীশূৰ ছিল্ক শাৰী', 'বান্ধনী কাপোৰ', 'চান্দেরী কটন'],
      correctIndex: 0,
      voice: 'কৰ্ণাটকত সোণালী জৰীৰ কামৰ বাবে কোনখন ৰেচমী শাৰী বিখ্যাত?',
      story: 'শুভ অনুষ্ঠানত পিন্ধা বহুমূলীয়া পৰম্পৰাগত বস্ত্ৰ।',
    },
  ],
  bn: [
    {
      id: 'k1',
      category: 'পবিত্র পারিবারিক উপকরণ',
      prompt: 'সকাল ও সন্ধ্যার পূজায় কোন পবিত্র পিতলের প্রদীপ প্রজ্বলন করা হয়?',
      options: ['পিতলের প্রদীপ (দিয়া)', 'মাটির ভাঁড়', 'স্টিলের গ্লাস'],
      correctIndex: 0,
      voice: 'সকাল ও সন্ধ্যার পূজায় কোন পবিত্র পিতলের প্রদীপ প্রজ্বলন করা হয়?',
      story: 'ঐতিহ্যবাহী পিতলের প্রদীপ যা ঘরে আলো, শান্তি ও শুভ বার্তা আনে।',
    },
    {
      id: 'k2',
      category: 'পারিবারিক অমূল্য স্মৃতি',
      prompt: 'উৎসব ও আনন্দের অনুষ্ঠানে কোন ফুলের মালা স্নেহের সাথে গাঁথা হয়?',
      options: ['গোলাপের মালা', 'গাঁদা ফুলের মালা', 'তুলসীর মালা'],
      correctIndex: 1,
      voice: 'উৎসব ও আনন্দের অনুষ্ঠানে কোন ফুলের মালা গাঁথা হয়?',
      story: 'গাঁদা ফুলের মালা যা ঘরে উৎসবের আনন্দ ও মঙ্গলময় পরিবেশ তৈরি করে।',
    },
    {
      id: 'k3',
      category: 'ঐতিহ্যবাহী সংস্কৃতি',
      prompt: 'কর্ণাটকে সোনালী জরির কাজের জন্য কোন ঐতিহ্যবাহী রেশম শাড়ি বিখ্যাত?',
      options: ['মহীশূর সিল্ক শাড়ি', 'বাঁধনি ওড়না', 'চান্দেরি সুতি'],
      correctIndex: 0,
      voice: 'কর্ণাটকে সোনালী জরির কাজের জন্য কোন ঐতিহ্যবাহী রেশম শাড়ি বিখ্যাত?',
      story: 'শুভ অনুষ্ঠানে পরিধানযোগ্য ঐতিহ্যবাহী অপরূপ রেশমী পোশাক।',
    },
  ],
};

export function getObjectRecognitionQuestions(language = 'en') {
  const langKey = ['en', 'hi', 'as', 'bn'].includes(language) ? language : 'en';
  return OBJECT_RECOGNITION_QUESTIONS[langKey] || OBJECT_RECOGNITION_QUESTIONS.en;
}
