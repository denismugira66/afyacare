'use strict';

/**
 * ========================================
 * HEALTH WORKER DASHBOARD
 * Patient Management + Risk Detection
 * ========================================
 */

const NurseStorage = {
  /** Get all patients */
  getAllPatients() {
    return Storage.get('patients', {});
  },

  /** Get specific patient by phone */
  getPatient(phone) {
    const patients = this.getAllPatients();
    return patients[phone] || null;
  },

  /** Save or update patient */
  savePatient(phone, data) {
    const patients = this.getAllPatients();
    patients[phone] = data;
    const saved = Storage.set('patients', patients);
    if (saved) {
      console.log(`Saved locally: Patient ${phone}`);
    }
    return saved;
  },

  /** Add visit to patient */
  addVisit(phone, visit) {
    const patient = this.getPatient(phone);
    if (!patient) return false;

    patient.visits = patient.visits || [];
    patient.visits.push(visit);

    // Recalculate risk after adding visit
    patient.risk = RiskDetection.calculateRisk(patient);

    const saved = this.savePatient(phone, patient);
    if (saved) {
      console.log(`Saved locally: Visit added for ${phone}`);
    }
    return saved;
  }
};

/**
 * ====================================
 * RISK DETECTION SYSTEM
 * ====================================
 */
const RiskDetection = {
  /**
   * Calculate patient risk level based on:
   * - Missed visits (>4 weeks without visit)
   * - Keywords in notes (bleeding, headache, "no movement")
   * - Clinical thresholds
   */
  calculateRisk(patient) {
    if (!patient.visits || patient.visits.length === 0) {
      return 'low'; // New patient, no visits yet
    }

    let riskLevel = 'low';

    // 1. Check for missed visits (>4 weeks = 28 days)
    const lastVisit = new Date(patient.visits[patient.visits.length - 1].date);
    const daysSinceLastVisit = Math.floor((new Date() - lastVisit) / (1000 * 60 * 60 * 24));

    if (daysSinceLastVisit > 28) {
      riskLevel = 'high'; // 🚨 Missed ANC visit
    }

    // 2. Check notes for RED FLAG keywords
    const redFlags = ['bleeding', 'headache', 'no movement'];
    const allNotes = patient.visits
      .map(v => (v.notes || '').toLowerCase())
      .join(' ');

    for (const flag of redFlags) {
      if (allNotes.includes(flag)) {
        riskLevel = 'high'; // 🚨 HIGH RISK symptoms detected
        break;
      }
    }

    // 3. Check hemoglobin levels (if provided)
    const hbValues = patient.visits
      .map(v => parseFloat(v.hb))
      .filter(v => !isNaN(v));

    if (hbValues.length > 0) {
      const latestHb = hbValues[hbValues.length - 1];
      if (latestHb < 10) {
        riskLevel = 'high'; // Severe anemia
      } else if (latestHb < 11) {
        if (riskLevel === 'low') riskLevel = 'moderate'; // Moderate anemia
      }
    }

    return riskLevel;
  },

  /**
   * Get risk badge info
   */
  getRiskInfo(level) {
    const info = {
      low: {
        label: 'Low Risk',
        class: 'risk-low',
        icon: 'fa-circle',
        color: '#4CAF50'
      },
      moderate: {
        label: 'Moderate Risk',
        class: 'risk-moderate',
        icon: 'fa-exclamation-circle',
        color: '#F9A825'
      },
      high: {
        label: 'HIGH RISK ⚠️',
        class: 'risk-high',
        icon: 'fa-exclamation-triangle',
        color: '#C62828'
      }
    };
    return info[level] || info.low;
  }
};

/**
 * ====================================
 * UI CONTROLLER
 * ====================================
 */
