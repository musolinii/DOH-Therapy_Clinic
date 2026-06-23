/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { 
  Users, 
  Calendar, 
  ClipboardList, 
  FileSignature, 
  Plus, 
  ArrowRight,
  Stethoscope,
  Activity,
  UserCheck
} from "lucide-react";
import { Client, Appointment, Therapist } from "../types";

interface DashboardProps {
  clientsCount: number;
  sessionsCount: number;
  upcomingAppts: Appointment[];
  clients: Client[];
  therapists: Therapist[];
  activeTherapist: Therapist;
  onNavigate: (tab: "clients" | "sessions" | "assessments" | "schedule") => void;
  onQuickAction: (action: string) => void;
}

export default function Dashboard({
  clientsCount,
  sessionsCount,
  upcomingAppts,
  clients,
  therapists,
  activeTherapist,
  onNavigate,
  onQuickAction
}: DashboardProps) {
  
  const formattedUpcoming = upcomingAppts
    .filter(a => a.status === "scheduled")
    .slice(0, 4)
    .map(appt => {
      const client = clients.find(c => c.id === appt.client_id);
      const therapist = therapists.find(t => t.id === appt.therapist_id);
      return {
        ...appt,
        clientName: client ? `${client.first_name} ${client.last_name}` : "Unknown Patient",
        therapistName: therapist ? `Dr. ${therapist.first_name} ${therapist.last_name}` : "Therapist"
      };
    });

  return (
    <div className="space-y-5 sm:space-y-8" id="dashboard-container">

      {/* ── Welcome Banner ─────────────────────────────────────── */}
      <div
        className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-violet-600 via-violet-600 to-violet-800 p-5 sm:p-8 text-white shadow-lg border border-white/20"
        id="welcome-banner"
      >
        <div className="relative z-10 space-y-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">
            <Stethoscope className="h-3.5 w-3.5" /> Welcome back, Clinician Portal
          </span>
          <h1 className="font-sans text-2xl sm:text-3xl font-semibold tracking-tight leading-tight">
            Hello, Dr. {activeTherapist.first_name} {activeTherapist.last_name}
          </h1>
          <p className="text-violet-100 font-sans text-sm sm:text-base leading-relaxed max-w-xl">
            Your practice has <strong className="text-white">{clientsCount}</strong> registered clients and <strong className="text-white">{formattedUpcoming.length}</strong> upcoming appointments. Access reports and milestones seamlessly.
          </p>
        </div>
        {/* Decorative icon — hidden on smallest screens */}
        <div className="hidden sm:flex absolute right-0 bottom-0 top-0 w-1/4 opacity-10 pointer-events-none items-center justify-center">
          <Stethoscope size={200} className="text-white transform translate-x-8 translate-y-8 rotate-12" />
        </div>
      </div>

      {/* ── Metric Cards ───────────────────────────────────────── */}
      {/* 2-col on mobile, 4-col on large screens */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6" id="dashboard-metrics-grid">

        <div
          onClick={() => onNavigate("clients")}
          className="group cursor-pointer rounded-xl border border-white/40 bg-white/50 backdrop-blur-md p-4 sm:p-6 shadow-xs transition-all duration-300 hover:bg-white/70 hover:border-violet-500/40 hover:shadow-md active:scale-[0.98]"
          id="metric-total-clients"
        >
          <div className="flex justify-between items-start">
            <div className="space-y-0.5 sm:space-y-1">
              <p className="text-slate-500 font-sans text-[10px] sm:text-xs uppercase tracking-wider font-semibold">Total Clients</p>
              <h3 className="font-sans text-2xl sm:text-3xl font-semibold text-slate-900">{clientsCount}</h3>
            </div>
            <div className="rounded-lg bg-violet-50 p-2 sm:p-2.5 text-violet-600 group-hover:bg-violet-100 transition-colors border border-violet-100/40 shadow-2xs">
              <Users className="h-5 w-5 sm:h-6 sm:w-6" />
            </div>
          </div>
          <div className="mt-3 sm:mt-4 flex items-center text-xs text-violet-600 font-medium">
            <span>Manage files</span>
            <ArrowRight className="ml-1 h-3 w-3 transition-transform group-hover:translate-x-1" />
          </div>
        </div>

        <div
          onClick={() => onNavigate("sessions")}
          className="group cursor-pointer rounded-xl border border-white/40 bg-white/50 backdrop-blur-md p-4 sm:p-6 shadow-xs transition-all duration-300 hover:bg-white/70 hover:border-violet-500/40 hover:shadow-md active:scale-[0.98]"
          id="metric-sessions-logged"
        >
          <div className="flex justify-between items-start">
            <div className="space-y-0.5 sm:space-y-1">
              <p className="text-slate-500 font-sans text-[10px] sm:text-xs uppercase tracking-wider font-semibold">Sessions</p>
              <h3 className="font-sans text-2xl sm:text-3xl font-semibold text-slate-900">{sessionsCount}</h3>
            </div>
            <div className="rounded-lg bg-violet-50 p-2 sm:p-2.5 text-violet-600 group-hover:bg-violet-100 transition-colors border border-violet-100/40 shadow-2xs">
              <ClipboardList className="h-5 w-5 sm:h-6 sm:w-6" />
            </div>
          </div>
          <div className="mt-3 sm:mt-4 flex items-center text-xs text-violet-600 font-medium">
            <span>View notes</span>
            <ArrowRight className="ml-1 h-3 w-3 transition-transform group-hover:translate-x-1" />
          </div>
        </div>

        <div
          onClick={() => onNavigate("schedule")}
          className="group cursor-pointer rounded-xl border border-white/40 bg-white/50 backdrop-blur-md p-4 sm:p-6 shadow-xs transition-all duration-300 hover:bg-white/70 hover:border-violet-500/40 hover:shadow-md active:scale-[0.98]"
          id="metric-upcoming-schedule"
        >
          <div className="flex justify-between items-start">
            <div className="space-y-0.5 sm:space-y-1">
              <p className="text-slate-500 font-sans text-[10px] sm:text-xs uppercase tracking-wider font-semibold">Appointments</p>
              <h3 className="font-sans text-2xl sm:text-3xl font-semibold text-slate-900">{upcomingAppts.length}</h3>
            </div>
            <div className="rounded-lg bg-violet-50 p-2 sm:p-2.5 text-violet-600 group-hover:bg-violet-100 transition-colors border border-violet-100/40 shadow-2xs">
              <Calendar className="h-5 w-5 sm:h-6 sm:w-6" />
            </div>
          </div>
          <div className="mt-3 sm:mt-4 flex items-center text-xs text-violet-600 font-medium">
            <span>Open schedule</span>
            <ArrowRight className="ml-1 h-3 w-3 transition-transform group-hover:translate-x-1" />
          </div>
        </div>

        <div
          className="rounded-xl border border-white/40 bg-white/50 backdrop-blur-md p-4 sm:p-6 shadow-xs"
          id="metric-specialization"
        >
          <div className="flex justify-between items-start">
            <div className="space-y-0.5 sm:space-y-1 pr-2 min-w-0">
              <p className="text-slate-500 font-sans text-[10px] sm:text-xs uppercase tracking-wider font-semibold">Active Profile</p>
              <h4 className="font-sans text-base sm:text-lg font-semibold text-slate-900 truncate">Dr. {activeTherapist.last_name}</h4>
              <p className="text-xs text-slate-500 line-clamp-2">{activeTherapist.specialization}</p>
            </div>
            <div className="rounded-lg bg-white/50 p-2 sm:p-2.5 text-slate-600 border border-white/60 shadow-2xs shrink-0">
              <UserCheck className="h-5 w-5 sm:h-6 sm:w-6" />
            </div>
          </div>
        </div>
      </div>

      {/* ── Lower Content: Quick Actions + Agenda ─────────────── */}
      {/* Stacked on mobile, side-by-side on lg */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-8" id="dashboard-content-grid">

        {/* Quick Actions */}
        <div className="lg:col-span-4" id="dashboard-quick-actions">
          <div className="rounded-xl border border-white/45 bg-white/50 backdrop-blur-md p-4 sm:p-6 shadow-xs">
            <h3 className="font-sans text-sm sm:text-base font-semibold text-slate-900 mb-4 flex items-center gap-2">
              <Activity className="h-4 w-4 text-violet-600 animate-pulse" /> Quick Actions
            </h3>
            {/* 2-col grid on mobile for quick actions, 1-col on lg */}
            <div className="grid grid-cols-2 lg:grid-cols-1 gap-2 sm:gap-3">
              {[
                { action: "register-client", icon: <Users className="h-4 w-4" />, label: "Register Client", sub: "Add patient & caregiver" },
                { action: "log-session", icon: <ClipboardList className="h-4 w-4" />, label: "Log Session", sub: "Record intervention" },
                { action: "new-assessment", icon: <FileSignature className="h-4 w-4" />, label: "Assessment", sub: "Pediatric evaluation" },
                { action: "schedule-appt", icon: <Calendar className="h-4 w-4" />, label: "Appointment", sub: "Book schedule slot" },
              ].map(({ action, icon, label, sub }) => (
                <button
                  key={action}
                  onClick={() => onQuickAction(action)}
                  id={`qa-${action}`}
                  className="flex flex-col sm:flex-row lg:flex-row items-start sm:items-center gap-2 sm:gap-3 p-3 sm:p-3.5 text-left rounded-xl bg-white/30 hover:bg-white/60 border border-white/40 hover:border-violet-300/40 text-slate-700 hover:text-violet-950 group transition-all active:scale-[0.97]"
                >
                  <div className="p-2 rounded-lg bg-white text-violet-600 border border-white/55 shadow-2xs shrink-0">
                    {icon}
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs sm:text-sm font-semibold text-slate-800 truncate">{label}</p>
                    <p className="text-[10px] sm:text-xs text-slate-500 hidden sm:block truncate">{sub}</p>
                  </div>
                  <Plus className="hidden lg:block h-4 w-4 text-slate-400 group-hover:text-violet-700 transition-colors ml-auto shrink-0" />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Appointments Agenda */}
        <div className="lg:col-span-8" id="dashboard-schedule-timeline">
          <div className="rounded-xl border border-white/45 bg-white/50 backdrop-blur-md p-4 sm:p-6 shadow-xs flex flex-col">
            <div className="flex justify-between items-center mb-4 sm:mb-5">
              <h3 className="font-sans text-sm sm:text-base font-semibold text-slate-900 flex items-center gap-2">
                <Calendar className="h-4 w-4 text-violet-600" /> Upcoming Appointments
              </h3>
              <button
                onClick={() => onNavigate("schedule")}
                className="text-xs font-semibold text-violet-700 hover:text-violet-900 hover:underline flex items-center shrink-0"
              >
                View all <ArrowRight className="ml-1 h-3 w-3" />
              </button>
            </div>

            {formattedUpcoming.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-10 text-slate-400 space-y-3">
                <Calendar className="h-10 w-10 text-slate-300 stroke-[1.2]" />
                <p className="text-sm font-medium text-center">No scheduled appointments yet.</p>
                <button
                  onClick={() => onQuickAction("schedule-appt")}
                  className="inline-flex items-center gap-1 bg-white/60 backdrop-blur-md border border-white/45 hover:bg-white/80 text-slate-700 px-4 py-2.5 rounded-xl text-xs font-semibold transition-colors"
                >
                  <Plus className="h-3 w-3" /> Book First Session
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {formattedUpcoming.map((appt) => (
                  <div
                    key={appt.id}
                    className="flex items-start gap-3 p-3 sm:p-4 rounded-xl bg-white/35 border border-white/45 hover:bg-white/55 hover:border-white/60 transition-all shadow-2xs"
                  >
                    <div className="flex flex-col items-center justify-center font-mono font-semibold bg-white/70 border border-white/50 rounded-lg px-2 py-1.5 text-slate-700 shadow-2xs shrink-0 min-w-[64px] sm:min-w-[75px]">
                      <span className="text-[9px] text-slate-400 uppercase tracking-wider">TIME</span>
                      <span className="text-xs text-slate-900 font-bold">{appt.appointment_time}</span>
                    </div>
                    <div className="space-y-1 flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <h4 className="text-sm font-bold text-slate-900 truncate">{appt.clientName}</h4>
                        <span className="inline-flex rounded-full bg-violet-100/60 border border-violet-200/40 px-2 py-0.5 text-[10px] font-semibold text-violet-800 shrink-0">
                          {appt.duration_minutes}m
                        </span>
                      </div>
                      <p className="text-xs text-slate-500">
                        <span className="font-semibold">Therapist:</span> {appt.therapistName}
                      </p>
                      {appt.notes && (
                        <div className="mt-1 p-2 rounded-lg bg-white/65 text-xs text-slate-600 border border-white/45 italic shadow-3xs line-clamp-1">
                          &ldquo;{appt.notes}&rdquo;
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-4 pt-3 border-t border-white/30 text-[10px] text-slate-400 hidden sm:flex justify-between items-center">
              <span>Doors of Hope Clinic Manager</span>
              <span>Sessions stored locally with client encryption keys</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
