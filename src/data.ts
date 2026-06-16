/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { 
  User, 
  Caregiver, 
  Client, 
  Assessment, 
  TherapySession, 
  Appointment, 
  AttendanceRecord, 
  Document, 
  HomeExercisePlan, 
  CaregiverObservation, 
  InternalMessage 
} from './types';

// =========================================================================
// 1. Initial High-Quality Mock Seed Data
// =========================================================================

export const SEED_USERS: User[] = [
  {
    id: 'usr-admin-1',
    email: 'admin@doorsofhope.org',
    fullName: 'Mercy Wambui',
    phoneNumber: '+254 711 000111',
    role: 'admin',
    isActive: true,
    createdAt: '2025-01-10T08:00:00Z'
  },
  {
    id: 'usr-mgt-1',
    email: 'patrick.omwamba@doorsofhope.org',
    fullName: 'Patrick Omwamba',
    phoneNumber: '+254 722 111222',
    role: 'management',
    isActive: true,
    createdAt: '2025-02-15T09:30:00Z'
  },
  {
    id: 'usr-ther-1',
    email: 'jane.kamau@doorsofhope.org',
    fullName: 'Dr. Jane Kamau',
    phoneNumber: '+254 733 222333',
    role: 'therapist',
    isActive: true,
    createdAt: '2025-03-01T10:00:00Z' // Specializes in Physiotherapy
  },
  {
    id: 'usr-ther-2',
    email: 'david.kiprop@doorsofhope.org',
    fullName: 'David Kiprop',
    phoneNumber: '+254 744 333444',
    role: 'therapist',
    isActive: true,
    createdAt: '2025-03-12T11:15:00Z' // Specializes in Occupational & Speech Therapy
  },
  {
    id: 'usr-care-1',
    email: 'grace.atieno@gmail.com',
    fullName: 'Grace Atieno',
    phoneNumber: '+254 712 345678',
    role: 'caregiver',
    isActive: true,
    createdAt: '2025-05-20T14:20:00Z'
  },
  {
    id: 'usr-care-2',
    email: 'john.mwangi@gmail.com',
    fullName: 'John Mwangi',
    phoneNumber: '+254 722 987654',
    role: 'caregiver',
    isActive: true,
    createdAt: '2025-05-22T15:45:00Z'
  },
  {
    id: 'usr-care-3',
    email: 'sarah.cherono@gmail.com',
    fullName: 'Sarah Cherono',
    phoneNumber: '+254 733 456123',
    role: 'caregiver',
    isActive: true,
    createdAt: '2025-05-25T16:00:00Z'
  }
];

export const SEED_CAREGIVERS: Caregiver[] = [
  {
    id: 'cg-1',
    userId: 'usr-care-1',
    fullName: 'Grace Atieno',
    relationshipToClient: 'Mother',
    phoneNumber: '+254 712 345678',
    alternativePhone: '+254 720 112233',
    email: 'grace.atieno@gmail.com',
    address: 'Kibera, Court A, House 42, Nairobi',
    createdAt: '2025-05-20T14:20:00Z'
  },
  {
    id: 'cg-2',
    userId: 'usr-care-2',
    fullName: 'John Mwangi',
    relationshipToClient: 'Father',
    phoneNumber: '+254 722 987654',
    alternativePhone: '+254 714 556677',
    email: 'john.mwangi@gmail.com',
    address: 'Utawala, Sunrise Estate, Gate B3, Nairobi',
    createdAt: '2025-05-22T15:45:00Z'
  },
  {
    id: 'cg-3',
    userId: 'usr-care-3',
    fullName: 'Sarah Cherono',
    relationshipToClient: 'Guardian / Aunt',
    phoneNumber: '+254 733 456123',
    alternativePhone: '+254 755 889900',
    email: 'sarah.cherono@gmail.com',
    address: 'Kawangware, Area 4, Block D, Nairobi',
    createdAt: '2025-05-25T16:00:00Z'
  }
];

