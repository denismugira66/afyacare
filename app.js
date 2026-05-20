'use strict';


const Storage = {
  get(key, fallback = null) {
    try {
      const raw = localStorage.getItem('afyacare_' + key);
      return raw ? JSON.parse(raw) : fallback;
    } catch { return fallback; }
  },
  set(key, value) {
    try {
      localStorage.setItem('afyacare_' + key, JSON.stringify(value));
      return true;
    } catch { return false; }
  },
  remove(key) {
    localStorage.removeItem('afyacare_' + key);
  }
};

const Localization = {
  currentLang: 'en',
  simpleMode: false,
  translations: {
    en: {
      langToggle: 'EN | SW',
      simpleMode: 'Simple Mode',
      simpleModeOn: 'Simple Mode: ON',
      simpleModeOff: 'Simple Mode: OFF',
      tapToHear: 'Tap to Hear',
      playAudio: 'Play Audio',
      stopAudio: 'Stop Audio',
      pageTitleHome: 'AfyaCare — Home',
      pageTitleTracker: 'AfyaCare — Pregnancy Tracker',
      pageTitleSymptoms: 'AfyaCare — Check Symptoms',
      pageTitleReminders: 'AfyaCare — Reminders',
      pageTitleProfile: 'AfyaCare — My Profile',
      pageTitleDashboard: 'AfyaCare — Nurse Dashboard',
      home: 'Home',
      tracker: 'Tracker',
      symptoms: 'Symptoms',
      reminders: 'Reminders',
      profile: 'Profile',
      nurse: 'Nurse',
      mother: 'Mother',
      switchToNurseMode: 'Switch to Nurse Mode',
      offline: 'Offline',
      dashboardTitle: 'Nurse Dashboard',
      dashboardSubtitle: 'Manage maternal patients',
      patientLookup: 'Patient Lookup',
      search: 'Search',
      enterPhone: 'Enter phone number (e.g. 2547xxxxxxxx)',
      registerNewPatient: 'Register New Patient',
      patientProfile: 'Patient Profile',
      lowRisk: 'Low Risk',
      name: 'Name',
      phone: 'Phone',
      lmp: 'LMP',
      edd: 'EDD',
      trimester: 'Trimester',
      weeks: 'Weeks',
      addAncVisit: 'Add ANC Visit',
      visitDate: 'Visit Date',
      bloodPressure: 'Blood Pressure (e.g. 120/80)',
      hemoglobin: 'Hemoglobin (g/dL) — Optional',
      notes: 'Notes / Observations',
      saveVisit: 'Save Visit',
      visitHistory: 'Visit History',
      noVisits: 'No visits recorded yet',
      backToLookup: 'Back to Lookup',
      registerPatient: 'Register New Patient',
      fullName: 'Full Name *',
      lmpRequired: 'Last Menstrual Period (LMP) *',
      savePatient: 'Save Patient',
      yourPregnancy: 'Your Pregnancy',
      setProfile: 'Set up your profile',
      setProfileDetails: 'Add your last period date in Profile to track your pregnancy week automatically.',
      weekLabel: 'Week',
      quickActions: 'Quick Actions',
      trackPregnancy: 'Track Pregnancy',
      checkSymptoms: 'Check Symptoms',
      myProfile: 'My Profile',
      emergency: 'Emergency',
      emergencyAction: 'I Feel Something Is Wrong',
      healthWorker: 'Health Worker',
      dailyTip: 'Daily Tip',
      audioSupport: 'Audio Support',
      audioSupportDesc: 'AfyaCare can read instructions aloud for you. Tap any audio button on symptom or tracker pages.',
      hearWelcome: 'Hear Welcome Message',
      welcomeAudio: 'Welcome to AfyaCare. This app helps you track your pregnancy, check symptoms, and manage your health reminders. Tap any audio button to hear instructions read aloud.',
      profileTitle: 'My Profile',
      profileSubtitle: 'Your personal health information',
      personalInformation: 'Personal Information',
      yourName: 'Your Name',
      phoneNumber: 'Phone Number',
      lastMenstrualPeriod: 'Last Menstrual Period (LMP)',
      lmpHelp: 'First day of your last period. Used to calculate pregnancy week.',
      saveProfile: 'Save Profile',
      aboutAfyaCare: 'About AfyaCare',
      offlineFirst: 'Offline-first',
      offlineFirstDesc: 'Works without internet. All data stored on your device.',
      private: 'Private',
      privateDesc: 'Your data never leaves this device.',
      voiceSupport: 'Voice support',
      voiceSupportDesc: 'Tap any audio button for audio instructions.',
      free: 'Free',
      freeDesc: 'AfyaCare is free for all mothers.',
      emergencyContacts: 'Emergency Contacts',
      emergencyLine: 'Emergency Line: 07 00 000 000',
      nearestHospital: 'Nearest Hospital: 999',
      dataManagement: 'Data Management',
      dataStored: 'All AfyaCare data is stored locally on this device only.',
      clearAllData: 'Clear All My Data',
      remindersTitle: 'Reminders',
      remindersSubtitle: 'Medication & clinic appointments',
      addNewReminder: 'Add New Reminder',
      typeLabel: 'Type',
      medication: 'Medication',
      clinic: 'Clinic Visit',
      other: 'Other',
      reminderName: 'Reminder Name',
      date: 'Date',
      time: 'Time',
      noteOptional: 'Note (optional)',
      saveReminder: 'Save Reminder',
      takeFolic: 'Take folic acid daily in first trimester. Take iron tablets as prescribed. Never skip clinic visits.',
      yourReminders: 'Your Reminders',
      quickAddCommon: 'Quick Add Common Reminders',
      ironTablets: 'Iron Tablets',
      folicAcid: 'Folic Acid',
      clinicVisit: 'Clinic Visit',
      checkSymptomsTitle: 'Check Symptoms',
      tapGuidance: 'Tap a symptom to get guidance',
      decisionSystem: 'Decision System',
      howToUse: 'How to use',
      howToUseDesc: 'Tap the symptom you are experiencing. The system will tell you what to do and how urgent it is. Each has an audio button so instructions can be read aloud.',
      emergencyBadge: 'Emergency',
      warningBadge: 'Warning',
      monitorBadge: 'Monitor',
      selectSymptom: 'Select Your Symptom',
      clearSelection: 'Clear Selection',
      important: 'Important:',
      importantDesc: 'This app gives guidance, not a diagnosis. Always visit a trained health worker for any concern during pregnancy. When in doubt — go to a clinic.',
      pregnancyTracker: 'Pregnancy Tracker',
      knowWeek: 'Know your week and what to expect',
      lmpFormTitle: 'Enter Last Menstrual Period (LMP)',
      lmpFormHint: 'This is the first day of your last period. We use this to calculate how far along you are.',
      dateOfLastPeriod: 'Date of Last Period',
      calculateWeek: 'Calculate My Week',
      pregnancyProgress: 'Your Pregnancy Progress',
      percentWeeks: 'of 40 weeks',
      whatToExpect: 'What to Expect This Trimester',
      antenatalSchedule: 'Antenatal Visit Schedule',
      firstVisit: 'First visit: Before week 12',
      secondVisit: 'Second visit: Week 20 (ultrasound)',
      thirdVisit: 'Third visit: Week 28 (glucose test)',
      fourthVisit: 'Fourth visit: Week 36 (birth plan)',
      fifthVisit: 'Weekly from Week 38 until birth',
      setClinicReminder: 'Set a Clinic Reminder',
      worksOffline: 'Works offline.',
      offlineNote: 'Your pregnancy data is saved on this device. No internet needed.',
      emergencyOverlayTitle: 'You Need Help',
      emergencyOverlayText: 'Go to the nearest health facility NOW. Ask someone to take you immediately.',
      callEmergency: 'Call Emergency: 07 00 000 000',
      close: 'Close',
      deleteReminderConfirm: 'Delete this reminder?',
      reminderSaved: 'Reminder saved!',
      reminderDeleted: 'Reminder deleted',
      pleaseEnterReminderName: 'Please enter a reminder name',
      profileSaved: 'Profile saved!',
      dataCleared: 'Data cleared',
      clearAllDataConfirm: 'Clear all AfyaCare data? This cannot be undone.',
      noRemindersYet: 'No reminders yet.',
      addFirstReminder: 'Add your first reminder above.',
      reminderSet: 'Reminder set:',
      confirm: 'Confirm',
      cancel: 'Cancel',
      searchPatient: 'Search patient',
      registerPatientPrompt: 'Patient not found. Register as new?',
      enterPhoneRequired: 'Please enter a phone number',
      patientNotFound: 'Patient not found. Register as new?',
      patientSaved: 'Patient saved successfully',
      visitSaved: 'Visit saved successfully',
      errorSaving: 'Error saving. Try again.',
      patientRegistered: 'Patient registered successfully',
      enterVisitDate: 'Please select visit date',
      enterBP: 'Please enter blood pressure',
      profileUnknown: 'Set your LMP to track pregnancy',
      pregnancyWeekUnknown: 'Pregnancy week unknown',
      search: 'Search',
      progressLabel: 'Progress:',
      dueDateLabel: 'Due date:',
      loadingSymptoms: 'Loading symptoms…',
      errorDateInvalid: 'Please enter a valid date',
      errorReminderNameRequired: 'Please enter a reminder name',
      successReminderAdded: 'Reminder saved!',
      successReminderDeleted: 'Reminder deleted',
      successProfileSaved: 'Profile saved!',
      successDataCleared: 'Data cleared',
      errorPatientNotFound: 'Patient not found. Register as new?',
      errorEnterPhone: 'Please enter a phone number',
      errorNoPatientSelected: 'No patient selected',
      errorSelectVisitDate: 'Please select visit date',
      errorEnterBP: 'Please enter blood pressure',
      successVisitSaved: '✓ Visit saved successfully',
      errorSaveVisit: 'Error saving visit. Try again.',
      errorFillRequiredFields: 'Please fill all required fields',
      errorPatientExists: 'Patient already registered',
      successPatientRegistered: '✓ Patient registered successfully',
      errorSavePatient: 'Error saving patient. Try again.'
    },
    sw: {
      langToggle: 'EN | SW',
      simpleMode: 'Mode Rahisi',
      simpleModeOn: 'Mode Rahisi: ON',
      simpleModeOff: 'Mode Rahisi: OFF',
      tapToHear: 'Gusa Kusikia',
      playAudio: 'Cheza Sauti',
      stopAudio: 'Zima Sauti',
      home: 'Nyumbani',
      tracker: 'Kifuatilia',
      symptoms: 'Dalili',
      reminders: 'Kumbusho',
      profile: 'Wasifu',
      nurse: 'Muuguzi',
      mother: 'Mama',
      switchToNurseMode: 'Nenda kwa Mode ya Muuguzi',
      offline: 'Bila Mtandao',
      dashboardTitle: 'Dashibodi ya Muuguzi',
      dashboardSubtitle: 'Simamia akina mama kwa haraka',
      patientLookup: 'Tafuta Mgonjwa',
      search: 'Tafuta',
      enterPhone: 'Weka namba ya simu (km 2547xxxxxxxx)',
      registerNewPatient: 'Sajili Mgonjwa Mpya',
      patientProfile: 'Wasifu wa Mgonjwa',
      lowRisk: 'Hatari Ndogo',
      name: 'Jina',
      phone: 'Simu',
      lmp: 'Tarehe ya LMP',
      edd: 'EDD',
      trimester: 'kipindi',
      weeks: 'Wiki',
      addAncVisit: 'Ongeza Ziara ya ANC',
      visitDate: 'Tarehe ya Ziara',
      bloodPressure: 'Shinikizo la Damu (km 120/80)',
      hemoglobin: 'Hemoglobini (g/dL) — Hiari',
      notes: 'Maelezo / Uchunguzi',
      saveVisit: 'Hifadhi Ziara',
      visitHistory: 'Histori ya Ziara',
      noVisits: 'Hakuna ziara zilizorekodiwa',
      backToLookup: 'Rudi kwa Utafutaji',
      registerPatient: 'Sajili Mgonjwa',
      fullName: 'Jina Kamili *',
      lmpRequired: 'Tarehe ya LMP *',
      savePatient: 'Hifadhi Mgonjwa',
      yourPregnancy: 'Mimba Yako',
      setProfile: 'Weka wasifu wako',
      setProfileDetails: 'Weka tarehe ya kipindi chako cha mwisho ili kufuatilia wiki ya ujauzito.',
      weekLabel: 'Wiki',
      quickActions: 'Vitendo vya Haraka',
      trackPregnancy: 'Fuata Mimba',
      checkSymptoms: 'Angalia Dalili',
      myProfile: 'Wasifu Wangu',
      emergency: 'Dhahiri',
      emergencyAction: 'Nihisi Kuko Vibaya',
      healthWorker: 'Mfanyakazi wa Afya',
      dailyTip: 'Ushauri wa Kila Siku',
      audioSupport: 'Msaada wa Sauti',
      audioSupportDesc: 'AfyaCare inaweza kusoma maagizo kwa sauti. Gusa kitufe cha sauti kwenye ukurasa wa dalili au kifuatilia.',
      hearWelcome: 'Sikiza Salamu',
      welcomeAudio: 'Karibu kwenye AfyaCare. Programu hii inakusaidia kufuatilia ujauzito wako, kuangalia dalili, na kusimamia kumbusho zako za afya. Gusa kitufe chochote cha sauti kusikia maagizo.',
      profileTitle: 'Wasifu Wangu',
      profileSubtitle: 'Taarifa zako za afya',
      personalInformation: 'Taarifa Binafsi',
      yourName: 'Jina Lako',
      phoneNumber: 'Namba ya Simu',
      lastMenstrualPeriod: 'Tarehe ya Kipindi cha Mwisho (LMP)',
      lmpHelp: 'Siku ya kwanza ya kipindi chako cha mwisho. Inatumika kuhesabu wiki ya ujauzito.',
      saveProfile: 'Hifadhi Wasifu',
      aboutAfyaCare: 'Kuhusu AfyaCare',
      offlineFirst: 'Bila mtandao kwanza',
      offlineFirstDesc: 'Inafanya kazi bila mtandao. Data zote zinahifadhiwa kwenye kifaa chako.',
      private: 'Binafsi',
      privateDesc: 'Data yako haitoki kwenye kifaa hiki.',
      voiceSupport: 'Msaada wa Sauti',
      voiceSupportDesc: 'Gusa kitufe chochote cha sauti kwa maelekezo ya kusikia.',
      free: 'Bure',
      freeDesc: 'AfyaCare ni bure kwa akina mama wote.',
      emergencyContacts: 'Mifumo ya Dharura',
      emergencyLine: 'Kipindi cha Dharura: 07 00 000 000',
      nearestHospital: 'Hospitali Karibu: 999',
      dataManagement: 'Usimamizi wa Data',
      dataStored: 'Data yote ya AfyaCare inahifadhiwa mahali hapa kwenye kifaa chako tu.',
      clearAllData: 'Futa data Zangu Zote',
      remindersTitle: 'Kumbusho',
      remindersSubtitle: 'Dawa & miadi ya kliniki',
      addNewReminder: 'Ongeza Kumbusho Mpya',
      typeLabel: 'Aina',
      medication: 'Dawa',
      clinic: 'Ziara ya Kliniki',
      other: 'Nyingine',
      reminderName: 'Jina la Kumbusho',
      date: 'Tarehe',
      time: 'Saa',
      noteOptional: 'Kumbusho (hiari)',
      saveReminder: 'Hifadhi Kumbusho',
      takeFolic: 'Chukua asidi foliki kila siku mwanzoni mwa ujauzito. Chukua vidonge vya chuma kama ilivyoagizwa. Usikose miadi ya kliniki.',
      yourReminders: 'Kumbusho Zako',
      quickAddCommon: 'Ongeza Haraka Kumbusho Zilizojirudia',
      ironTablets: 'Vidonge vya Chuma',
      folicAcid: 'Asidi Foliki',
      clinicVisit: 'Ziara ya Kliniki',
      checkSymptomsTitle: 'Angalia Dalili',
      tapGuidance: 'Gusa dalili unayohisi kupata mwongozo',
      decisionSystem: 'Mfumo wa Uamuzi',
      howToUse: 'Jinsi ya kutumia',
      howToUseDesc: 'Gusa dalili unayohisi. Mfumo utakueleza unapaswa kufanya nini na uzito wake. Kila dalili ina kitufe cha sauti.',
      emergencyBadge: 'Dhahiri',
      warningBadge: 'Onyo',
      monitorBadge: 'Zingatia',
      selectSymptom: 'Chagua Dalili Yako',
      clearSelection: 'Futa Chaguo',
      important: 'Muhimu:',
      importantDesc: 'App hii inatoa mwongozo, si uchunguzi. Tembelea mfanyakazi wa afya kwa ushauri wa kitaalamu. Ukiwa na shaka — nenda kliniki.',
      pregnancyTracker: 'Kifuatilia Ujauzito',
      knowWeek: 'Jua wiki yako na unachotarajia',
      lmpFormTitle: 'Weka Tarehe ya Kipindi cha Mwisho (LMP)',
      lmpFormHint: 'Hii ni siku ya kwanza ya kipindi chako cha mwisho. Tunaitumia kuhesabu ujauzito wako.',
      dateOfLastPeriod: 'Tarehe ya Kipindi cha Mwisho',
      calculateWeek: 'Hesabu Wiki Yangu',
      pregnancyProgress: 'Maendeleo ya Ujauzito Wako',
      percentWeeks: 'ya wiki 40',
      whatToExpect: 'Unachotarajia Kipindi Hiki',
      antenatalSchedule: 'Ratiba ya Ziara za ANC',
      firstVisit: 'Ziara ya kwanza: Kabla ya wiki 12',
      secondVisit: 'Ziara ya pili: Wiki 20 (ultrasound)',
      thirdVisit: 'Ziara ya tatu: Wiki 28 (mtihani wa sukari)',
      fourthVisit: 'Ziara ya nne: Wiki 36 (mpango wa kujifungua)',
      fifthVisit: 'Kila wiki kuanzia wiki 38 hadi kuzaa',
      setClinicReminder: 'Weka Kumbusho ya Kliniki',
      worksOffline: 'Inafanya kazi bila mtandao.',
      offlineNote: 'Data yako ya ujauzito inahifadhiwa kwenye kifaa hiki. Hakuna intaneti inahitajika.',
      emergencyOverlayTitle: 'Unahitaji Msaada',
      emergencyOverlayText: 'Nenda kliniki karibu SASA. Muombe mtu akupeleke mara moja.',
      callEmergency: 'Piga Dharura: 07 00 000 000',
      close: 'Funga',
      deleteReminderConfirm: 'Futa kumbusho hii?',
      reminderSaved: 'Kumbusho imehifadhiwa!',
      reminderDeleted: 'Kumbusho imefutwa',
      pleaseEnterReminderName: 'Tafadhali weka jina la kumbusho',
      profileSaved: 'Wasifu umehifadhiwa!',
      dataCleared: 'Data imefutwa',
      clearAllDataConfirm: 'Futa data zote za AfyaCare? Hii haiwezi kurekebishwa.',
      noRemindersYet: 'Hakuna kumbusho bado.',
      addFirstReminder: 'Ongeza kumbusho yako ya kwanza hapo juu.',
      reminderSet: 'Kumbusho imewekwa:',
      confirm: 'Thibitisha',
      cancel: 'ondoa',
      searchPatient: 'Tafuta mgonjwa',
      registerPatientPrompt: 'Mgonjwa hayupo. Sajili kama mpya?',
      enterPhoneRequired: 'Tafadhali ingiza namba ya simu',
      patientNotFound: 'Mgonjwa hayupo. Sajili kama mpya?',
      patientSaved: 'Mgonjwa ame hifadhiwa kwa ufanisi',
      visitSaved: 'Ziara imehifadhiwa kwa ufanisi',
      errorSaving: 'Tatizo kuhifadhi. Jaribu tena.',
      patientRegistered: 'Mgonjwa amesajiliwa kwa ufanisi',
      enterVisitDate: 'Tafadhali chagua tarehe ya ziara',
      enterBP: 'Tafadhali ingiza shinikizo la damu',
      profileUnknown: 'Weka LMP yako kufuatilia ujauzito',
      pregnancyWeekUnknown: 'Wiki ya ujauzito haijulikani'
    }
  },

  init() {
    const storedLang = localStorage.getItem('lang');
    this.currentLang = storedLang === 'sw' ? 'sw' : 'en';
    this.simpleMode = localStorage.getItem('simpleMode') === 'true';
    this.addHeaderControls();
    this.applyLanguage();
    this.applySimpleMode();
    this.bindControls();
  },

  bindControls() {
    const langBtn = document.getElementById('lang-toggle');
    if (langBtn) {
      langBtn.addEventListener('click', () => this.toggleLang());
    }
    const simpleBtn = document.getElementById('simple-toggle');
    if (simpleBtn) {
      simpleBtn.addEventListener('click', () => this.toggleSimpleMode());
    }
  },

  toggleLang() {
    this.currentLang = this.currentLang === 'en' ? 'sw' : 'en';
    localStorage.setItem('lang', this.currentLang);
    this.applyLanguage();
  },

  toggleSimpleMode() {
    this.simpleMode = !this.simpleMode;
    localStorage.setItem('simpleMode', this.simpleMode);
    this.applySimpleMode();
  },

  translate(key) {
    return this.translations[this.currentLang][key] || this.translations.en[key] || key;
  },

  applyLanguage() {
    document.documentElement.lang = this.currentLang === 'sw' ? 'sw' : 'en';

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (key) {
        el.textContent = this.translate(key);
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (key && 'placeholder' in el) {
        el.placeholder = this.translate(key);
      }
    });

    document.querySelectorAll('[data-i18n-title]').forEach(el => {
      const key = el.getAttribute('data-i18n-title');
      if (key) {
        el.title = this.translate(key);
      }
    });

    document.querySelectorAll('[data-i18n-value]').forEach(el => {
      const key = el.getAttribute('data-i18n-value');
      if (key) {
        el.value = this.translate(key);
      }
    });

    const titleEl = document.querySelector('title[data-i18n]');
    if (titleEl) {
      const key = titleEl.getAttribute('data-i18n');
      if (key) {
        titleEl.textContent = this.translate(key);
      }
    }

    const langBtn = document.getElementById('lang-toggle');
    if (langBtn) {
      langBtn.textContent = this.translate('langToggle');
    }

    const simpleBtn = document.getElementById('simple-toggle');
    if (simpleBtn) {
      simpleBtn.textContent = this.translate('simpleMode');
    }

    this.updateVoiceButtons();
  },

  applySimpleMode() {
    document.body.classList.toggle('simple-mode', this.simpleMode);
    const simpleBtn = document.getElementById('simple-toggle');
    if (simpleBtn) {
      simpleBtn.textContent = this.translate('simpleMode');
      if (this.simpleMode) {
        simpleBtn.classList.add('active-simple');
      } else {
        simpleBtn.classList.remove('active-simple');
      }
    }
  },

  updateVoiceButtons() {
    document.querySelectorAll('[data-i18n-voice]').forEach(el => {
      const key = el.getAttribute('data-i18n-voice');
      if (key) {
        el.textContent = this.translate(key);
      }
    });
  },

  addHeaderControls() {
    const headerTop = document.querySelector('.header-top');
    if (!headerTop || document.getElementById('header-actions')) return;

    const actions = document.createElement('div');
    actions.id = 'header-actions';
    actions.className = 'header-actions';
    actions.innerHTML = `
      <button id="lang-toggle" class="btn btn-outline btn-sm" type="button"></button>
      <button id="simple-toggle" class="btn btn-outline btn-sm" type="button"></button>
    `;
    headerTop.appendChild(actions);
  }
};

