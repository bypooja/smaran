// ==============================================================================
// SMARAN Multi-Language Translation Dictionaries (EN, HI, AS, BN)
// English, Hindi (हिंदी), Assamese (অসমীয়া), Bengali (বাংলা)
// ==============================================================================

export const supportedLanguages = [
  { code: 'en', name: 'English', native: 'English', speechCode: 'en-IN' },
  { code: 'hi', name: 'Hindi', native: 'हिंदी', speechCode: 'hi-IN' },
  { code: 'as', name: 'Assamese', native: 'অসমীয়া', speechCode: 'as-IN', speechFallback: 'bn-IN' },
  { code: 'bn', name: 'Bengali', native: 'বাংলা', speechCode: 'bn-IN' },
];

export const translations = {
  en: {
    // Nav & Common
    todayHub: 'Today Hub',
    familyAlbum: 'Family Album',
    reminders: 'Reminders',
    myProfile: 'My Profile',
    caregiverPortal: 'Caregiver Portal',
    seniorSanctuary: 'Senior Sanctuary',
    logout: 'Sign Out',
    readSummary: 'Read Summary',
    listen: 'Listen',
    read: 'Read',
    readAloud: 'Read Aloud',
    listening: 'Listening...',
    playNow: 'Play Now',
    replay: 'Replay',
    readyToPlay: 'Ready to Play',
    completed: 'Completed',
    score: 'Score',
    save: 'Save',
    cancel: 'Cancel',
    close: 'Close',
    back: 'Back',
    viewAll: 'View All',
    acknowledge: 'Acknowledge',
    daysConsistent: 'Days Consistent',
    activitiesDone: 'Activities Done',
    language: 'Language',
    selectLanguage: 'Select Language',
    visionScale: 'Vision Scale',
    highContrast: 'High Contrast',

    // Greetings & Sanctuary Phases
    goodMorning: 'Good Morning',
    goodAfternoon: 'Good Afternoon',
    goodEvening: 'Good Evening',
    goodNight: 'Good Night',
    morningSanctuary: 'Morning Sanctuary',
    afternoonSanctuary: 'Afternoon Sanctuary',
    eveningSanctuary: 'Evening Sanctuary',
    nightSanctuary: 'Night Sanctuary',

    // Patient Home
    patientWelcomeSummary: 'Take your time and enjoy your gentle activities today. Keep your streak shining!',
    patientCompletedSummary: 'You have completed {completed} of {total} activities today. Keep your streak shining!',
    voiceTodaySummary: '{greeting} {name} ji. Today is a peaceful day in {city}. You have completed {completed} brain activities, and you have {reminders} reminders scheduled.',
    todaysBrainActivities: "Today's Brain Activities",
    brainActivitiesSubtitle: 'Gentle, enjoyable memory exercises with zero time pressure.',
    brainPromptVoice: 'Here are your brain exercises for today. Tap any box to start playing.',

    // Game Titles & Descriptions
    memoryMatchTitle: 'Memory Match Game',
    memoryMatchDesc: 'Pair sacred diyas, marigold flowers, and familiar items.',
    memoryMatchVoice: 'Memory match game. Tap to play pairing familiar items and pictures.',
    patternTapTitle: 'Pattern Tap Game',
    patternTapDesc: 'Follow the gentle rhythm and tap the glowing chime stones.',
    patternTapVoice: 'Pattern tap game. Follow the gentle sequence of soothing tones.',
    dailyRoutineTitle: 'Daily Routine Organizer',
    dailyRoutineDesc: 'Arrange your morning puja, breakfast, and walk in order.',
    dailyRoutineVoice: 'Daily routine game. Put your daily activities in happy order.',
    objectRecTitle: 'Face & Object Recognition',
    objectRecDesc: 'Recall familiar family faces and cherished keepsakes.',
    objectRecVoice: 'Face and object recognition. Identify family members and cherished keepsakes.',

    // Game Common Controls & Dialogs
    guide: 'Guide',
    reset: 'Reset',
    hint: 'Hint',
    playAgain: 'Play Again',
    sanctuaryHome: 'Sanctuary Home',
    checkSequence: 'Check Sequence',
    matched: 'Matched',
    turns: 'Turns',
    round: 'Round',
    nextRound: 'Next Round',
    question: 'Question',
    roundOf: 'Round {round} of {total}',
    listenCarefully: 'Listen carefully...',
    yourTurnRhythm: 'Your turn! Tap the rhythm',
    harmonyAchieved: 'Harmony Achieved!',
    patternTapCompletedDesc: 'You reproduced all 3 musical rhythms flawlessly. Your focus is sharp!',
    tapToReplayChimes: 'Tap to Replay Chimes',
    patternTapSub: 'Listen and repeat the chime rhythm',
    memoryMatchSub: 'Match pairs of familiar items',
    findMatchingPairs: 'Find 2 cards that match!',
    matchedCount: 'Matched: {matched} / {total}',
    turnsCount: 'Turns: {turns}',
    wonderfulAchievement: 'Wonderful Achievement!',
    memoryMatchCompletedDesc: 'You matched all {total} pairs in {moves} turns. Your memory is active and glowing!',
    dailyRoutineSequence: 'Daily Routine Sequence',
    dailyRoutineSub: 'Arrange morning activities in happy order',
    routinePerfectToast: 'Perfect sequence! Your daily rhythm is in harmony.',
    routineTryAgainToast: 'Not quite the right order yet. Keep trying!',
    routineMasteredTitle: 'Peaceful Routine Mastered!',
    routineMasteredDesc: 'Your temporal sequence memory is well-balanced and sharp.',
    objectRecognitionSub: 'Identify familiar keepsakes & faces',
    questionOf: 'Item {current} of {total}',
    identifyKeepsake: 'Identify this sacred keepsake:',
    identifyFamily: 'Who is this family member in the photograph?',
    wonderfulMemory: 'Wonderful Memory!',
    objectRecognitionCompletedDesc: 'You identified {score} of {total} items correctly. Cherished memories bring joy!',
    routineConfigTitle: 'Daily Routine Game Sequence Manager',
    routineConfigSubtitle: 'Customize the step titles, descriptions, and correct sequence for your loved one’s daily routine memory exercise.',
    addStep: 'Add Routine Step',
    saveRoutine: 'Save Routine Sequence',
    resetDefaults: 'Reset to Defaults',
    stepTitle: 'Step Title',
    stepDesc: 'Step Description',
    stepTime: 'Time',
    moveUp: 'Move Up',
    moveDown: 'Move Down',
    deleteStep: 'Delete Step',

    // Reminders Widget
    todaysReminders: "Today's Reminders",
    medicationAndRoutine: 'Medication & Gentle Routine',
    noRemindersToday: 'No active medication or routine reminders scheduled right now.',
    medicationCategory: 'Medication',
    hydrationCategory: 'Hydration',
    activityCategory: 'Activity',
    mealCategory: 'Meal',
    taken: 'Taken',
    markTaken: 'Mark Taken',

    // Memories Widget
    cherishedMoment: 'Cherished Moment',
    storyOfTheDay: 'Story of the Day',
    openAlbum: 'Open Album',
    familyAlbumTag: 'Family Album',
    askCaregiverPhotos: 'Ask your family caregiver to upload precious family photos and stories.',
    exploreAlbum: 'Explore Album',

    // Caregiver Navigation & Overview
    caregiverOverview: 'Overview',
    cognitiveTrends: 'Cognitive Trends',
    clinicalReports: 'Clinical Reports',
    safetyAlerts: 'Safety Alerts',
    gameConfig: 'Game Config',
    medicineSchedule: 'Medicine Schedule',
    actionHub: 'Caregiver Action Hub',
    patientStatusAge: 'Age',
    activeMonitoringSince: 'Active monitoring since Jan 2026',
    lastActive: 'Last active: Today at 09:15 AM',
    cognitiveIndexTitle: 'Cognitive Index (MMSE Est.)',
    gameAdherenceTitle: 'Daily Game Adherence',
    medicationComplianceTitle: 'Medication Compliance',
    anomalyRiskTitle: 'Anomaly Risk Index',
    cognitiveDomainPerf: 'Cognitive Domain Performance',
    cognitiveDomainDesc: 'Evaluated across 28 days of daily memory gameplay',
    detailedAnalytics: 'Detailed Analytics',
    recentAlertsTitle: 'Recent Safety & Anomaly Alerts',
    addPatientTitle: 'Add Loved One',
    patientNameLabel: 'Patient Name',
    patientAgeLabel: 'Age',
    fourDigitPinLabel: '4-Digit PIN',
    nativeLanguageLabel: 'Native Language',
    cognitiveStageLabel: 'Cognitive Stage',
  },

  hi: {
    // Nav & Common
    todayHub: 'आज का केंद्र',
    familyAlbum: 'पारिवारिक एल्बम',
    reminders: 'स्मरण पत्र',
    myProfile: 'मेरी प्रोफ़ाइल',
    caregiverPortal: 'देखभालकर्ता पोर्टल',
    seniorSanctuary: 'वरिष्ठ शांति धाम',
    logout: 'लॉग आउट',
    readSummary: 'सारांश सुनें',
    listen: 'सुनें',
    read: 'पढ़ें',
    readAloud: 'बोलकर सुनाएं',
    listening: 'सुना रहे हैं...',
    playNow: 'अभी खेलें',
    replay: 'पुनः खेलें',
    readyToPlay: 'खेलने के लिए तैयार',
    completed: 'पूर्ण हुआ',
    score: 'अंक',
    save: 'सहेजें',
    cancel: 'रद्द करें',
    close: 'बंद करें',
    back: 'पीछे जाएं',
    viewAll: 'सभी देखें',
    acknowledge: 'स्वीकार करें',
    daysConsistent: 'दिनों से निरंतर',
    activitiesDone: 'गतिविधियाँ पूर्ण',
    language: 'भाषा',
    selectLanguage: 'भाषा चुनें',
    visionScale: 'दृष्टि पैमाना',
    highContrast: 'उच्च कंट्रास्ट',

    // Greetings & Sanctuary Phases
    goodMorning: 'शुभ प्रभात',
    goodAfternoon: 'शुभ दोपहर',
    goodEvening: 'शुभ संध्या',
    goodNight: 'शुभ रात्रि',
    morningSanctuary: 'प्रातः शांति धाम',
    afternoonSanctuary: 'अपराह्न शांति धाम',
    eveningSanctuary: 'संध्या शांति धाम',
    nightSanctuary: 'रात्रि शांति धाम',

    // Patient Home
    patientWelcomeSummary: 'आराम से समय लें और अपनी सुखद गतिविधियों का आनंद लें। अपनी नियमितता बनाए रखें!',
    patientCompletedSummary: 'आपने आज {total} में से {completed} गतिविधियां पूरी कर ली हैं। अपनी निरंतरता बनाए रखें!',
    voiceTodaySummary: '{greeting} {name} जी। {city} में आज का दिन शांत और सुखद है। आपने {completed} दिमागी गतिविधियाँ पूरी की हैं, और आपके {reminders} स्मरण निर्धारित हैं।',
    todaysBrainActivities: 'आज की दिमागी गतिविधियाँ',
    brainActivitiesSubtitle: 'तनाव-मुक्त और सुखद स्मृति अभ्यास।',
    brainPromptVoice: 'यह आज के लिए आपके दिमागी अभ्यास हैं। खेलने के लिए किसी भी कार्ड पर स्पर्श करें।',

    // Game Titles & Descriptions
    memoryMatchTitle: 'स्मृति मिलान खेल',
    memoryMatchDesc: 'पवित्र दीयों, गेंदे के फूलों और परिचित वस्तुओं का मिलान करें।',
    memoryMatchVoice: 'स्मृति मिलान खेल। परिचित वस्तुओं और चित्रों का जोड़ा बनाने के लिए स्पर्श करें।',
    patternTapTitle: 'सुर-ताल मिलान खेल',
    patternTapDesc: 'कोमल ध्वनि की लय का पालन करें और चमकते पत्थरों को स्पर्श करें।',
    patternTapVoice: 'सुर-ताल खेल। मधुर ध्वनियों के क्रम का पालन करें।',
    dailyRoutineTitle: 'दैनिक दिनचर्या आयोजक',
    dailyRoutineDesc: 'अपनी सुबह की पूजा, नाश्ता और सैर को सही क्रम में व्यवस्थित करें।',
    dailyRoutineVoice: 'दैनिक दिनचर्या खेल। अपनी सुबह की गतिविधियों को सही क्रम में लगाएं।',
    objectRecTitle: 'चेहरे व वस्तु पहचान',
    objectRecDesc: 'परिवार के सदस्यों के परिचित चेहरों और घरेलू वस्तुओं को याद करें।',
    objectRecVoice: 'चेहरे और वस्तु पहचान खेल। परिवार के सदस्यों और प्रिय वस्तुओं को पहचानें।',

    // Game Common Controls & Dialogs
    guide: 'मार्गदर्शिका',
    reset: 'रीसेट करें',
    hint: 'संकेत',
    playAgain: 'पुनः खेलें',
    sanctuaryHome: 'शांति धाम मुख्य',
    checkSequence: 'क्रम की जांच करें',
    matched: 'मिलान हुआ',
    turns: 'बारी',
    round: 'चरण',
    nextRound: 'अगला चरण',
    question: 'प्रश्न',
    roundOf: 'चरण {round} / {total}',
    listenCarefully: 'ध्यान से सुनें...',
    yourTurnRhythm: 'अब आपकी बारी! लय को स्पर्श करें',
    harmonyAchieved: 'मधुर ताल संपन्न!',
    patternTapCompletedDesc: 'आपने तीनों संगीतमय लय बिल्कुल सही दोहराईं। आपकी एकाग्रता बेहतरीन है!',
    tapToReplayChimes: 'ध्वनियां पुनः सुनने के लिए स्पर्श करें',
    patternTapSub: 'मधुर ध्वनियों को सुनें और दोहराएं',
    memoryMatchSub: 'जानी-पहचानी वस्तुओं के जोड़े मिलाएं',
    findMatchingPairs: 'मिलते-जुलते 2 कार्ड ढूंढें!',
    matchedCount: 'मिले: {matched} / {total}',
    turnsCount: 'बारी: {turns}',
    wonderfulAchievement: 'अद्भुत सफलता!',
    memoryMatchCompletedDesc: 'आपने {moves} बारियों में सभी {total} जोड़े मिला दिए। आपकी स्मृति उज्ज्वल है!',
    dailyRoutineSequence: 'दैनिक दिनचर्या क्रम',
    dailyRoutineSub: 'सुबह की सुखद गतिविधियों को सही क्रम में व्यवस्थित करें',
    routinePerfectToast: 'सटीक क्रम! आपकी दिनचर्या पूरी तरह सामंजस्य में है।',
    routineTryAgainToast: 'अभी क्रम सही नहीं है। पुनः प्रयास करें!',
    routineMasteredTitle: 'सुखद दिनचर्या संपन्न!',
    routineMasteredDesc: 'आपकी समयबद्ध स्मृति संतुलित और तीव्र है।',
    objectRecognitionSub: 'परिचित वस्तुओं और चेहरों को पहचानें',
    questionOf: 'वस्तु {current} / {total}',
    identifyKeepsake: 'इस परिचित वस्तु को पहचानें:',
    identifyFamily: 'तस्वीर में परिवार का कौन सा सदस्य है?',
    wonderfulMemory: 'शानदार स्मृति!',
    objectRecognitionCompletedDesc: 'आपने {total} में से {score} वस्तुओं को सही पहचाना। सुखद यादें आनंद लाती हैं!',
    routineConfigTitle: 'दैनिक दिनचर्या खेल क्रम प्रबंधक',
    routineConfigSubtitle: 'अपने प्रियजन के दैनिक दिनचर्या स्मृति अभ्यास के लिए शीर्षक, विवरण और सही क्रम निर्धारित करें।',
    addStep: 'नया कार्य जोड़ें',
    saveRoutine: 'दिनचर्या क्रम सहेजें',
    resetDefaults: 'डिफ़ॉल्ट पर रीसेट करें',
    stepTitle: 'कार्य का शीर्षक',
    stepDesc: 'कार्य का विवरण',
    stepTime: 'समय',
    moveUp: 'ऊपर करें',
    moveDown: 'नीचे करें',
    deleteStep: 'हटाएं',

    // Reminders Widget
    todaysReminders: 'आज के स्मरण',
    medicationAndRoutine: 'दवाइयां और दिनचर्या',
    noRemindersToday: 'वर्तमान में कोई सक्रिय दवा या दिनचर्या अनुसूची नहीं है।',
    medicationCategory: 'दवा',
    hydrationCategory: 'जलपान',
    activityCategory: 'शारीरिक गतिविधि',
    mealCategory: 'भोजन',
    taken: 'ली गई',
    markTaken: 'पूर्ण चिह्नित करें',

    // Memories Widget
    cherishedMoment: 'अनमोल यादें',
    storyOfTheDay: 'आज की कहानी',
    openAlbum: 'एल्बम खोलें',
    familyAlbumTag: 'पारिवारिक एल्बम',
    askCaregiverPhotos: 'अपने देखभालकर्ता से परिवार की तस्वीरें और कहानियां जोड़ने का अनुरोध करें।',
    exploreAlbum: 'एल्बम देखें',

    // Caregiver Navigation & Overview
    caregiverOverview: 'अवलोकन',
    cognitiveTrends: 'संज्ञानात्मक रुझान',
    clinicalReports: 'क्लिनिकल रिपोर्ट',
    safetyAlerts: 'सुरक्षा सूचनाएं',
    gameConfig: 'खेल सेटिंग्स',
    medicineSchedule: 'दवा समय सारणी',
    actionHub: 'देखभालकर्ता केंद्र',
    patientStatusAge: 'आयु',
    activeMonitoringSince: 'सक्रिय निगरानी जनवरी 2026 से',
    lastActive: 'अंतिम सक्रियता: आज सुबह 09:15 बजे',
    cognitiveIndexTitle: 'संज्ञानात्मक सूचकांक (MMSE)',
    gameAdherenceTitle: 'दैनिक खेल अनुपालन',
    medicationComplianceTitle: 'दवा अनुपालन',
    anomalyRiskTitle: 'जोखिम सूचकांक',
    cognitiveDomainPerf: 'संज्ञानात्मक क्षमता प्रदर्शन',
    cognitiveDomainDesc: '28 दिनों के दैनिक स्मृति खेलों पर आधारित मूल्यांकन',
    detailedAnalytics: 'विस्तृत विश्लेषण',
    recentAlertsTitle: 'हालिया सुरक्षा एवं असामान्यता अलर्ट',
    addPatientTitle: 'प्रियजन को जोड़ें',
    patientNameLabel: 'मरीज़ का नाम',
    patientAgeLabel: 'आयु',
    fourDigitPinLabel: '4-अंकीय पिन',
    nativeLanguageLabel: 'मातृभाषा',
    cognitiveStageLabel: 'संज्ञानात्मक चरण',
  },

  as: {
    // Nav & Common (Assamese)
    todayHub: 'আজিৰ কেন্দ্ৰ',
    familyAlbum: 'পৰিয়ালৰ এলবাম',
    reminders: 'সোঁৱৰণী',
    myProfile: 'মোৰ প্ৰফাইল',
    caregiverPortal: 'যত্নশীলৰ প’ৰ্টেল',
    seniorSanctuary: 'জ্যেষ্ঠজনৰ আশ্ৰয়',
    logout: 'প্ৰস্থান কৰক',
    readSummary: 'সাৰাংশ শুনক',
    listen: 'শুনক',
    read: 'পঢ়ক',
    readAloud: 'পঢ়ি শুনক',
    listening: 'শুনি থকা হৈছে...',
    playNow: 'এতিয়াই খেলক',
    replay: 'পুনৰ খেলক',
    readyToPlay: 'খেলিবলৈ প্ৰস্তুত',
    completed: 'সম্পূৰ্ণ হ’ল',
    score: 'নম্বৰ',
    save: 'সংৰক্ষণ কৰক',
    cancel: 'বাতিল কৰক',
    close: 'বন্ধ কৰক',
    back: 'উভতি যাওক',
    viewAll: 'সকলো চাওক',
    acknowledge: 'স্বীকাৰ কৰক',
    daysConsistent: 'দিন নিয়মীয়া',
    activitiesDone: 'কাৰ্যকলাপ সম্পন্ন',
    language: 'ভাষা',
    selectLanguage: 'ভাষা বাছনি কৰক',
    visionScale: 'দৃষ্টি স্কেল',
    highContrast: 'উচ্চ বৈপৰীত্য',

    // Greetings & Sanctuary Phases
    goodMorning: 'শুভ প্ৰভাত',
    goodAfternoon: 'শুভ আবেলি',
    goodEvening: 'শুভ সন্ধিয়া',
    goodNight: 'শুভ ৰাত্ৰি',
    morningSanctuary: 'প্ৰভাতী আশ্ৰয়',
    afternoonSanctuary: 'আবেলিৰ আশ্ৰয়',
    eveningSanctuary: 'সন্ধিয়াৰ আশ্ৰয়',
    nightSanctuary: 'নিশাৰ আশ্ৰয়',

    // Patient Home
    patientWelcomeSummary: 'সময় লওক আৰু আজিৰ শান্ত কাৰ্যকলাপ উপভোগ কৰক। আপোনাৰ ধাৰাবাহিকতা অক্ষুণ্ণ ৰাখক!',
    patientCompletedSummary: 'আপুনি আজি {total} টাৰ ভিতৰত {completed} টা কাৰ্যকলাপ সম্পন্ন কৰিছে। আপোনাৰ ধাৰাবাহিকতা বৰ্তাই ৰাখক!',
    voiceTodaySummary: '{greeting} {name} ডাঙৰীয়া। {city}ত আজিৰ দিনটো অতি শান্তিময়। আপুনি {completed} টা মগজুৰ খেল খেলিছে আৰু {reminders} টা সোঁৱৰণী বাকী আছে।',
    todaysBrainActivities: 'আজিৰ মগজুৰ কাৰ্যকলাপ',
    brainActivitiesSubtitle: 'কোনো মানসিক চাপ নোহোৱাকৈ সহজ আৰু আনন্দদায়ক স্মৃতিৰ অনুশীলন।',
    brainPromptVoice: 'এইসমূহ আজিৰ বাবে আপোনাৰ মগজুৰ অনুশীলন। খেলিবলৈ যিকোনো এটা বাছক।',

    // Game Titles & Descriptions
    memoryMatchTitle: 'স্মৃতি মিলোৱা খেল',
    memoryMatchDesc: 'পৱিত্ৰ চাকি, ফুল আৰু চিনাকি বস্তুবোৰ সঠিকভাৱে মিলাওক।',
    memoryMatchVoice: 'স্মৃতি মিলোৱা খেল। চিনাকি ছবিবোৰৰ যোৰ মিলাবলৈ স্পর্শ কৰক।',
    patternTapTitle: 'সুৰ আৰু ধ্বনি খেল',
    patternTapDesc: 'কোমল ছন্দ অনুসৰণ কৰি জিলিকি থকা শিলবোৰত স্পর্শ কৰক।',
    patternTapVoice: 'সুৰ আৰু ছন্দৰ খেল। মিঠা ধ্বনিৰ ক্ৰম অনুসৰণ কৰক।',
    dailyRoutineTitle: 'দৈনন্দিন নিয়ম সজোৱা',
    dailyRoutineDesc: 'ৰাতিপুৱাৰ পূজা, চাহ-জলপান আৰু ফুৰিবলৈ যোৱা কামবোৰ শৃংখলাবদ্ধ কৰক।',
    dailyRoutineVoice: 'দৈনন্দিন কামৰ খেল। আপোনাৰ পুৱাৰ কামবোৰ ক্ৰম অনুসাৰে সজাওক।',
    objectRecTitle: 'মুখমণ্ডল আৰু বস্তু চিনাক্তকৰণ',
    objectRecDesc: 'পৰিয়ালৰ মৰমৰ মুখ আৰু চিনাকি বস্তুবোৰ মনত পেলাওক।',
    objectRecVoice: 'মুখ আৰু বস্তু চিনাক্ত কৰাৰ খেল। পৰিয়ালৰ সদস্যসকলক মনত পেলাওক।',

    // Game Common Controls & Dialogs
    guide: 'নিৰ্দেশনা',
    reset: 'ৰিচেট কৰক',
    hint: 'ইংগিত',
    playAgain: 'পুনৰ খেলক',
    sanctuaryHome: 'শান্তিধাম মূল',
    checkSequence: 'শৃংখলা পৰীক্ষা কৰক',
    matched: 'মিলিল',
    turns: 'বাৰ',
    round: 'স্তৰ',
    nextRound: 'পৰৱৰ্তী স্তৰ',
    question: 'প্ৰশ্ন',
    roundOf: 'স্তৰ {round} / {total}',
    listenCarefully: 'মনোযোগেৰে শুনক...',
    yourTurnRhythm: 'এতিয়া আপোনাৰ পাল! সুৰ স্পৰ্শ কৰক',
    harmonyAchieved: 'সুৰৰ সামঞ্জস্য সফল হ’ল!',
    patternTapCompletedDesc: 'আপুনি তিনিওটা সুৰ নিখুঁতভাৱে পুনৰাবৃত্তি কৰিলে। আপোনাৰ মনোযোগ তীক্ষ্ণ!',
    tapToReplayChimes: 'সুৰ পুনৰ শুনিবলৈ স্পৰ্শ কৰক',
    patternTapSub: 'সুৰ শুনক আৰু স্পৰ্শ কৰি দোহাৰক',
    memoryMatchSub: 'চিনাকি সামগ্ৰীৰ যোৰ মিলাওক',
    findMatchingPairs: 'মিলা ২ খন কাৰ্ড বাছক!',
    matchedCount: 'মিলিল: {matched} / {total}',
    turnsCount: 'বাৰ: {turns}',
    wonderfulAchievement: 'অপূৰ্ব সাফল্য!',
    memoryMatchCompletedDesc: 'আপুনি {moves} বাৰতে সকলো {total} যোৰ মিলালে। আপোনাৰ স্মৃতিশক্তি উজ্জ্বল!',
    dailyRoutineSequence: 'দৈনন্দিন নিয়মৰ শৃংখলা',
    dailyRoutineSub: 'ৰাতিপুৱাৰ কামবোৰ সঠিক ক্ৰমত সজাওক',
    routinePerfectToast: 'সঠিক ক্ৰম! আপোনাৰ দৈনিক নিয়ম অতি সুন্দৰ।',
    routineTryAgainToast: 'ক্ৰমটো সম্পূৰ্ণ সঠিক হোৱা নাই। পুনৰ চেষ্টা কৰক!',
    routineMasteredTitle: 'দৈনন্দিন নিয়ম সফলভাৱে সম্পন্ন!',
    routineMasteredDesc: 'আপোনাৰ সময় জ্ঞান আৰু স্মৃতিশক্তি অতি সতেজ।',
    objectRecognitionSub: 'চিনাকি সামগ্ৰী আৰু মুখবোৰ চিনাক্ত কৰক',
    questionOf: 'সামগ্ৰী {current} / {total}',
    identifyKeepsake: 'এই চিনাকি বস্তুটো চিনাক্ত কৰক:',
    identifyFamily: 'ছবিখনত পৰিয়ালৰ কোন সদস্য আছে?',
    wonderfulMemory: 'চমৎকাৰ স্মৃতি!',
    objectRecognitionCompletedDesc: 'আপুনি {total} টাৰ ভিতৰত {score} টা সঠিকভাৱে চিনাক্ত কৰিলে। সুখদ স্মৃতিবোৰে আনন্দ দিয়ে!',
    routineConfigTitle: 'দৈনন্দিন নিয়ম খেলৰ শৃংখলা ব্যৱস্থাপক',
    routineConfigSubtitle: 'আপোনাৰ আপোনজনৰ বাবে দৈনিক কামৰ নাম, বিৱৰণ আৰু সঠিক ক্ৰম নিৰ্ধাৰণ কৰক।',
    addStep: 'নতুন কাম যোগ কৰক',
    saveRoutine: 'নিয়মৰ ক্ৰম সংৰক্ষণ কৰক',
    resetDefaults: 'পূৰ্বনিৰ্ধাৰিতলৈ উভতাওক',
    stepTitle: 'কামৰ শিৰোনাম',
    stepDesc: 'কামৰ বিৱৰণ',
    stepTime: 'সময়',
    moveUp: 'ওপৰলৈ নিয়ক',
    moveDown: 'তললৈ নিয়ক',
    deleteStep: 'মচক',

    // Reminders Widget
    todaysReminders: 'আজিৰ সোঁৱৰণীসমূহ',
    medicationAndRoutine: 'ঔষধ আৰু দৈনন্দিন নিয়ম',
    noRemindersToday: 'বৰ্তমান কোনো ঔষধ বা নিয়মীয়া সোঁৱৰণী নিৰ্ধাৰণ কৰা হোৱা নাই।',
    medicationCategory: 'ঔষধ',
    hydrationCategory: 'পানী খোৱা',
    activityCategory: 'খোজ কঢ়া',
    mealCategory: 'আহাৰ',
    taken: 'খোৱা হ’ল',
    markTaken: 'খোৱা বুলি চিহ্নিত কৰক',

    // Memories Widget
    cherishedMoment: 'মৰমৰ স্মৃতি',
    storyOfTheDay: 'আজিৰ বিশেষ কাহিনী',
    openAlbum: 'এলবাম খোলক',
    familyAlbumTag: 'পৰিয়ালৰ এলবাম',
    askCaregiverPhotos: 'আপোনাৰ পৰিয়ালৰ যত্নশীলক মৰমৰ ছবি আৰু কাহিনী সংযোগ কৰিবলৈ কওক।',
    exploreAlbum: 'এলবাম চাওক',

    // Caregiver Navigation & Overview
    caregiverOverview: 'অৱলোকন',
    cognitiveTrends: 'স্মৃতিৰ গতিধাৰা',
    clinicalReports: 'চিকিৎসা প্ৰতিবেদন',
    safetyAlerts: 'সুৰক্ষা সতৰ্কবাৰ্তা',
    gameConfig: 'খেলৰ ছেটিংছ',
    medicineSchedule: 'ঔষধৰ সময়সূচী',
    actionHub: 'যত্নশীলৰ কাৰ্য্যকেন্দ্ৰ',
    patientStatusAge: 'বয়স',
    activeMonitoringSince: '২০২৬ চনৰ জানুৱাৰীৰ পৰা সক্ৰিয় নিৰীক্ষণ',
    lastActive: 'সক্ৰিয়তা: আজি পুৱা ০৯:১৫ বজাত',
    cognitiveIndexTitle: 'স্মৃতিশক্তি সূচক (MMSE)',
    gameAdherenceTitle: 'দৈনিক খেল অনুপালন',
    medicationComplianceTitle: 'ঔষধ গ্ৰহণ অনুপালন',
    anomalyRiskTitle: 'আশংকা সূচক',
    cognitiveDomainPerf: 'স্মৃতি আৰু মগজুৰ বিভিন্ন দিশ',
    cognitiveDomainDesc: '২৮ দিনৰ দৈনিক স্মৃতি খেলৰ ভিত্তিত মূল্যায়ন',
    detailedAnalytics: 'বিশদ তথ্য',
    recentAlertsTitle: 'শেহতীয়া সুৰক্ষা সতৰ্কবাৰ্তা',
    addPatientTitle: 'আপোনজনক সংযোগ কৰক',
    patientNameLabel: 'ৰোগীৰ নাম',
    patientAgeLabel: 'বয়স',
    fourDigitPinLabel: '৪-অংকৰ পিন',
    nativeLanguageLabel: 'মাতৃভাষা',
    cognitiveStageLabel: 'স্মৃতিৰ অৱস্থা',
  },

  bn: {
    // Nav & Common (Bengali)
    todayHub: 'আজকের কেন্দ্র',
    familyAlbum: 'পারিবারিক অ্যালবাম',
    reminders: 'স্মরণ করিকা',
    myProfile: 'আমার প্রোফাইল',
    caregiverPortal: 'পরিচর্যাকারীর পোর্টাল',
    seniorSanctuary: 'প্রবীণদের শান্তিধাম',
    logout: 'লগ আউট',
    readSummary: 'সারাংশ শুনুন',
    listen: 'শুনুন',
    read: 'পড়ুন',
    readAloud: 'পড়ে শোনান',
    listening: 'শোনাচ্ছে...',
    playNow: 'এখনই খেলুন',
    replay: 'আবার খেলুন',
    readyToPlay: 'খেলার জন্য প্রস্তুত',
    completed: 'সম্পূর্ণ হয়েছে',
    score: 'স্কোর',
    save: 'সংরক্ষণ করুন',
    cancel: 'বাতিল করুন',
    close: 'বন্ধ করুন',
    back: 'ফিরে যান',
    viewAll: 'সব দেখুন',
    acknowledge: 'স্বীকার করুন',
    daysConsistent: 'দিন নিয়মিত',
    activitiesDone: 'কাজ সম্পূর্ণ',
    language: 'ভাষা',
    selectLanguage: 'ভাষা নির্বাচন করুন',
    visionScale: 'দৃষ্টি স্কেল',
    highContrast: 'উচ্চ বৈসাদৃশ্য',

    // Greetings & Sanctuary Phases
    goodMorning: 'সুপ্রভাত',
    goodAfternoon: 'শুভ অপরাহ্ন',
    goodEvening: 'শুভ সন্ধ্যা',
    goodNight: 'শুভ রাত্রি',
    morningSanctuary: 'প্রভাতী শান্তিধাম',
    afternoonSanctuary: 'অপরাহ্ন শান্তিধাম',
    eveningSanctuary: 'সন্ধ্যা শান্তিধাম',
    nightSanctuary: 'রাতের শান্তিধাম',

    // Patient Home
    patientWelcomeSummary: 'ধীরেসুস্থে সময় নিন এবং আপনার আনন্দদায়ক অনুশীলনগুলি উপভোগ করুন। আপনার ধারাবাহিকতা বজায় রাখুন!',
    patientCompletedSummary: 'আপনি আজ {total} টির মধ্যে {completed} টি ক্রিয়াকলাপ সম্পন্ন করেছেন। আপনার ধারা অব্যাহত রাখুন!',
    voiceTodaySummary: '{greeting} {name} বাবু। {city}-তে আজকের দিনটি শান্তিময়। আপনি {completed} টি মস্তিষ্কের খেলা সম্পন্ন করেছেন এবং {reminders} টি অনুস্মারক নির্ধারিত রয়েছে।',
    todaysBrainActivities: 'আজকের মস্তিষ্কের ব্যায়াম',
    brainActivitiesSubtitle: 'কোনো চাপ ছাড়াই মৃদু এবং আনন্দময় স্মৃতির ব্যায়াম।',
    brainPromptVoice: 'আজকের জন্য এইগুলো আপনার মস্তিষ্কের অনুশীলন। খেলতে যেকোনো কার্ড স্পর্শ করুন।',

    // Game Titles & Descriptions
    memoryMatchTitle: 'স্মৃতি মেলানোর খেলা',
    memoryMatchDesc: 'পবিত্র প্রদীপ, ফুল এবং পরিচিত জিনিসগুলি সঠিকভাবে মেলান।',
    memoryMatchVoice: 'স্মৃতি মেলানোর খেলা। পরিচিত ছবির জোড়া মেলাতে স্পর্শ করুন।',
    patternTapTitle: 'ছন্দ ও সুরের খেলা',
    patternTapDesc: 'মৃদু সুরের ছন্দ অনুসরণ করে উজ্জ্বল পাথরগুলোতে স্পর্শ করুন।',
    patternTapVoice: 'ছন্দ ও সুরের খেলা। মিষ্টি সুরের ক্রমটি অনুসরণ করুন।',
    dailyRoutineTitle: 'দৈনন্দিন রুটিন সাজানো',
    dailyRoutineDesc: 'সকালের পূজা, প্রাতরাশ এবং হাঁটার কাজগুলি সঠিক ক্রমে সাজান।',
    dailyRoutineVoice: 'দৈনন্দিন রুটিনের খেলা। সকালের কাজগুলো পর পর সাজান।',
    objectRecTitle: 'মুখ ও জিনিসপত্র চেনা',
    objectRecDesc: 'পরিবারের আপনজনদের প্রিয় মুখ ও নিত্যব্যবহার্য জিনিসগুলো স্মরণ করুন।',
    objectRecVoice: 'মুখ ও জিনিসপত্র চেনার খেলা। প্রিয়জনদের চিনতে চেষ্টা করুন।',

    // Game Common Controls & Dialogs
    guide: 'নির্দেশনা',
    reset: 'রিসেট করুন',
    hint: 'ইঙ্গিত',
    playAgain: 'আবার খেলুন',
    sanctuaryHome: 'শান্তিধাম হোম',
    checkSequence: 'ক্রম পরীক্ষা করুন',
    matched: 'মিলেছে',
    turns: 'বার',
    round: 'পর্ব',
    nextRound: 'পরবর্তী পর্ব',
    question: 'প্রশ্ন',
    roundOf: 'পর্ব {round} / {total}',
    listenCarefully: 'মনোযোগ দিয়ে শুনুন...',
    yourTurnRhythm: 'এবার আপনার পালা! সুরে স্পর্শ করুন',
    harmonyAchieved: 'সুরের সামঞ্জস্য সফল হলো!',
    patternTapCompletedDesc: 'আপনি তিনটি সুরের ছন্দই নিখুঁতভাবে পুনরাবৃত্তি করেছেন। আপনার মনোযোগ চমৎকার!',
    tapToReplayChimes: 'সুর পুনরায় শুনতে স্পর্শ করুন',
    patternTapSub: 'সুর শুনুন এবং স্পর্শ করে পুনরাবৃত্তি করুন',
    memoryMatchSub: 'পরিচিত জিনিসের জোড়া মেলান',
    findMatchingPairs: 'মিলে যাওয়া ২টি কার্ড খুঁজুন!',
    matchedCount: 'মিলেছে: {matched} / {total}',
    turnsCount: 'বার: {turns}',
    wonderfulAchievement: 'চমৎকার সাফল্য!',
    memoryMatchCompletedDesc: 'আপনি {moves} বারে সমস্ত {total} জোড়া মিলিয়েছেন। আপনার স্মৃতিশক্তি উজ্জ্বল!',
    dailyRoutineSequence: 'প্রতিদিনের রুটিনের পর্যায়ক্রম',
    dailyRoutineSub: 'সকালের কাজগুলো সুন্দর ক্রমে সাজান',
    routinePerfectToast: 'সঠিক ক্রম! আপনার দৈনন্দিন ছন্দ চমৎকার।',
    routineTryAgainToast: 'ক্রমটি এখনো পুরোপুরি ঠিক হয়নি। আবার চেষ্টা করুন!',
    routineMasteredTitle: 'দৈনন্দিন রুটিন সফলভাবে সম্পন্ন!',
    routineMasteredDesc: 'আপনার সময়জ্ঞান ও স্মৃতিশক্তি অত্যন্ত সতেজ।',
    objectRecognitionSub: 'পরিচিত জিনিস ও মুখগুলো শনাক্ত করুন',
    questionOf: 'জিনিস {current} / {total}',
    identifyKeepsake: 'এই পরিচিত জিনিসটি শনাক্ত করুন:',
    identifyFamily: 'ছবিতে পরিবারের কোন সদস্য রয়েছেন?',
    wonderfulMemory: 'চমৎকার স্মৃতি!',
    objectRecognitionCompletedDesc: 'আপনি {total} টির মধ্যে {score} টি সঠিকভাবে শনাক্ত করেছেন। সুন্দর স্মৃতি আনন্দ বয়ে আনে!',
    routineConfigTitle: 'প্রতিদিনের রুটিন গেমের পর্যায়ক্রম ব্যবস্থাপক',
    routineConfigSubtitle: 'আপনার প্রিয়জনের জন্য দৈনন্দিন কাজের নাম, বিবরণ এবং সঠিক ক্রম নির্ধারণ করুন।',
    addStep: 'নতুন কাজ যোগ করুন',
    saveRoutine: 'রুটিনের ক্রম সংরক্ষণ করুন',
    resetDefaults: 'ডিফল্ট অবস্থায় ফেরান',
    stepTitle: 'কাজের শিরোনাম',
    stepDesc: 'কাজের বিবরণ',
    stepTime: 'সময়',
    moveUp: 'উপরে তুলুন',
    moveDown: 'নিচে নামান',
    deleteStep: 'মুছুন',

    // Reminders Widget
    todaysReminders: 'আজকের অনুস্মারক',
    medicationAndRoutine: 'ওষুধ এবং দৈনন্দিন রুটিন',
    noRemindersToday: 'বর্তমানে কোনো ওষুধ বা অনুস্মারক নির্ধারিত নেই।',
    medicationCategory: 'ওষুধ',
    hydrationCategory: 'জলপান',
    activityCategory: 'হাঁটাচলা',
    mealCategory: 'খাবার',
    taken: 'গ্রহণ করা হয়েছে',
    markTaken: 'গৃহীত হিসেবে চিহ্নিত করুন',

    // Memories Widget
    cherishedMoment: 'মধুর স্মৃতি',
    storyOfTheDay: 'আজকের বিশেষ গল্প',
    openAlbum: 'অ্যালবাম খুলুন',
    familyAlbumTag: 'পারিবারিক অ্যালবাম',
    askCaregiverPhotos: 'পরিবারের প্রিয় ছবি ও গল্প যুক্ত করার জন্য আপনার পরিচর্যাকারীকে বলুন।',
    exploreAlbum: 'অ্যালবাম দেখুন',

    // Caregiver Navigation & Overview
    caregiverOverview: 'সারসংক্ষেপ',
    cognitiveTrends: 'স্মৃতিশক্তির অগ্রগতি',
    clinicalReports: 'ক্লিনিকাল রিপোর্ট',
    safetyAlerts: 'সুরক্ষা সতর্কতা',
    gameConfig: 'খেলার সেটিংস',
    medicineSchedule: 'ওষুধের সময়সূচি',
    actionHub: 'পরিচর্যাকারীর কেন্দ্র',
    patientStatusAge: 'বয়স',
    activeMonitoringSince: '২০২৬ সালের জানুয়ারি থেকে সক্রিয় পর্যবেক্ষণ',
    lastActive: 'সর্বশেষ সক্রিয়: আজ সকাল ০৯:১৫ মিনিটে',
    cognitiveIndexTitle: 'জ্ঞানীয় সূচক (MMSE)',
    gameAdherenceTitle: 'দৈনিক খেলার নিয়মনিষ্ঠতা',
    medicationComplianceTitle: 'ওষুধ গ্রহণের নিয়মনিষ্ঠতা',
    anomalyRiskTitle: 'ঝুঁকি সূচক',
    cognitiveDomainPerf: 'মস্তিষ্কের বিভিন্ন দক্ষতার স্তর',
    cognitiveDomainDesc: '২৮ দিনের দৈনিক স্মৃতি খেলার ফলাফলের ওপর ভিত্তি করে',
    detailedAnalytics: 'বিস্তারিত পরিসংখ্যান',
    recentAlertsTitle: 'সাম্প্রতিক সতর্কতা ও অসঙ্গতি',
    addPatientTitle: 'প্রিয়জনকে যুক্ত করুন',
    patientNameLabel: 'রোগীর নাম',
    patientAgeLabel: 'বয়স',
    fourDigitPinLabel: '৪-সংখ্যার পিন',
    nativeLanguageLabel: 'মাতৃভাষা',
    cognitiveStageLabel: 'জ্ঞানীয় স্তর',
  },
};

