/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  User,
  Therapist,
  Caregiver,
  Client,
  ClientCaregiver,
  DailySession,
  PediatricInitialAssessment,
  Appointment
} from "./types";

// Key for LocalStorage
const STORAGE_KEY = "therapy_management_db_v1";

interface DatabaseState {
  users: User[];
  therapists: Therapist[];
  caregivers: Caregiver[];
  clientCaregiver: ClientCaregiver[];
  clients: Client[];
  dailySessions: DailySession[];
  pediatricAssessments: PediatricInitialAssessment[];
  appointments: Appointment[];
}

const INITIAL_THERAPISTS: Therapist[] = [
  {
    id: 101,
    user_id: 1,
    first_name: "Sarah",
    last_name: "Jenkins",
    specialization: "Pediatric Neurology & Bobath Therapist",
    phone_number: "+254 711 000 111",
    created_at: "2026-01-10T10:00:00Z"
  },
  {
    id: 102,
    user_id: 2,
    first_name: "Marcus",
    last_name: "Chen",
    specialization: "Occupational Therapy & Sensory Integration Specialist",
    phone_number: "+254 722 000 222",
    created_at: "2026-02-15T11:30:00Z"
  },
  {
    id: 103,
    user_id: 3,
    first_name: "Elena",
    last_name: "Rostova",
    specialization: "Speech-Language Pathology & AAC",
    phone_number: "+254 733 000 333",
    created_at: "2026-03-01T08:45:00Z"
  }
];

const INITIAL_USERS: User[] = [
  {
    id: 1,
    email: "sarah.jenkins@therapy.org",
    password_hash: "admin_p@ss_1",
    user_role: "therapist",
    created_at: "2026-01-10T10:00:00Z"
  },
  {
    id: 2,
    email: "marcus.chen@therapy.org",
    password_hash: "admin_p@ss_2",
    user_role: "therapist",
    created_at: "2026-02-15T11:30:00Z"
  },
  {
    id: 3,
    email: "elena.rostova@therapy.org",
    password_hash: "admin_p@ss_3",
    user_role: "therapist",
    created_at: "2026-03-01T08:45:00Z"
  },
  {
    id: 4,
    email: "robert.mwangi@gmail.com",
    password_hash: "care_mwangi_1",
    user_role: "caregiver",
    created_at: "2026-05-12T09:00:00Z"
  },
  {
    id: 5,
    email: "amina.juma@yahoo.com",
    password_hash: "care_juma_2",
    user_role: "caregiver",
    created_at: "2026-05-20T14:15:00Z"
  }
];

const INITIAL_CAREGIVERS: Caregiver[] = [
  {
    id: 201,
    user_id: 4,
    first_name: "Robert",
    last_name: "Mwangi",
    phone_number: "+254 712 345 678",
    occupation: "Senior Software Engineer",
    relationship_to_client: "Father",
    created_at: "2026-05-12T09:05:00Z"
  },
  {
    id: 202,
    user_id: 5,
    first_name: "Amina",
    last_name: "Juma",
    phone_number: "+254 722 876 543",
    occupation: "High School Biology Teacher",
    relationship_to_client: "Mother",
    created_at: "2026-05-20T14:20:00Z"
  }
];

const INITIAL_CLIENTS: Client[] = [
  {
    id: 301,
    client_num: "CL-2026-0001",
    first_name: "Liam",
    last_name: "Mwangi",
    date_of_birth: "2021-04-12", // 5 years old
    gender: "Male",
    religion: "Christianity",
    residence: "Westlands, Nairobi",
    date_of_entry: "2026-05-12",
    photograph_url: null,
    diagnosis: "Sensory Processing Disorder (SPD) & Hyperactivity traits",
    chief_complaint: "Difficulty with fine motor stability, sensory triggers (meltdowns during loud sounds), hyper-responsiveness to tactile stimuli, and short attention span.",
    created_at: "2026-05-12T09:10:00Z"
  },
  {
    id: 302,
    client_num: "CL-2026-0002",
    first_name: "Zoya",
    last_name: "Juma",
    date_of_birth: "2023-01-18", // 3 years old
    gender: "Female",
    religion: "Islam",
    residence: "Kilimani, Nairobi",
    date_of_entry: "2026-05-20",
    photograph_url: null,
    diagnosis: "Spastic Diplegic Cerebral Palsy",
    chief_complaint: "Delayed milestone achievement: unable to stand or walk independently, increased muscular tone in lower limbs, walks with high tip-toe flexion when supported.",
    created_at: "2026-05-20T14:30:00Z"
  }
];