const Profile = {
  get() {
    return Storage.get('profile', { name: '', phone: '', lmp: '' });
  },
  save(data) {
    return Storage.set('profile', data);
  }
};


const Pregnancy = {

  weekFromLMP(lmpStr) {
    if (!lmpStr) return null;
    const lmp = new Date(lmpStr);
    if (isNaN(lmp)) return null;
    const now = new Date();
    const diffMs = now - lmp;
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    const week = Math.floor(diffDays / 7);
    return (week >= 1 && week <= 42) ? week : null;
  },

  dueDate(lmpStr) {
    if (!lmpStr) return null;
    const lmp = new Date(lmpStr);
    if (isNaN(lmp)) return null;
    const edd = new Date(lmp.getTime() + 280 * 24 * 60 * 60 * 1000);
    return edd;
  },

  trimester(week) {
    if (week <= 12) return '1st Trimester';
    if (week <= 27) return '2nd Trimester';
    return '3rd Trimester';
  },

  info(week) {
    if (!week) return null;
    const data = [
      {
        range: [1, 8],
        title: 'Early Development',
        milestones: [
          'Baby\'s heart begins to beat around week 6',
          'Major organs start forming',
          'You may feel nausea (morning sickness)',
          'Avoid alcohol and smoking completely'
        ],
        tip: 'Take folic acid daily. Eat small, frequent meals to manage nausea.',
        expect: 'Fatigue and nausea are common — rest when you can.'
      },
      {
        range: [9, 12],
        title: 'End of First Trimester',
        milestones: [
          'Baby\'s limbs, fingers, and toes are forming',
          'Risk of miscarriage decreases significantly',
          'First antenatal visit recommended',
          'Nausea usually improves soon'
        ],
        tip: 'Book your first clinic visit if you haven\'t. Take iron supplements.',
        expect: 'You may start to look slightly pregnant. Energy often returns.'
      },
      {
        range: [13, 20],
        title: 'Growing Rapidly',
        milestones: [
          'Baby can hear sounds now',
          'You may feel first movements (quickening)',
          'Anatomy ultrasound scan recommended',
          'Baby\'s sex can often be detected'
        ],
        tip: 'Eat iron-rich foods: beans, greens, red meat. Stay hydrated.',
        expect: 'Energy improves. Baby bump becomes visible.'
      },
      {
        range: [21, 27],
        title: 'Halfway There',
        milestones: [
          'Baby responds to light and sound',
          'Movements become stronger and regular',
          'Glucose screening test recommended',
          'Start thinking about birth plan'
        ],
        tip: 'Light walks are beneficial. Sleep on your left side to improve circulation.',
        expect: 'Back pain may start. Baby kicks felt clearly.'
      },
      {
        range: [28, 36],
        title: 'Third Trimester Begins',
        milestones: [
          'Baby\'s lungs are maturing',
          'Kick counts: expect 10 movements per 2 hours',
          'Iron and calcium very important now',
          'Birth plan and hospital bag should be ready'
        ],
        tip: 'Rest more. Attend all antenatal appointments. Report any reduced movement.',
        expect: 'Braxton Hicks contractions may begin. Heartburn is common.'
      },
      {
        range: [37, 42],
        title: 'Almost There!',
        milestones: [
          'Baby is full-term from week 37',
          'Head may engage (drop into pelvis)',
          'Know your labour signs: regular contractions, water breaking',
          'Go to hospital for contractions 5 min apart'
        ],
        tip: 'Stay close to health facility. Pack your bag. Know emergency number.',
        expect: 'Increased pelvic pressure. Labour can begin any day.'
      }
    ];
    return data.find(d => week >= d.range[0] && week <= d.range[1]) || data[data.length - 1];
  }
};


