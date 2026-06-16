-- =========================================================================
-- SYSTEM SCHEMA FOR DOORS OF HOPE KENYA THERAPY CLINIC MANAGEMENT APPMIN
-- Platform: MySQL 8.4+ Compatible 
-- Description: Core database tables, relations, constraints, indices,
--              and analytics views matching the specifications.
-- =========================================================================

-- No custom types / extensions required in MySQL. ENUMs are defined inline.

-- =========================================================================
-- 1. USER MANAGEMENT & STAKEHOLDERS
-- =========================================================================

-- Centralized user table for security, credentials, and role-based access
CREATE TABLE users (
    id VARCHAR(36) PRIMARY KEY DEFAULT (UUID()),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    full_name VARCHAR(150) NOT NULL,
    phone_number VARCHAR(20),
    role ENUM('admin', 'management', 'therapist', 'caregiver') NOT NULL DEFAULT 'caregiver',
    is_active BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) COMMENT = 'Users of the Doors of Hope system with RBAC permissions.';

-- Detail table for Caregiver metadata (linked to caregiver user roles)
CREATE TABLE caregivers (
    id VARCHAR(36) PRIMARY KEY DEFAULT (UUID()),
    user_id VARCHAR(36) UNIQUE,
    full_name VARCHAR(150) NOT NULL,
    relationship_to_client VARCHAR(100) NOT NULL, -- e.g., 'Mother', 'Father', 'Uncle', 'Social Worker'
    phone_number VARCHAR(20) NOT NULL,
    alternative_phone VARCHAR(20),
    email VARCHAR(255),
    address TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);

-- =========================================================================
-- 2. CLIENT PROFILES (THERAPY RECIPIENTS)
-- =========================================================================

CREATE TABLE clients (
    id VARCHAR(36) PRIMARY KEY DEFAULT (UUID()),
    client_identifier VARCHAR(50) UNIQUE NOT NULL, -- Custom unique ID format (e.g., DOHK-2026-004)
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    date_of_birth DATE NOT NULL,
    gender ENUM('male', 'female', 'other') NOT NULL,
    photograph_url TEXT,
    disability_or_diagnosis TEXT NOT NULL, -- Clinical description or diagnostic category
    school_information TEXT, -- School name, grade level, or "Not enrolled"
    referral_source TEXT, -- Where/who referred the client
    medical_history TEXT, -- General pre-existing medical conditions
    caregiver_id VARCHAR(36) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (caregiver_id) REFERENCES caregivers(id) ON DELETE RESTRICT
) COMMENT = 'Profiles of children and persons with disabilities receiving therapy.';

-- =========================================================================
-- 3. CLINICAL ASSESSMENTS & GOALS
-- =========================================================================

CREATE TABLE assessments (
    id VARCHAR(36) PRIMARY KEY DEFAULT (UUID()),
    client_id VARCHAR(36) NOT NULL,
    therapist_id VARCHAR(36) NOT NULL,
    assessment_date DATE NOT NULL DEFAULT (CURRENT_DATE),
    
    -- Structured Development Metrics (Baseline Assessments)
    physical_development TEXT,
    cognitive_development TEXT,
    communication_abilities TEXT,
    social_interaction_skills TEXT,
    functional_independence TEXT,
    
    -- Analytical Fields
    challenges_and_strengths TEXT NOT NULL,
    measurable_goals JSON NOT NULL, -- JSON array of target goals with metrics
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (client_id) REFERENCES clients(id) ON DELETE CASCADE,
    FOREIGN KEY (therapist_id) REFERENCES users(id) ON DELETE RESTRICT
) COMMENT = 'Baseline clinical evaluation of client capacities and goals.';

-- =========================================================================
-- 4. THERAPY SESSION LOGGING
-- =========================================================================

CREATE TABLE therapy_sessions (
    id VARCHAR(36) PRIMARY KEY DEFAULT (UUID()),
    client_id VARCHAR(36) NOT NULL,
    therapist_id VARCHAR(36) NOT NULL,
    session_date DATE NOT NULL DEFAULT (CURRENT_DATE),
    therapy_type VARCHAR(100) NOT NULL, -- e.g., 'Physiotherapy', 'Occupational Therapy', 'Speech Therapy'
    
    -- Clinical Details
    activities_conducted TEXT NOT NULL,
    progress_observed TEXT NOT NULL,
    challenges_identified TEXT,
    recommendations TEXT,
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (client_id) REFERENCES clients(id) ON DELETE CASCADE,
    FOREIGN KEY (therapist_id) REFERENCES users(id) ON DELETE RESTRICT
);

-- =========================================================================
-- 5. CALENDAR, APPOINTMENTS, & ATTENDANCE
-- =========================================================================

CREATE TABLE appointments (
    id VARCHAR(36) PRIMARY KEY DEFAULT (UUID()),
    client_id VARCHAR(36) NOT NULL,
    therapist_id VARCHAR(36) NOT NULL,
    scheduled_time TIMESTAMP NOT NULL,
    duration_minutes INT NOT NULL DEFAULT 45,
    status ENUM('scheduled', 'attended', 'missed', 'rescheduled', 'cancelled') NOT NULL DEFAULT 'scheduled',
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (client_id) REFERENCES clients(id) ON DELETE CASCADE,
    FOREIGN KEY (therapist_id) REFERENCES users(id) ON DELETE RESTRICT
);