const INITIAL_CLIENT_CAREGIVER: ClientCaregiver[] = [
  { client_id: 301, caregiver_id: 201 },
  { client_id: 302, caregiver_id: 202 }
];

const INITIAL_SESSIONS: DailySession[] = [
  {
    id: 401,
    client_id: 301,
    therapist_id: 102, // Marcus Chen (OT)
    session_date: "2026-06-18",
    intervention: "Engaged in bilateral fine motor tasks (pegboard navigation and theraputty molding). Introduced noise-reduction headphones during tactile brush sweeping. Proprioceptive joint compression techniques on upper limbs.",
    progress: "Liam exhibited positive tolerance to tactile brush stimulation when wearing the headphones. Able to construct 3 peg structures independently (improved from 1). Attention span held for 12 consecutive minutes with tactile cues.",
    diagnosis: "Sensory Processing Disorder - demonstrating gradual modulation improvement with sensory brushing."
  },
  {
    id: 402,
    client_id: 302,
    therapist_id: 101, // Sarah Jenkins (Neurology/Bobath)
    session_date: "2026-06-19",
    intervention: "Facilitated active pelvic mobilizations in quadruped position. Guided weight shift transitions from sitting to high kneeling with manual facilitation at key points of control (hips and lower rib cage). Ankle manual stretching (gastrocnemius stretching) for 5 minutes.",
    progress: "Zoya achieved high-kneeling stance posture with support for 45 seconds (was 20 seconds). Showed reduction of adductor spasm with slow pelvic rocking. Tolerated active ankle dorsiflexion stretching up to 5 degrees past neutral.",
    diagnosis: "Spastic Diplegic Cerebral Palsy - displaying improved proximal hip stability during pelvic weight shifting."
  },
  {
    id: 403,
    client_id: 301,
    therapist_id: 103, // Elena Rostova (SLP)
    session_date: "2026-06-20",
    intervention: "Practiced dual-step verbal instructions with picture exchange communication boards (PECS). Articulation drill exercises targeting bilabial plosives /p/ and /b/ paired with somatic cheek taps.",
    progress: "Completed 4 out of 5 PECS requests successfully with minor redirection. Highlighted verbal initiation of the phrase 'I want' instead of pulling caregiver's hand, demonstrating high social communication intent.",
    diagnosis: "Sensory Processing Disorder + Speech delay - verbal engagement improved when paired with visual prompts."
  }
];