const Symptoms = {
  list: [
    {
      id: 'bleeding',
      label: 'Vaginal Bleeding',
      icon: 'fa-droplet',
      urgency: 'emergency',
      title: 'Vaginal Bleeding Detected',
      body: 'Any vaginal bleeding during pregnancy can be serious. This requires immediate medical attention.',
      steps: [
        'Stay calm but act quickly',
        'Do NOT drive yourself — call someone or use emergency transport',
        'Go to the nearest health facility immediately',
        'Lie down and keep legs slightly elevated if possible',
        'Tell the health worker: "I am pregnant and I am bleeding"'
      ],
      audio: 'You have reported vaginal bleeding. This is an emergency. Please go to the nearest health facility immediately. Do not delay. Ask someone to help you get there now.'
    },
    {
      id: 'headache',
      label: 'Severe Headache',
      icon: 'fa-head-side-virus',
      urgency: 'emergency',
      title: 'Severe Headache — Possible Pre-eclampsia',
      body: 'A severe headache in pregnancy, especially with blurry vision or swelling, can be a sign of pre-eclampsia — a dangerous condition requiring urgent care.',
      steps: [
        'Check for blurry vision or seeing spots — if yes, this is an emergency',
        'Check for sudden swelling in face or hands',
        'Do NOT take any medication without advice',
        'Go to a health facility today — do not wait',
        'Lie on your left side while waiting for help'
      ],
      audio: 'You have a severe headache. This may be a sign of pre-eclampsia, which is dangerous during pregnancy. Please go to a health facility today. Do not wait. Check for blurry vision or swelling — if present, this is an emergency.'
    },
    {
      id: 'no-movement',
      label: 'No Fetal Movement',
      icon: 'fa-child',
      urgency: 'emergency',
      title: 'Reduced or No Baby Movement',
      body: 'After 20 weeks, you should feel your baby move regularly. Reduced or no movement for several hours is a warning sign that needs immediate assessment.',
      steps: [
        'Lie on your left side for 2 hours and count movements',
        'If fewer than 10 movements in 2 hours — seek care today',
        'If NO movement at all — go immediately to health facility',
        'Do not wait until the next day',
        'Tell health worker: "I have not felt my baby move"'
      ],
      audio: 'You have not felt your baby move. After 20 weeks of pregnancy, baby should move at least 10 times in 2 hours. If you have felt no movement, please go to the health facility immediately. Do not wait.'
    },
    {
      id: 'fever',
      label: 'High Fever',
      icon: 'fa-thermometer',
      urgency: 'warning',
      title: 'Fever During Pregnancy',
      body: 'A fever above 38°C during pregnancy can harm both you and your baby, especially if caused by malaria or infection. It needs treatment quickly.',
      steps: [
        'Take paracetamol (NOT ibuprofen or aspirin) if available',
        'Drink plenty of water or fluids',
        'Visit a health clinic today for malaria test',
        'Do not wait more than 24 hours',
        'Inform the health worker you are pregnant before any medication'
      ],
      audio: 'You have a fever. Fever during pregnancy can be dangerous. Please visit a health clinic today. Take paracetamol if available and drink plenty of water. Make sure to tell the health worker that you are pregnant.'
    },
    {
      id: 'swelling',
      label: 'Sudden Swelling',
      icon: 'fa-person-hiking',
      urgency: 'warning',
      title: 'Sudden Swelling of Face or Hands',
      body: 'Mild ankle swelling is common in pregnancy. But sudden swelling of the face, hands, or severe leg swelling can signal pre-eclampsia.',
      steps: [
        'Note when swelling started — sudden is more concerning',
        'Check for headache or vision changes — if present, treat as emergency',
        'Rest and elevate feet',
        'Visit a health facility within 24 hours',
        'Monitor blood pressure if possible'
      ],
      audio: 'You have sudden swelling. Swelling in the face or hands during pregnancy can be a sign of pre-eclampsia. Please visit a health facility within 24 hours. If you also have a severe headache or blurry vision, go immediately.'
    },
    {
      id: 'pain',
      label: 'Severe Abdominal Pain',
      icon: 'fa-face-grimace',
      urgency: 'emergency',
      title: 'Severe Abdominal / Pelvic Pain',
      body: 'Severe abdominal pain during pregnancy is never normal. It could indicate placental abruption, preterm labour, or other emergencies.',
      steps: [
        'If pain is constant and strong — go to hospital immediately',
        'If pain comes and goes regularly (contractions before 37 weeks) — this may be preterm labour',
        'Do NOT take pain medication until evaluated',
        'Go to nearest health facility urgently',
        'Tell them: "I am pregnant and have severe abdominal pain"'
      ],
      audio: 'You have severe abdominal pain. This is a serious symptom during pregnancy. Please go to the nearest health facility immediately. Do not take pain medication until you are seen by a health worker.'
    },
    {
      id: 'water',
      label: 'Water Broke / Leaking',
      icon: 'fa-droplet',
      urgency: 'emergency',
      title: 'Waters Breaking or Leaking Fluid',
      body: 'If your waters have broken or you are leaking fluid from your vagina, your baby needs to be delivered soon. This is time-sensitive.',
      steps: [
        'Note the time when it happened',
        'Check colour — clear is okay, green or brown needs urgent care',
        'Go to hospital immediately, even if no contractions',
        'Do NOT have a bath — risk of infection',
        'Do NOT insert anything into the vagina'
      ],
      audio: 'Your waters may have broken. This means it is time to go to the hospital. Go immediately, even if you have no pain or contractions. Note what colour the fluid is and tell the health worker.'
    },
    {
      id: 'dizziness',
      label: 'Dizziness / Fainting',
      icon: 'fa-face-dizzy',
      urgency: 'monitor',
      title: 'Dizziness or Fainting',
      body: 'Mild dizziness is common in pregnancy due to low blood pressure or low blood sugar. Fainting or severe persistent dizziness needs assessment.',
      steps: [
        'Sit or lie down immediately to prevent falling',
        'Eat or drink something sweet if you haven\'t eaten recently',
        'Avoid standing up quickly',
        'If dizziness is severe or you fainted — visit clinic today',
        'Tell health worker if this is happening regularly'
      ],
      audio: 'You feel dizzy. Please sit or lie down to avoid falling. Eat or drink something if you have not eaten. If dizziness is severe or you have fainted, please visit the clinic today.'
    }
  ],

  getById(id) {
    return this.list.find(s => s.id === id) || null;
  }
};


