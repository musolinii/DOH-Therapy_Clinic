/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Calendar, 
  Clock, 
  MapPin, 
  User, 
  Plus, 
  BriefcaseMedical, 
  CheckCircle, 
  Loader,
  XCircle, 
  AlertCircle,
  Activity,
  CalendarDays,
  CheckCheck,
  Slash
} from 'lucide-react';
import { Appointment, Client, User as StaffType, AttendanceStatus, AppointmentStatus } from '../types';

interface AppointmentsTabProps {
  appointments: Appointment[];
  clients: Client[];
  therapists: StaffType[];
  currentUserRole: string;
  onAddAppointment: (newAppt: Omit<Appointment, 'id' | 'createdAt'>) => void;
  onCheckInAppointment: (appointmentId: string, status: AppointmentStatus, attendanceStatus?: AttendanceStatus, remarks?: string) => void;
}

export default function AppointmentsTab({
  appointments,
  clients,
  therapists,
  currentUserRole,
  onAddAppointment,
  onCheckInAppointment
}: AppointmentsTabProps) {
  
  const [showAddForm, setShowAddForm] = useState(false);
  const [selectedClientId, setSelectedClientId] = useState(clients[0]?.id || '');
  const [selectedTherapistId, setSelectedTherapistId] = useState(therapists[0]?.id || '');
  const [apptTime, setApptTime] = useState('2026-06-18T10:00');
  const [duration, setDuration] = useState(45);
  const [notes, setNotes] = useState('');

  // Check in fields
  const [checkingApptId, setCheckingApptId] = useState<string | null>(null);
  const [checkStatus, setCheckStatus] = useState<AppointmentStatus>('attended');
  const [remarks, setRemarks] = useState('');

  const clientMap = React.useMemo(() => {
    return new Map(clients.map(c => [c.id, `${c.firstName} ${c.lastName}`]));
  }, [clients]);

  const identifierMap = React.useMemo(() => {
    return new Map(clients.map(c => [c.id, c.clientIdentifier]));
  }, [clients]);

  const therapistMap = React.useMemo(() => {
    return new Map(therapists.map(t => [t.id, t.fullName]));
  }, [therapists]);

  // Submit appointment scheduling
  const handleScheduleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedClientId || !selectedTherapistId || !apptTime) {
      alert("Please specify all fields.");
      return;
    }

    onAddAppointment({
      clientId: selectedClientId,
      therapistId: selectedTherapistId,
      scheduledTime: new Date(apptTime).toISOString(),
      durationMinutes: duration,
      status: 'scheduled',
      notes: notes || undefined
    });

    setShowAddForm(false);
    setNotes('');
    alert("Database Trigger Simulated: Appointment Slotted and Scheduled Successfully!");
  };

  // Check In / Log Attendance
  const handleCheckInSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!checkingApptId) return;

    // Convert appointment checkout status into database attendance statuses
    let attStatus: AttendanceStatus | undefined = undefined;
    if (checkStatus === 'attended') attStatus = 'present';
    else if (checkStatus === 'missed') attStatus = 'absent';
    else if (checkStatus === 'rescheduled' || checkStatus === 'cancelled') attStatus = 'excused';

    onCheckInAppointment(checkingApptId, checkStatus, attStatus, remarks || undefined);
    
    setCheckingApptId(null);
    setRemarks('');
    alert("Record Synced: Associated Attendance Records Written Successfully!");
  };

  // Categorize appointments
  const upcomingAppts = appointments.filter(a => a.status === 'scheduled')
    .sort((a, b) => new Date(a.scheduledTime).getTime() - new Date(b.scheduledTime).getTime());
    
  const legacyAppts = appointments.filter(a => a.status !== 'scheduled')
    .sort((a, b) => new Date(b.scheduledTime).getTime() - new Date(a.scheduledTime).getTime());

  return (
    <div id="appointments-tab-workspace" className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-fade-in text-slate-800">
      
      {/* 1. LEFT FORM COLUMN: SCHEDULE VISITS */}
      <div id="scheduler-column" className="lg:col-span-5 space-y-4">
        
        {currentUserRole !== 'caregiver' ? (
          <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-3xs">
            <h3 className="text-sm font-black text-slate-950 uppercase tracking-wide flex items-center gap-2 mb-4">
              <CalendarDays className="w-5 h-5 text-indigo-500 hover:scale-105 transition" />
              Book Clinical Session (4.4)
            </h3>

            <form onSubmit={handleScheduleSubmit} className="space-y-4 text-xs">
              
              <div>
                <label className="block text-[10px] uppercase tracking-wider font-bold text-slate-500 mb-1">Target Patient Profile *</label>
                <select 
                  value={selectedClientId}
                  onChange={(e) => setSelectedClientId(e.target.value)}
                  className="w-full p-2.5 border border-slate-200 rounded-xl bg-slate-50 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                >
                  {clients.map(c => (
                    <option key={c.id} value={c.id}>
                      {c.firstName} {c.lastName} ({c.clientIdentifier})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-wider font-bold text-slate-500 mb-1">Assigned Clinical Specialist *</label>
                <select 
                  value={selectedTherapistId}
                  onChange={(e) => setSelectedTherapistId(e.target.value)}
                  className="w-full p-2.5 border border-slate-200 rounded-xl bg-slate-50 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                >
                  {therapists.map(t => (
                    <option key={t.id} value={t.id}>
                      {t.fullName}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] uppercase tracking-wider font-bold text-slate-500 mb-1">Calendar Date &amp; Hours *</label>
                  <input 
                    type="datetime-local" 
                    required
                    value={apptTime}
                    onChange={(e) => setApptTime(e.target.value)}
                    className="w-full p-2 border border-slate-200 rounded-xl focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-wider font-bold text-slate-500 mb-1">Session Duration</label>
                  <select 
                    value={duration} 
                    onChange={(e) => setDuration(parseInt(e.target.value))}
                    className="w-full p-2 border border-slate-200 rounded-xl focus:outline-none"
                  >
                    <option value={30}>30 Minutes</option>
                    <option value={45}>45 Minutes (Default)</option>
                    <option value={60}>60 Minutes</option>
                    <option value={90}>90 Minutes</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-wider font-bold text-slate-500 mb-1">Clinical Reservation Notes</label>
                <textarea 
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Need orthotic walker assistance checks..."
                  className="w-full p-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow-sm transition uppercase tracking-wide text-center"
              >
                Schedule Visit Slot
              </button>

            </form>
          </div>
        ) : (
          <div className="bg-indigo-50 border border-indigo-200 p-5 rounded-xl text-indigo-900 text-xs">
            <h4 className="font-bold flex items-center gap-1.5 mb-1 text-[12px] uppercase">
              <CalendarDays className="w-4.5 h-4.5 text-indigo-600" />
              Slight Reservation Alert
            </h4>
            <p className="leading-relaxed">
              As a parent or guardian, you can view therapy appointments and records live. To schedule or cancel visits, please contact clinic staff coordinates directly.
            </p>
          </div>
        )}

      </div>

      {/* 2. RIGHT TIMELINES COLUMN: BOOKED SCHEDULES & CHECKINS */}
      <div id="appointments-ledger" className="lg:col-span-7 space-y-6">
        
        {/* Core Booked upcoming lists */}
        <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-3xs">
          <h2 className="text-base font-extrabold text-slate-900 mb-4 tracking-tight flex items-center justify-between pb-2 border-b border-slate-100">
            <span>Upcoming Scheduled Appointments</span>
            <span className="text-xs bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded-full font-bold">
              {upcomingAppts.length} sessions
            </span>
          </h2>

          <div className="space-y-4">
            {upcomingAppts.length > 0 ? (
              upcomingAppts.map((appt) => {
                const isSelectedForCheckIn = appt.id === checkingApptId;
                const formattedTime = new Date(appt.scheduledTime).toLocaleTimeString(undefined, {
                  hour: '2-digit', minute: '2-digit'
                });
                const formattedDate = new Date(appt.scheduledTime).toLocaleDateString(undefined, {
                  month: 'short', day: 'numeric', year: 'numeric'
                });

                return (
                  <div key={appt.id} className="p-4 bg-slate-50/60 rounded-xl border border-slate-200 hover:border-slate-300 transition flex flex-col gap-3">
                    <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2">
                      <div>
                        {/* Client details */}
                        <div className="flex items-center gap-1.5">
                          <strong className="text-sm font-bold text-slate-950">
                            {clientMap.get(appt.clientId) || "Patient"}
                          </strong>
                          <span className="font-mono text-[9.5px] bg-slate-200 text-slate-700 font-bold px-1.5 py-0.5 rounded">
                            {identifierMap.get(appt.clientId)}
                          </span>
                        </div>
                        {/* Therapist details */}
                        <div className="flex items-center gap-1 text-[11px] text-slate-500 mt-0.5">
                          <User className="w-3.5 h-3.5 text-indigo-400" />
                          <span className="font-medium">Specialist: {therapistMap.get(appt.therapistId) || "Staff"}</span>
                        </div>
                      </div>

                      {/* Time display */}
                      <span className="text-[11.5px] self-start sm:self-auto bg-white border border-slate-200 p-2 rounded-lg flex items-center gap-1.5 font-bold shadow-3xs">
                        <Clock className="w-3.5 h-3.5 text-slate-400" />
                        {formattedDate} @ {formattedTime} ({appt.durationMinutes}m)
                      </span>
                    </div>

                    {appt.notes && (
                      <p className="text-xs text-slate-600 pl-3.5 border-l border-indigo-300 italic font-normal leading-relaxed">
                        {appt.notes}
                      </p>
                    )}

                    {currentUserRole !== 'caregiver' && (
                      <div className="pt-2 border-t border-slate-200/50 flex justify-end gap-2">
                        {isSelectedForCheckIn ? (
                          <div className="bg-white border rounded-lg p-4 w-full text-xs space-y-3 shadow-3xs border-indigo-200">
                            <h4 className="font-bold text-slate-900 border-b border-slate-100 pb-1.5 mb-1 uppercase tracking-wide">Log Checkout Status</h4>
                            <form onSubmit={handleCheckInSubmit} className="space-y-3">
                              <div className="flex gap-4">
                                <label className="flex items-center gap-1.5 cursor-pointer font-semibold">
                                  <input type="radio" checked={checkStatus === 'attended'} onChange={() => setCheckStatus('attended')} />
                                  Attended (Present)
                                </label>
                                <label className="flex items-center gap-1.5 cursor-pointer font-semibold text-rose-700">
                                  <input type="radio" checked={checkStatus === 'missed'} onChange={() => setCheckStatus('missed')} />
                                  Missed (Absent)
                                </label>
                                <label className="flex items-center gap-1.5 cursor-pointer font-semibold text-amber-700">
                                  <input type="radio" checked={checkStatus === 'rescheduled'} onChange={() => setCheckStatus('rescheduled')} />
                                  Excused / Re-schedule
                                </label>
                              </div>

                              <input 
                                type="text" 
                                value={remarks}
                                onChange={(e) => setRemarks(e.target.value)}
                                placeholder="Write attendance remarks (e.g. Arrived on time, called due to rain delays...)"
                                className="w-full text-xs p-2 border rounded-lg focus:outline-none focus:ring-1 focus:ring-indigo-500 bg-slate-50"
                              />

                              <div className="flex justify-end gap-1.5">
                                <button type="button" onClick={() => setCheckingApptId(null)} className="px-3 py-1 text-slate-500 hover:text-slate-700 hover:scale-102 transition font-medium">Cancel</button>
                                <button type="submit" className="px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-md shadow-3xs">Apply Checkout</button>
                              </div>
                            </form>
                          </div>
                        ) : (
                          <button
                            onClick={() => {
                              setCheckStatus('attended');
                              setCheckingApptId(appt.id);
                            }}
                            className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 transition py-1 px-3.5 border border-indigo-200 hover:border-indigo-400 rounded-lg hover:bg-indigo-50/40"
                          >
                            Checkout Appointment
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                );
              })
            ) : (
              <p className="text-center py-6 text-xs text-slate-400">No upcoming appointments booked. Use the Scheduling form on the left pane to designate one.</p>
            )}
          </div>
        </div>

        {/* Legacy Check Ins Logs */}
        <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-3xs">
          <h2 className="text-base font-extrabold text-slate-900 mb-4 tracking-tight flex items-center justify-between pb-2 border-b border-slate-100">
            <span>Clinical Check-in Registers (attendance_records table)</span>
            <span className="text-xs font-mono bg-slate-100 text-slate-500 px-2 py-0.5 rounded-full font-bold">
              Historical Logs
            </span>
          </h2>

          <div className="space-y-3">
            {legacyAppts.length > 0 ? (
              legacyAppts.map((appt) => {
                let statusBadge = "bg-emerald-50 text-emerald-800 border-emerald-200";
                if (appt.status === 'missed') statusBadge = "bg-rose-50 text-rose-800 border-rose-200";
                else if (appt.status === 'rescheduled') statusBadge = "bg-amber-50 text-amber-800 border-amber-200";
                else if (appt.status === 'cancelled') statusBadge = "bg-slate-50 text-slate-800 border-slate-200";

                return (
                  <div key={appt.id} className="p-3 bg-white border border-slate-100 rounded-xl hover:bg-slate-50/50 flex justify-between items-center text-xs">
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="font-bold text-slate-900">{clientMap.get(appt.clientId)}</span>
                        <span className="font-mono text-[9px] bg-slate-150 text-slate-500 px-1 py-0.5 rounded font-bold">
                          {identifierMap.get(appt.clientId)}
                        </span>
                      </div>
                      <div className="flex text-[10.5px] text-slate-400 mt-1 gap-1">
                        <span>{new Date(appt.scheduledTime).toLocaleDateString(undefined, {month:'short', day:'numeric'})}</span>
                        <span>&bull;</span>
                        <span>Physiologist: {therapistMap.get(appt.therapistId)}</span>
                      </div>
                    </div>

                    <span className={`px-2 py-0.5 rounded-full font-bold text-[10.5px] uppercase border font-semibold ${statusBadge}`}>
                      {appt.status}
                    </span>
                  </div>
                );
              })
            ) : (
              <p className="text-center py-4 text-xs text-slate-300">No checkout registries logged yet.</p>
            )}
          </div>
        </div>

      </div>

    </div>
  );
}