export const SEED_CLIENTS: Client[] = [
  {
    id: 'cls-1',
    clientIdentifier: 'DOHK-2026-001',
    firstName: 'Emmanuel',
    lastName: 'Omondi',
    dateOfBirth: '2019-04-12',
    gender: 'male',
    photographUrl: 'https://images.unsplash.com/photo-1544717305-2782549b5136?w=200&auto=format&fit=crop',
    disabilityOrDiagnosis: 'Cerebral Palsy (Spastic Diplegia)',
    schoolInformation: 'Kibera Special Needs Unit (Kindergarten Level)',
    referralSource: 'Kenyatta National Hospital (Pediatric Rehab Unit)',
    medicalHistory: 'Preterm birth at 30 weeks gestation, neonatal jaundice requiring intensive phototherapy. Notable delay in developmental milestones - did not sit until 18 months. Currently presents with bilateral lower limb spasticity and scissor gait.',
    caregiverId: 'cg-1',
    createdAt: '2025-05-21T09:00:00Z'
  },
  {
    id: 'cls-2',
    clientIdentifier: 'DOHK-2026-002',
    firstName: 'Joyce',
    lastName: 'Mwangi',
    dateOfBirth: '2021-09-24',
    gender: 'female',
    photographUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=200&auto=format&fit=crop',
    disabilityOrDiagnosis: 'Autism Spectrum Disorder (Level 2 Sensory & Communication)',
    schoolInformation: 'Hope Early Learning Centre (Part-time)',
    referralSource: 'Self-referred by parents after community health worker advice',
    medicalHistory: 'Typical development until 18 months, followed by rapid regression of verbal communication and social responsiveness. High sensory sensitivity to acoustic and bright stimuli. History of gastrointestinal discomfort and sleep cycle inconsistency.',
    caregiverId: 'cg-2',
    createdAt: '2025-05-23T10:30:00Z'
  },
  {
    id: 'cls-3',
    clientIdentifier: 'DOHK-2026-003',
    firstName: 'Kiprop',
    lastName: 'Cherono',
    dateOfBirth: '2018-11-03',
    gender: 'male',
    photographUrl: 'https://images.unsplash.com/photo-1595152772835-219674b2a8a6?w=200&auto=format&fit=crop',
    disabilityOrDiagnosis: 'Down Syndrome with Speech and Fine Motor Impairments',
    schoolInformation: 'Kawangware Primary Integrated School (Special Unit)',
    referralSource: 'Gertrude\'s Children\'s Hospital',
    medicalHistory: 'Diagnosed with Trisomy 21 prenatally. Minor atrial septal defect (ASD) repaired surgically in late 2019. Significant generalized muscular hypotonia during infancy. Highly prone to respiratory congestion.',
    caregiverId: 'cg-3',
    createdAt: '2025-05-26T11:00:00Z'
  }
];