CREATE TABLE attendance_records (
    id VARCHAR(36) PRIMARY KEY DEFAULT (UUID()),
    appointment_id VARCHAR(36) UNIQUE,
    client_id VARCHAR(36) NOT NULL,
    therapist_id VARCHAR(36) NOT NULL,
    record_date DATE NOT NULL DEFAULT (CURRENT_DATE),
    status ENUM('present', 'absent', 'excused') NOT NULL,
    remarks TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (appointment_id) REFERENCES appointments(id) ON DELETE SET NULL,
    FOREIGN KEY (client_id) REFERENCES clients(id) ON DELETE CASCADE,
    FOREIGN KEY (therapist_id) REFERENCES users(id) ON DELETE RESTRICT
);

-- =========================================================================
-- 6. DOCUMENT STORAGE
-- =========================================================================

CREATE TABLE documents (
    id VARCHAR(36) PRIMARY KEY DEFAULT (UUID()),
    client_id VARCHAR(36) NOT NULL,
    uploaded_by VARCHAR(36) NOT NULL,
    doc_type ENUM('medical_report', 'referral_letter', 'assessment_form', 'x_ray_scan', 'progress_evaluation', 'consent_form', 'other') NOT NULL,
    file_name VARCHAR(255) NOT NULL,
    file_url TEXT NOT NULL,
    notes TEXT,
    uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (client_id) REFERENCES clients(id) ON DELETE CASCADE,
    FOREIGN KEY (uploaded_by) REFERENCES users(id) ON DELETE RESTRICT
);

-- =========================================================================
-- 7. CAREGIVER SUPPORT & COMMUNICATION
-- =========================================================================

-- Home programs assigned by therapists to reinforce rehabilitation
CREATE TABLE home_exercise_plans (
    id VARCHAR(36) PRIMARY KEY DEFAULT (UUID()),
    client_id VARCHAR(36) NOT NULL,
    therapist_id VARCHAR(36) NOT NULL,
    instructions TEXT NOT NULL,
    estimated_frequency VARCHAR(100), -- e.g., 'Twice daily', 'Every evening'
    status ENUM('active', 'completed', 'discontinued') NOT NULL DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (client_id) REFERENCES clients(id) ON DELETE CASCADE,
    FOREIGN KEY (therapist_id) REFERENCES users(id) ON DELETE RESTRICT
);

-- Direct qualitative feedback from home environments submitted by guardians
CREATE TABLE caregiver_observations (
    id VARCHAR(36) PRIMARY KEY DEFAULT (UUID()),
    client_id VARCHAR(36) NOT NULL,
    caregiver_id VARCHAR(36) NOT NULL,
    observation_date DATE NOT NULL DEFAULT (CURRENT_DATE),
    details TEXT NOT NULL,
    progress_sighted TEXT,
    challenges_noted TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (client_id) REFERENCES clients(id) ON DELETE CASCADE,
    FOREIGN KEY (caregiver_id) REFERENCES caregivers(id) ON DELETE CASCADE
);

-- Secure internal communication channel
CREATE TABLE internal_messages (
    id VARCHAR(36) PRIMARY KEY DEFAULT (UUID()),
    sender_id VARCHAR(36) NOT NULL,
    receiver_id VARCHAR(36) NOT NULL,
    message_body TEXT NOT NULL,
    is_read BOOLEAN NOT NULL DEFAULT false,
    sent_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (sender_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (receiver_id) REFERENCES users(id) ON DELETE CASCADE
);

-- =========================================================================
-- 8. OPTIMIZATION INDEXES
-- =========================================================================

CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_clients_identifier ON clients(client_identifier);
CREATE INDEX idx_clients_caregiver ON clients(caregiver_id);
CREATE INDEX idx_assessments_client ON assessments(client_id);
CREATE INDEX idx_therapy_sessions_client_date ON therapy_sessions(client_id, session_date);
CREATE INDEX idx_appointments_time ON appointments(scheduled_time);
CREATE INDEX idx_attendance_client_date ON attendance_records(client_id, record_date);
CREATE INDEX idx_documents_client ON documents(client_id);

-- =========================================================================
-- 9. REPORTING & ANALYTICS VIEWS
-- =========================================================================

-- View compiling statistics per therapist (Workload Analysis)
CREATE OR REPLACE VIEW view_therapist_workload AS
SELECT 
    u.id AS therapist_id,
    u.full_name AS therapist_name,
    COUNT(DISTINCT ts.id) AS total_sessions_conducted,
    COUNT(DISTINCT a.id) AS total_assessments_logged,
    COUNT(DISTINCT app.id) AS total_appointments_assigned
FROM users u
LEFT JOIN therapy_sessions ts ON ts.therapist_id = u.id
LEFT JOIN assessments a ON a.therapist_id = u.id
LEFT JOIN appointments app ON app.therapist_id = u.id
WHERE u.role = 'therapist'
GROUP BY u.id, u.full_name;

-- View calculating Attendance Rates for auditing/billing/funder reviews
CREATE OR REPLACE VIEW view_attendance_rates AS
SELECT 
    c.id AS client_id,
    c.client_identifier,
    CONCAT(c.first_name, ' ', c.last_name) AS client_name,
    COUNT(ar.id) AS total_sessions_scheduled,
    SUM(CASE WHEN ar.status = 'present' THEN 1 ELSE 0 END) AS attended_count,
    SUM(CASE WHEN ar.status = 'absent' THEN 1 ELSE 0 END) AS missed_count,
    SUM(CASE WHEN ar.status = 'excused' THEN 1 ELSE 0 END) AS excused_count,
    ROUND(
        (SUM(CASE WHEN ar.status = 'present' THEN 1 ELSE 0 END) * 100.0) / 
         NULLIF(COUNT(ar.id), 0), 2
    ) AS attendance_percentage
FROM clients c
LEFT JOIN attendance_records ar ON ar.client_id = c.id
GROUP BY c.id, c.client_identifier, c.first_name, c.last_name;