/**
 * Helper to fetch translation string with interpolation support.
 * Example: t('patientCompletedSummary', 'hi', { completed: 2, total: 3 })
 */
export function t(key, lang = 'en', params = {}, defaultText = '') {
  const selectedDict = translations[lang] || translations.en;
  let text = selectedDict[key] || translations.en[key] || defaultText || key;

  if (params && typeof params === 'object') {
    Object.keys(params).forEach((paramKey) => {
      text = text.replace(new RegExp(`\\{${paramKey}\\}`, 'g'), params[paramKey]);
    });
  }

  return text;
}

/**
 * Automatically translates spoken text into the target language.
 * Checks for:
 * 1. Text already in native script (Devanagari or Bengali/Assamese) -> speaks as-is
 * 2. Exact matches in translations dictionary
 * 3. Known audio prompt phrases across the app
 * 4. Dynamic prompt patterns
 */
export function translateForSpeech(text, targetLang = 'en') {
  if (!text || targetLang === 'en') return text;

  const trimmed = String(text).trim();

  // If already in Devanagari (\u0900-\u097F) or Bengali/Assamese (\u0980-\u09FF)
  if (/[\u0900-\u097F\u0980-\u09FF]/.test(trimmed)) {
    return trimmed;
  }

  // 1. Direct translation key match
  if (translations[targetLang] && translations[targetLang][trimmed]) {
    return translations[targetLang][trimmed];
  }

  // 2. Exact match against English translation dictionary
  const enEntries = Object.entries(translations.en);
  for (const [key, enVal] of enEntries) {
    if (typeof enVal === 'string' && enVal.toLowerCase() === trimmed.toLowerCase()) {
      if (translations[targetLang] && translations[targetLang][key]) {
        return translations[targetLang][key];
      }
    }
  }

  // Common reminder terms for localized speech
  const reminderTerms = {
    'Morning Pills': { hi: 'सुबह की दवा', as: 'ৰাতিপুৱাৰ ঔষধ', bn: 'সকালের ওষুধ' },
    'Blood Pressure Check': { hi: 'रक्तचाप की जांच', as: 'ৰক্তচাপ পৰীক্ষা', bn: 'রক্তচাপ পরীক্ষা' },
    'Hydration': { hi: 'पानी पीना', as: 'পানী খোৱা', bn: 'জল পান' },
    'Water': { hi: 'पानी', as: 'পানী', bn: 'জল' },
    'Lunch': { hi: 'दोपहर का भोजन', as: 'দুপৰীয়াৰ আহাৰ', bn: 'দুপুরের খাবার' },
    'Dinner': { hi: 'रात का भोजन', as: 'ৰাতিৰ আহাৰ', bn: 'রাতের খাবার' },
    'Breakfast': { hi: 'नाश्ता', as: 'পুৱাৰ জলপান', bn: 'সকালের জলখাবার' },
    'Evening Tea': { hi: 'शाम की चाय', as: 'সন্ধিয়াৰ চাহ', bn: 'সন্ধ্যার চা' },
    'Afternoon Med': { hi: 'दोपहर की दवा', as: 'দুপৰীয়াৰ ঔষধ', bn: 'দুপুরের ওষুধ' },
    'Dinner Pills': { hi: 'रात की दवा', as: 'ৰাতিৰ ঔষধ', bn: 'রাতের ওষুধ' },
    'Bedtime': { hi: 'सोने का समय', as: 'শোৱাৰ সময়', bn: 'ঘুমানোর সময়' },
    'Medication': { hi: 'दवा', as: 'ঔষধ', bn: 'ওষুধ' },
    'Evening Walk': { hi: 'शाम की सैर', as: 'সন্ধিয়াৰ খোজ কঢ়া', bn: 'সন্ধ্যার হাঁটা' },
    'Gentle Walk': { hi: 'हल्की सैर', as: 'ধীৰ খোজ কঢ়া', bn: 'ধীর হাঁটা' },
  };

  const getTranslatedTerm = (rawTerm) => {
    const clean = (rawTerm || '').trim();
    for (const [k, v] of Object.entries(reminderTerms)) {
      if (clean.toLowerCase().includes(k.toLowerCase())) {
        return v[targetLang] || clean;
      }
    }
    return clean;
  };

  // 3. Known audio prompt phrases across the app
  const promptPhrases = {
    'Tap two cards to find matching sacred cultural symbols. Take your time.': {
      hi: 'पवित्र सांस्कृतिक प्रतीकों के जोड़े खोजने के लिए दो कार्डों को स्पर्श करें। आराम से खेलें।',
      as: 'সাংস্কৃতিক চিহ্নৰ যোৰ মিলাবলৈ দুখন কাৰ্ড স্পর্শ কৰক। কোনো খৰখেদা নকৰিব।',
      bn: 'সাংস্কৃতিক প্রতীকের জোড়া খুঁজে পেতে দুটি কার্ডে স্পর্শ করুন। ধীরে-সুস্থে খেলুন।',
    },
    'Watch the chime stones light up in gentle rhythm, then tap them in the exact same sequence.': {
      hi: 'कोमल लय में चमकते पत्थरों को देखें, फिर उसी क्रम में उन्हें स्पर्श करें।',
      as: 'কোমল সুৰত জিলিকি থকা শিলবোৰ চাওক, তাৰ পিছত একে ক্ৰমত স্পর্শ কৰক।',
      bn: 'সুর ও ছন্দে আলোকিত পাথরগুলো দেখুন, তারপর হুবহু একই ক্রমে স্পর্শ করুন।',
    },
    'Organize your daily routine in happy chronological order. Use the up and down arrows to arrange each activity.': {
      hi: 'अपनी दैनिक गतिविधियों को सही क्रम में व्यवस्थित करें। प्रत्येक गतिविधि को सही स्थान पर लगाने के लिए तीरों का उपयोग करें।',
      as: 'আপোনাৰ দৈনিক কামবোৰ সঠিক ক্ৰমত সজাওক। ক্ৰম ঠিক কৰিবলৈ কাঁড় চিন ব্যৱহাৰ কৰক।',
      bn: 'আপনার দৈনন্দিন কাজগুলি সঠিক ক্রমে সাজান। প্রতিটি কাজ সাজাতে তীরের চিহ্ন ব্যবহার করুন।',
    },
    'Look closely at the familiar photograph, then tap the name of the family member or keepsake.': {
      hi: 'परिचित तस्वीर को ध्यान से देखें, फिर परिवार के सदस्य या वस्तु के नाम पर स्पर्श करें।',
      as: 'চিনাকি ছবিখন ভালদৰে চাওক, তাৰ পিছত পৰিয়ালৰ সদস্য বা বস্তুটোৰ নামত স্পর্শ কৰক।',
      bn: 'পরিচিত ছবিটি ভালো করে দেখুন, তারপর পরিবারের সদস্য বা জিনিসটির নামে স্পর্শ করুন।',
    },
    'Cherished family album. Listen to heart-warming nostalgia audio stories narrated by your loved ones.': {
      hi: 'पारिवारिक एल्बम। अपने प्रियजनों द्वारा सुनाई गई अनमोल यादों की ऑडियो कहानियां सुनें।',
      as: 'পৰিয়ালৰ মৰমৰ এলবাম। আপোনজনৰ কণ্ঠত আপোনাৰ পুৰণি মধুৰ স্মৃতিৰ কাহিনী শুনক।',
      bn: 'পারিবারিক অ্যালবাম। প্রিয়জনদের কণ্ঠে পুরনো মধুর স্মৃতির অডিও গল্প শুনুন।',
    },
    'Here are your brain exercises for today. Tap any box to start playing.': {
      hi: 'यह आज के लिए आपके दिमागी अभ्यास हैं। खेलने के लिए किसी भी कार्ड पर स्पर्श करें।',
      as: 'এইসমূহ আজিৰ বাবে আপোনাৰ মগজুৰ অনুশীলন। খেলিবলৈ যিকোনো এটা বাছক।',
      bn: 'আজকের জন্য এইগুলো আপনার মস্তিষ্কের অনুশীলন। খেলতে যেকোনো কার্ড স্পর্শ করুন।',
    },
    'Please select the language you feel most comfortable speaking and listening to.': {
      hi: 'कृपया वह भाषा चुनें जिसमें आप बोलना और सुनना सबसे सहज महसूस करते हैं।',
      as: 'অনুগ্ৰহ কৰি সেই ভাষা বাছনি কৰক যিটো ভাষাত আপুনি কথা ক’বলৈ আৰু শুনিবলৈ আটাইতকৈ সহজ অনুভৱ কৰে।',
      bn: 'অনুগ্রহ করে সেই ভাষাটি নির্বাচন করুন যাতে আপনি কথা বলতে ও শুনতে সবচেয়ে স্বাচ্ছন্দ্যবোধ করেন।',
    },
    'Tap matching cards to exercise visual recall.': {
      hi: 'दृश्य स्मृति के अभ्यास के लिए मिलते-जुलते कार्डों को स्पर्श करें।',
      as: 'দৃশ্য স্মৃতিৰ অনুশীলনৰ বাবে মিলা কাৰ্ডবোৰ স্পর্শ কৰক।',
      bn: 'ভিজ্যুয়াল স্মৃতির অনুশীলনের জন্য মিলে যাওয়া কার্ডগুলি স্পর্শ করুন।',
    },
    'Listen and repeat musical patterns to enhance focus.': {
      hi: 'ध्यान और एकाग्रता बढ़ाने के लिए संगीतमय पैटर्न सुनें और दोहराएं।',
      as: 'মনোযোগ বৃদ্ধি কৰিবলৈ সুৰীয়া ক্ৰম শুনক আৰু পুনৰাবৃত্তি কৰক।',
      bn: 'মনোযোগ বাড়াতে সুরের ছন্দ শুনুন এবং পুনরাবৃত্তি করুন।',
    },
    'Identify comforting daily objects and cherished tools.': {
      hi: 'दैनिक जीवन की जानी-पहचानी वस्तुओं और प्रिय साधनों को पहचानें।',
      as: 'দৈনন্দিন জীৱনৰ চিনাকি বস্তু আৰু আপোন সামগ্ৰীবোৰ চিনাক্ত কৰক।',
      bn: 'দৈনন্দিন জীবনের পরিচিত জিনিস এবং প্রিয় সরঞ্জামগুলো শনাক্ত করুন।',
    },
    'Organize morning and evening routines in peaceful order.': {
      hi: 'सुबह और शाम की दिनचर्या को शांत व सही क्रम में व्यवस्थित करें।',
      as: 'ৰাতিপুৱা আৰু গধূলিৰ কামবোৰ শান্তভাৱে সঠিক ক্ৰমত সজাওক।',
      bn: 'সকাল এবং সন্ধ্যার কাজগুলো শান্ত ও সুন্দর ক্রমে সাজান।',
    },
    "Welcome back, Dad. You're doing great today. Here is your sanctuary overview.": {
      hi: 'पुनः स्वागत है! आप आज बहुत अच्छा कर रहे हैं। यहाँ आपका दैनिक सारांश है।',
      as: 'পুনৰ স্বাগতম! আপুনি আজি বৰ ভাল কাম কৰিছে। এইয়া আপোনাৰ দৈনন্দিন দৃশ্যপট।',
      bn: 'পুনরায় স্বাগতম! আপনি আজ খুব ভালো করছেন। এখানে আপনার সামগ্রিক সারসংক্ষেপ রয়েছে।',
    },
    'Your 7-day memory streak is shining bright! Consistency builds cognitive strength.': {
      hi: 'आपकी 7-दिवसीय स्मृति निरंतरता उज्ज्वल है! नियमित अभ्यास से स्मरण शक्ति मजबूत होती है।',
      as: 'আপোনাৰ ৭ দিনৰ স্মৃতি অভ্যাস অতি সুন্দৰ! নিয়মিত অভ্যাসে মনৰ শক্তি বঢ়ায়।',
      bn: 'আপনার ৭ দিনের স্মৃতির ধারাবাহিকতা উজ্জ্বল! নিয়মিত চর্চায় মানসিক শক্তি বৃদ্ধি পায়।',
    },
    'Family Album. Tap any photo to listen to voice stories narrated by your loved ones.': {
      hi: 'पारिवारिक एल्बम। अपने प्रियजनों द्वारा सुनाई गई आवाज की कहानियां सुनने के लिए किसी भी फोटो पर स्पर्श करें।',
      as: 'পৰিয়ালৰ এলবাম। আপোনজনৰ কণ্ঠত গল্প শুনিবলৈ যিকোনো ছবিত টেপ কৰক।',
      bn: 'পারিবারিক অ্যালবাম। প্রিয়জনদের কণ্ঠে গল্প শুনতে যেকোনো ছবিতে স্পর্শ করুন।',
    },
    'Testing SMARAN audio engine. Sound is crisp, slow, and clear for seniors.': {
      hi: 'स्मरण ऑडियो इंजन का परीक्षण। आवाज स्पष्ट, धीमी और वरिष्ठ नागरिकों के लिए सहज है।',
      as: 'স্মৰণ অডিঅ’ ব্যৱস্থাৰ পৰীক্ষণ। শব্দ স্পষ্ট, ধীৰ আৰু জ্যেষ্ঠসকলৰ বাবে সহজ।',
      bn: 'স্মরণ অডিও ব্যবস্থার পরীক্ষা। শব্দ স্পষ্ট, ধীর এবং প্রবীণদের জন্য সহজবোধ্য।',
    },
    'Set your text size so you can read comfortably without eye strain.': {
      hi: 'अपने अक्षरों का आकार चुनें ताकि आप बिना आंखों पर जोर डाले आराम से पढ़ सकें।',
      as: 'আপোনাৰ আখৰৰ আকাৰ বাছক যাতে চকুত কষ্ট নোপোৱাকৈ সহজে পঢ়িব পাৰে।',
      bn: 'আপনার লেখার আকার বেছে নিন যাতে চোখে চাপ না দিয়ে স্বাচ্ছন্দ্যে পড়তে পারেন।',
    },
    "We've set up your sanctuary. Everything is ready for a calm, joyful day.": {
      hi: 'हमने आपका शांति धाम तैयार कर दिया है। एक शांत और सुखद दिन के लिए सब कुछ तैयार है।',
      as: 'আমি আপোনাৰ শান্তি ধাম সাজু কৰিছোঁ। এটি শান্ত আৰু আনন্দময় দিনৰ বাবে সকলো প্ৰস্তুত।',
      bn: 'আমরা আপনার শান্তি নিকেতন প্রস্তুত করেছি। একটি শান্ত ও আনন্দময় দিনের জন্য সবকিছু তৈরি।',
    },
    'This page is not found. Please tap the green button to return to your home sanctuary.': {
      hi: 'यह पृष्ठ नहीं मिला। कृपया अपने शांति धाम में लौटने के लिए हरा बटन दबाएं।',
      as: 'এই পৃষ্ঠাটো পোৱা নগল। অনুগ্ৰহ কৰি আপোনাৰ শান্তি ধামলৈ ঘূৰি যাবলৈ সেউজীয়া বুটামটো টিপক।',
      bn: 'এই পৃষ্ঠাটি পাওয়া যায়নি। আপনার শান্তি নিকেতনে ফিরে যেতে সবুজ বোতামটি স্পর্শ করুন।',
    },
    'Welcome to SMARAN Senior Sanctuary. We are here to support your peaceful daily journey.': {
      hi: 'स्मरण वरिष्ठ शांति धाम में आपका स्वागत है। हम आपकी सुखद दैनिक यात्रा में सहयोग के लिए समर्पित हैं।',
      as: 'স্মৰণ জ্যেষ্ঠজনৰ আশ্ৰয়লৈ স্বাগতম। আপোনাৰ শান্তিময় যাত্ৰাত সহায় কৰিবলৈ আমি সদায় সাজু।',
      bn: 'স্মরণ সিনিয়র স্যাঙ্কচুয়ারিতে স্বাগতম। আপনার শান্তিময় প্রতিদিনের পথচলায় আমরা সর্বদা সাথে আছি।',
    },
    'Welcome to SMARAN': {
      hi: 'स्मरण में आपका स्वागत है',
      as: 'স্মৰণলৈ আপোনাক স্বাগতম',
      bn: 'স্মরণে আপনাকে স্বাগতম',
    },
  };

  for (const [enText, map] of Object.entries(promptPhrases)) {
    if (
      trimmed.toLowerCase() === enText.toLowerCase() ||
      trimmed.toLowerCase().includes(enText.toLowerCase()) ||
      enText.toLowerCase().includes(trimmed.toLowerCase())
    ) {
      if (map[targetLang]) return map[targetLang];
    }
  }

  // 4. Regex Pattern Matching for Dynamic Prompts

  // Greeting & sanctuary overview summary
  if (/(?:Good morning|Good afternoon|Good evening|Welcome back).*?(?:Today is|sanctuary overview|reminders scheduled|doing great)/i.test(trimmed)) {
    if (targetLang === 'hi') return 'शुभ दिन! आज आपके सभी स्मरण और दिमागी अभ्यास तैयार हैं। शांत भाव से आनंद लें।';
    if (targetLang === 'as') return 'শুভ দিন! আজি আপোনাৰ সকলো সোঁৱৰণী আৰু মগজুৰ অনুশীলন সাজু আছে। আনন্দৰে উপভোগ কৰক।';
    if (targetLang === 'bn') return 'শুভ দিন! আজ আপনার সমস্ত অনুস্মারক ও মস্তিষ্কের ব্যায়াম প্রস্তুত। শান্তভাবে উপভোগ করুন।';
  }

  // Welcome [Name]. Explore your daily activities...
  if (/Welcome (.*?)\.? Explore your daily activities/i.test(trimmed)) {
    if (targetLang === 'hi') return 'स्मरण में आपका स्वागत है। अपनी दैनिक गतिविधियों, पारिवारिक यादों और स्मरण पत्रों को देखें।';
    if (targetLang === 'as') return 'স্মৰণলৈ আপোনাক স্বাগতম। আপোনাৰ দৈনন্দিন কাম, পৰিয়ালৰ স্মৃতি আৰু সোঁৱৰণীবোৰ চাওক।';
    if (targetLang === 'bn') return 'স্মরণে আপনাকে স্বাগতম। আপনার প্রতিদিনের কাজ, পরিবারের স্মৃতি ও অনুস্মারকগুলো দেখুন।';
  }

  // Memory story: This is [person], your loving [rel]. Here is their story: [story]
  const memoryMatch = trimmed.match(/This is (.*?), your loving (.*?)\. Here is their story:\s*(.*)/i);
  if (memoryMatch) {
    const [, name, rel, story] = memoryMatch;
    if (targetLang === 'hi') return `यह आपके प्रिय ${rel}, ${name} हैं। उनकी यह कहानी सुनें: ${story}`;
    if (targetLang === 'as') return `এইয়া আপোনাৰ মৰমৰ ${rel}, ${name}। তেওঁলোকৰ কাহিনী শুনক: ${story}`;
    if (targetLang === 'bn') return `ইনি আপনার স্নেহময় ${rel}, ${name}। তাঁদের গল্পটি শুনুন: ${story}`;
  }

  // Profile: Profile settings for [Name]. You have kept a [N] day consistent streak.
  const profileMatch = trimmed.match(/Profile settings for (.*?)\. You have kept a (.*?) day consistent streak/i);
  if (profileMatch) {
    const [, name, days] = profileMatch;
    if (targetLang === 'hi') return `${name} के लिए प्रोफ़ाइल। आपने ${days} दिनों की निरंतरता बनाए रखी है।`;
    if (targetLang === 'as') return `${name}ৰ বাবে প্ৰফাইল। আপুনি ${days} দিনৰ ধাৰাবাহিকতা অক্ষুণ্ণ ৰাখিছে।`;
    if (targetLang === 'bn') return `${name}-এর জন্য প্রোফাইল। আপনি ${days} দিনের ধারাবাহিকতা বজায় রেখেছেন।`;
  }

  // Reminder with completion: Reminder: [title] at [time]. Tap Check-in when completed.
  const reminderCompMatch = trimmed.match(/Reminder:\s*(.*?)\s*at\s*(.*?)\.\s*Tap Check-in when completed/i);
  if (reminderCompMatch) {
    const [, rawTitle, time] = reminderCompMatch;
    const title = getTranslatedTerm(rawTitle);
    if (targetLang === 'hi') return `याद दिलाएं: ${time} पर ${title}। पूरा होने पर चेक-इन दबाएं।`;
    if (targetLang === 'as') return `সোঁৱৰণী: ${time} বজাত ${title}। সম্পূৰ্ণ হ’লে চেক-ইন বাছক।`;
    if (targetLang === 'bn') return `অনুস্মারক: ${time}-এ ${title}। সম্পন্ন হলে চেক-ইন চাপুন।`;
  }

  // Simple Reminder: Reminder: [title] at [time]
  const remSimpleMatch = trimmed.match(/Reminder:\s*(.*?)\s*at\s*(.*?)\.?$/i);
  if (remSimpleMatch) {
    const [, rawTitle, time] = remSimpleMatch;
    const title = getTranslatedTerm(rawTitle);
    if (targetLang === 'hi') return `याद दिलाएं: ${time} पर ${title}।`;
    if (targetLang === 'as') return `সোঁৱৰণী: ${time} বজাত ${title}।`;
    if (targetLang === 'bn') return `অনুস্মারক: ${time}-এ ${title}।`;
  }

  // Alarm modal: Attention dear, it is [time]. Time for [title].
  const alarmMatch = trimmed.match(/(?:Attention dear,\s*)?it is (.*?)\.\s*Time for (.*?)\.?$/i);
  if (alarmMatch) {
    const [, time, rawTitle] = alarmMatch;
    const title = getTranslatedTerm(rawTitle);
    if (targetLang === 'hi') return `ध्यान दें, ${time} बज चुके हैं। ${title} का समय हो गया है।`;
    if (targetLang === 'as') return `মনোযোগ দিয়ক, এতিয়া ${time} বাজিছে। ${title}ৰ সময় হ’ল।`;
    if (targetLang === 'bn') return `মনোযোগ দিন, এখন ${time} বাজে। ${title}-এর সময় হয়েছে।`;
  }

  // Caregiver preview: [Name], it is time for [title]. Please take it with a glass of water.
  const waterMatch = trimmed.match(/(.*?),?\s*it is time for (.*?)\.\s*Please take it with a glass of water\./i);
  if (waterMatch) {
    const [, name, rawTitle] = waterMatch;
    const title = getTranslatedTerm(rawTitle);
    if (targetLang === 'hi') return `${name}, ${title} का समय हो गया है। कृपया इसे एक गिलास पानी के साथ लें।`;
    if (targetLang === 'as') return `${name}, ${title}ৰ সময় হ’ল। অনুগ্ৰহ কৰি এগিলাছ পানীৰ সৈতে লওক।`;
    if (targetLang === 'bn') return `${name}, ${title}-এর সময় হয়েছে। অনুগ্রহ করে এটি এক গ্লাস জলের সাথে গ্রহণ করুন।`;
  }

  // Time for ...
  if (trimmed.startsWith('Time for ')) {
    const item = getTranslatedTerm(trimmed.replace('Time for ', ''));
    if (targetLang === 'hi') return `${item} का समय हो गया है।`;
    if (targetLang === 'as') return `${item}ৰ সময় হ’ল।`;
    if (targetLang === 'bn') return `${item}-এর সময় হয়েছে।`;
  }

  return trimmed;
}