export const SEED_ASSESSMENTS: Assessment[] = [
  {
    id: 'ass-1',
    clientId: 'cls-1',
    therapistId: 'usr-ther-1',
    assessmentDate: '2026-01-10',
    physicalDevelopment: 'Presents with hypertonia in bilateral lower extremities (Modified Ashworth Scale 2+). Good head control and upright trunk balance when seated. Bilateral ankle contractures of approx 10 degrees. Upper limbs show excellent manual strength and reach options.',
    cognitiveDevelopment: 'Highly intelligent and alert. Follows multi-step visual prompts. Understands object permanence fully and resolves mechanical puzzles quickly.',
    communicationAbilities: 'Uses expressive jargon mixed with clear single words (e.g. "Water", "Mama", "Out"). Receptive language skills match 4-year level; understands all basic domestic directives.',
    socialInteractionSkills: 'Warm, cooperative, and eager to please. Engages in physical play and shares items willingly. Displays distress when unable to match physical efforts of peers.',
    functionalIndependence: 'Requires helper support for transfers to walker and toilet chairs. Can feed himself finger foods completely. Needs helper support for all dressing and bathing.',
    challengesAndStrengths: 'STRENGTHS: Positive motivation, clear cognitive resilience, cooperative family involvement. CHALLENGES: Hip and hamstring tightness, knee flexion contractures, fatigue over extended therapeutic efforts.',
    measurableGoals: [
      {
        id: 'g-1',
        title: 'Maintain independent upright sitting posture on a level therapist stool for 60 seconds with 0 hand support.',
        targetDate: '2026-07-15',
        status: 'in_progress',
        progressPercentage: 70
      },
      {
        id: 'g-2',
        title: 'Perform bilateral active-assisted hamstring stretching exercises at home twice daily with caregiver instruction compliance.',
        targetDate: '2026-06-30',
        status: 'in_progress',
        progressPercentage: 85
      },
      {
        id: 'g-3',
        title: 'Propel custom posterior wheeled walker for a distance of 15 meters on flat concrete ground with minimal supervision.',
        targetDate: '2026-08-30',
        status: 'in_progress',
        progressPercentage: 45
      }
    ],
    createdAt: '2026-01-10T12:00:00Z'
  },
  {
    id: 'ass-2',
    clientId: 'cls-2',
    therapistId: 'usr-ther-2',
    assessmentDate: '2026-02-15',
    physicalDevelopment: 'Bilateral gross and fine motor patterns correspond exactly to milestones for child age. Can hop, climb standard therapy ladders, and grip markers beautifully. Strong static and dynamic balance.',
    cognitiveDevelopment: 'Exceptional visual sorting skills. Arranges color arrays perfectly. Remembers sequences of colored icons rapidly.',
    communicationAbilities: 'Speaks no functional words. Utilizes vocalizations, primitive hand-leading of caregivers, and physical distress behaviors to indicate choices. Minimal eye-contact duration (typically under 1.5 seconds).',
    socialInteractionSkills: 'Avoids proximity to active groups. Plays strictly in isolation. Highly hyper-focused on sensory wheels and textured fabrics.',
    functionalIndependence: 'Able to feed using spoons but rejects diverse textures. Resists wearing matching shoes or using public toilets.',
    challengesAndStrengths: 'STRENGTHS: Perfect motor controls, excellent visual memory. CHALLENGES: Zero verbal output, high tactile defensively, easy sensory overload triggering meltdown behaviors.',
    measurableGoals: [
      {
        id: 'g-4',
        title: 'Independently select correct picture exchange card (PECS) representing "Toilet" or "Water" to trigger request action.',
        targetDate: '2026-06-30',
        status: 'in_progress',
        progressPercentage: 80
      },
      {
        id: 'g-5',
        title: 'Maintain seated attention during circle therapy games for exactly 8 minutes with visual boundary cues.',
        targetDate: '2026-05-15',
        status: 'achieved',
        progressPercentage: 100
      },
      {
        id: 'g-6',
        title: 'Accept direct food texture varieties (standard pureed sweet potato) without tactile rejection reactions during 3 sessions.',
        targetDate: '2026-08-01',
        status: 'pending',
        progressPercentage: 10
      }
    ],
    createdAt: '2026-02-15T15:00:00Z'
  }
];

