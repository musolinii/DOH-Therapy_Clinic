/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { 
  loadDatabase, 
  saveDatabase,
  safeRemoveItem
} from "./data";
import { 
  Client, 
  Therapist, 
  DailySession, 
  PediatricInitialAssessment, 
  Appointment, 
  Caregiver 
} from "./types";

// Import custom sub-components
import Dashboard from "./components/Dashboard";
import ClientsList from "./components/ClientsList";
import SessionLogger from "./components/SessionLogger";
import PediatricAssessmentForm from "./components/PediatricAssessmentForm";
import Scheduler from "./components/Scheduler";

import { 
  Stethoscope, 
  Users, 
  ClipboardList, 
  FileSignature, 
  Calendar, 
  RefreshCw,
  Heart,
  ChevronDown,
  LayoutDashboard
} from "lucide-react";

import dohLogo from "../assets/DOHlogo.svg";

export default function App() {
  const [dbState, setDbState] = useState(() => loadDatabase());
  const [activeTab, setActiveTab] = useState<"dashboard" | "clients" | "sessions" | "assessments" | "schedule">("dashboard");
  const [activeTherapistId, setActiveTherapistId] = useState<number>(101);
  
  const [openClientAddModal, setOpenClientAddModal] = useState(false);
  const [openSessionAddModal, setOpenSessionAddModal] = useState(false);
  const [openApptAddModal, setOpenApptAddModal] = useState(false);
  const [targetClientId, setTargetClientId] = useState<number | null>(null);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);

  useEffect(() => {
    saveDatabase(dbState);
  }, [dbState]);

  const activeTherapistProfile = dbState.therapists.find(t => t.id === activeTherapistId) || dbState.therapists[0];

  const handleAddClient = (clientData: Partial<Client> & { caregiver: Partial<Caregiver> }) => {
    const nextClientId = Math.max(...dbState.clients.map(c => c.id), 300) + 1;
    const nextCaregiverId = Math.max(...dbState.caregivers.map(c => c.id), 200) + 1;
    const year = new Date().getFullYear();
    const formattedClientNum = `CL-${year}-00${nextClientId - 300}`;

    const newClientObj: Client = {
      id: nextClientId,
      client_num: formattedClientNum,
      first_name: clientData.first_name || "Unknown",
      last_name: clientData.last_name || "Client",
      date_of_birth: clientData.date_of_birth || "2020-01-01",
      gender: clientData.gender || "Male",
      religion: clientData.religion || null,
      residence: clientData.residence || null,
      date_of_entry: new Date().toISOString().split("T")[0],
      photograph_url: null,
      diagnosis: clientData.diagnosis || null,
      chief_complaint: clientData.chief_complaint || null,
      created_at: new Date().toISOString()
    };

    const newCaregiverObj: Caregiver = {
      id: nextCaregiverId,
      user_id: null,
      first_name: clientData.caregiver.first_name || "Unknown",
      last_name: clientData.caregiver.last_name || "Caregiver",
      phone_number: clientData.caregiver.phone_number || "",
      occupation: clientData.caregiver.occupation || null,
      relationship_to_client: clientData.caregiver.relationship_to_client || "Guardian",
      created_at: new Date().toISOString()
    };

    setDbState(prev => ({
      ...prev,
      clients: [...prev.clients, newClientObj],
      caregivers: [...prev.caregivers, newCaregiverObj],
      clientCaregiver: [...prev.clientCaregiver, { client_id: nextClientId, caregiver_id: nextCaregiverId }]
    }));
  };

  const handleEditClient = (clientId: number, updatedFields: Partial<Client>) => {
    setDbState(prev => ({
      ...prev,
      clients: prev.clients.map(c => c.id === clientId ? { ...c, ...updatedFields } : c)
    }));
  };

  const handleAddSession = (sessionData: Omit<DailySession, "id">) => {
    const nextSessionId = Math.max(...dbState.dailySessions.map(s => s.id), 400) + 1;
    const newSessionObj: DailySession = { id: nextSessionId, ...sessionData };
    setDbState(prev => ({ ...prev, dailySessions: [...prev.dailySessions, newSessionObj] }));
  };

  const handleAddAssessment = (assessmentData: Omit<PediatricInitialAssessment, "id" | "created_at">) => {
    const nextAssessmentId = Math.max(...dbState.pediatricAssessments.map(pa => pa.id), 500) + 1;
    const newAssessmentObj: PediatricInitialAssessment = {
      id: nextAssessmentId,
      created_at: new Date().toISOString(),
      ...assessmentData
    };
    setDbState(prev => ({ ...prev, pediatricAssessments: [...prev.pediatricAssessments, newAssessmentObj] }));
  };

  const handleAddAppointment = (apptData: Omit<Appointment, "id" | "status" | "created_at">) => {
    const nextApptId = Math.max(...dbState.appointments.map(a => a.id), 600) + 1;
    const newApptObj: Appointment = {
      id: nextApptId,
      status: "scheduled",
      created_at: new Date().toISOString(),
      ...apptData
    };
    setDbState(prev => ({ ...prev, appointments: [...prev.appointments, newApptObj] }));
  };

  const handleUpdateApptStatus = (apptId: number, status: "completed" | "cancelled" | "scheduled") => {
    setDbState(prev => ({
      ...prev,
      appointments: prev.appointments.map(a => a.id === apptId ? { ...a, status } : a)
    }));
  };

  const handleQuickAction = (action: string) => {
    if (action === "register-client") {
      setOpenClientAddModal(true);
      setActiveTab("clients");
      setTargetClientId(null);
    } else if (action === "log-session") {
      setOpenSessionAddModal(true);
      setActiveTab("sessions");
    } else if (action === "new-assessment") {
      setActiveTab("assessments");
    } else if (action === "schedule-appt") {
      setOpenApptAddModal(true);
      setActiveTab("schedule");
    }
  };

  const handleFormNavigation = (tab: "clients" | "sessions" | "assessments" | "schedule") => {
    setActiveTab(tab);
  };

  const handleClearDemoData = () => {
    if (confirm("Reset clinical databases back to default practice values? All custom edits will be safely flushed.")) {
      safeRemoveItem("therapy_management_db_v1");
      setDbState(loadDatabase());
      setActiveTab("dashboard");
    }
  };

  const navItems = [
    { id: "dashboard", label: "Hub", icon: <LayoutDashboard className="h-5 w-5" /> },
    { id: "clients", label: "Clients", icon: <Users className="h-5 w-5" /> },
    { id: "sessions", label: "Notes", icon: <ClipboardList className="h-5 w-5" /> },
    { id: "assessments", label: "Assess", icon: <FileSignature className="h-5 w-5" /> },
    { id: "schedule", label: "Plan", icon: <Calendar className="h-5 w-5" /> },
  ] as const;

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f0f4f8] via-[#e2e8f0] to-[#f1f5f9] flex flex-col font-sans text-slate-950 antialiased" id="therapy-management-app">

      {/* ── Global Header ─────────────────────────────────────────── */}
      <header className="sticky top-0 z-40 w-full border-b border-white/25 bg-white/40 backdrop-blur-xl shadow-xs prints-hidden" id="app-global-header">
        <div className="flex h-14 sm:h-16 items-center justify-between px-3 sm:px-6">

          {/* Branding */}
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <img src={dohLogo} alt="Doors of Hope Logo" className="h-8 sm:h-10 w-auto object-contain shrink-0" />
            <div className="min-w-0">
              <span className="text-[10px] sm:text-xs font-bold text-violet-700 tracking-wider block font-mono leading-none">Doors of Hope</span>
              <span className="text-sm sm:text-base font-extrabold text-slate-900 leading-tight truncate block">Clinic Manager</span>
            </div>
          </div>

          {/* Right Controls */}
          <div className="flex items-center gap-2 sm:gap-4 shrink-0">

            {/* Reset DB — icon-only on mobile */}
            <button
              onClick={handleClearDemoData}
              title="Reset databases to default demo patients"
              className="flex items-center gap-1.5 rounded-lg border border-white/40 bg-white/30 hover:bg-white/60 text-slate-600 text-[10px] font-mono font-semibold transition-colors shadow-xs px-2 py-2 sm:px-3 sm:py-1.5"
            >
              <RefreshCw className="h-3.5 w-3.5 shrink-0" />
              <span className="hidden sm:inline">Reset DB</span>
            </button>

            {/* Staff Profile Picker */}
            <div className="relative">
              <button
                onClick={() => setShowProfileDropdown(!showProfileDropdown)}
                className="inline-flex items-center gap-2 bg-white/40 backdrop-blur-md hover:bg-white/60 px-2 sm:px-3 py-2 rounded-lg border border-white/40 text-left text-xs transition-colors"
                id="staff-profile-pill"
              >
                <div className="h-7 w-7 rounded-md bg-violet-600 font-sans text-white font-bold flex items-center justify-center text-xs uppercase shadow-inner shrink-0">
                  {activeTherapistProfile.first_name[0]}{activeTherapistProfile.last_name[0]}
                </div>
                <div className="hidden sm:block">
                  <p className="font-bold text-slate-800 leading-tight text-xs">Dr. {activeTherapistProfile.first_name} {activeTherapistProfile.last_name}</p>
                  <p className="text-[10px] text-slate-500 font-semibold truncate leading-none mt-0.5 max-w-[120px]">{activeTherapistProfile.specialization?.split(" & ")[0]}</p>
                </div>
                <ChevronDown className="h-3 w-3 text-slate-500" />
              </button>

              {showProfileDropdown && (
                <div
                  className="absolute right-0 mt-2 w-52 rounded-xl border border-white/30 bg-white/80 backdrop-blur-xl p-2 shadow-xl z-50"
                  onMouseLeave={() => setShowProfileDropdown(false)}
                >
                  <p className="px-3 py-1.5 text-[10px] uppercase font-bold text-slate-400">Switch Practitioner</p>
                  <div className="space-y-1">
                    {dbState.therapists.map(t => (
                      <button
                        key={t.id}
                        onClick={() => { setActiveTherapistId(t.id); setShowProfileDropdown(false); }}
                        className={`w-full text-left px-3 py-2.5 rounded-lg text-xs font-semibold block transition-all ${
                          activeTherapistId === t.id
                            ? "bg-violet-50 border border-violet-200/50 text-violet-900 font-bold shadow-xs"
                            : "text-slate-700 hover:bg-white/60 hover:text-slate-900"
                        }`}
                      >
                        Dr. {t.first_name} {t.last_name}
                        <span className="block text-[10px] text-slate-400 font-normal mt-0.5 truncate">{t.specialization}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* ── Main Layout ───────────────────────────────────────────── */}
      <div className="flex-1 flex overflow-hidden" id="main-content-layout">

        {/* Desktop Sidebar */}
        <aside className="w-56 lg:w-64 border-r border-white/20 bg-white/40 backdrop-blur-xl shrink-0 p-4 hidden md:flex flex-col prints-hidden" id="navigation-sidebar">
          <nav className="space-y-1 font-sans flex-1" id="desktop-sidebar-nav">
            {navItems.map(item => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  if (item.id === "clients") setTargetClientId(null);
                }}
                className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-xl text-left text-sm font-semibold transition-all border ${
                  activeTab === item.id
                    ? "bg-white/65 border-white/60 text-violet-900 shadow-sm"
                    : "text-slate-600 hover:bg-white/40 border-transparent hover:border-white/25 hover:text-slate-900"
                }`}
              >
                <span className={activeTab === item.id ? "text-violet-600" : "text-slate-400"}>{item.icon}</span>
                {item.label === "Hub" ? "Practice Hub" :
                 item.label === "Clients" ? "Client Directory" :
                 item.label === "Notes" ? "Treatment Notes" :
                 item.label === "Assess" ? "Pediatric Assessments" :
                 "Session Planner"}
              </button>
            ))}
          </nav>

          <div className="pt-4 border-t border-white/30 mt-4">
            <div className="bg-white/30 backdrop-blur-md rounded-xl p-3 border border-white/45 shadow-2xs">
              <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1">
                <Heart className="h-3 w-3 text-rose-500 fill-rose-500 animate-pulse" /> Caregiver Bonded
              </h4>
              <p className="text-[11px] text-slate-500 mt-1 font-sans">All registered patients hold linked caregiver details and phone coordinates.</p>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto p-3 sm:p-5 md:p-6 lg:p-8" id="dynamic-main-stage">
          {activeTab === "dashboard" && (
            <Dashboard
              clientsCount={dbState.clients.length}
              sessionsCount={dbState.dailySessions.length}
              upcomingAppts={dbState.appointments}
              clients={dbState.clients}
              therapists={dbState.therapists}
              activeTherapist={activeTherapistProfile}
              onNavigate={handleFormNavigation}
              onQuickAction={handleQuickAction}
            />
          )}
          {activeTab === "clients" && (
            <ClientsList
              clients={dbState.clients}
              caregivers={dbState.caregivers}
              clientCaregiverLinks={dbState.clientCaregiver}
              dailySessions={dbState.dailySessions}
              pediatricAssessments={dbState.pediatricAssessments}
              onAddClient={handleAddClient}
              onEditClient={handleEditClient}
              onInitiateSession={(id) => { setTargetClientId(id); setOpenSessionAddModal(true); setActiveTab("sessions"); }}
              onInitiateAssessment={(id) => { setTargetClientId(id); setActiveTab("assessments"); }}
              selectedClientId={targetClientId}
              setSelectedClientId={setTargetClientId}
              openAddModal={openClientAddModal}
              setOpenAddModal={setOpenClientAddModal}
            />
          )}
          {activeTab === "sessions" && (
            <SessionLogger
              sessions={dbState.dailySessions}
              clients={dbState.clients}
              therapists={dbState.therapists}
              activeTherapistId={activeTherapistId}
              onAddSession={handleAddSession}
              openAddModal={openSessionAddModal}
              setOpenAddModal={setOpenSessionAddModal}
              initialSelectedClientId={targetClientId}
            />
          )}
          {activeTab === "assessments" && (
            <PediatricAssessmentForm
              assessments={dbState.pediatricAssessments}
              clients={dbState.clients}
              therapists={dbState.therapists}
              activeTherapistId={activeTherapistId}
              onAddAssessment={handleAddAssessment}
              initialSelectedClientId={targetClientId}
            />
          )}
          {activeTab === "schedule" && (
            <Scheduler
              appointments={dbState.appointments}
              clients={dbState.clients}
              therapists={dbState.therapists}
              activeTherapistId={activeTherapistId}
              onAddAppointment={handleAddAppointment}
              onUpdateApptStatus={handleUpdateApptStatus}
              openAddModal={openApptAddModal}
              setOpenAddModal={setOpenApptAddModal}
              initialSelectedClientId={targetClientId}
            />
          )}
        </main>
      </div>

      {/* ── Mobile Bottom Navigation ──────────────────────────────── */}
      <footer
        className="bg-white/60 backdrop-blur-xl border-t border-white/30 flex md:hidden items-stretch justify-around px-1 sticky bottom-0 z-40 shadow-lg prints-hidden pb-safe"
        id="mobile-nav-bar"
        style={{ paddingBottom: "max(env(safe-area-inset-bottom, 0px), 4px)" }}
      >
        {navItems.map(item => (
          <button
            key={item.id}
            onClick={() => {
              setActiveTab(item.id);
              if (item.id === "clients") setTargetClientId(null);
            }}
            className={`flex flex-col items-center justify-center gap-0.5 py-2 flex-1 min-h-[56px] rounded-xl transition-all mx-0.5 my-1 ${
              activeTab === item.id
                ? "text-violet-700 bg-violet-50/80 border border-violet-200/50 shadow-xs font-bold"
                : "text-slate-500 hover:text-violet-600 font-medium"
            }`}
          >
            <span className={activeTab === item.id ? "text-violet-600" : "text-slate-400"}>{item.icon}</span>
            <span className="text-[10px] leading-none">{item.label}</span>
          </button>
        ))}
      </footer>
    </div>
  );
}
