/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Message {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
}

export interface DiagnosisResult {
  triageLevel: 'CRITICAL' | 'WARNING' | 'ROUTINE' | 'ADVICE';
  possibleConditions: Array<{
    name: string;
    probability: string; // "High", "Medium", "Low"
    description: string;
  }>;
  urgencyRecommendation: string;
  homeCareAdvice: string[];
  recommendedSpecialist: string;
}

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  hospital: string;
  distanceKm: number;
  rating: number;
  availability: string[];
  consultationFee: number;
  contact: string;
  avatarSeed: string; // for cute custom styling
}

export interface PregnancyLog {
  id: string;
  week: number;
  date: string;
  weightKg: number;
  kickCount: number;
  systolicBp: number;
  diastolicBp: number;
  symptoms: string[];
  mood: string;
  notes: string;
}

export interface SMSAlert {
  id: string;
  phoneNumber: string;
  patientName: string;
  eventType: 'appointment' | 'medication' | 'pregnancy-tip' | 'immunization';
  scheduledTime: string;
  status: 'PENDING' | 'SENT' | 'FAILED';
  message: string;
}

export interface HealthTip {
  week: number;
  topic: string;
  babySize: string;
  babyWeight: string;
  maternalChanges: string;
  nutritionTip: string;
  actionItem: string;
}