export const SEED_SESSIONS: TherapySession[] = [
  {
    id: 'ses-1',
    clientId: 'cls-1',
    therapistId: 'usr-ther-1',
    sessionDate: '2026-06-10',
    therapyType: 'Physiotherapy',
    activitiesConducted: 'Hamstring myofascial release on bilateral limbs, followed by active-assisted range of motion stretching. Practiced active weight transfers in standing frame. Posterior walker gait trials on flat tarmac for 10 minutes.',
    progressObserved: 'Emmanuel demonstrated reduced knee flexion angle during stance phase on walker trials. Sustained sitting balance on flat bench for 45 seconds with minimal anterior reach correction.',
    challengesIdentified: 'Ankle dorsiflexion remains highly restricted; high spasticity elicited during active efforts. Marked fatigue displayed at minute 35.',
    recommendations: 'Caregiver to continue evening stretches strictly. Add ankle orthotics for support if available during walker trials next week.',
    createdAt: '2026-06-10T11:00:00Z'
  },
  {
    id: 'ses-2',
    clientId: 'cls-1',
    therapistId: 'usr-ther-2',
    sessionDate: '2026-06-03',
    therapyType: 'Occupational Therapy',
    activitiesConducted: 'Fine motor tasks including finger pinches on therapy putty, wooden block tower structures, and button sliding arrays. Feeding training using specialized curved spoon handles.',
    progressObserved: 'Excellent engagement and motivation. Hand-eye coordination was outstanding; was able to build 6-block high tower with no support help.',
    challengesIdentified: 'Tends to switch fingers often due to minor fatigue in dominant hand muscles.',
    recommendations: 'Home exercises should focus on tactile finger paint activities and picking beans from a rice bowl.',
    createdAt: '2026-06-03T14:30:00Z'
  },
  {
    id: 'ses-3',
    clientId: 'cls-2',
    therapistId: 'usr-ther-2',
    sessionDate: '2026-06-11',
    therapyType: 'Speech Therapy',
    activitiesConducted: 'PECS communication card matching sessions using target toy triggers. Modeling of simple articulation mouth shape postures in front of mirrors. Audio desensitization training using low-volume background park noise recordings.',
    progressObserved: 'Hand-led the therapist to request PECS snack cards 4 separate times. Remained mostly calm during noise exposure and maintained a steady visual contact profile.',
    challengesIdentified: 'Distracted by spinning fan fixture in the corner of the speech room. Refused mirror modeling tasks.',
    recommendations: 'Turn off unnecessary ambient visual stimuli in future session rooms. Practice toilet routine PECS mapping at home.',
    createdAt: '2026-06-11T10:00:00Z'
  },
  {
    id: 'ses-4',
    clientId: 'cls-2',
    therapistId: 'usr-ther-2',
    sessionDate: '2026-06-04',
    therapyType: 'Sensory & Behavioral Therapy',
    activitiesConducted: 'Deep pressure proprioceptive therapy on beanbag mats. Cooperative block nesting toys. Visual scheduling cards instructions.',
    progressObserved: 'Felt very relaxed after 10 minutes of deep pressure beanbag therapy. Walkovers over textured mats were accomplished with high compliance.',
    challengesIdentified: 'Reacted strongly and cried when clean hands were dipped into sticky child glue.',
    recommendations: 'Introduce texture play incrementally (dry beans first, then damp clay, then sticky arrays).',
    createdAt: '2026-06-04T12:00:00Z'
  },
  {
    id: 'ses-5',
    clientId: 'cls-3',
    therapistId: 'usr-ther-1',
    sessionDate: '2026-06-12',
    therapyType: 'Physiotherapy & Core Dynamics',
    activitiesConducted: 'Core muscle engagement exercises using pilates ball. Balance board standing routines. Bilateral quad strengthening through sit-to-stand repetitions.',
    progressObserved: 'Strong improvement in standing trunk stability. Achieved 12 sequential sit-to-stand conversions with mere fingertip balance support.',
    challengesIdentified: 'Muscle hypotonia remains high; patient prone to hyperextending knees when fatigued.',
    recommendations: 'Encourage stepping over obstacles at home to facilitate hip flexion engagement.',
    createdAt: '2026-06-12T10:30:00Z'
  }
];