const Reminders = {
  getAll() {
    return Storage.get('reminders', []);
  },

  add(reminder) {
    const reminders = this.getAll();
    reminder.id = Date.now().toString();
    reminder.createdAt = new Date().toISOString();
    reminders.push(reminder);
    Storage.set('reminders', reminders);
    return reminder;
  },

  delete(id) {
    let reminders = this.getAll();
    reminders = reminders.filter(r => r.id !== id);
    Storage.set('reminders', reminders);
  },

  typeIcon(type) {
    const icons = { medication: 'fa-pills', clinic: 'fa-hospital', other: 'fa-thumbtack' };
    return icons[type] || 'fa-thumbtack';
  }
};


const Voice = {
  speaking: false,
  availableVoices: [],

  loadVoices() {
    if (!window.speechSynthesis) return;
    this.availableVoices = window.speechSynthesis.getVoices() || [];
    console.log('AfyaCare available voices:', this.availableVoices.map(v => `${v.name} (${v.lang})`).join(', '));
  },

  findBestVoice(desiredLang) {
    const voices = this.availableVoices.length ? this.availableVoices : window.speechSynthesis.getVoices();
    const normalizedLang = desiredLang.toLowerCase();
    const voiceName = v => (v.name || '').toLowerCase();
    const voiceLang = v => (v.lang || '').toLowerCase();

    const exactMatch = voices.find(v => voiceLang(v) === normalizedLang || voiceLang(v).startsWith(normalizedLang + '-'));
    if (exactMatch) return exactMatch;

    if (desiredLang === 'sw') {
      const swahiliByName = voices.find(v => voiceName(v).includes('swahili') || voiceName(v).includes('swahili'));
      if (swahiliByName) return swahiliByName;
      const swCandidates = voices.filter(v => voiceLang(v).startsWith('sw') || voiceName(v).includes('swahili') || voiceName(v).includes('kenya') || voiceName(v).includes('kenyan') || voiceName(v).includes('africa') || voiceName(v).includes('african'));
      if (swCandidates.length) return swCandidates[0];
      const neutral = voices.find(v => voiceName(v).includes('africa') || voiceName(v).includes('african') || voiceName(v).includes('kenya') || voiceName(v).includes('kenyan') || voiceName(v).includes('google') || voiceName(v).includes('microsoft') || voiceName(v).includes('amazon'));
      if (neutral) return neutral;
      return voices.find(v => voiceLang(v).startsWith('en')) || voices[0];
    }

    if (desiredLang === 'en') {
      const enCandidates = voices.filter(v => voiceLang(v).startsWith('en-us') || voiceLang(v).startsWith('en-'));
      if (enCandidates.length) return enCandidates[0];
      return voices.find(v => voiceName(v).includes('google') || voiceName(v).includes('microsoft') || voiceName(v).includes('amazon')) || voices[0];
    }

    return voices[0];
  },

  getButtonText(btn, key) {
    const icon = btn?.querySelector('i')?.outerHTML || '';
    const label = Localization.translate(key);
    return icon ? `${icon} ${label}` : label;
  },

  speak(text, btn = null) {
    if (!window.speechSynthesis) {
      alert('Voice not supported on this device.');
      return;
    }

    window.speechSynthesis.cancel();
    this.speaking = false;
    if (btn) {
      btn.classList.remove('speaking');
      btn.innerHTML = this.getButtonText(btn, 'playAudio');
    }

    const utter = new SpeechSynthesisUtterance(text || '');
    const desiredLang = Localization.currentLang === 'sw' ? 'sw' : 'en';
    utter.lang = desiredLang === 'sw' ? 'sw-KE' : 'en-US';
    utter.rate = desiredLang === 'sw' ? 0.9 : 1.0;
    utter.pitch = 1;

    this.loadVoices();
    const selectedVoice = this.findBestVoice(desiredLang);
    if (selectedVoice) {
      utter.voice = selectedVoice;
      utter.lang = selectedVoice.lang || utter.lang;
    }

    console.log('AfyaCare speaking with voice:', selectedVoice ? `${selectedVoice.name} (${selectedVoice.lang})` : 'default', 'language:', utter.lang, 'requested:', desiredLang);

    utter.onstart = () => {
      this.speaking = true;
      if (btn) {
        btn.classList.add('speaking');
        btn.innerHTML = this.getButtonText(btn, 'stopAudio');
      }
    };

    utter.onend = utter.onerror = () => {
      this.speaking = false;
      if (btn) {
        btn.classList.remove('speaking');
        btn.innerHTML = this.getButtonText(btn, 'playAudio');
      }
    };

    window.speechSynthesis.speak(utter);
  },

  stop() {
    if (window.speechSynthesis) window.speechSynthesis.cancel();
    this.speaking = false;
  }
};

