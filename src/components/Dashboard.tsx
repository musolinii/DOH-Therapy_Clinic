/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  Users, 
  Calendar, 
  Activity, 
  TrendingUp, 
  UserPlus, 
  FileText, 
  Dumbbell, 
  MessageSquare,
  Sparkles,
  ClipboardCheck,
  Award
} from 'lucide-react';
import { Client, TherapySession, Appointment, User } from '../types';

interface DashboardProps {
  clients: Client[];
  sessions: TherapySession[];
  appointments: Appointment[];
  therapists: User[];
  attendanceRates: any[];
  therapistWorkload: any[];
  onNavigate: (tab: string) => void;
  onQuickAction: (actionType: string) => void;
}

export default function Dashboard({
  clients,
  sessions,
  appointments,
  therapists,
  attendanceRates,
  therapistWorkload,
  onNavigate,
  onQuickAction
}: DashboardProps) {
  
  // Dynamic stats
  const totalClients = clients.length;
  const totalSessions = sessions.length;
  const pendingAppointments = appointments.filter(a => a.status === 'scheduled').length;
  
  // Calculate average attendance rate
  const averageAttendance = attendanceRates.length > 0
    ? Math.round(attendanceRates.reduce((acc, curr) => acc + curr.attendancePercentage, 0) / attendanceRates.length)
    : 100;

  // Get recent logs (sorted newest first)
  const recentSessions = [...sessions].sort((a, b) => 
    new Date(b.sessionDate).getTime() - new Date(a.sessionDate).getTime()
  ).slice(0, 3);

  // Quick lookup maps
  const clientMap = React.useMemo(() => {
    return new Map(clients.map(c => [c.id, `${c.firstName} ${c.lastName}`]));
  }, [clients]);

  const therapistMap = React.useMemo(() => {
    return new Map(therapists.map(u => [u.id, u.fullName]));
  }, [therapists]);

  return (
    <div id="dashboard-container" className="space-y-8 animate-fade-in text-slate-800">
      
      {/* 1. Welcoming Hero Banner */}
      <div id="hero-banner" className="relative overflow-hidden bg-gradient-to-r from-teal-500 to-indigo-600 rounded-3xl p-8 text-white shadow-xl shadow-teal-500/10 dark:shadow-indigo-500/5">
        <div className="absolute right-0 top-0 translate-x-12 -translate-y-12 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute left-1/3 bottom-0 w-48 h-48 bg-teal-300/20 rounded-full blur-xl pointer-events-none" />
        
        <div className="relative z-10 max-w-3xl">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white/20 backdrop-blur-md mb-4 text-teal-55 tracking-wide">
            <Sparkles className="w-3.5 h-3.5 text-yellow-300 animate-pulse" />
            Doors of Hope Kenya — Portal Online
          </span>
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-2">
            Therapy Clinic &amp; Progress Monitoring
          </h1>
          <p className="text-sm md:text-base text-teal-100 font-normal leading-relaxed max-w-2xl">
            Centrally manage children profiles, record baseline developmental assessments, 
            log hands-on therapy outcomes, and coordinate home rehabilitation plans with caregivers.
          </p>
        </div>
      </div>

      {/* 2. Unified Grid Key Metrics */}
      <div id="key-metrics-grid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-5 hover:shadow-md transition duration-300">
          <div className="p-3.5 bg-teal-50 text-teal-600 rounded-xl">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Active Clients</p>
            <h2 className="text-2xl font-bold mt-0.5 text-slate-900">{totalClients}</h2>
            <p className="text-[10px] text-teal-600 mt-1 font-medium bg-teal-50/50 px-2 py-0.5 rounded-full inline-block">Registered Patients</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-5 hover:shadow-md transition duration-300">
          <div className="p-3.5 bg-indigo-50 text-indigo-600 rounded-xl">
            <Activity className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Therapy Sessions</p>
            <h2 className="text-2xl font-bold mt-0.5 text-slate-900">{totalSessions}</h2>
            <p className="text-[10px] text-indigo-600 mt-1 font-medium bg-indigo-50/50 px-2 py-0.5 rounded-full inline-block">Recorded Interventions</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-5 hover:shadow-md transition duration-300">
          <div className="p-3.5 bg-purple-50 text-purple-600 rounded-xl">
            <Calendar className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Booked Schedules</p>
            <h2 className="text-2xl font-bold mt-0.5 text-slate-900">{pendingAppointments}</h2>
            <p className="text-[10px] text-purple-600 mt-1 font-medium bg-purple-50/50 px-2 py-0.5 rounded-full inline-block">Upcoming Visits</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-5 hover:shadow-md transition duration-300">
          <div className="p-3.5 bg-emerald-50 text-emerald-600 rounded-xl">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Attendance Rate</p>
            <h2 className="text-2xl font-bold mt-0.5 text-slate-900">{averageAttendance}%</h2>
            <p className="text-[10px] text-emerald-600 mt-1 font-medium bg-emerald-50/50 px-2 py-0.5 rounded-full inline-block">Global Target Met</p>
          </div>
        </div>

      </div>

      {/* 3. Operational Shortcuts */}
      <div id="operational-shortcuts" className="bg-slate-50 border border-slate-150 p-6 rounded-2xl">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-4 flex items-center gap-2">
          <ClipboardCheck className="w-4 h-4 text-teal-600" />
          Clinical Duty Desk &amp; Quick Workflows
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <button 
            id="btn-quick-reg"
            onClick={() => onQuickAction('register_client')}
            className="flex flex-col items-center justify-center p-4 bg-white hover:bg-teal-50 border border-slate-200 hover:border-teal-300 rounded-xl font-medium text-slate-700 text-xs gap-2 shadow-sm transition group"
          >
            <UserPlus className="w-5 h-5 text-teal-600 group-hover:scale-110 transition" />
            Register Patient
          </button>
          <button 
            id="btn-quick-assess"
            onClick={() => onQuickAction('record_assessment')}
            className="flex flex-col items-center justify-center p-4 bg-white hover:bg-teal-50 border border-slate-200 hover:border-teal-300 rounded-xl font-medium text-slate-700 text-xs gap-2 shadow-sm transition group"
          >
            <FileText className="w-5 h-5 text-amber-600 group-hover:scale-110 transition" />
            Log Assessment
          </button>
          <button 
            id="btn-quick-appt"
            onClick={() => onQuickAction('schedule_appointment')}
            className="flex flex-col items-center justify-center p-4 bg-white hover:bg-teal-50 border border-slate-200 hover:border-teal-300 rounded-xl font-medium text-slate-700 text-xs gap-2 shadow-sm transition group"
          >
            <Calendar className="w-5 h-5 text-indigo-600 group-hover:scale-110 transition" />
            Book Therapy Room
          </button>
          <button 
            id="btn-quick-home-ex"
            onClick={() => onQuickAction('prescribe_exercises')}
            className="flex flex-col items-center justify-center p-4 bg-white hover:bg-teal-50 border border-slate-200 hover:border-teal-300 rounded-xl font-medium text-slate-700 text-xs gap-2 shadow-sm transition group"
          >
            <Dumbbell className="w-5 h-5 text-purple-600 group-hover:scale-110 transition" />
            Prescribe Home Plan
          </button>
        </div>
      </div>

      {/* 4. Strategic View Tables (view_attendance_rates & view_therapist_workload) */}
      <div id="analytics-views-grid" className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Attendance Rates View Widget (view_attendance_rates) */}
        <div id="attendance-rates-view" className="bg-white p-6 rounded-2xl border border-slate-150 shadow-sm lg:col-span-7 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-base font-bold text-slate-900">SQL View: view_attendance_rates</h3>
                <p className="text-xs text-slate-500 mt-1">Calculated audit summary for checking individual client session commitment rates.</p>
              </div>
              <span className="text-[10px] uppercase font-mono bg-indigo-50 text-indigo-700 px-2 py-1 rounded">
                Live Query
              </span>
            </div>

            <div className="space-y-4">
              {attendanceRates.map((rate, i) => {
                let colorClass = "bg-emerald-500";
                if (rate.attendancePercentage < 60) colorClass = "bg-rose-500";
                else if (rate.attendancePercentage < 80) colorClass = "bg-amber-500";
                
                return (
                  <div key={rate.clientId} className="p-3.5 bg-slate-50 rounded-xl border border-slate-100 flex flex-col gap-2">
                    <div className="flex justify-between items-center text-xs">
                      <div>
                        <span className="font-semibold text-slate-900">{rate.clientName}</span>
                        <span className="ml-2 font-mono text-[10px] text-slate-500 px-1.5 py-0.5 bg-slate-200/60 rounded">
                          {rate.clientIdentifier}
                        </span>
                      </div>
                      <span className="font-bold text-slate-900">{rate.attendancePercentage}%</span>
                    </div>
                    
                    {/* Visual Progress Bar */}
                    <div className="w-full bg-slate-200 h-2.5 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full transition-all duration-500 ${colorClass}`}
                        style={{ width: `${rate.attendancePercentage}%` }}
                      />
                    </div>

                    <div className="flex gap-4 mt-0.5 text-[10.5px] text-slate-600 font-medium">
                      <span className="text-emerald-700">Attended: {rate.attendedCount}</span>
                      <span className="text-rose-600">Missed: {rate.missedCount}</span>
                      <span className="text-slate-500">Excused: {rate.excusedCount}</span>
                      <span className="ml-auto font-semibold text-indigo-700 text-[10px]">
                        Total Booked: {rate.totalSessionsScheduled}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          
          <div className="mt-5 pt-4 border-t border-slate-100 flex justify-end">
            <button 
              onClick={() => onNavigate('appointments')}
              className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 transition flex items-center gap-1"
            >
              Manage Therapy Appointments &rarr;
            </button>
          </div>
        </div>

        {/* Therapist Workload Statistics Widget (view_therapist_workload) */}
        <div id="therapist-workload-view" className="bg-white p-6 rounded-2xl border border-slate-150 shadow-sm lg:col-span-5 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-base font-bold text-slate-900">SQL View: view_therapist_workload</h3>
                <p className="text-xs text-slate-500 mt-1">Compiled activity metric compiling caseload statistics per clinical user.</p>
              </div>
              <span className="text-[10px] uppercase font-mono bg-teal-50 text-teal-700 px-2 py-1 rounded">
                Live Aggr
              </span>
            </div>

            <div className="space-y-4">
              {therapistWorkload.map(workload => (
                <div key={workload.therapistId} className="p-4 bg-slate-50 rounded-xl border border-slate-100 space-y-3">
                  <div className="flex justify-between items-center border-b border-slate-100 pb-2">
                    <span className="text-xs font-bold text-slate-900">{workload.therapistName}</span>
                    <span className="text-[10px] bg-teal-100 text-teal-800 font-bold px-2 py-0.5 rounded-full">
                      Therapist Staff
                    </span>
                  </div>
                  
                  <div className="grid grid-cols-3 gap-2 text-center text-[11px]">
                    <div className="bg-white p-2 rounded-lg border border-slate-100 shadow-3xs">
                      <div className="text-slate-500 font-medium">Sessions</div>
                      <div className="text-base font-extrabold text-indigo-600">{workload.totalSessionsConducted}</div>
                    </div>
                    
                    <div className="bg-white p-2 rounded-lg border border-slate-100 shadow-3xs">
                      <div className="text-slate-500 font-medium">Assessments</div>
                      <div className="text-base font-extrabold text-amber-600">{workload.totalAssessmentsLogged}</div>
                    </div>
                    
                    <div className="bg-white p-2 rounded-lg border border-slate-100 shadow-3xs">
                      <div className="text-slate-500 font-medium">Schedules</div>
                      <div className="text-base font-extrabold text-purple-600">{workload.totalAppointmentsAssigned}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="mt-5 pt-4 border-t border-slate-100 flex justify-end">
            <button 
              onClick={() => onNavigate('clients')}
              className="text-xs font-semibold text-teal-600 hover:text-teal-800 transition flex items-center gap-1"
            >
              View Coordinated Patient Care &rarr;
            </button>
          </div>
        </div>

      </div>

      {/* 5. Recent Sessions Timeline & Clinical Notes */}
      <div id="recent-sessions-timeline" className="bg-white p-6 rounded-2xl border border-slate-150 shadow-sm">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h3 className="text-base font-bold text-slate-900">Recent Therapy Interventions</h3>
            <p className="text-xs text-slate-500">Live clinical entries for latest active therapies.</p>
          </div>
          <button 
            onClick={() => onNavigate('clients')}
            className="text-xs font-bold text-indigo-600 hover:text-indigo-800 transition bg-indigo-50 hover:bg-indigo-100 px-3 py-1.5 rounded-lg"
          >
            Session Logger Registry
          </button>
        </div>

        <div className="space-y-4">
          {recentSessions.length > 0 ? (
            recentSessions.map((ses) => (
              <div key={ses.id} className="p-4 rounded-xl border border-slate-100 hover:border-slate-200 bg-white shadow-3xs transition duration-200">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-indigo-800 bg-indigo-50 px-2 py-0.5 rounded-md">
                      {ses.therapyType}
                    </span>
                    <span className="text-xs font-bold text-slate-800">
                      {clientMap.get(ses.clientId) || "Unknown Patient"}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-slate-500">
                    <span className="font-mono text-[11px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded">
                      Therapist: {therapistMap.get(ses.therapistId) || "Staff"}
                    </span>
                    <span>{new Date(ses.sessionDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                  </div>
                </div>
                
                <div className="text-xs text-slate-600 pl-4 border-l-2 border-teal-500 space-y-1.5 mt-2.5">
                  <p>
                    <strong className="text-slate-800 block text-[10.5px] uppercase tracking-wider">Activities Done:</strong> 
                    {ses.activitiesConducted}
                  </p>
                  <p>
                    <strong className="text-slate-800 block text-[10.5px] uppercase tracking-wider font-semibold">Progress Observed:</strong> 
                    {ses.progressObserved}
                  </p>
                  {ses.recommendations && (
                    <p className="text-teal-700 bg-teal-50/40 p-1.5 rounded text-[11.5px] font-medium italic mt-1 bg-teal-50 border border-teal-100">
                      <strong>Recoms:</strong> {ses.recommendations}
                    </p>
                  )}
                </div>
              </div>
            ))
          ) : (
            <p className="text-center py-6 text-xs text-slate-400">No therapy sessions registered yet. Click &apos;Log Session&apos; inside the Client timeline tab to begin.</p>
          )}
        </div>
      </div>

    </div>
  );
}