export const SEED_APPOINTMENTS: Appointment[] = [
  // Past appointments
  {
    id: 'app-1',
    clientId: 'cls-1',
    therapistId: 'usr-ther-1',
    scheduledTime: '2026-06-10T09:00:00Z',
    durationMinutes: 45,
    status: 'attended',
    notes: 'Regular scheduled physiotherapy check-in.',
    createdAt: '2026-06-01T10:00:00Z'
  },
  {
    id: 'app-2',
    clientId: 'cls-2',
    therapistId: 'usr-ther-2',
    scheduledTime: '2026-06-11T10:00:00Z',
    durationMinutes: 45,
    status: 'attended',
    notes: 'Articulatory and speech focus session tracker.',
    createdAt: '2026-06-02T11:00:00Z'
  },
  {
    id: 'app-3',
    clientId: 'cls-1',
    therapistId: 'usr-ther-2',
    scheduledTime: '2026-06-13T14:00:00Z',
    durationMinutes: 45,
    status: 'missed',
    notes: 'Occupational therapy scheduled review. Caregiver could not travel due to heavy transit gridlocks.',
    createdAt: '2026-06-05T09:00:00Z'
  },
  {
    id: 'app-4',
    clientId: 'cls-3',
    therapistId: 'usr-ther-1',
    scheduledTime: '2026-06-12T10:00:00Z',
    durationMinutes: 45,
    status: 'attended',
    notes: 'Post-surgery muscle tone check and dynamic core work.',
    createdAt: '2026-06-03T08:00:00Z'
  },
  
  // Future appointments
  {
    id: 'app-5',
    clientId: 'cls-1',
    therapistId: 'usr-ther-1',
    scheduledTime: '2026-06-17T09:00:00Z',
    durationMinutes: 45,
    status: 'scheduled',
    notes: 'Progress tracking with focus on ankle dorsiflexion stretching checks.',
    createdAt: '2026-06-14T09:00:00Z'
  },
  {
    id: 'app-6',
    clientId: 'cls-2',
    therapistId: 'usr-ther-2',
    scheduledTime: '2026-06-18T10:00:00Z',
    durationMinutes: 45,
    status: 'scheduled',
    notes: 'Interactive sensory textures progress check.',
    createdAt: '2026-06-14T10:00:00Z'
  },
  {
    id: 'app-7',
    clientId: 'cls-3',
    therapistId: 'usr-ther-2',
    scheduledTime: '2026-06-19T11:15:00Z',
    durationMinutes: 45,
    status: 'scheduled',
    notes: 'Language modeling and sound association development.',
    createdAt: '2026-06-14T15:00:00Z'
  }
];

export const SEED_ATTENDANCE: AttendanceRecord[] = [
  {
    id: 'att-1',
    appointmentId: 'app-1',
    clientId: 'cls-1',
    therapistId: 'usr-ther-1',
    recordDate: '2026-06-10',
    status: 'present',
    remarks: 'Arrived 10 minutes early. Excellent mood and interaction profile.',
    createdAt: '2026-06-10T10:00:00Z'
  },
  {
    id: 'att-2',
    appointmentId: 'app-2',
    clientId: 'cls-2',
    therapistId: 'usr-ther-2',
    recordDate: '2026-06-11',
    status: 'present',
    remarks: 'Cooperative throughout, mother provided highly helpful recent home logs.',
    createdAt: '2026-06-11T11:00:00Z'
  },
  {
    id: 'att-3',
    appointmentId: 'app-3',
    clientId: 'cls-1',
    therapistId: 'usr-ther-2',
    recordDate: '2026-06-13',
    status: 'absent',
    remarks: 'Mother called to explain heavy rainy conditions and Nairobi traffic locks; rescheduled to next week.',
    createdAt: '2026-06-13T15:00:00Z'
  },
  {
    id: 'att-4',
    appointmentId: 'app-4',
    clientId: 'cls-3',
    therapistId: 'usr-ther-1',
    recordDate: '2026-06-12',
    status: 'present',
    remarks: 'Highly active during quad sets; showed strong enthusiasm.',
    createdAt: '2026-06-12T11:00:00Z'
  }
];

export const SEED_DOCUMENTS: Document[] = [
  {
    id: 'doc-1',
    clientId: 'cls-1',
    uploadedBy: 'usr-ther-1',
    docType: 'medical_report',
    fileName: 'Emmanuel_KNH_discharge_rehab_summary.pdf',
    fileUrl: 'https://images.unsplash.com/photo-1544717305-2782549b5136?w=400&auto=format&fit=crop', // place link
    notes: 'Initial clinical referral and neuromuscular discharge papers outlining diagnosis from Kenyatta National Hospital.',
    uploadedAt: '2025-05-21T10:00:00Z'
  },
  {
    id: 'doc-2',
    clientId: 'cls-2',
    uploadedBy: 'usr-ther-2',
    docType: 'referral_letter',
    fileName: 'Joyce_Mwangi_Gertrudes_Reference_Letter.pdf',
    fileUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&auto=format&fit=crop',
    notes: 'Diagnostic note pointing to ASD Level 2 recommendations from certified pediatric psychologist.',
    uploadedAt: '2025-05-23T11:00:00Z'
  }
];