if (window.speechSynthesis) {
  window.speechSynthesis.onvoiceschanged = () => Voice.loadVoices();
}


const UI = {

  toast(message, duration = 2500) {
    let toast = document.getElementById('save-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'save-toast';
      toast.className = 'save-toast';
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), duration);
  },

  
  currentPage() {
    const path = window.location.pathname;
    return path.substring(path.lastIndexOf('/') + 1) || 'index.html';
  },

  
  setActiveNav() {
    const page = this.currentPage();
    document.querySelectorAll('.nav-item').forEach(item => {
      item.classList.remove('active');
      const href = item.getAttribute('href');
      if (href === page || (page === '' && href === 'index.html')) {
        item.classList.add('active');
      }
    });
  },

  
  formatDate(dateStr) {
    if (!dateStr) return '—';
    const d = new Date(dateStr);
    if (isNaN(d)) return '—';
    return d.toLocaleDateString('en-KE', { year: 'numeric', month: 'long', day: 'numeric' });
  }
};


function initDashboard() {
  const profile = Profile.get();

  
  const greetEl = document.getElementById('greeting-name');
  if (greetEl) {
    greetEl.textContent = profile.name ? `Hello, ${profile.name}` : 'Hello, Mama';
  }

  
  const weekEl   = document.getElementById('week-display');
  const ringEl   = document.getElementById('week-ring');
  const infoEl   = document.getElementById('week-info');
  const trimEl   = document.getElementById('trimester-label');
  const dueDateEl = document.getElementById('due-date');

  if (profile.lmp) {
    const week = Pregnancy.weekFromLMP(profile.lmp);
    if (week && weekEl) {
      weekEl.querySelector('.wk-num').textContent = week;

      
      const pct = Math.min(Math.round((week / 40) * 100), 100);
      weekEl.style.setProperty('--pct', pct);

      if (trimEl) trimEl.textContent = Pregnancy.trimester(week);

      const info = Pregnancy.info(week);
      if (info && infoEl) {
        infoEl.querySelector('h3').textContent = info.title;
        infoEl.querySelector('p').textContent  = info.expect;
      }
    }

    const edd = Pregnancy.dueDate(profile.lmp);
    if (edd && dueDateEl) {
      dueDateEl.textContent = 'Due: ' + UI.formatDate(edd.toISOString().split('T')[0]);
    }
  }

  
  const reminders = Reminders.getAll();
  const badgeEl = document.getElementById('reminder-badge');
  if (badgeEl && reminders.length > 0) {
    badgeEl.textContent = reminders.length;
    badgeEl.style.display = 'inline';
  }
};