const DashboardUI = {
  currentPatient: null,

  init() {
    // Patient search
    document.getElementById('search-btn').addEventListener('click', () => this.searchPatient());
    document.getElementById('phone-input').addEventListener('keypress', (e) => {
      if (e.key === 'Enter') this.searchPatient();
    });

    // New patient
    document.getElementById('new-patient-btn').addEventListener('click', () => this.openNewPatientModal());
    document.getElementById('modal-close').addEventListener('click', () => this.closeNewPatientModal());
    document.getElementById('modal-cancel').addEventListener('click', () => this.closeNewPatientModal());
    document.getElementById('modal-save').addEventListener('click', () => this.saveNewPatient());

    // Visit management
    document.getElementById('save-visit-btn').addEventListener('click', () => this.saveVisit());
    document.getElementById('back-btn').addEventListener('click', () => this.backToLookup());

    // Set today's date as default in visit form
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('visit-date').value = today;
  },

  /**
   * Search for patient by phone
   */
  searchPatient() {
    const phone = document.getElementById('phone-input').value.trim();

    if (!phone) {
      alert('Please enter a phone number');
      return;
    }

    const patient = NurseStorage.getPatient(phone);

    if (!patient) {
      alert('Patient not found. Register as new?');
      return;
    }

    this.displayPatient(patient);
  },

  /**
   * Display patient profile and history
   */
  displayPatient(patient) {
    this.currentPatient = patient;

    // Hide search, show patient sections
    document.getElementById('phone-input').disabled = true;
    document.getElementById('search-btn').disabled = true;
    document.getElementById('new-patient-btn').disabled = true;
    document.getElementById('patient-section').style.display = 'block';
    document.getElementById('visit-section').style.display = 'block';
    document.getElementById('history-section').style.display = 'block';
    document.getElementById('back-btn').style.display = 'block';

    // Update patient info
    document.getElementById('patient-name').textContent = patient.name || '—';
    document.getElementById('patient-phone').textContent = patient.phone || '—';
    document.getElementById('patient-lmp').textContent = patient.lmp || '—';
    document.getElementById('patient-edd').textContent = patient.edd || '—';
    document.getElementById('patient-trimester').textContent = patient.trimester || '—';

    const week = Pregnancy.weekFromLMP(patient.lmp);
    document.getElementById('patient-weeks').textContent = week ? `${week}w` : '—';

    // Update risk badge
    const riskInfo = RiskDetection.getRiskInfo(patient.risk || 'low');
    const badge = document.getElementById('risk-badge');
    badge.className = `risk-badge ${riskInfo.class}`;
    badge.innerHTML = `<i class="fas ${riskInfo.icon}"></i> ${riskInfo.label}`;

    // Update visit history
    this.displayVisitHistory(patient);

    // Scroll to patient info
    setTimeout(() => {
      document.getElementById('patient-section').scrollIntoView({ behavior: 'smooth' });
    }, 100);
  },

  /**
   * Display all visits for patient
   */
  displayVisitHistory(patient) {
    const container = document.getElementById('visits-list');

    if (!patient.visits || patient.visits.length === 0) {
      container.innerHTML = '<p style="text-align: center; color: var(--text-soft);">No visits recorded yet</p>';
      return;
    }

    // Sort visits by date (newest first)
    const sorted = [...patient.visits].sort((a, b) => new Date(b.date) - new Date(a.date));

    container.innerHTML = sorted.map((visit, idx) => `
      <div class="visit-card">
        <div class="visit-header">
          <span class="visit-date">
            <i class="fas fa-calendar"></i> ${new Date(visit.date).toLocaleDateString()}
          </span>
          <span class="visit-number">#${patient.visits.length - idx}</span>
        </div>
        <div class="visit-vitals">
          ${visit.bp ? `<span class="vital"><strong>BP:</strong> ${visit.bp}</span>` : ''}
          ${visit.hb ? `<span class="vital"><strong>Hb:</strong> ${visit.hb} g/dL</span>` : ''}
        </div>
        ${visit.notes ? `<div class="visit-notes"><strong>Notes:</strong> ${visit.notes}</div>` : ''}
      </div>
    `).join('');
  },

  /**
   * Save new ANC visit
   */
  saveVisit() {
    if (!this.currentPatient) {
      alert('No patient selected');
      return;
    }

    const date = document.getElementById('visit-date').value;
    const bp = document.getElementById('visit-bp').value.trim();
    const hb = document.getElementById('visit-hb').value.trim();
    const notes = document.getElementById('visit-notes').value.trim();

    if (!date) {
      alert('Please select visit date');
      return;
    }

    if (!bp) {
      alert('Please enter blood pressure');
      return;
    }

    const visit = {
      date,
      bp,
      hb: hb || '',
      notes: notes || ''
    };

    // Save to localStorage
    const saved = NurseStorage.addVisit(this.currentPatient.phone, visit);

    if (saved) {
      alert('✓ Visit saved successfully');

      // Clear form
      document.getElementById('visit-date').value = new Date().toISOString().split('T')[0];
      document.getElementById('visit-bp').value = '';
      document.getElementById('visit-hb').value = '';
      document.getElementById('visit-notes').value = '';

      // Refresh patient display
      const updated = NurseStorage.getPatient(this.currentPatient.phone);
      this.displayPatient(updated);
    } else {
      alert('Error saving visit. Try again.');
    }
  },

  /**
   * Open new patient modal
   */
  openNewPatientModal() {
    document.getElementById('new-patient-modal').style.display = 'flex';
    document.getElementById('modal-phone').focus();
  },

  /**
   * Close new patient modal
   */
  closeNewPatientModal() {
    document.getElementById('new-patient-modal').style.display = 'none';
    document.getElementById('modal-phone').value = '';
    document.getElementById('modal-name').value = '';
    document.getElementById('modal-lmp').value = '';
  },

  /**
   * Register new patient
   */
  saveNewPatient() {
    const phone = document.getElementById('modal-phone').value.trim();
    const name = document.getElementById('modal-name').value.trim();
    const lmp = document.getElementById('modal-lmp').value.trim();

    if (!phone || !name || !lmp) {
      alert('Please fill all required fields');
      return;
    }

    // Check if patient already exists
    if (NurseStorage.getPatient(phone)) {
      alert('Patient already registered');
      return;
    }

    // Calculate EDD and trimester
    const edd = Pregnancy.dueDate(lmp);
    const week = Pregnancy.weekFromLMP(lmp);
    const trimester = Pregnancy.trimester(week) || '';

    const patient = {
      phone,
      name,
      lmp,
      edd: edd ? edd.toISOString().split('T')[0] : '',
      trimester,
      visits: [],
      risk: 'low'
    };

    // Save to localStorage
    const saved = NurseStorage.savePatient(phone, patient);

    if (saved) {
      alert(`✓ Patient ${name} registered successfully`);
      this.closeNewPatientModal();

      // Update phone input and search
      document.getElementById('phone-input').value = phone;
      this.searchPatient();
    } else {
      alert('Error saving patient. Try again.');
    }
  },

  /**
   * Back to patient lookup
   */
  backToLookup() {
    this.currentPatient = null;

    // Reset UI
    document.getElementById('phone-input').disabled = false;
    document.getElementById('search-btn').disabled = false;
    document.getElementById('new-patient-btn').disabled = false;
    document.getElementById('phone-input').value = '';
    document.getElementById('patient-section').style.display = 'none';
    document.getElementById('visit-section').style.display = 'none';
    document.getElementById('history-section').style.display = 'none';
    document.getElementById('back-btn').style.display = 'none';

    document.getElementById('phone-input').focus();
  }
};

/**
 * ====================================
 * INITIALIZE DASHBOARD
 * ====================================
 */
document.addEventListener('DOMContentLoaded', () => {
  DashboardUI.init();
});