export const SEED_HOME_PLANS: HomeExercisePlan[] = [
  {
    id: 'hp-1',
    clientId: 'cls-1',
    therapistId: 'usr-ther-1',
    instructions: 'Perform active-passive ankle dorsiflexion stretches for 15 slow repetitions per limb. Prop child upright on supportive stool (hips secured) during play activities to build midline lumbar controls.',
    estimatedFrequency: 'Twice daily (mornings & evenings)',
    status: 'active',
    createdAt: '2026-01-12T09:00:00Z'
  },
  {
    id: 'hp-2',
    clientId: 'cls-2',
    therapistId: 'usr-ther-2',
    instructions: 'Initiate bathroom request routines purely using PECS picture cards. Hide high-interest textured spheres in standard dry rice pots; prompt child to search and retrieve them.',
    estimatedFrequency: 'Daily after toddler snack hours',
    status: 'active',
    createdAt: '2026-02-18T10:30:00Z'
  }
];

export const SEED_OBSERVATIONS: CaregiverObservation[] = [
  {
    id: 'obs-1',
    clientId: 'cls-1',
    caregiverId: 'cg-1',
    observationDate: '2026-06-12',
    details: 'Spotted Emmanuel sit completely vertically on his play mat on Sunday afternoon for visual tracking of blocks. Maintained poise for and count to almost 50 seconds without manual hand leans.',
    progressSighted: 'Trunk balance shows remarkable tone integration; smiles more when standing upright.',
    challengesNoted: 'Coughs continuously in the early mornings due to local cool winds. Complains of hamstring fatigue during passive stretch cycles.',
    createdAt: '2026-06-12T18:00:00Z'
  },
  {
    id: 'obs-2',
    clientId: 'cls-2',
    caregiverId: 'cg-2',
    observationDate: '2026-06-14',
    details: 'Joyce successfully fetched the PECS liquid icon card and brought it right to me on Tuesday when requesting morning juice. She made active brief eye contact of around 2 seconds!',
    progressSighted: 'Uses PECS card seamlessly with less emotional screaming tantrums.',
    challengesNoted: 'Very alert at 2 AM on Thursday; refused to rest and kept spinning toys indefinitely in her room.',
    createdAt: '2026-06-14T19:30:00Z'
  }
];

export const SEED_MESSAGES: InternalMessage[] = [
  {
    id: 'msg-1',
    senderId: 'usr-ther-1',
    receiverId: 'usr-care-1',
    messageBody: 'Hello Grace, Emmanuel made brilliant gains during Wednesday’s walking tests. Please make sure he receives plenty of active upright sitting posture tasks this weekend.',
    isRead: true,
    sentAt: '2026-06-11T15:00:00Z'
  },
  {
    id: 'msg-2',
    senderId: 'usr-care-1',
    receiverId: 'usr-ther-1',
    messageBody: 'Thank you so much, Dr. Jane! Yes indeed, we managed 50 seconds of vertical sitting yesterday with zero supports. He was so happy!',
    isRead: true,
    sentAt: '2026-06-12T18:15:00Z'
  },
  {
    id: 'msg-3',
    senderId: 'usr-care-2',
    receiverId: 'usr-ther-2',
    messageBody: 'Mr. David, quick question. Should we introduce toilet training PECS strictly inside the school layout as well or only at home?',
    isRead: false,
    sentAt: '2026-06-15T14:00:00Z'
  }
];

// =========================================================================
// 2. Data Persistence Load and Save Methods
// =========================================================================

const STORAGE_KEY_PREFIX = 'dohk_therapy_clinic_';

export function getStoredData<T>(key: string, defaultValue: T): T {
  try {
    const raw = localStorage.getItem(`${STORAGE_KEY_PREFIX}${key}`);
    if (raw) {
      return JSON.parse(raw) as T;
    }
  } catch (err) {
    console.error(`Error reading ${key} from storage:`, err);
  }
  return defaultValue;
}

export function setStoredData<T>(key: string, value: T): void {
  try {
    localStorage.setItem(`${STORAGE_KEY_PREFIX}${key}`, JSON.stringify(value));
  } catch (err) {
    console.error(`Error saving ${key} to storage:`, err);
  }
}

