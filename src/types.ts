/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// =========================================================================
// TypeScript Interfaces Coordinating with MySQL database schema
// =========================================================================

export type UserRole = 'admin' | 'management' | 'therapist' | 'caregiver';

export type GenderType = 'male' | 'female' | 'other';

export type AppointmentStatus = 'scheduled' | 'attended' | 'missed' | 'rescheduled' | 'cancelled';

export type AttendanceStatus = 'present' | 'absent' | 'excused';

export type PlanStatus = 'active' | 'completed' | 'discontinued';

export type DocumentType = 
  | 'medical_report' 
  | 'referral_letter' 
  | 'assessment_form' 
  | 'x_ray_scan' 
  | 'progress_evaluation' 
  | 'consent_form' 
  | 'other';

export interface User {
  id: string;
  email: string;
  fullName: string;
  phoneNumber?: string;
  role: UserRole;
  isActive: boolean;
  createdAt: string;
}

export interface Caregiver {
  id: string;
  userId?: string;
  fullName: string;
  relationshipToClient: string; // e.g., Mother, Father, Guardian, Social Worker
  phoneNumber: string;
  alternativePhone?: string;
  email?: string;
  address?: string;
  createdAt: string;
}

export interface Client {
  id: string;
  clientIdentifier: string; // e.g. DOHK-2026-001
  firstName: string;
  lastName: string;
  dateOfBirth: string; // YYYY-MM-DD
  gender: GenderType;
  photographUrl?: string;
  disabilityOrDiagnosis: string;
  schoolInformation?: string;
  referralSource?: string;
  medicalHistory?: string;
  caregiverId: string;
  createdAt: string;
}

export interface MeasurableGoal {
  id: string;
  title: string;
  targetDate: string;
  status: 'pending' | 'in_progress' | 'achieved' | 'discontinued';
  progressPercentage: number;
}

export interface Assessment {
  id: string;
  clientId: string;
  therapistId: string;
  assessmentDate: string;
  physicalDevelopment?: string;
  cognitiveDevelopment?: string;
  communicationAbilities?: string;
  socialInteractionSkills?: string;
  functionalIndependence?: string;
  challengesAndStrengths: string;
  measurableGoals: MeasurableGoal[]; // JSON in database
  createdAt: string;
}

export interface TherapySession {
  id: string;
  clientId: string;
  therapistId: string;
  sessionDate: string;
  therapyType: string; // Physiotherapy, Occupational Therapy, Speech Therapy, behavior therapy
  activitiesConducted: string;
  progressObserved: string;
  challengesIdentified?: string;
  recommendations?: string;
  createdAt: string;
}

export interface Appointment {
  id: string;
  clientId: string;
  therapistId: string;
  scheduledTime: string; // ISO datetime
  durationMinutes: number;
  status: AppointmentStatus;
  notes?: string;
  createdAt: string;
}

export interface AttendanceRecord {
  id: string;
  appointmentId?: string;
  clientId: string;
  therapistId: string;
  recordDate: string;
  status: AttendanceStatus;
  remarks?: string;
  createdAt: string;
}

export interface Document {
  id: string;
  clientId: string;
  uploadedBy: string;
  docType: DocumentType;
  fileName: string;
  fileUrl: string;
  notes?: string;
  uploadedAt: string;
}

export interface HomeExercisePlan {
  id: string;
  clientId: string;
  therapistId: string;
  instructions: string;
  estimatedFrequency?: string; // e.g., 'Twice daily'
  status: PlanStatus;
  createdAt: string;
}

export interface CaregiverObservation {
  id: string;
  clientId: string;
  caregiverId: string;
  observationDate: string;
  details: string;
  progressSighted?: string;
  challengesNoted?: string;
  createdAt: string;
}

export interface InternalMessage {
  id: string;
  senderId: string;
  receiverId: string;
  messageBody: string;
  isRead: boolean;
  sentAt: string;
}

// =========================================================================
// Analytical Interfaces Representing SQL Views
// =========================================================================

export interface TherapistWorkloadView {
  therapistId: string;
  therapistName: string;
  totalSessionsConducted: number;
  totalAssessmentsLogged: number;
  totalAppointmentsAssigned: number;
}

export interface AttendanceRateView {
  clientId: string;
  clientIdentifier: string;
  clientName: string;
  totalSessionsScheduled: number;
  attendedCount: number;
  missedCount: number;
  excusedCount: number;
  attendancePercentage: number;
}
