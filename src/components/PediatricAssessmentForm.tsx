/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { 
  FileSignature, 
  Baby, 
  Settings, 
  Activity, 
  Award, 
  Heart, 
  ShieldCheck, 
  Plus,
  Compass,
  FileText,
  Clock,
  Printer
} from "lucide-react";
import { Client, Therapist, PediatricInitialAssessment } from "../types";

export interface PediatricAssessmentFormProps {
  assessments: PediatricInitialAssessment[];
  clients: Client[];
  therapists: Therapist[];
  activeTherapistId: number;
  onAddAssessment: (assessmentData: Omit<PediatricInitialAssessment, "id" | "created_at">) => void;
  initialSelectedClientId: number | null;
}

export default function PediatricAssessmentForm({
  assessments,
  clients,
  therapists,
  activeTherapistId,
  onAddAssessment,
  initialSelectedClientId
}: PediatricAssessmentFormProps) {

  const [activeTab, setActiveTab] = useState<"assessments-list" | "create-assessment" | "view-assessment">("assessments-list");
  const [selectedAssessmentId, setSelectedAssessmentId] = useState<number | null>(null);

  // Form Section state
  const [formSection, setFormSection] = useState<"history" | "milestones" | "motor-reflex" | "sensory" | "adls" | "plan">("history");

  // New Assessment Inputs
  const [newAssessment, setNewAssessment] = useState({
    client_id: initialSelectedClientId ? String(initialSelectedClientId) : "",
    assessor_id: String(activeTherapistId),
    facility_name: "Nairobi Integrative Pediatric Rehab Center",
    assessment_date: new Date().toISOString().split("T")[0],

    prenatal_history: "",
    perinatal_history: "",
    postnatal_history: "",
    present_medical_history: "",
    family_social_history: "",
    physical_examination: "",

    head_control: "Delayed",
    rolling_over: "Delayed",
    seating: "Delayed",
    crawling: "Delayed",
    standing_with_support: "Absent",
    standing_without_support: "Absent",
    walking_independently: "Absent",

    prehensile_pattern: "",
    eye_tracking_to_midline: "Present",
    eye_tracking_past_midline: "Present",
    muscle_tone: "",
    muscle_strength: "",
    joint_range_of_motion: "",
    reflexes: "",

    sensory_tactile: "Within normal limits.",
    sensory_vestibular: "Adequate response to spatial transitions.",
    sensory_auditory: "Normal sound source localization.",
    sensory_visual: "Fixates and tracks objects perfectly.",
    sensory_proprioception: "Requires feedback cueing.",
    sensory_olfactory: "Not tested / Normal",
    sensory_gustatory: "Not tested / Normal",

    adl_feeding: "Assisted feeding requirements.",
    adl_bathing: "Completely dependent on mother.",
    adl_toileting: "Dependent (Weighed pull-ups).",
    adl_dressing: "Dependent on parent.",
    adl_grooming: "Dependent.",

    speech_language_communication: "",
    child_social_skills: "",

    problem_identified: "",
    short_term_objective: "",
    long_term_objective: "",
    treatment_plan: "",

    parent_signed_name: "",
    parent_designation: "Mother",
    parent_signature_path: "",
    assessor_signature_path: ""
  });

  const getClientName = (clientId: number) => {
    const c = clients.find(item => item.id === clientId);
    return c ? `${c.first_name} ${c.last_name}` : `Patient #${clientId}`;
  };

  const getTherapistName = (therapistId: number) => {
    const t = therapists.find(item => item.id === therapistId);
    return t ? `Dr. ${t.first_name} ${t.last_name}` : `Therapist #${therapistId}`;
  };

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAssessment.client_id || !newAssessment.assessor_id || !newAssessment.facility_name) {
      alert("Please specify a valid patient client record, facility name, and clinical date.");
      return;
    }
    if (!newAssessment.problem_identified || !newAssessment.treatment_plan) {
      alert("A valid assessment requires entering the core identified problem and treatment plan.");
      return;
    }

    onAddAssessment({
      client_id: Number(newAssessment.client_id),
      assessor_id: Number(newAssessment.assessor_id),
      facility_name: newAssessment.facility_name,
      assessment_date: newAssessment.assessment_date,

      prenatal_history: newAssessment.prenatal_history || null,
      perinatal_history: newAssessment.perinatal_history || null,
      postnatal_history: newAssessment.postnatal_history || null,
      present_medical_history: newAssessment.present_medical_history || null,
      family_social_history: newAssessment.family_social_history || null,
      physical_examination: newAssessment.physical_examination || null,

      head_control: newAssessment.head_control || null,
      rolling_over: newAssessment.rolling_over || null,
      seating: newAssessment.seating || null,
      crawling: newAssessment.crawling || null,
      standing_with_support: newAssessment.standing_with_support || null,
      standing_without_support: newAssessment.standing_without_support || null,
      walking_independently: newAssessment.walking_independently || null,

      prehensile_pattern: newAssessment.prehensile_pattern || null,
      eye_tracking_to_midline: newAssessment.eye_tracking_to_midline || null,
      eye_tracking_past_midline: newAssessment.eye_tracking_past_midline || null,
      muscle_tone: newAssessment.muscle_tone || null,
      muscle_strength: newAssessment.muscle_strength || null,
      joint_range_of_motion: newAssessment.joint_range_of_motion || null,
      reflexes: newAssessment.reflexes || null,

      sensory_tactile: newAssessment.sensory_tactile || null,
      sensory_vestibular: newAssessment.sensory_vestibular || null,
      sensory_auditory: newAssessment.sensory_auditory || null,
      sensory_visual: newAssessment.sensory_visual || null,
      sensory_proprioception: newAssessment.sensory_proprioception || null,
      sensory_olfactory: newAssessment.sensory_olfactory || null,
      sensory_gustatory: newAssessment.sensory_gustatory || null,

      adl_feeding: newAssessment.adl_feeding || null,
      adl_bathing: newAssessment.adl_bathing || null,
      adl_toileting: newAssessment.adl_toileting || null,
      adl_dressing: newAssessment.adl_dressing || null,
      adl_grooming: newAssessment.adl_grooming || null,

      speech_language_communication: newAssessment.speech_language_communication || null,
      child_social_skills: newAssessment.child_social_skills || null,

      problem_identified: newAssessment.problem_identified || null,
      short_term_objective: newAssessment.short_term_objective || null,
      long_term_objective: newAssessment.long_term_objective || null,
      treatment_plan: newAssessment.treatment_plan || null,

      parent_signed_name: newAssessment.parent_signed_name || null,
      parent_designation: newAssessment.parent_designation || null,
      parent_signature_path: newAssessment.parent_signature_path || "Electronically Signed",
      assessor_signature_path: newAssessment.assessor_signature_path || "Authenticated Clinician Sign"
    });

    // Reset Form
    setNewAssessment({
      client_id: "",
      assessor_id: String(activeTherapistId),
      facility_name: "Nairobi Integrative Pediatric Rehab Center",
      assessment_date: new Date().toISOString().split("T")[0],
      prenatal_history: "",
      perinatal_history: "",
      postnatal_history: "",
      present_medical_history: "",
      family_social_history: "",
      physical_examination: "",
      head_control: "Delayed",
      rolling_over: "Delayed",
      seating: "Delayed",
      crawling: "Delayed",
      standing_with_support: "Absent",
      standing_without_support: "Absent",
      walking_independently: "Absent",
      prehensile_pattern: "",
      eye_tracking_to_midline: "Present",
      eye_tracking_past_midline: "Present",
      muscle_tone: "",
      muscle_strength: "",
      joint_range_of_motion: "",
      reflexes: "",
      sensory_tactile: "Within normal limits.",
      sensory_vestibular: "Adequate response to spatial transitions.",
      sensory_auditory: "Normal sound source localization.",
      sensory_visual: "Fixates and tracks objects perfectly.",
      sensory_proprioception: "Requires feedback cueing.",
      sensory_olfactory: "Not tested / Normal",
      sensory_gustatory: "Not tested / Normal",
      adl_feeding: "Assisted feeding requirements.",
      adl_bathing: "Completely dependent on mother.",
      adl_toileting: "Dependent (Weighed pull-ups).",
      adl_dressing: "Dependent on parent.",
      adl_grooming: "Dependent.",
      speech_language_communication: "",
      child_social_skills: "",
      problem_identified: "",
      short_term_objective: "",
      long_term_objective: "",
      treatment_plan: "",
      parent_signed_name: "",
      parent_designation: "Mother",
      parent_signature_path: "",
      assessor_signature_path: ""
    });

    setActiveTab("assessments-list");
  };

  const handlePrint = () => {
    try {
      window.print();
    } catch (e) {
      console.error("Print indicator blocked by sandbox iframe restrictions:", e);
      alert("Printing is restricted inside this preview frame. Please open the application in a new window or use your browser's print options.");
    }
  };

  const viewRecord = (id: number) => {
    setSelectedAssessmentId(id);
    setActiveTab("view-assessment");
  };

  const currentSelectedAssessment = assessments.find(a => a.id === selectedAssessmentId);

  return (
    <div className="space-y-6" id="pediatric-assessment-screen">
      {/* Header and top tab selectors */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-white/30 pb-4">
        <div>
          <h2 className="font-sans text-xl font-bold text-slate-900 flex items-center gap-2">
            <Baby className="h-5 w-5 text-violet-600" /> Pediatric Initial Assessments
          </h2>
          <p className="text-xs text-slate-500 font-sans mt-0.5">
            Evaluate child development pathways, track primitive reflex integration and outline clinical treatment plans.
          </p>
        </div>

        <div className="flex items-center gap-1.5 bg-white/20 backdrop-blur-md p-1 rounded-2xl border border-white/30 shadow-3xs">
          <button
            onClick={() => setActiveTab("assessments-list")}
            className={`px-3.5 py-1.5 text-xs font-bold rounded-xl transition-all border ${
              activeTab === "assessments-list"
                ? "bg-violet-600 border-violet-500/20 text-white shadow-xs"
                : "bg-transparent border-transparent hover:bg-white/40 text-slate-750"
            }`}
          >
            Assessments Directory
          </button>
          <button
            onClick={() => {
              if (initialSelectedClientId) {
                setNewAssessment(prev => ({ ...prev, client_id: String(initialSelectedClientId) }));
              }
              setActiveTab("create-assessment");
              setFormSection("history");
            }}
            className={`px-3.5 py-1.5 text-xs font-bold rounded-xl transition-all border flex items-center gap-1 ${
              activeTab === "create-assessment"
                ? "bg-violet-600 border-violet-500/20 text-white shadow-xs"
                : "bg-transparent border-transparent hover:bg-white/40 text-slate-750"
            }`}
          >
            <Plus className="h-3.5 w-3.5" /> New Assessment Forms
          </button>
        </div>
      </div>

      {/* VIEW A DIRECTORY OF PEDIATRIC ASSESSMENTS */}
      {activeTab === "assessments-list" && (
        <div className="space-y-4" id="view-assessments-directory">
          <div className="rounded-2xl border border-white/45 bg-white/45 backdrop-blur-md shadow-sm overflow-hidden">
            <div className="bg-white/30 border-b border-white/35 px-6 py-4">
              <h3 className="text-xs font-bold text-slate-850 uppercase tracking-wider">Completed Multi-Reflective Assessments</h3>
            </div>

            {assessments.length === 0 ? (
              <div className="text-center py-16 text-slate-400 space-y-3">
                <FileSignature className="h-12 w-12 text-slate-350 stroke-[1.2]" />
                <p className="text-xs font-medium text-slate-500">No completed initial assessments filed yet.</p>
                <button
                  onClick={() => setActiveTab("create-assessment")}
                  className="text-violet-700 font-bold text-xs hover:underline"
                >
                  Create Pediatric Assessment Chart
                </button>
              </div>
            ) : (
              <div className="divide-y divide-white/20">
                {assessments.map((a) => (
                  <div key={a.id} className="p-5 flex items-start justify-between gap-4 hover:bg-white/50 transition-all duration-300">
                    <div className="space-y-1">
                      <h4 className="text-sm font-bold text-slate-900">{getClientName(a.client_id)}</h4>
                      <p className="text-xs text-slate-500 font-medium">
                        Facility: <strong className="text-slate-700">{a.facility_name}</strong> | Evaluated: <strong className="text-slate-700">{a.assessment_date}</strong>
                      </p>
                      <p className="text-xs text-slate-500 font-medium">
                        Assessor Provider: <strong className="text-slate-700">{getTherapistName(a.assessor_id)}</strong>
                      </p>
                      <div className="pt-2">
                        <span className="text-[10px] bg-white/50 border border-white/50 text-violet-800 rounded px-2 py-0.5 font-sans font-semibold shadow-3xs">
                          Problem: {a.problem_identified?.substring(0, 95)}...
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={() => viewRecord(a.id)}
                      className="px-3 py-1.5 rounded-xl border border-white/45 bg-white/40 text-slate-750 hover:bg-white/70 text-xs font-bold shadow-3xs transition-all duration-200"
                    >
                      Open Document
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* DETAILED PEDIATRIC ASSESSMENT CHART VIEW (PRINT STYLED) */}
      {activeTab === "view-assessment" && currentSelectedAssessment && (
        <div className="space-y-6 animate-in fade-in duration-300" id="view-completed-chart">
          {/* Print controls */}
          <div className="flex justify-between items-center bg-white/40 backdrop-blur-md p-4 border border-white/45 rounded-2xl prints-hidden shadow-3xs">
            <button
              onClick={() => setActiveTab("assessments-list")}
              className="text-xs text-slate-700 hover:text-slate-900 font-bold transition-all px-3 py-1.5 rounded-xl border border-white/35 hover:bg-white/40 shadow-3xs"
            >
              &larr; Return to directory
            </button>
            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 bg-violet-600 hover:bg-violet-700 text-white rounded-xl px-4 py-2 text-xs font-bold shadow-md shadow-violet-500/10 transition-all hover:scale-[1.01]"
            >
              <Printer className="h-4 w-4" /> Print Medical Report
            </button>
          </div>

          <div className="bg-white/70 backdrop-blur-xl border border-white/45 shadow-xl rounded-2xl p-8 max-w-4xl mx-auto space-y-8 print:bg-white print:border-none print:shadow-none print:p-0 font-sans" id="printable-area">
            {/* Clinical Header */}
            <div className="text-center space-y-1.5 border-b-2 border-slate-900 pb-6 relative">
              <span className="font-mono text-[10px] tracking-widest font-bold text-slate-400">NAIROBI INTEGRATIVE PEDIATRIC REHABILITATION</span>
              <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 uppercase">Pediatric Initial Assessment Report</h1>
              <p className="text-xs font-medium text-slate-500 italic">Facility Location: {currentSelectedAssessment.facility_name}</p>
              <div className="absolute right-0 top-0 text-right text-xs font-mono font-bold text-slate-500">
                <p>STATUS: VERIFIED</p>
                <p className="text-violet-700">ID: PA-00{currentSelectedAssessment.id}</p>
              </div>
            </div>

            {/* Demographics Information Dashboard */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-white/40 border border-white/45 p-4 rounded-xl text-xs shadow-3xs">
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400">Patient Identifier</span>
                <p className="font-bold text-slate-800 mt-1">{getClientName(currentSelectedAssessment.client_id)}</p>
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400">Evaluation Date</span>
                <p className="font-bold text-slate-800 mt-1">{currentSelectedAssessment.assessment_date}</p>
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400">Clinical Assessor</span>
                <p className="font-bold text-slate-800 mt-1">{getTherapistName(currentSelectedAssessment.assessor_id)}</p>
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400">Medical Authority</span>
                <p className="font-bold text-violet-800 mt-1">Bobath Pediatric Certified</p>
              </div>
            </div>

            {/* Primary Sections */}
            <div className="space-y-6">
              {/* History Block */}
              <div className="space-y-2">
                <h3 className="text-xs font-extrabold text-violet-800 uppercase tracking-widest border-b border-white/35 pb-1 flex items-center gap-1.5 font-sans">
                  <Clock className="h-4 w-4 text-violet-600" /> A. Social & Prenatal History Indicators
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-sans leading-relaxed text-slate-700">
                  <div className="bg-white/40 p-3 rounded-xl border border-white/45 shadow-3xs">
                    <span className="font-bold text-slate-500">Prenatal History:</span>
                    <p className="mt-1 whitespace-pre-wrap">{currentSelectedAssessment.prenatal_history || "No complications documented."}</p>
                  </div>
                  <div className="bg-white/40 p-3 rounded-xl border border-white/45 shadow-3xs">
                    <span className="font-bold text-slate-500">Perinatal History:</span>
                    <p className="mt-1 whitespace-pre-wrap">{currentSelectedAssessment.perinatal_history || "No complications documented."}</p>
                  </div>
                  <div className="bg-white/40 p-3 rounded-xl border border-white/45 shadow-3xs">
                    <span className="font-bold text-slate-500">Postnatal History:</span>
                    <p className="mt-1 whitespace-pre-wrap">{currentSelectedAssessment.postnatal_history || "No complications documented."}</p>
                  </div>
                  <div className="bg-white/40 p-3 rounded-xl border border-white/45 shadow-3xs">
                    <span className="font-bold text-slate-500">Family & Social Background:</span>
                    <p className="mt-1 whitespace-pre-wrap">{currentSelectedAssessment.family_social_history || "No complications documented."}</p>
                  </div>
                </div>
              </div>

              {/* Physical Exam Indicators */}
              <div className="space-y-2">
                <h3 className="text-xs font-extrabold text-violet-800 uppercase tracking-widest border-b border-white/35 pb-1 flex items-center gap-1.5 font-sans">
                  <Activity className="h-4 w-4 text-violet-600" /> B. Physical and Medical Examination Findings
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-sans text-slate-700">
                  <div>
                    <span className="font-bold text-slate-500">Present Medical Status:</span>
                    <p className="mt-1 leading-relaxed bg-white/40 p-3 rounded-xl border border-white/45 shadow-3xs">{currentSelectedAssessment.present_medical_history || "N/A"}</p>
                  </div>
                  <div>
                    <span className="font-bold text-slate-500">General Anatomical Examination:</span>
                    <p className="mt-1 leading-relaxed bg-white/40 p-3 rounded-xl border border-white/45 shadow-3xs">{currentSelectedAssessment.physical_examination || "N/A"}</p>
                  </div>
                </div>
              </div>

              {/* Development Motor Milestones CHECKLISTS */}
              <div className="space-y-2">
                <h3 className="text-xs font-extrabold text-violet-800 uppercase tracking-widest border-b border-white/35 pb-1 flex items-center gap-1.5 font-sans">
                  <Baby className="h-4 w-4 text-violet-600" /> C. Sensory-Motor Developmental Milestones
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {[
                    { label: "Head Control", val: currentSelectedAssessment.head_control },
                    { label: "Rolling Over", val: currentSelectedAssessment.rolling_over },
                    { label: "Seating Posture", val: currentSelectedAssessment.seating },
                    { label: "Crawling Integration", val: currentSelectedAssessment.crawling },
                    { label: "Standing with Support", val: currentSelectedAssessment.standing_with_support },
                    { label: "Standing independently", val: currentSelectedAssessment.standing_without_support },
                    { label: "Walking independently", val: currentSelectedAssessment.walking_independently },
                  ].map((m, idx) => (
                    <div key={idx} className="p-3 border border-white/50 rounded-xl bg-white/35 flex flex-col justify-between text-xs shadow-3xs backdrop-blur-xs">
                      <span className="font-semibold text-slate-500 text-[10px] uppercase">{m.label}</span>
                      <span className={`inline-block font-extrabold text-[11px] mt-2 rounded-full self-start ${
                        m.val === "Present"
                          ? "text-violet-800"
                          : m.val === "Delayed"
                          ? "text-orange-700"
                          : "text-red-750"
                      }`}>
                        {m.val || "Absent"}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Reflexes, Motor Patterns, joint dynamics */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Motor Mechanics Column */}
                <div className="space-y-2">
                  <h3 className="text-xs font-extrabold text-violet-850 uppercase tracking-widest border-b border-slate-200 pb-1">
                    D. Motor Mechanics & Rom
                  </h3>
                  <div className="space-y-2 text-xs text-slate-700 bg-white/40 p-4 border border-white/45 rounded-xl shadow-3xs">
                    <p><span className="font-semibold text-slate-400 font-sans">Prehensile Pattern:</span> {currentSelectedAssessment.prehensile_pattern || "N/A"}</p>
                    <p><span className="font-semibold text-slate-400 font-sans">Bilateral Muscle Tone:</span> {currentSelectedAssessment.muscle_tone || "N/A"}</p>
                    <p><span className="font-semibold text-slate-400 font-sans">Core Muscle Strength:</span> {currentSelectedAssessment.muscle_strength || "N/A"}</p>
                    <p><span className="font-semibold text-slate-400 font-sans">Primary Muscle Reflexes:</span> {currentSelectedAssessment.reflexes || "N/A"}</p>
                    <p><span className="font-semibold text-slate-400 font-sans">Active/Passive Joint Range:</span> {currentSelectedAssessment.joint_range_of_motion || "Within range"}</p>
                  </div>
                </div>

                {/* Sensory Profiles Column */}
                <div className="space-y-2">
                  <h3 className="text-xs font-extrabold text-violet-850 uppercase tracking-widest border-b border-slate-200 pb-1">
                    E. Sensory Modalities Profile
                  </h3>
                  <div className="space-y-1.5 text-xs text-slate-700 bg-white/40 p-4 border border-white/45 rounded-xl shadow-3xs">
                    <p><span className="font-bold text-slate-500 text-[10px] uppercase">Tactile Profile:</span> {currentSelectedAssessment.sensory_tactile}</p>
                    <p><span className="font-bold text-slate-500 text-[10px] uppercase">Vestibular Focus:</span> {currentSelectedAssessment.sensory_vestibular}</p>
                    <p><span className="font-bold text-slate-500 text-[10px] uppercase">Auditory Processing:</span> {currentSelectedAssessment.sensory_auditory}</p>
                    <p><span className="font-bold text-slate-500 text-[10px] uppercase">Visual Acuity:</span> {currentSelectedAssessment.sensory_visual}</p>
                    <p><span className="font-bold text-slate-500 text-[10px] uppercase">Proprioception Awareness:</span> {currentSelectedAssessment.sensory_proprioception}</p>
                  </div>
                </div>
              </div>

              {/* Activities of Daily Living (ADLs) and Communication */}
              <div className="space-y-2">
                <h3 className="text-xs font-extrabold text-violet-850 uppercase tracking-widest border-b border-slate-200 pb-1 flex items-center gap-1.5">
                  <Heart className="h-4 w-4 text-violet-600" /> F. Activities of Daily Living & Speech
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-700 leading-relaxed font-sans">
                  <div className="bg-white/40 p-4 rounded-xl border border-white/45 space-y-2 shadow-3xs">
                    <h4 className="font-bold text-slate-500 uppercase text-[10px] tracking-wider">Independent ADL Capacities</h4>
                    <p><span className="font-medium text-slate-400">Feeding chewing process:</span> {currentSelectedAssessment.adl_feeding}</p>
                    <p><span className="font-medium text-slate-400">Bathing hygiene bounds:</span> {currentSelectedAssessment.adl_bathing}</p>
                    <p><span className="font-medium text-slate-400">Active toileting:</span> {currentSelectedAssessment.adl_toileting}</p>
                    <p><span className="font-medium text-slate-400">Independent dressing:</span> {currentSelectedAssessment.adl_dressing}</p>
                    <p><span className="font-medium text-slate-400">Facial/teeth grooming:</span> {currentSelectedAssessment.adl_grooming}</p>
                  </div>

                  <div className="bg-white/40 p-4 rounded-xl border border-white/45 space-y-4 shadow-3xs">
                    <div>
                      <h4 className="font-bold text-slate-500 uppercase text-[10px] tracking-wider">Speech & Language Communication</h4>
                      <p className="mt-1 leading-relaxed bg-white/50 p-2 border border-white/35 rounded-lg text-slate-700 font-semibold shadow-3xs">{currentSelectedAssessment.speech_language_communication || "No delay reported."}</p>
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-500 uppercase text-[10px] tracking-wider">Interactive Socialization Skills</h4>
                      <p className="mt-1 leading-relaxed bg-white/50 p-2 border border-white/35 rounded-lg text-slate-700 font-semibold shadow-3xs">{currentSelectedAssessment.child_social_skills || "Normal play milestones."}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Assessment analysis summary & Treatment objectives */}
              <div className="space-y-2">
                <h3 className="text-xs font-extrabold text-violet-850 uppercase tracking-widest border-b border-slate-200 pb-1 flex items-center gap-1.5">
                  <Award className="h-4 w-4 text-violet-600" /> G. Practitioner Assessment Summary & Action Plan
                </h3>
                <div className="grid grid-cols-1 gap-4 text-xs leading-relaxed text-slate-700">
                  <div className="bg-violet-50/25 border border-violet-150 p-4 rounded-xl shadow-3xs">
                    <span className="font-bold text-violet-900 block uppercase tracking-wide text-[10px] mb-1">Diagnosed Deficits & Obstacles Identified</span>
                    <p className="whitespace-pre-line text-slate-850 font-semibold">{currentSelectedAssessment.problem_identified}</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-white/40 p-4 border border-white/45 rounded-xl shadow-3xs">
                      <span className="font-bold text-slate-500 block uppercase tracking-wide text-[10px] mb-1">Target Short-Term Clinical Objectives</span>
                      <p className="whitespace-pre-line leading-relaxed font-semibold italic text-slate-700">{currentSelectedAssessment.short_term_objective}</p>
                    </div>
                    <div className="bg-white/40 p-4 border border-white/45 rounded-xl shadow-3xs">
                      <span className="font-bold text-slate-500 block uppercase tracking-wide text-[10px] mb-1">Proposed Long-Term Development Milestones</span>
                      <p className="whitespace-pre-line leading-relaxed font-semibold italic text-slate-700">{currentSelectedAssessment.long_term_objective}</p>
                    </div>
                  </div>

                  <div className="bg-violet-50/35 border border-violet-150 p-4 rounded-xl shadow-3xs">
                    <span className="font-bold text-violet-900 block uppercase tracking-wide text-[10px] mb-1">Intervention Strategy & Therapist Treatment Program</span>
                    <p className="whitespace-pre-line font-bold text-slate-850 leading-relaxed">{currentSelectedAssessment.treatment_plan}</p>
                  </div>
                </div>
              </div>

              {/* Signatures verification Block */}
              <div className="pt-6 border-t-2 border-slate-200/40 grid grid-cols-2 gap-8 text-xs text-slate-700" id="signature-block">
                <div className="space-y-3">
                  <span className="font-bold text-slate-500 block uppercase text-[10px]">A. Parental Acknowledgment & Consent</span>
                  <div className="border border-white/50 bg-white/40 p-4 h-14 rounded-xl flex items-center justify-center italic text-violet-900 font-serif text-lg shadow-3xs">
                    {currentSelectedAssessment.parent_signature_path}
                  </div>
                  <div className="text-[11px] leading-relaxed">
                    <p className="font-bold text-slate-900">{currentSelectedAssessment.parent_signed_name || "Amina Juma"}</p>
                    <p className="text-slate-500 font-semibold">Designation: {currentSelectedAssessment.parent_designation}</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <span className="font-bold text-slate-500 block uppercase text-[10px]">B. Clinical Examiner Authorization</span>
                  <div className="border border-white/50 bg-white/40 p-4 h-14 rounded-xl flex items-center justify-center italic text-violet-900 font-serif text-lg shadow-3xs">
                    {currentSelectedAssessment.assessor_signature_path}
                  </div>
                  <div className="text-[11px] leading-relaxed">
                    <p className="font-bold text-slate-900">{getTherapistName(currentSelectedAssessment.assessor_id)}</p>
                    <p className="text-slate-500 font-semibold">Role: Primary Lead Assessor</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CREATE NEW MULTI-TAB PEDIATRIC INITIAL ASSESSMENT */}
      {activeTab === "create-assessment" && (
        <form onSubmit={handleCreateSubmit} className="space-y-6" id="create-assessment-form">
          {/* Section tab bar */}
          <div className="flex border border-white/30 bg-white/20 backdrop-blur-md rounded-2xl p-1.5 overflow-x-auto gap-1 shadow-3xs" id="section-choice-pills">
            {[
              { id: "history", label: "A. Medical History" },
              { id: "milestones", label: "B. Motor Milestones" },
              { id: "motor-reflex", label: "C. Reflex & Tone" },
              { id: "sensory", label: "D. Sensory Prof" },
              { id: "adls", label: "E. Daily ADLs" },
              { id: "plan", label: "F. Plan & Sign" }
            ].map(tab => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFormSection(tab.id as any)}
                className={`flex-1 min-w-[110px] text-center text-xs py-2 rounded-xl font-bold transition-all ${
                  formSection === tab.id
                    ? "bg-white/80 text-violet-850 shadow-3xs border border-white/45"
                    : "text-slate-550 hover:text-slate-850 hover:bg-white/10"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="bg-white/45 backdrop-blur-md border border-white/40 rounded-2xl p-6 shadow-xs space-y-6">
            
            {/* SECTION A: HISTORY TABS */}
            {formSection === "history" && (
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-2">Section A: General Indicators & Maternity History</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 uppercase">Patient Client <span className="text-red-500">*</span></label>
                    <select
                      required
                      value={newAssessment.client_id}
                      onChange={(e) => setNewAssessment({ ...newAssessment, client_id: e.target.value })}
                      className="mt-1 w-full text-xs p-2.5 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white text-slate-700"
                    >
                      <option value="">-- Choose Patient --</option>
                      {clients.map(c => (
                        <option key={c.id} value={c.id}>{c.first_name} {c.last_name}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 uppercase">Examiner Assessor <span className="text-red-500">*</span></label>
                    <select
                      required
                      value={newAssessment.assessor_id}
                      onChange={(e) => setNewAssessment({ ...newAssessment, assessor_id: e.target.value })}
                      className="mt-1 w-full text-xs p-2.5 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white text-slate-700"
                    >
                      {therapists.map(t => (
                        <option key={t.id} value={t.id}>Dr. {t.first_name} {t.last_name}</option>
                      ))}
                    </select>
                  </div>

                  <div className="col-span-1 md:col-span-2">
                    <label className="block text-[11px] font-bold text-slate-500 uppercase">Assessing Health Facility</label>
                    <input
                      type="text"
                      value={newAssessment.facility_name}
                      onChange={(e) => setNewAssessment({ ...newAssessment, facility_name: e.target.value })}
                      className="mt-1 w-full text-xs p-2.5 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 uppercase">Assessment Date</label>
                    <input
                      type="date"
                      value={newAssessment.assessment_date}
                      onChange={(e) => setNewAssessment({ ...newAssessment, assessment_date: e.target.value })}
                      className="mt-1 w-full text-xs p-2.5 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white text-slate-750"
                    />
                  </div>

                  <div className="col-span-1 md:col-span-2 border-t border-slate-100 pt-3">
                    <label className="block text-[11px] font-bold text-slate-500 uppercase">Prenatal History Details</label>
                    <textarea
                      rows={2}
                      placeholder="e.g. Any concerns during pregnancy, maternal infections, medication, prenatal checks..."
                      value={newAssessment.prenatal_history}
                      onChange={(e) => setNewAssessment({ ...newAssessment, prenatal_history: e.target.value })}
                      className="mt-1 w-full text-xs p-2.5 rounded-lg border border-slate-200 bg-slate-50 placeholder-slate-400"
                    ></textarea>
                  </div>

                  <div className="col-span-1 md:col-span-2">
                    <label className="block text-[11px] font-bold text-slate-500 uppercase">Perinatal History Details</label>
                    <textarea
                      rows={2}
                      placeholder="e.g. Birth mode (C-Section/NSVD), length of labor, APGAR scores, birth weight, hypoxia markers..."
                      value={newAssessment.perinatal_history}
                      onChange={(e) => setNewAssessment({ ...newAssessment, perinatal_history: e.target.value })}
                      className="mt-1 w-full text-xs p-2.5 rounded-lg border border-slate-200 bg-slate-50 placeholder-slate-400"
                    ></textarea>
                  </div>

                  <div className="col-span-1 md:col-span-2">
                    <label className="block text-[11px] font-bold text-slate-500 uppercase">Postnatal History Indicator</label>
                    <textarea
                      rows={2}
                      placeholder="e.g. Neonatal seizures, jaundice, incubation, early pediatric fevers, immunizations..."
                      value={newAssessment.postnatal_history}
                      onChange={(e) => setNewAssessment({ ...newAssessment, postnatal_history: e.target.value })}
                      className="mt-1 w-full text-xs p-2.5 rounded-lg border border-slate-200 bg-slate-50 placeholder-slate-400"
                    ></textarea>
                  </div>

                  <div className="col-span-1 md:col-span-2">
                    <label className="block text-[11px] font-bold text-slate-500 uppercase">Family & Social Background</label>
                    <textarea
                      rows={2}
                      placeholder="e.g. Sibling milestone checks, home surroundings, support networks..."
                      value={newAssessment.family_social_history}
                      onChange={(e) => setNewAssessment({ ...newAssessment, family_social_history: e.target.value })}
                      className="mt-1 w-full text-xs p-2.5 rounded-lg border border-slate-200 bg-slate-50 placeholder-slate-400"
                    ></textarea>
                  </div>

                  <div className="col-span-1 md:col-span-2">
                    <label className="block text-[11px] font-bold text-slate-500 uppercase">Doctor present medical observations / Physical Exam</label>
                    <textarea
                      rows={2}
                      placeholder="Anatomy structure, posture alignment, visible physical dysfunctions on observation..."
                      value={newAssessment.physical_examination}
                      onChange={(e) => setNewAssessment({ ...newAssessment, physical_examination: e.target.value })}
                      className="mt-1 w-full text-xs p-2.5 rounded-lg border border-slate-200 bg-slate-50 placeholder-slate-400"
                    ></textarea>
                  </div>
                </div>
              </div>
            )}

            {/* SECTION B: MOTOR MILESTONES */}
            {formSection === "milestones" && (
              <div className="space-y-6">
                <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-2">Section B: Core Developmental Motor Milestones</h3>
                
                <div className="space-y-4">
                  {[
                    { id: "head_control", label: "Head Control Integration" },
                    { id: "rolling_over", label: "Rolling Over Posture" },
                    { id: "seating", label: "Supported / Independent Seating" },
                    { id: "crawling", label: "Reciprocal Legs Crawl patterns" },
                    { id: "standing_with_support", label: "Supported Stance posture" },
                    { id: "standing_without_support", label: "Independent Standing balance" },
                    { id: "walking_independently", label: "Independent Walking pattern" }
                  ].map((field) => (
                    <div key={field.id} className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center border-b border-slate-50 pb-3 text-xs">
                      <span className="font-bold text-slate-600 block">{field.label}</span>
                      <div className="md:col-span-2 flex gap-3">
                        {["Present", "Delayed", "Absent"].map((opt) => (
                          <label key={opt} className="flex-1 cursor-pointer border border-slate-200 rounded-lg p-2.5 bg-slate-50 text-center flex items-center justify-center gap-2 hover:bg-slate-100">
                            <input
                              type="radio"
                              name={field.id}
                              checked={(newAssessment as any)[field.id] === opt}
                              onChange={() => setNewAssessment({ ...newAssessment, [field.id]: opt })}
                              className="text-violet-600 focus:ring-violet-500"
                            />
                            <span className="font-semibold text-slate-700">{opt}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* SECTION C: REFLEX & TONE */}
            {formSection === "motor-reflex" && (
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-2">Section C: Primitive Reflexes, Muscle Tone, & ROM Dynamics</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-sans">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 uppercase">Prehensile Grip Patterns</label>
                    <input
                      type="text"
                      placeholder="e.g. Immature pincer grasp, good voluntary release..."
                      value={newAssessment.prehensile_pattern}
                      onChange={(e) => setNewAssessment({ ...newAssessment, prehensile_pattern: e.target.value })}
                      className="mt-1 w-full text-xs p-2.5 rounded-lg border border-slate-200 bg-slate-50 placeholder-slate-400"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 uppercase">Muscular reflexes integration</label>
                    <input
                      type="text"
                      placeholder="e.g. Hyperreflexia knee-jerks, positive Babinski on both sides..."
                      value={newAssessment.reflexes}
                      onChange={(e) => setNewAssessment({ ...newAssessment, reflexes: e.target.value })}
                      className="mt-1 w-full text-xs p-2.5 rounded-lg border border-slate-200 bg-slate-50 placeholder-slate-400"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 uppercase">Muscle Tone (Modified Ashworth / General)</label>
                    <input
                      type="text"
                      placeholder="e.g. Ashworth Grade 2 in bilateral adductors..."
                      value={newAssessment.muscle_tone}
                      onChange={(e) => setNewAssessment({ ...newAssessment, muscle_tone: e.target.value })}
                      className="mt-1 w-full text-xs p-2.5 rounded-lg border border-slate-200 bg-slate-50 placeholder-slate-400"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 uppercase">Muscle Core/Limb Strength</label>
                    <input
                      type="text"
                      placeholder="e.g. Core extensors are fair, upper extremities within normal limits..."
                      value={newAssessment.muscle_strength}
                      onChange={(e) => setNewAssessment({ ...newAssessment, muscle_strength: e.target.value })}
                      className="mt-1 w-full text-xs p-2.5 rounded-lg border border-slate-200 bg-slate-50 placeholder-slate-400"
                    />
                  </div>

                  <div className="col-span-1 md:col-span-2">
                    <label className="block text-[11px] font-bold text-slate-500 uppercase font-sans">Joint range of motion constraints</label>
                    <textarea
                      rows={2}
                      placeholder="Ankle plantigrade limits, restricted range of hip abduction or knee extension checks..."
                      value={newAssessment.joint_range_of_motion}
                      onChange={(e) => setNewAssessment({ ...newAssessment, joint_range_of_motion: e.target.value })}
                      className="mt-1 w-full text-xs p-2.5 rounded-lg border border-slate-200 bg-slate-50 placeholder-slate-400"
                    ></textarea>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 uppercase">Eye tracking to midline</label>
                    <select
                      value={newAssessment.eye_tracking_to_midline}
                      onChange={(e) => setNewAssessment({ ...newAssessment, eye_tracking_to_midline: e.target.value })}
                      className="mt-1 w-full text-xs p-2.5 rounded-lg border border-slate-200 bg-slate-50 text-slate-705"
                    >
                      <option value="Present">Present</option>
                      <option value="Absent">Absent</option>
                      <option value="Delayed">Delayed</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 uppercase">Eye tracking past midline</label>
                    <select
                      value={newAssessment.eye_tracking_past_midline}
                      onChange={(e) => setNewAssessment({ ...newAssessment, eye_tracking_past_midline: e.target.value })}
                      className="mt-1 w-full text-xs p-2.5 rounded-lg border border-slate-200 bg-slate-50 text-slate-705"
                    >
                      <option value="Present">Present</option>
                      <option value="Absent">Absent</option>
                      <option value="Delayed">Delayed</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {/* SECTION D: SENSORY OPTIONS */}
            {formSection === "sensory" && (
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-2">Section D: Auditory, Visual, Tactile Profile</h3>
                
                <div className="space-y-3 text-xs">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 uppercase">Tactile Profile</label>
                    <input
                      type="text"
                      value={newAssessment.sensory_tactile}
                      onChange={(e) => setNewAssessment({ ...newAssessment, sensory_tactile: e.target.value })}
                      className="mt-1 w-full text-xs p-2.5 border border-slate-200 rounded-lg bg-slate-50"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 uppercase">Vestibular Spatial Profiles</label>
                    <input
                      type="text"
                      value={newAssessment.sensory_vestibular}
                      onChange={(e) => setNewAssessment({ ...newAssessment, sensory_vestibular: e.target.value })}
                      className="mt-1 w-full text-xs p-2.5 border border-slate-200 rounded-lg bg-slate-50"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 uppercase">Auditory Processing</label>
                    <input
                      type="text"
                      value={newAssessment.sensory_auditory}
                      onChange={(e) => setNewAssessment({ ...newAssessment, sensory_auditory: e.target.value })}
                      className="mt-1 w-full text-xs p-2.5 border border-slate-200 rounded-lg bg-slate-50"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 uppercase">Visual Tracking & Focus</label>
                    <input
                      type="text"
                      value={newAssessment.sensory_visual}
                      onChange={(e) => setNewAssessment({ ...newAssessment, sensory_visual: e.target.value })}
                      className="mt-1 w-full text-xs p-2.5 border border-slate-200 rounded-lg bg-slate-50"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 uppercase">Proprioception Stance feedback</label>
                    <input
                      type="text"
                      value={newAssessment.sensory_proprioception}
                      onChange={(e) => setNewAssessment({ ...newAssessment, sensory_proprioception: e.target.value })}
                      className="mt-1 w-full text-xs p-2.5 border border-slate-200 rounded-lg bg-slate-50"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* SECTION E: ADLs & DAILY CAPACITIES */}
            {formSection === "adls" && (
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-2">Section E: Activities of Daily Living (ADLs) & Speeches</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 uppercase font-semibold">ADL feeding capacity</label>
                    <input
                      type="text"
                      value={newAssessment.adl_feeding}
                      onChange={(e) => setNewAssessment({ ...newAssessment, adl_feeding: e.target.value })}
                      className="mt-1 w-full text-xs p-2.5 border border-slate-200 rounded-lg bg-slate-50"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 uppercase font-semibold">ADL Bathing hygiene</label>
                    <input
                      type="text"
                      value={newAssessment.adl_bathing}
                      onChange={(e) => setNewAssessment({ ...newAssessment, adl_bathing: e.target.value })}
                      className="mt-1 w-full text-xs p-2.5 border border-slate-200 rounded-lg bg-slate-50"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 uppercase font-semibold">ADL Toileting controls</label>
                    <input
                      type="text"
                      value={newAssessment.adl_toileting}
                      onChange={(e) => setNewAssessment({ ...newAssessment, adl_toileting: e.target.value })}
                      className="mt-1 w-full text-xs p-2.5 border border-slate-200 rounded-lg bg-slate-50"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 uppercase font-semibold">ADL dressing / shoe garments</label>
                    <input
                      type="text"
                      value={newAssessment.adl_dressing}
                      onChange={(e) => setNewAssessment({ ...newAssessment, adl_dressing: e.target.value })}
                      className="mt-1 w-full text-xs p-2.5 border border-slate-200 rounded-lg bg-slate-50"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 uppercase">ADL General grooming</label>
                    <input
                      type="text"
                      value={newAssessment.adl_grooming}
                      onChange={(e) => setNewAssessment({ ...newAssessment, adl_grooming: e.target.value })}
                      className="mt-1 w-full text-xs p-2.5 border border-slate-200 rounded-lg bg-slate-50"
                    />
                  </div>

                  <div className="col-span-1 md:col-span-2 border-t border-slate-100 pt-3">
                    <label className="block text-[11px] font-bold text-slate-500 uppercase">Child Social Skills & Peer play</label>
                    <textarea
                      rows={2}
                      placeholder="e.g. Cooperative play, shyness levels, reacts nicely to caregivers, direct eye contact..."
                      value={newAssessment.child_social_skills}
                      onChange={(e) => setNewAssessment({ ...newAssessment, child_social_skills: e.target.value })}
                      className="mt-1 w-full text-xs p-2.5 rounded-lg border border-slate-200 bg-slate-50 placeholder-slate-400"
                    ></textarea>
                  </div>

                  <div className="col-span-1 md:col-span-2">
                    <label className="block text-[11px] font-bold text-slate-500 uppercase">Speech / Language & communications</label>
                    <textarea
                      rows={2}
                      placeholder="e.g. Vocabulary limits (single words count), nonverbal gestures used to direct caregiver..."
                      value={newAssessment.speech_language_communication}
                      onChange={(e) => setNewAssessment({ ...newAssessment, speech_language_communication: e.target.value })}
                      className="mt-1 w-full text-xs p-2.5 rounded-lg border border-slate-200 bg-slate-50 placeholder-slate-400"
                    ></textarea>
                  </div>
                </div>
              </div>
            )}

            {/* SECTION F: PLAN & APPROVAL */}
            {formSection === "plan" && (
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-2">Section F: Clinical Objectives, Plan, & Approval signatures</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-sans">
                  <div className="col-span-1 md:col-span-2">
                    <label className="block text-[11px] font-bold text-slate-500 uppercase">1. Obstacles & Problems Identified <span className="text-red-500">*</span></label>
                    <textarea
                      rows={2}
                      required
                      placeholder="e.g. Spastic diplegic gating issues, restricted hip passive mobility, core extensor delay..."
                      value={newAssessment.problem_identified}
                      onChange={(e) => setNewAssessment({ ...newAssessment, problem_identified: e.target.value })}
                      className="mt-1 w-full text-xs p-2.5 rounded-lg border border-slate-200 bg-slate-50 placeholder-slate-400"
                    ></textarea>
                  </div>

                  <div className="col-span-1 md:col-span-2">
                    <label className="block text-[11px] font-bold text-slate-500 uppercase">2. Target Treatment Plan <span className="text-red-500">*</span></label>
                    <textarea
                      rows={2}
                      required
                      placeholder="Bobath program twice weekly, core strengthening games, maternal home stretching strategy..."
                      value={newAssessment.treatment_plan}
                      onChange={(e) => setNewAssessment({ ...newAssessment, treatment_plan: e.target.value })}
                      className="mt-1 w-full text-xs p-2.5 rounded-lg border border-slate-200 bg-slate-50 placeholder-slate-400"
                    ></textarea>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 uppercase">3. Short-Term Clinical Goals</label>
                    <textarea
                      rows={2}
                      placeholder="Specific milestone steps to target over the next 4 weeks..."
                      value={newAssessment.short_term_objective}
                      onChange={(e) => setNewAssessment({ ...newAssessment, short_term_objective: e.target.value })}
                      className="mt-1 w-full text-xs p-2.5 rounded-lg border border-slate-200 bg-slate-50 placeholder-slate-400"
                    ></textarea>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 uppercase">4. Long-Term Developmental Goals</label>
                    <textarea
                      rows={2}
                      placeholder="Independent stances, independent stair climbing, normal cruising over 6 months..."
                      value={newAssessment.long_term_objective}
                      onChange={(e) => setNewAssessment({ ...newAssessment, long_term_objective: e.target.value })}
                      className="mt-1 w-full text-xs p-2.5 rounded-lg border border-slate-200 bg-slate-50 placeholder-slate-400"
                    ></textarea>
                  </div>

                  <div className="col-span-1 md:col-span-2 border-t border-slate-100 pt-3 grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-[11px] font-bold text-slate-500 uppercase">Parent Signed Name</label>
                      <input
                        type="text"
                        placeholder="e.g. Amina Juma"
                        value={newAssessment.parent_signed_name}
                        onChange={(e) => setNewAssessment({ ...newAssessment, parent_signed_name: e.target.value })}
                        className="mt-1 w-full text-xs p-2.5 rounded-lg border border-slate-200 bg-slate-50 placeholder-slate-400"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-500 uppercase">Parent Designation</label>
                      <input
                        type="text"
                        placeholder="e.g. Mother & Guardian"
                        value={newAssessment.parent_designation}
                        onChange={(e) => setNewAssessment({ ...newAssessment, parent_designation: e.target.value })}
                        className="mt-1 w-full text-xs p-2.5 rounded-lg border border-slate-200 bg-slate-50 placeholder-slate-300"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-500 uppercase">E-Signature Stroke simulation</label>
                      <input
                        type="text"
                        placeholder="e.g. A. Juma"
                        value={newAssessment.parent_signature_path}
                        onChange={(e) => setNewAssessment({ ...newAssessment, parent_signature_path: e.target.value })}
                        className="mt-1 w-full text-xs p-2.5 rounded-lg border border-slate-200 bg-slate-50 font-serif text-[13px]"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

          </div>

          {/* Form action bar */}
          <div className="flex justify-between items-center bg-slate-50 p-4 border border-slate-200 rounded-xl">
            <div className="text-xs text-slate-400 font-semibold font-mono">
              STATUS: {formSection === "plan" ? "READY FOR APPROVAL" : "DRAFT PROGRESSING"}
            </div>
            
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => {
                  setActiveTab("assessments-list");
                }}
                className="px-4 py-2 border border-slate-200 bg-white hover:bg-slate-50 rounded-lg text-xs font-semibold text-slate-700"
              >
                Exit Form
              </button>
              {formSection === "plan" ? (
                <button
                  type="submit"
                  className="px-5 py-2 bg-violet-600 hover:bg-violet-700 text-white rounded-lg text-xs font-semibold shadow-xs transition-colors"
                >
                  File Certified Evaluation
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    const secs: ("history" | "milestones" | "motor-reflex" | "sensory" | "adls" | "plan")[] = ["history", "milestones", "motor-reflex", "sensory", "adls", "plan"];
                    const currentIdx = secs.indexOf(formSection);
                    if (currentIdx < secs.length - 1) {
                      setFormSection(secs[currentIdx + 1]);
                    }
                  }}
                  className="px-5 py-2 bg-slate-800 hover:bg-slate-900 text-white rounded-lg text-xs font-semibold shadow-xs transition-colors"
                >
                  Save & Next Section &rarr;
                </button>
              )}
            </div>
          </div>
        </form>
      )}
    </div>
  );
}