// Global state controller for our React application
export class ClinicStateStore {
  users: User[];
  caregivers: Caregiver[];
  clients: Client[];
  assessments: Assessment[];
  sessions: TherapySession[];
  appointments: Appointment[];
  attendance: AttendanceRecord[];
  documents: Document[];
  homePlans: HomeExercisePlan[];
  observations: CaregiverObservation[];
  messages: InternalMessage[];

  constructor() {
    this.users = getStoredData<User[]>('users', SEED_USERS);
    this.caregivers = getStoredData<Caregiver[]>('caregivers', SEED_CAREGIVERS);
    this.clients = getStoredData<Client[]>('clients', SEED_CLIENTS);
    this.assessments = getStoredData<Assessment[]>('assessments', SEED_ASSESSMENTS);
    this.sessions = getStoredData<TherapySession[]>('sessions', SEED_SESSIONS);
    this.appointments = getStoredData<Appointment[]>('appointments', SEED_APPOINTMENTS);
    this.attendance = getStoredData<AttendanceRecord[]>('attendance', SEED_ATTENDANCE);
    this.documents = getStoredData<Document[]>('documents', SEED_DOCUMENTS);
    this.homePlans = getStoredData<HomeExercisePlan[]>('home_plans', SEED_HOME_PLANS);
    this.observations = getStoredData<CaregiverObservation[]>('observations', SEED_OBSERVATIONS);
    this.messages = getStoredData<InternalMessage[]>('messages', SEED_MESSAGES);
  }

  saveAll() {
    setStoredData('users', this.users);
    setStoredData('caregivers', this.caregivers);
    setStoredData('clients', this.clients);
    setStoredData('assessments', this.assessments);
    setStoredData('sessions', this.sessions);
    setStoredData('appointments', this.appointments);
    setStoredData('attendance', this.attendance);
    setStoredData('documents', this.documents);
    setStoredData('home_plans', this.homePlans);
    setStoredData('observations', this.observations);
    setStoredData('messages', this.messages);
  }

  // Pure representation of SQL VIEW: view_therapist_workload
  getTherapistWorkload(): {
    therapistId: string;
    therapistName: string;
    totalSessionsConducted: number;
    totalAssessmentsLogged: number;
    totalAppointmentsAssigned: number;
  }[] {
    const therapists = this.users.filter(u => u.role === 'therapist');
    return therapists.map(t => {
      const activeSessions = this.sessions.filter(s => s.therapistId === t.id).length;
      const activeAssessments = this.assessments.filter(a => a.therapistId === t.id).length;
      const appts = this.appointments.filter(ap => ap.therapistId === t.id).length;
      return {
        therapistId: t.id,
        therapistName: t.fullName,
        totalSessionsConducted: activeSessions,
        totalAssessmentsLogged: activeAssessments,
        totalAppointmentsAssigned: appts
      };
    });
  }

  // Pure representation of SQL VIEW: view_attendance_rates
  getAttendanceRates(): {
    clientId: string;
    clientIdentifier: string;
    clientName: string;
    totalSessionsScheduled: number;
    attendedCount: number;
    missedCount: number;
    excusedCount: number;
    attendancePercentage: number;
  }[] {
    return this.clients.map(c => {
      const clientRecords = this.attendance.filter(r => r.clientId === c.id);
      const totalSessionsScheduled = clientRecords.length;
      const attendedCount = clientRecords.filter(r => r.status === 'present').length;
      const missedCount = clientRecords.filter(r => r.status === 'absent').length;
      const excusedCount = clientRecords.filter(r => r.status === 'excused').length;
      const attendancePercentage = totalSessionsScheduled > 0 
        ? Math.round((attendedCount / totalSessionsScheduled) * 1000) / 10 // e.g. 75.5%
        : 100.0;

      return {
        clientId: c.id,
        clientIdentifier: c.clientIdentifier,
        clientName: `${c.firstName} ${c.lastName}`,
        totalSessionsScheduled,
        attendedCount,
        missedCount,
        excusedCount,
        attendancePercentage
      };
    });
  }
}