function initTracker() {
  const profile = Profile.get();
  const lmpInput = document.getElementById('lmp-input');

  
  if (lmpInput && profile.lmp) {
    lmpInput.value = profile.lmp;
    renderTrackerResult(profile.lmp);
  }

  const form = document.getElementById('tracker-form');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const lmp = lmpInput.value;
      if (!lmp) return;
      
      const p = Profile.get();
      p.lmp = lmp;
      Profile.save(p);
      renderTrackerResult(lmp);
    });
  }

  
  const voiceBtn = document.getElementById('tracker-voice');
  if (voiceBtn) {
    voiceBtn.addEventListener('click', () => {
      const resultEl = document.getElementById('tracker-result');
      if (!resultEl || resultEl.style.display === 'none') {
        Voice.speak('Please enter the date of your last period to calculate your pregnancy week.', voiceBtn);
        return;
      }
      const week = document.getElementById('result-week')?.textContent;
      const info = document.getElementById('result-info')?.textContent;
      const tip  = document.getElementById('result-tip')?.textContent;
      Voice.speak(`You are in week ${week} of your pregnancy. ${info} ${tip}`, voiceBtn);
    });
  }
}

function renderTrackerResult(lmpStr) {
  const resultEl = document.getElementById('tracker-result');
  if (!resultEl) return;

  const week = Pregnancy.weekFromLMP(lmpStr);
  if (!week) {
    resultEl.style.display = 'none';
    UI.toast('Please enter a valid date');
    return;
  }

  const info  = Pregnancy.info(week);
  const edd   = Pregnancy.dueDate(lmpStr);
  const pct   = Math.min(Math.round((week / 40) * 100), 100);
  const trim  = Pregnancy.trimester(week);

  
  document.getElementById('result-week').textContent = week;
  document.getElementById('result-trim').textContent = trim;
  document.getElementById('result-pct').textContent = pct + '%';
  document.getElementById('result-bar').style.width = pct + '%';
  document.getElementById('result-due').textContent = edd ? UI.formatDate(edd.toISOString().split('T')[0]) : '—';
  document.getElementById('result-info').textContent = info ? info.expect : '';
  document.getElementById('result-tip').textContent = info ? info.tip : '';

  
  const milestoneEl = document.getElementById('result-milestones');
  if (milestoneEl && info) {
    milestoneEl.innerHTML = info.milestones.map(m => `
      <li class="milestone-item">
        <span class="milestone-dot">✓</span>
        <span>${m}</span>
      </li>
    `).join('');
  }

  resultEl.style.display = 'block';
};

