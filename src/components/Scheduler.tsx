/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { 
  Calendar, 
  Clock, 
  Plus, 
  Search, 
  X, 
  Check, 
  AlertCircle, 
  User, 
  CalendarRange, 
  PlusCircle,
  FileText
} from "lucide-react";
import { Client, Therapist, Appointment } from "../types";

export interface SchedulerProps {
  appointments: Appointment[];
  clients: Client[];
  therapists: Therapist[];
  activeTherapistId: number;
  onAddAppointment: (apptData: Omit<Appointment, "id" | "status" | "created_at">) => void;
  onUpdateApptStatus: (apptId: number, status: "completed" | "cancelled" | "scheduled") => void;
  openAddModal: boolean;
  setOpenAddModal: (open: boolean) => void;
  initialSelectedClientId: number | null;
}

export default function Scheduler({
  appointments,
  clients,
  therapists,
  activeTherapistId,
  onAddAppointment,
  onUpdateApptStatus,
  openAddModal,
  setOpenAddModal,
  initialSelectedClientId
}: SchedulerProps) {

  const [searchTerm, setSearchTerm] = useState("");
  const [filterTherapistId, setFilterTherapistId] = useState<string>("all");
  const [selectedDateFilter, setSelectedDateFilter] = useState<string>("");

  // New Appointment states
  const [newAppt, setNewAppt] = useState({
    client_id: initialSelectedClientId ? String(initialSelectedClientId) : "",
    therapist_id: String(activeTherapistId),
    appointment_date: new Date().toISOString().split("T")[0],
    appointment_time: "09:00",
    duration_minutes: 45,
    notes: ""
  });

  const getClientName = (clientId: number) => {
    const c = clients.find(item => item.id === clientId);
    return c ? `${c.first_name} ${c.last_name}` : `Patient #${clientId}`;
  };

  const getTherapistName = (therapistId: number) => {
    const t = therapists.find(item => item.id === therapistId);
    return t ? `Dr. ${t.first_name} ${t.last_name}` : `Therapist #${therapistId}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAppt.client_id || !newAppt.therapist_id || !newAppt.appointment_date || !newAppt.appointment_time) {
      alert("Please fill in required indicators (Patient, Provider, Date, and Time).");
      return;
    }

    onAddAppointment({
      client_id: Number(newAppt.client_id),
      therapist_id: Number(newAppt.therapist_id),
      appointment_date: newAppt.appointment_date,
      appointment_time: newAppt.appointment_time,
      duration_minutes: Number(newAppt.duration_minutes),
      notes: newAppt.notes || null
    });

    // Reset Form
    setNewAppt({
      client_id: "",
      therapist_id: String(activeTherapistId),
      appointment_date: new Date().toISOString().split("T")[0],
      appointment_time: "09:00",
      duration_minutes: 45,
      notes: ""
    });
    setOpenAddModal(false);
  };

  const filteredAppointments = appointments.filter(appt => {
    const clin = getClientName(appt.client_id).toLowerCase();
    const ther = getTherapistName(appt.therapist_id).toLowerCase();
    const matchesKeyword = clin.includes(searchTerm.toLowerCase()) || ther.includes(searchTerm.toLowerCase()) || (appt.notes || "").toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesTherapist = filterTherapistId === "all" || String(appt.therapist_id) === filterTherapistId;
    const matchesDate = !selectedDateFilter || appt.appointment_date === selectedDateFilter;

    return matchesKeyword && matchesTherapist && matchesDate;
  });

  return (
    <div className="space-y-6" id="scheduler-screen">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="font-sans text-xl font-bold text-slate-900 flex items-center gap-2">
            <Calendar className="h-5 w-5 text-violet-600" /> Appointments Planner
          </h2>
          <p className="text-xs text-slate-500 font-sans">
            Schedule follow-up sessions, set clinical calendars and track weekly session checklists.
          </p>
        </div>

        <button
          onClick={() => {
            if (initialSelectedClientId) {
              setNewAppt(prev => ({ ...prev, client_id: String(initialSelectedClientId) }));
            }
            setOpenAddModal(true);
          }}
          className="inline-flex items-center gap-2 bg-violet-600 hover:bg-violet-700 text-white px-4 py-2.5 rounded-xl text-sm font-bold shadow-md shadow-violet-500/10 transition-all hover:scale-[1.01]"
          id="btn-trigger-schedule-appt"
        >
          <PlusCircle className="h-4 w-4" /> Book Appointment
        </button>
      </div>

      {/* Filter Options Area */}
      <div className="bg-white/45 backdrop-blur-md border border-white/40 rounded-xl p-4 shadow-xs grid grid-cols-1 md:grid-cols-4 gap-4" id="scheduler-filter-bar">
        {/* Keyword Search */}
        <div className="relative">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search matching patient or notes..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full text-xs pl-9 pr-4 py-2 bg-white/35 backdrop-blur-xs hover:bg-white/55 focus:bg-white/85 rounded-lg border border-white/45 focus:outline-none focus:border-violet-500 text-slate-900 transition-all placeholder-slate-400 font-semibold"
          />
        </div>

        {/* Therapist filter */}
        <div>
          <select
            value={filterTherapistId}
            onChange={(e) => setFilterTherapistId(e.target.value)}
            className="w-full text-xs p-2 bg-white/35 hover:bg-white/55 focus:bg-white/85 rounded-lg border border-white/45 focus:outline-none focus:border-violet-500 text-slate-800 font-bold font-sans"
          >
            <option value="all">All Therapist Providers</option>
            {therapists.map(t => (
              <option key={t.id} value={t.id}>Dr. {t.first_name} {t.last_name}</option>
            ))}
          </select>
        </div>

        {/* Date Filter */}
        <div>
          <input
            type="date"
            value={selectedDateFilter}
            onChange={(e) => setSelectedDateFilter(e.target.value)}
            className="w-full text-xs p-2 bg-white/35 hover:bg-white/55 focus:bg-white/85 rounded-lg border border-white/45 focus:outline-none focus:border-violet-500 text-slate-800 font-bold font-mono"
          />
        </div>

        {/* Reset Filter Button */}
        <div>
          <button
            onClick={() => {
              setSearchTerm("");
              setFilterTherapistId("all");
              setSelectedDateFilter("");
            }}
            className="w-full text-center text-xs py-2 bg-white/50 hover:bg-white/85 border border-white/30 text-slate-750 rounded-lg font-bold transition-all shadow-3xs"
          >
            Clear Active Filters
          </button>
        </div>
      </div>

      {/* Agenda/List Panel */}
      <div className="rounded-2xl border border-white/45 bg-white/45 backdrop-blur-md shadow-xs overflow-hidden" id="appointments-agenda">
        <div className="bg-white/30 border-b border-white/35 px-6 py-4 flex justify-between items-center">
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-1.5 font-sans">
            <CalendarRange className="h-4 w-4 text-violet-600" /> Practice Agenda Checklist
          </h3>
          <span className="text-xs font-bold font-mono text-slate-650 bg-white/60 border border-white/50 px-2.5 py-1 rounded-lg shadow-3xs">
            {filteredAppointments.length} Active Slots
          </span>
        </div>

        {filteredAppointments.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-slate-400 space-y-3">
            <Calendar className="h-12 w-12 text-slate-350 stroke-[1.1]" />
            <p className="text-sm font-semibold text-slate-500">No scheduled sessions or calendar records found.</p>
          </div>
        ) : (
          <div className="divide-y divide-white/20" id="appt-list-deck">
            {filteredAppointments
              .sort((a,b) => new Date(`${a.appointment_date}T${a.appointment_time}`).getTime() - new Date(`${b.appointment_date}T${b.appointment_time}`).getTime())
              .map((appt) => (
                <div 
                  key={appt.id}
                  className="p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 hover:bg-white/50 transition-all duration-350"
                >
                  <div className="flex items-start gap-4">
                    {/* Date-Time badge */}
                    <div className="flex flex-col items-center justify-center bg-white/40 border border-white/50 rounded-xl px-3 py-2 min-w-[95px] text-center font-mono shadow-3xs">
                      <span className="text-[10px] text-slate-500 uppercase font-bold">DATE</span>
                      <span className="text-xs font-extrabold text-slate-900 mt-0.5">{appt.appointment_date}</span>
                      <span className="text-[11px] font-extrabold text-violet-750 mt-1.5 flex items-center gap-0.5 justify-center">
                        <Clock className="h-3 w-3 inline" /> {appt.appointment_time}
                      </span>
                    </div>

                    <div className="space-y-1">
                      <div className="flex items-center gap-3">
                        <h4 className="text-sm font-bold text-slate-900">{getClientName(appt.client_id)}</h4>
                        <span className="inline-flex rounded-full bg-white/50 border border-white/65 px-2.5 py-0.5 text-[10px] font-bold text-slate-600 shadow-3xs">
                          {appt.duration_minutes} Mins
                        </span>
                        
                        {/* Status Badge */}
                        {appt.status === "scheduled" && (
                          <span className="rounded-full bg-blue-100/60 border border-blue-200/40 px-2.5 py-0.5 text-[10px] font-bold text-blue-850 shadow-3xs">
                            Upcoming
                          </span>
                        )}
                        {appt.status === "completed" && (
                          <span className="rounded-full bg-violet-100/60 border border-violet-200/40 px-2.5 py-0.5 text-[10px] font-bold text-violet-850 shadow-3xs">
                            Completed
                          </span>
                        )}
                        {appt.status === "cancelled" && (
                          <span className="rounded-full bg-red-100/60 border border-red-200/40 px-2.5 py-0.5 text-[10px] font-bold text-red-850 shadow-3xs">
                            Cancelled
                          </span>
                        )}
                      </div>

                      <p className="text-xs text-slate-500 font-medium">
                        Practitioner: <strong className="text-slate-700">{getTherapistName(appt.therapist_id)}</strong>
                      </p>

                      {appt.notes && (
                        <p className="text-xs text-slate-750 bg-white/40 px-3 py-1.5 rounded-xl border border-white/50 max-w-xl italic mt-1.5 shadow-3xs">
                          &ldquo;{appt.notes}&rdquo;
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Actions column */}
                  {appt.status === "scheduled" && (
                    <div className="flex items-center gap-2 sm:self-center">
                      <button
                        onClick={() => onUpdateApptStatus(appt.id, "completed")}
                        className="inline-flex items-center gap-1 bg-white/75 border border-violet-300 text-violet-800 p-1.5 px-3 rounded-xl text-xs font-bold hover:bg-white transition-all shadow-3xs"
                      >
                        <Check className="h-3.5 w-3.5 text-violet-600" /> Completed
                      </button>
                      <button
                        onClick={() => onUpdateApptStatus(appt.id, "cancelled")}
                        className="inline-flex items-center gap-1 bg-white/50 border border-white/45 text-slate-500 p-1.5 px-3 rounded-xl text-xs font-bold hover:bg-white/80 hover:text-slate-700 transition-all shadow-3xs"
                      >
                        <X className="h-3.5 w-3.5" /> Cancel Session
                      </button>
                    </div>
                  )}
                  {appt.status === "completed" && (
                    <span className="text-xs text-violet-800 bg-violet-100/60 font-bold p-1 px-3 rounded-xl border border-violet-200/35 self-start sm:self-center shadow-3xs backdrop-blur-xs">
                      Session Completed
                    </span>
                  )}
                  {appt.status === "cancelled" && (
                    <span className="text-xs text-red-800 bg-red-100/60 font-bold p-1 px-3 rounded-xl border border-red-200/35 self-start sm:self-center shadow-3xs backdrop-blur-xs">
                      Session Cancelled
                    </span>
                  )}
                </div>
            ))}
          </div>
        )}
      </div>

      {/* CREATE NEW DIALOG COMPONENT */}
      {openAddModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/30 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white/80 backdrop-blur-xl rounded-2xl border border-white/45 max-w-lg w-full shadow-2xl p-6 relative animate-in zoom-in-95 duration-200">
            <div className="flex justify-between items-start border-b border-white/30 pb-3 mb-4">
              <div>
                <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-violet-600" /> Book Clinical Appointment
                </h3>
              </div>
              <button 
                onClick={() => setOpenAddModal(false)}
                className="text-slate-400 hover:text-slate-600 text-lg font-sans font-bold bg-slate-100 p-0.5 px-2 rounded"
              >
                &times;
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 uppercase">Select Client <span className="text-red-500">*</span></label>
                  <select
                    required
                    value={newAppt.client_id}
                    onChange={(e) => setNewAppt({ ...newAppt, client_id: e.target.value })}
                    className="mt-1 w-full text-xs p-2.5 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:border-violet-500 text-slate-700"
                  >
                    <option value="">-- Choose Patient --</option>
                    {clients.map(c => (
                      <option key={c.id} value={c.id}>{c.first_name} {c.last_name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-500 uppercase">Therapist Provider <span className="text-red-500">*</span></label>
                  <select
                    required
                    value={newAppt.therapist_id}
                    onChange={(e) => setNewAppt({ ...newAppt, therapist_id: e.target.value })}
                    className="mt-1 w-full text-xs p-2.5 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:border-violet-500 text-slate-700"
                  >
                    {therapists.map(t => (
                      <option key={t.id} value={t.id}>Dr. {t.first_name} {t.last_name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-500 uppercase">Date <span className="text-red-500">*</span></label>
                  <input
                    type="date"
                    required
                    value={newAppt.appointment_date}
                    onChange={(e) => setNewAppt({ ...newAppt, appointment_date: e.target.value })}
                    className="mt-1 w-full text-xs p-2.5 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:border-violet-500 text-slate-700"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-500 uppercase">Time (24h) <span className="text-red-500">*</span></label>
                  <input
                    type="time"
                    required
                    value={newAppt.appointment_time}
                    onChange={(e) => setNewAppt({ ...newAppt, appointment_time: e.target.value })}
                    className="mt-1 w-full text-xs p-2.5 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:border-violet-500 text-slate-700"
                  />
                </div>

                <div className="col-span-2">
                  <label className="block text-[11px] font-bold text-slate-500 uppercase font-sans">Duration (Minutes)</label>
                  <select
                    value={newAppt.duration_minutes}
                    onChange={(e) => setNewAppt({ ...newAppt, duration_minutes: Number(e.target.value) })}
                    className="mt-1 w-full text-xs p-2.5 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:border-violet-500 text-slate-700"
                  >
                    <option value={30}>30 Minutes</option>
                    <option value={45}>45 Minutes</option>
                    <option value={60}>60 Minutes</option>
                    <option value={90}>90 Minutes</option>
                  </select>
                </div>

                <div className="col-span-2">
                  <label className="block text-[11px] font-bold text-slate-500 uppercase font-sans">Appointment Notes (Optional)</label>
                  <textarea
                    rows={2}
                    placeholder="Enter short purpose indicators (e.g. Fine motor skills follow-up, Bobath pelvic check)..."
                    value={newAppt.notes}
                    onChange={(e) => setNewAppt({ ...newAppt, notes: e.target.value })}
                    className="mt-1 w-full text-xs p-2.5 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:border-violet-500 placeholder-slate-400"
                  ></textarea>
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-3 border-t border-white/30">
                <button
                  type="button"
                  onClick={() => setOpenAddModal(false)}
                  className="px-4 py-2 font-bold text-slate-650 border border-white/45 bg-white/50 hover:bg-white/75 rounded-xl text-xs transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 font-bold text-white bg-violet-600 hover:bg-violet-700 border border-violet-550/20 rounded-xl text-xs shadow-md shadow-violet-500/10 transition-colors"
                  id="btn-confirm-appt"
                >
                  Schedule Slot
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