const INITIAL_ASSESSMENTS: PediatricInitialAssessment[] = [
  {
    id: 501,
    client_id: 302, // Zoya Juma
    assessor_id: 101, // Dr. Sarah Jenkins
    facility_name: "Nairobi Integrative Pediatric Rehab Center",
    assessment_date: "2026-05-21",
    
    // Medical/Social History
    prenatal_history: "Uneventful pregnancy. Scheduled visits attended. No history of maternal infection, exposure to toxins, or gestational diabetes.",
    perinatal_history: "Born at term (39 weeks) via emergency C-section due to fetal distress (prolonged labor). Birth weight: 3.1kg. APGAR scores: 5 at 1 min, 8 at 5 min. Had brief neonatal ICU stay for mild transient respiratory distress (24 hours).",
    postnatal_history: "No history of pediatric seizures or high fevers requiring hospitalization. Immunizations current according to KEPI schedule.",
    present_medical_history: "Diagnosed with Spastic Diplegia at age 2 by pediatric neurologist. Advised for regular Bobath developmental therapy and occupational therapy to manage spasticity.",
    family_social_history: "Living with both parents in Kilimani. Third-born child. Sibling milestones are completely normal. Primary care provided by mother Amina who takes deep active involvement in home program.",
    physical_examination: "Alert, hyperactive infant. Lower limb spasticity present bilaterally with positive babinski reflex. Upper limb muscle tone and ROM is within normal limits.",
    
    // Developmental Milestones
    head_control: "Present (Achieved at 5 months - delayed)",
    rolling_over: "Present (Achieved at 8 months - delayed)",
    seating: "Present with support (Tends to slide backward into extension)",
    crawling: "Delayed (Performs reciprocal belly dragging, struggles to push up to hands-and-knees quadruped)",
    standing_with_support: "Emerging (Stands locked at knees with ankle plantar flexion/tip-toeing)",
    standing_without_support: "Absent",
    walking_independently: "Absent",
    
    // Reflexes, Motor, ROM
    prehensile_pattern: "Pincer grasp is present but immature in both hands. Exhibits good voluntary release. Bilateral hand symmetry intact.",
    eye_tracking_to_midline: "Present",
    eye_tracking_past_midline: "Present",
    muscle_tone: "Increased in lower extremities (Modified Ashworth Scale Grade 2 in bilateral hip adductors and gastrocnemius). Rest of the body normal.",
    muscle_strength: "Fair (3/5) in lumbar extensors and abdominal core, fair-plus (3+/5) in upper limbs.",
    joint_range_of_motion: "Ankle dorsiflexion restricted to 0 degrees (neutral) due to heel cord tightness. Hip abduction limited to 45 degrees bilaterally.",
    reflexes: "Hyperreflexive knee jerks (3+), sustained clonus (4-5 beats) bilaterally at ankle joint. Babinski sign positive on both sides.",

    // Sensory
    sensory_tactile: "Normal. Tolerates different fabric textures and physical handling with no hyper-responses.",
    sensory_vestibular: "Exhibits mild gravitational insecurity when tipped backward during supported sitting transitions.",
    sensory_auditory: "Normal response to voices and toys. No aversion to environmental sounds.",
    sensory_visual: "Exhibits good tracking of brightly colored toy spheres and focuses on facial cues.",
    sensory_proprioception: "Impaired in lower limbs; shows poor awareness of limb placement and holds stiff extension postures.",
    sensory_olfactory: "Not tested / Normal",
    sensory_gustatory: "Not tested / Normal",

    // ADLs
    adl_feeding: "Assisted feeding. Chews soft foods well but occasionally exhibits minor drooling because of open mouth posture.",
    adl_bathing: "Completely dependent on mother. Hard to separate legs to wash diaper area due to adductor spasticity.",
    adl_toileting: "Dependent (Wears pull-up diapers).",
    adl_dressing: "Dependent. Difficult to dress pants/bottoms due to extension spasms and tip-toeing stance.",
    adl_grooming: "Dependent. Allows mother to wash face and brush hair willingly.",

    // Communication & Socialization
    speech_language_communication: "Has about 12-15 single words (e.g. mama, papa, take, go, milk). Imitates sounds cleanly. Uses hand gestures to request items.",
    child_social_skills: "Excellent social smile. Shy at first but responsive to relational games (peek-a-boo). High eye-contact consistency.",

    // Summary & Plan
    problem_identified: "1. Delayed sensory-motor milestone progress (independent sitting and standing balances).\n2. Lower limb muscle spasticity of hip adductors and plantarflexors causing ankle tightness.\n3. Deficits in trunk core muscle strength and active pelvic mobilizations.",
    short_term_objective: "1. Client will achieve independent quadruped (hands and knees) posture for 10 seconds within 4 weeks.\n2. Gain passive ankle dorsiflexion to 5 degrees past neutral with manual therapy within 4 weeks.",
    long_term_objective: "1. Client will transition from floor sit to supported stand independently without pulling on toxic structures in 6 months.\n2. Master supported cruising along furniture edge safely with neutral heel strikes.",
    treatment_plan: "Recommend Bobath and neuromotor development sessions twice weekly. Target core strengthening, reciprocal leg crawls, active-assist pelvic balances, and gastrocnemius manual stretching. Caregiver home plan includes daily hip stretch patterns.",
    
    // Signatures
    parent_signed_name: "Amina Juma",
    parent_designation: "Mother & Legal Guardian",
    parent_signature_path: "Amina J.",
    assessor_signature_path: "Dr. S. Jenkins",
    created_at: "2026-05-21T15:00:00Z"
  }
];

const INITIAL_APPOINTMENTS: Appointment[] = [
  {
    id: 601,
    client_id: 301, // Liam
    therapist_id: 102, // Marcus (OT)
    appointment_date: "2026-06-25", // Upcoming
    appointment_time: "10:00",
    duration_minutes: 45,
    status: "scheduled",
    notes: "Follow up on sensory brushing tolerance and dual-step fine motor command training.",
    created_at: "2026-06-20T16:00:00Z"
  },
  {
    id: 602,
    client_id: 302, // Zoya
    therapist_id: 101, // Sarah (Neurology)
    appointment_date: "2026-06-25", // Upcoming
    appointment_time: "14:00",
    duration_minutes: 60,
    status: "scheduled",
    notes: "Mid-month Bobath transition drills and trunk stabilization assessments.",
    created_at: "2026-06-21T10:00:00Z"
  },
  {
    id: 603,
    client_id: 301, // Liam
    therapist_id: 103, // Elena (Speech)
    appointment_date: "2026-06-26",
    appointment_time: "09:00",
    duration_minutes: 45,
    status: "scheduled",
    notes: "Articulation enhancement drill with PECS block integration.",
    created_at: "2026-06-21T11:00:00Z"
  }
];