function initSymptoms() {
  const listEl   = document.getElementById('symptom-list');
  const panelEl  = document.getElementById('decision-panel');

  if (!listEl) return;

  
  listEl.innerHTML = Symptoms.list.map(s => `
    <button class="symptom-item" data-id="${s.id}" type="button">
      <span class="symptom-icon"><i class="fas ${s.icon}"></i></span>
      <span>${s.label}</span>
    </button>
  `).join('');

  
  listEl.addEventListener('click', e => {
    const item = e.target.closest('.symptom-item');
    if (!item) return;

    
    listEl.querySelectorAll('.symptom-item').forEach(el => el.classList.remove('selected'));
    item.classList.add('selected');

    
    const symptom = Symptoms.getById(item.dataset.id);
    if (symptom && panelEl) {
      renderDecision(symptom, panelEl);
      panelEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  });

  
  const clearBtn = document.getElementById('clear-symptoms');
  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      listEl.querySelectorAll('.symptom-item').forEach(el => el.classList.remove('selected'));
      if (panelEl) { panelEl.classList.remove('show'); }
      Voice.stop();
    });
  }
}

function renderDecision(symptom, panelEl) {
  const urgencyMap = {
    emergency: { panelClass: 'urgency-emergency', badgeClass: 'badge-emergency', label: 'EMERGENCY' },
    warning:   { panelClass: 'urgency-warning',   badgeClass: 'badge-warning',   label: 'WARNING' },
    monitor:   { panelClass: 'urgency-monitor',   badgeClass: 'badge-monitor',   label: 'MONITOR' }
  };
  const urg = urgencyMap[symptom.urgency] || urgencyMap.monitor;

  panelEl.className = `decision-panel show ${urg.panelClass}`;

  panelEl.innerHTML = `
    <span class="urgency-badge ${urg.badgeClass}">${urg.label}</span>
    <h2 class="decision-title">${symptom.title}</h2>
    <p class="decision-body">${symptom.body}</p>
    <ul class="decision-steps">
      ${symptom.steps.map(step => `<li>${step}</li>`).join('')}
    </ul>
    <div class="voice-row">
      <button class="btn-voice" id="symptom-voice-btn">${Localization.translate('playAudio')}</button>
    </div>
    ${symptom.urgency === 'emergency' ? `
    <div style="margin-top: 14px;">
      <a href="tel:0700000000" class="btn btn-emergency" style="text-decoration:none;">${Localization.translate('callEmergency')}</a>
    </div>` : ''}
  `;

  const voiceBtn = document.getElementById('symptom-voice-btn');
  if (voiceBtn) {
    voiceBtn.addEventListener('click', () => Voice.speak(symptom.audio, voiceBtn));
  }
};

function initReminders() {
  renderReminderList();

  const form = document.getElementById('reminder-form');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('reminder-name').value.trim();
    const type = document.getElementById('reminder-type').value;
    const date = document.getElementById('reminder-date').value;
    const time = document.getElementById('reminder-time').value;
    const note = document.getElementById('reminder-note').value.trim();

    if (!name) { UI.toast('Please enter a reminder name'); return; }

    Reminders.add({ name, type, date, time, note });
    form.reset();
    renderReminderList();
    UI.toast('Reminder saved!');

    simulateNotification(name, type);
  });
}

