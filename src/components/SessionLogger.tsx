/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { 
  ClipboardList, 
  Plus, 
  Search, 
  Calendar, 
  Activity,
  Award,
  BookOpen,
  PlusCircle,
  FileText,
  X,
  ChevronLeft
} from "lucide-react";
import { Client, Therapist, DailySession } from "../types";

export interface SessionLoggerProps {
  sessions: DailySession[];
  clients: Client[];
  therapists: Therapist[];
  activeTherapistId: number;
  onAddSession: (sessionData: Omit<DailySession, "id">) => void;
  openAddModal: boolean;
  setOpenAddModal: (open: boolean) => void;
  initialSelectedClientId: number | null;
}

export default function SessionLogger({
  sessions,
  clients,
  therapists,
  activeTherapistId,
  onAddSession,
  openAddModal,
  setOpenAddModal,
  initialSelectedClientId
}: SessionLoggerProps) {

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSessionId, setSelectedSessionId] = useState<number | null>(null);

  const [newSession, setNewSession] = useState({
    client_id: initialSelectedClientId ? String(initialSelectedClientId) : "",
    therapist_id: String(activeTherapistId),
    session_date: new Date().toISOString().split("T")[0],
    intervention: "",
    progress: "",
    diagnosis: ""
  });

  const getClientName = (id: number) => {
    const c = clients.find(item => item.id === id);
    return c ? `${c.first_name} ${c.last_name}` : `Client #${id}`;
  };

  const getTherapistName = (id: number) => {
    const t = therapists.find(item => item.id === id);
    return t ? `Dr. ${t.first_name} ${t.last_name}` : `Therapist #${id}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSession.client_id || !newSession.therapist_id || !newSession.session_date) {
      alert("Please select a valid client, provider, and session date.");
      return;
    }
    if (!newSession.intervention || !newSession.progress) {
      alert("Please complete both the Intervention and Session Progress fields.");
      return;
    }
    onAddSession({
      client_id: Number(newSession.client_id),
      therapist_id: Number(newSession.therapist_id),
      session_date: newSession.session_date,
      intervention: newSession.intervention,
      progress: newSession.progress,
      diagnosis: newSession.diagnosis || "Sensory-motor delay evaluation stable."
    });
    setNewSession({
      client_id: "",
      therapist_id: String(activeTherapistId),
      session_date: new Date().toISOString().split("T")[0],
      intervention: "",
      progress: "",
      diagnosis: ""
    });
    setOpenAddModal(false);
  };

  const filteredSessions = sessions.filter(session => {
    const term = searchTerm.toLowerCase();
    return (
      getClientName(session.client_id).toLowerCase().includes(term) ||
      getTherapistName(session.therapist_id).toLowerCase().includes(term) ||
      session.intervention.toLowerCase().includes(term) ||
      session.progress.toLowerCase().includes(term)
    );
  });

  const currentSelectedSession = sessions.find(s => s.id === selectedSessionId);
  const showDetail = !!currentSelectedSession;

  return (
    <div className="space-y-4 sm:space-y-6" id="session-logger-screen">

      {/* ── Header ──────────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="font-sans text-lg sm:text-xl font-bold text-slate-900 flex items-center gap-2">
            <ClipboardList className="h-5 w-5 text-violet-600 shrink-0" /> Daily Treatment Notes
          </h2>
          <p className="text-xs text-slate-500 font-sans mt-0.5">
            Log and review daily intervention notes, progressive changes, and diagnoses.
          </p>
        </div>
        <button
          onClick={() => {
            if (initialSelectedClientId) {
              setNewSession(prev => ({ ...prev, client_id: String(initialSelectedClientId) }));
            }
            setOpenAddModal(true);
          }}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-violet-600 hover:bg-violet-700 text-white px-4 py-3 sm:py-2.5 rounded-xl text-sm font-bold shadow-md shadow-violet-500/20 transition-all active:scale-[0.98]"
          id="btn-trigger-log-session"
        >
          <PlusCircle className="h-4 w-4" /> Log Treatment Session
        </button>
      </div>

      {/* ── Master-Detail Layout ─────────────────────────────────── */}
      {/* On mobile: if a session is selected show detail view fullscreen-style; otherwise show list */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6" id="session-main-grid">

        {/* List panel — hidden on mobile when detail is open */}
        <div className={`lg:col-span-5 space-y-3 ${showDetail ? "hidden lg:block" : "block"}`}>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search sessions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full text-sm pl-9 pr-4 py-2.5 bg-white/40 backdrop-blur-md rounded-xl border border-white/45 focus:border-violet-400 focus:bg-white/80 focus:outline-none placeholder-slate-400 text-slate-900 transition-all shadow-xs"
            />
          </div>

          <div className="space-y-2 max-h-[65vh] overflow-y-auto pr-0.5" id="session-scroll-container">
            {filteredSessions.length === 0 ? (
              <div className="text-center py-12 bg-white/40 backdrop-blur-md rounded-xl border border-white/40 text-slate-500 text-sm font-medium">
                No session logs match your search.
              </div>
            ) : (
              filteredSessions
                .sort((a, b) => new Date(b.session_date).getTime() - new Date(a.session_date).getTime())
                .map((session) => (
                  <div
                    key={session.id}
                    onClick={() => setSelectedSessionId(session.id)}
                    className={`cursor-pointer border p-4 rounded-xl transition-all ${
                      selectedSessionId === session.id
                        ? "border-violet-400/50 bg-white/75 shadow-sm"
                        : "border-white/40 bg-white/45 hover:border-white/60 hover:bg-white/60 active:bg-white/70"
                    }`}
                  >
                    <div className="flex justify-between items-start text-[10px] text-slate-500 font-mono">
                      <span className="font-bold text-slate-700">{session.session_date}</span>
                      <span>#{session.id}</span>
                    </div>
                    <h4 className="text-sm font-bold text-slate-900 mt-1.5">{getClientName(session.client_id)}</h4>
                    <p className="text-[11px] text-slate-500 mt-0.5 font-semibold">
                      {getTherapistName(session.therapist_id)}
                    </p>
                    <p className="text-xs text-slate-600 line-clamp-2 mt-2 leading-relaxed italic bg-white/40 border border-white/55 p-2 rounded-lg">
                      &ldquo;{session.intervention}&rdquo;
                    </p>
                    {/* Tap cue on mobile */}
                    <p className="text-[10px] text-violet-500 font-semibold mt-2 lg:hidden">Tap to view details →</p>
                  </div>
                ))
            )}
          </div>
        </div>

        {/* Detail panel */}
        <div className={`lg:col-span-7 ${showDetail ? "block" : "hidden lg:block"}`}>
          {currentSelectedSession ? (
            <div className="rounded-2xl border border-white/45 bg-white/50 backdrop-blur-md p-4 sm:p-6 shadow-sm space-y-5" id="active-session-chart">
              {/* Mobile back button */}
              <button
                onClick={() => setSelectedSessionId(null)}
                className="lg:hidden flex items-center gap-1.5 text-sm font-semibold text-violet-700 hover:text-violet-900 mb-1"
              >
                <ChevronLeft className="h-4 w-4" /> Back to list
              </button>

              <div className="flex justify-between items-start border-b border-white/35 pb-4">
                <div className="space-y-1 min-w-0 pr-4">
                  <span className="inline-flex rounded-full bg-violet-100/60 border border-violet-200/35 px-2.5 py-0.5 text-[10px] font-bold text-violet-800">
                    Daily Clinical Intervention Card
                  </span>
                  <h3 className="font-sans text-base sm:text-lg font-extrabold text-slate-900 truncate">
                    {getClientName(currentSelectedSession.client_id)}
                  </h3>
                  <p className="text-xs text-slate-500 flex items-center gap-1 font-medium">
                    <Calendar className="h-3.5 w-3.5 shrink-0" />
                    <span>Date: <strong className="text-slate-700">{currentSelectedSession.session_date}</strong></span>
                  </p>
                </div>
                <div className="text-right font-mono text-xs text-slate-400 shrink-0">
                  <p className="font-bold">REPORT ID</p>
                  <p className="font-extrabold text-slate-800 text-sm">REP-00{currentSelectedSession.id}</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <h4 className="text-[11px] font-bold text-violet-800 uppercase tracking-widest flex items-center gap-1.5">
                    <BookOpen className="h-4 w-4 text-violet-600" /> Clinical Work & Interventions
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-700 bg-white/40 border border-white/50 p-3 sm:p-4 rounded-xl leading-relaxed whitespace-pre-wrap shadow-3xs">
                    {currentSelectedSession.intervention}
                  </p>
                </div>
                <div className="space-y-2">
                  <h4 className="text-[11px] font-bold text-violet-800 uppercase tracking-widest flex items-center gap-1.5">
                    <Award className="h-4 w-4 text-violet-600" /> Observed Performance & Progress
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-700 bg-white/40 border border-white/50 p-3 sm:p-4 rounded-xl leading-relaxed whitespace-pre-wrap italic shadow-3xs">
                    {currentSelectedSession.progress}
                  </p>
                </div>
                <div className="space-y-2">
                  <h4 className="text-[11px] font-bold text-slate-700 uppercase tracking-widest flex items-center gap-1.5">
                    <Activity className="h-4 w-4 text-slate-500" /> Diagnosis / Updated Assessment
                  </h4>
                  <div className="text-xs sm:text-sm font-semibold text-slate-800 bg-white/45 border border-white/50 p-3 sm:p-4 rounded-xl shadow-3xs">
                    {currentSelectedSession.diagnosis}
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-white/30 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 text-xs text-slate-500">
                <span>Signed: <strong className="text-slate-700">{getTherapistName(currentSelectedSession.therapist_id)}</strong></span>
                <span className="text-[10px] font-mono text-slate-400 font-bold">Doors of Hope Clinic Manager</span>
              </div>
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-violet-200/40 bg-white/20 backdrop-blur-xs h-64 sm:h-[380px] flex flex-col items-center justify-center text-slate-400 p-6 text-center space-y-3">
              <FileText className="h-10 w-10 sm:h-12 sm:w-12 text-slate-300 stroke-[1.2]" />
              <p className="text-sm font-medium">Select a session from the list to view the clinical record.</p>
              <p className="text-xs text-slate-400 hidden sm:block">Chronological logging lets therapists track daily progression arcs.</p>
            </div>
          )}
        </div>
      </div>

      {/* ── Log Session Modal — slide-up on mobile ───────────────── */}
      {openAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/40 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="bg-white/90 backdrop-blur-xl rounded-t-2xl sm:rounded-2xl border border-white/45 w-full sm:max-w-lg shadow-2xl relative max-h-[95dvh] overflow-y-auto">
            {/* Modal Header */}
            <div className="sticky top-0 bg-white/90 backdrop-blur-xl flex justify-between items-center border-b border-white/30 px-5 py-4 rounded-t-2xl sm:rounded-t-2xl">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <ClipboardList className="h-5 w-5 text-violet-600" /> Log Clinical Note
              </h3>
              <button
                onClick={() => setOpenAddModal(false)}
                className="p-2 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-5 space-y-4">
              {/* Patient & Therapist — stacked on mobile, side-by-side on sm */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">Patient <span className="text-red-500">*</span></label>
                  <select
                    required
                    value={newSession.client_id}
                    onChange={(e) => setNewSession({ ...newSession, client_id: e.target.value })}
                    className="w-full text-sm p-3 rounded-xl border border-slate-200 bg-white focus:outline-none focus:border-violet-400 text-slate-700"
                  >
                    <option value="">-- Choose Patient --</option>
                    {clients.map(c => (
                      <option key={c.id} value={c.id}>{c.first_name} {c.last_name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">Therapist <span className="text-red-500">*</span></label>
                  <select
                    required
                    value={newSession.therapist_id}
                    onChange={(e) => setNewSession({ ...newSession, therapist_id: e.target.value })}
                    className="w-full text-sm p-3 rounded-xl border border-slate-200 bg-white focus:outline-none focus:border-violet-400 text-slate-700"
                  >
                    {therapists.map(t => (
                      <option key={t.id} value={t.id}>Dr. {t.first_name} {t.last_name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">Date of Intervention <span className="text-red-500">*</span></label>
                <input
                  type="date"
                  required
                  value={newSession.session_date}
                  onChange={(e) => setNewSession({ ...newSession, session_date: e.target.value })}
                  className="w-full text-sm p-3 rounded-xl border border-slate-200 bg-white focus:outline-none focus:border-violet-400 text-slate-700"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">1. Intervention Description <span className="text-red-500">*</span></label>
                <textarea
                  rows={3}
                  required
                  placeholder="Enter Bobath exercises, sensory methods, speech cues used..."
                  value={newSession.intervention}
                  onChange={(e) => setNewSession({ ...newSession, intervention: e.target.value })}
                  className="w-full text-sm p-3 rounded-xl border border-slate-200 bg-white focus:outline-none focus:border-violet-400 placeholder-slate-400 resize-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">2. Patient Observed Progress <span className="text-red-500">*</span></label>
                <textarea
                  rows={2}
                  required
                  placeholder="How the patient responded, milestones hit, parent comments..."
                  value={newSession.progress}
                  onChange={(e) => setNewSession({ ...newSession, progress: e.target.value })}
                  className="w-full text-sm p-3 rounded-xl border border-slate-200 bg-white focus:outline-none focus:border-violet-400 placeholder-slate-400 resize-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">3. Diagnosis / Evaluation Summary</label>
                <input
                  type="text"
                  placeholder="e.g. Sensory Processing Disorder — stable tactile tolerance observed."
                  value={newSession.diagnosis}
                  onChange={(e) => setNewSession({ ...newSession, diagnosis: e.target.value })}
                  className="w-full text-sm p-3 rounded-xl border border-slate-200 bg-white focus:outline-none focus:border-violet-400 placeholder-slate-400"
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setOpenAddModal(false)}
                  className="flex-1 py-3 font-bold text-slate-600 border border-slate-200 bg-slate-50 hover:bg-slate-100 rounded-xl text-sm transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 font-bold text-white bg-violet-600 hover:bg-violet-700 rounded-xl text-sm shadow-md shadow-violet-500/20 transition-colors"
                  id="btn-confirm-log-session"
                >
                  Save Session
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