// Safe LocalStorage accessibility check
const isStorageAvailable = (): boolean => {
  try {
    if (typeof window === "undefined" || !("localStorage" in window)) {
      return false;
    }
    const testKey = "__storage_test__";
    window.localStorage.setItem(testKey, testKey);
    window.localStorage.removeItem(testKey);
    return true;
  } catch (e) {
    return false;
  }
};

const storageEnabled = isStorageAvailable();
const memoryStorage: Record<string, string> = {};

export function safeGetItem(key: string): string | null {
  if (storageEnabled) {
    try {
      return window.localStorage.getItem(key);
    } catch (e) {
      console.warn("localStorage.getItem failed:", e);
    }
  }
  return memoryStorage[key] || null;
}

export function safeSetItem(key: string, value: string): void {
  if (storageEnabled) {
    try {
      window.localStorage.setItem(key, value);
      return;
    } catch (e) {
      console.warn("localStorage.setItem failed:", e);
    }
  }
  memoryStorage[key] = value;
}

export function safeRemoveItem(key: string): void {
  if (storageEnabled) {
    try {
      window.localStorage.removeItem(key);
      return;
    } catch (e) {
      console.warn("localStorage.removeItem failed:", e);
    }
  }
  delete memoryStorage[key];
}

// Load whole DB from LocalStorage or initialize with defaults
export function loadDatabase(): DatabaseState {
  const defaults: DatabaseState = {
    users: INITIAL_USERS,
    therapists: INITIAL_THERAPISTS,
    caregivers: INITIAL_CAREGIVERS,
    clientCaregiver: INITIAL_CLIENT_CAREGIVER,
    clients: INITIAL_CLIENTS,
    dailySessions: INITIAL_SESSIONS,
    pediatricAssessments: INITIAL_ASSESSMENTS,
    appointments: INITIAL_APPOINTMENTS
  };

  try {
    const data = safeGetItem(STORAGE_KEY);
    if (data) {
      const parsed = JSON.parse(data);
      if (parsed && typeof parsed === "object") {
        return {
          users: Array.isArray(parsed.users) ? parsed.users : defaults.users,
          therapists: Array.isArray(parsed.therapists) ? parsed.therapists : defaults.therapists,
          caregivers: Array.isArray(parsed.caregivers) ? parsed.caregivers : defaults.caregivers,
          clientCaregiver: Array.isArray(parsed.clientCaregiver) ? parsed.clientCaregiver : defaults.clientCaregiver,
          clients: Array.isArray(parsed.clients) ? parsed.clients : defaults.clients,
          dailySessions: Array.isArray(parsed.dailySessions) ? parsed.dailySessions : defaults.dailySessions,
          pediatricAssessments: Array.isArray(parsed.pediatricAssessments) ? parsed.pediatricAssessments : defaults.pediatricAssessments,
          appointments: Array.isArray(parsed.appointments) ? parsed.appointments : defaults.appointments
        };
      }
    }
  } catch (e) {
    console.warn("Could not parse parsed storage data, using defaults...", e);
  }

  // If not found or broken, initialize and save defaults
  saveDatabase(defaults);
  return defaults;
}

export function saveDatabase(db: DatabaseState): void {
  try {
    safeSetItem(STORAGE_KEY, JSON.stringify(db));
  } catch (e) {
    console.error("Failed to save database state to LocalStorage:", e);
  }
}

// Help query full relationships helper
export function getClientWithCaregiver(client: Client, dbState: DatabaseState) {
  const link = dbState.clientCaregiver.find(cc => cc.client_id === client.id);
  const caregiver = link ? dbState.caregivers.find(c => c.id === link.caregiver_id) : null;
  return {
    ...client,
    caregiver: caregiver || null
  };
}

export function getTherapistProfile(therapistId: number, dbState: DatabaseState): Therapist | null {
  return dbState.therapists.find(t => t.id === therapistId) || null;
}