function renderReminderList() {
  const listEl = document.getElementById('reminder-list');
  if (!listEl) return;

  const reminders = Reminders.getAll();
  if (reminders.length === 0) {
    listEl.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon"><i class="fas fa-bell"></i></div>
        <p>No reminders yet.<br>Add your first reminder above.</p>
      </div>
    `;
    return;
  }

  const sorted = [...reminders].sort((a, b) => {
    if (!a.date && !b.date) return 0;
    if (!a.date) return 1;
    if (!b.date) return -1;
    return new Date(a.date) - new Date(b.date);
  });

  listEl.innerHTML = sorted.map(r => `
    <div class="reminder-card type-${r.type}" id="rem-${r.id}">
      <span class="reminder-icon"><i class="fas ${Reminders.typeIcon(r.type)}"></i></span>
      <div class="reminder-info">
        <div class="reminder-name">${escapeHTML(r.name)}</div>
        <div class="reminder-meta">
          ${r.date ? UI.formatDate(r.date) : ''}
          ${r.time ? ' · ' + r.time : ''}
          ${r.note ? '<br>' + escapeHTML(r.note) : ''}
        </div>
      </div>
      <button class="reminder-delete" onclick="deleteReminder('${r.id}')">✗</button>
    </div>
  `).join('');
}

function deleteReminder(id) {
  if (confirm('Delete this reminder?')) {
    Reminders.delete(id);
    renderReminderList();
    UI.toast('Reminder deleted');
  }
}

function simulateNotification(name, type) {
  const notifEl = document.createElement('div');
  notifEl.style.cssText = `
    position: fixed; top: 16px; left: 50%; transform: translateX(-50%) translateY(-80px);
    background: #1B5E20; color: white; padding: 14px 20px; border-radius: 14px;
    font-family: 'Nunito', sans-serif; font-weight: 700; font-size: 0.9rem;
    box-shadow: 0 4px 20px rgba(0,0,0,0.25); z-index: 200; max-width: 320px;
    text-align: center; transition: transform 0.4s ease;
  `;
  notifEl.innerHTML = `Reminder set: <strong>${escapeHTML(name)}</strong>`;
  document.body.appendChild(notifEl);


  requestAnimationFrame(() => {
    notifEl.style.transform = 'translateX(-50%) translateY(0)';
  });


  setTimeout(() => {
    notifEl.style.transform = 'translateX(-50%) translateY(-80px)';
    setTimeout(() => notifEl.remove(), 400);
  }, 3000);

  if ('Notification' in window && Notification.permission === 'granted') {
    new Notification('AfyaCare Reminder', {
      body: name,
      icon: 'https://via.placeholder.com/64/1B5E20/FFFFFF?text=A'
    });
  } else if ('Notification' in window && Notification.permission !== 'denied') {
    Notification.requestPermission();
  }
};

function initProfile() {
  const profile = Profile.get();
  const form    = document.getElementById('profile-form');
  if (!form) return;

  
  document.getElementById('prof-name').value  = profile.name  || '';
  document.getElementById('prof-phone').value = profile.phone || '';
  document.getElementById('prof-lmp').value   = profile.lmp   || '';

  
  updateProfileHeader(profile);

  form.addEventListener('submit', e => {
    e.preventDefault();
    const updated = {
      name:  document.getElementById('prof-name').value.trim(),
      phone: document.getElementById('prof-phone').value.trim(),
      lmp:   document.getElementById('prof-lmp').value
    };
    Profile.save(updated);
    updateProfileHeader(updated);
    UI.toast('Profile saved!');
  });

  
  const clearBtn = document.getElementById('clear-data');
  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      if (confirm('Clear all AfyaCare data? This cannot be undone.')) {
        ['profile', 'reminders'].forEach(k => Storage.remove(k));
        document.getElementById('prof-name').value  = '';
        document.getElementById('prof-phone').value = '';
        document.getElementById('prof-lmp').value   = '';
        updateProfileHeader({});
        UI.toast('Data cleared');
      }
    });
  }
}

function updateProfileHeader(profile) {
  const nameEl  = document.getElementById('prof-display-name');
  const weekEl  = document.getElementById('prof-display-week');
  const avatarEl = document.getElementById('prof-avatar-initial');

  if (nameEl) nameEl.textContent = profile.name || 'Your Profile';
  if (avatarEl && profile.name) avatarEl.textContent = profile.name.charAt(0).toUpperCase();

  if (weekEl && profile.lmp) {
    const week = Pregnancy.weekFromLMP(profile.lmp);
    weekEl.textContent = week ? `Week ${week} · ${Pregnancy.trimester(week)}` : 'Pregnancy week unknown';
  } else if (weekEl) {
    weekEl.textContent = 'Set your LMP to track pregnancy';
  }
}

function initEmergencyButton() {
  const btn = document.getElementById('emergency-btn');
  if (!btn) return;

  btn.addEventListener('click', () => {
    Voice.speak(
      'Stay calm. If you feel something is wrong during your pregnancy, go to the nearest health facility immediately. Do not wait. Ask someone to help you. You can also call the emergency line.',
      btn
    );

    
    showEmergencyOverlay();
  });
}

function showEmergencyOverlay() {
  const overlay = document.createElement('div');
  overlay.style.cssText = `
    position: fixed; inset: 0; background: rgba(198,40,40,0.96);
    z-index: 300; display: flex; flex-direction: column;
    align-items: center; justify-content: center; padding: 30px;
    animation: fadeIn 0.3s ease;
    font-family: 'Nunito', sans-serif;
  `;
  overlay.innerHTML = `
    <div style="color:white; text-align:center; max-width: 340px;">
      <div style="font-size:3.5rem; margin-bottom: 16px;"><i class="fas fa-triangle-exclamation"></i></div>
      <h2 style="font-size:1.6rem; font-weight:900; margin-bottom:12px;">You Need Help</h2>
      <p style="font-size:1rem; opacity:0.9; margin-bottom:28px; line-height:1.5;">
        Go to the nearest health facility NOW.<br>
        Ask someone to take you immediately.
      </p>
      <a href="tel:0700000000" style="
        display: block; background: white; color: #C62828;
        padding: 16px; border-radius: 50px; font-weight:900;
        font-size:1.1rem; margin-bottom:12px; text-decoration:none;">
        Call Emergency: 07 00 000 000
      </a>
      <button onclick="this.parentElement.parentElement.remove()" style="
        background: rgba(255,255,255,0.2); color: white; border: 2px solid rgba(255,255,255,0.5);
        padding: 12px 24px; border-radius: 50px; font-size:0.9rem; font-weight:700;
        cursor: pointer; font-family: inherit;">
        Close
      </button>
    </div>
  `;
  document.body.appendChild(overlay);
}

function escapeHTML(str) {
  if (!str) return '';
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

document.addEventListener('DOMContentLoaded', () => {
  if (window.speechSynthesis) {
    Voice.loadVoices();
  }

  Localization.init();

  
  UI.setActiveNav();

  
  const page = UI.currentPage();

  if (page === 'index.html' || page === '')    initDashboard();
  if (page === 'tracker.html')                 initTracker();
  if (page === 'symptoms.html')                initSymptoms();
  if (page === 'reminders.html')               initReminders();
  if (page === 'profile.html')                 initProfile();

  
  initEmergencyButton();
});

window.deleteReminder  = deleteReminder;
window.Voice = Voice;
