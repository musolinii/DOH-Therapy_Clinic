/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface User {
  id: number;
  email: string;
  password_hash: string;
  user_role: "admin" | "therapist" | "caregiver";
  created_at: string;
}

export interface Therapist {
  id: number;
  user_id: number | null;
  first_name: string;
  last_name: string;
  specialization: string | null;
  phone_number: string;
  created_at: string;
}

export interface Caregiver {
  id: number;
  user_id: number | null;
  first_name: string;
  last_name: string;
  phone_number: string;
  occupation: string | null;
  relationship_to_client: string; // e.g. Mother, Father, Guardian
  created_at: string;
}

export interface ClientCaregiver {
  client_id: number;
  caregiver_id: number;
}

export interface Client {
  id: number;
  client_num: string; // e.g. CL-2026-0001
  first_name: string;
  last_name: string;
  date_of_birth: string; // date format
  gender: string;
  religion: string | null;
  residence: string | null;
  date_of_entry: string; // date format
  photograph_url: string | null;
  diagnosis: string | null;
  chief_complaint: string | null;
  created_at: string;
}

export interface DailySession {
  id: number;
  client_id: number;
  therapist_id: number;
  session_date: string; // date format
  intervention: string;
  progress: string;
  diagnosis: string;
}

export interface PediatricInitialAssessment {
  id: number;
  client_id: number;
  assessor_id: number; // reference to therapist id
  facility_name: string;
  assessment_date: string; // date format
  
  // Medical/Social History
  prenatal_history: string | null;
  perinatal_history: string | null;
  postnatal_history: string | null;
  present_medical_history: string | null;
  family_social_history: string | null;
  physical_examination: string | null;
  
  // Developmental Motor Milestones (tinytext fields)
  head_control: string | null;            // e.g. Present / Absent / Delayed
  rolling_over: string | null;            // e.g. Present / Absent / Delayed
  seating: string | null;                 // e.g. Present / Absent / Delayed
  crawling: string | null;                // e.g. Present / Absent / Delayed
  standing_with_support: string | null;   // e.g. Present / Absent / Delayed
  standing_without_support: string | null;// e.g. Present / Absent / Delayed
  walking_independently: string | null;   // e.g. Present / Absent / Delayed
  
  // Reflexes & Motor patterns
  prehensile_pattern: string | null;
  eye_tracking_to_midline: string | null;
  eye_tracking_past_midline: string | null;
  muscle_tone: string | null;
  muscle_strength: string | null;
  joint_range_of_motion: string | null;
  reflexes: string | null;

  // Sensory Profile
  sensory_tactile: string | null;
  sensory_vestibular: string | null;
  sensory_auditory: string | null;
  sensory_visual: string | null;
  sensory_proprioception: string | null;
  sensory_olfactory: string | null;
  sensory_gustatory: string | null;

  // Activities of Daily Living (ADLs)
  adl_feeding: string | null;
  adl_bathing: string | null;
  adl_toileting: string | null;
  adl_dressing: string | null;
  adl_grooming: string | null;

  // Communication & Socialization
  speech_language_communication: string | null;
  child_social_skills: string | null;

  // Analysis & Treatment Plan
  problem_identified: string | null;
  short_term_objective: string | null;
  long_term_objective: string | null;
  treatment_plan: string | null;

  // Approvals & Signatures
  parent_signed_name: string | null;
  parent_designation: string | null;
  parent_signature_path: string | null;   // Signatures represented as SVG/Canvas strokes or text
  assessor_signature_path: string | null; // Signatures represented as SVG/Canvas strokes or text
  created_at: string;
}

// Added for appointment scheduling functionality requested in prompts
export interface Appointment {
  id: number;
  client_id: number;
  therapist_id: number;
  appointment_date: string; // YYYY-MM-DD
  appointment_time: string; // HH:MM
  duration_minutes: number;
  status: "scheduled" | "completed" | "cancelled";
  notes: string | null;
  created_at: string;
}
