/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Users, 
  Calendar, 
  Activity, 
  TrendingUp,
  BriefcaseMedical,
  ClipboardCheck,
  Dumbbell,
  MessageSquare,
  ShieldAlert,
  Menu,
  Sparkles,
  Heart,
  FileBadge,
  User as UserIcon,
  LogOut,
  Settings
} from 'lucide-react';

import { ClinicStateStore } from './data';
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

// Importing subcomponents
import Dashboard from './components/Dashboard';
import ClientList from './components/ClientList';
import AssessmentsTab from './components/AssessmentsTab';
import AppointmentsTab from './components/AppointmentsTab';
import HomeExercisesTab from './components/HomeExercisesTab';
import MessagesTab from './components/MessagesTab';

export default function App() {
  // 1. Initialize custom database state coordinator
  const [store] = useState(() => new ClinicStateStore());

  // React state mirroring db tables/views
  const [activeTab, setActiveTab] = useState('dashboard');
  const [users, setUsers] = useState<User[]>(store.users);
  const [caregivers, setCaregivers] = useState<Caregiver[]>(store.caregivers);
  const [clients, setClients] = useState<Client[]>(store.clients);
  const [assessments, setAssessments] = useState<Assessment[]>(store.assessments);
  const [sessions, setSessions] = useState<TherapySession[]>(store.sessions);
  const [appointments, setAppointments] = useState<Appointment[]>(store.appointments);
  const [attendance, setAttendance] = useState<AttendanceRecord[]>(store.attendance);
  const [documents, setDocuments] = useState<Document[]>(store.documents);
  const [homePlans, setHomePlans] = useState<HomeExercisePlan[]>(store.homePlans);
  const [observations, setObservations] = useState<CaregiverObservation[]>(store.observations);
  const [messages, setMessages] = useState<InternalMessage[]>(store.messages);

  // Role simulation state (Default to on-duty therapist Dr. Jane Kamau)
  const [currentUserId, setCurrentUserId] = useState('usr-ther-1');
  const currentUser = React.useMemo(() => {
    return users.find(u => u.id === currentUserId) || users[0];
  }, [users, currentUserId]);

  // Handle Quick Action routing from Dashboard
  const [quickActionShortcut, setQuickActionShortcut] = useState<string | undefined>(undefined);

  // Save changes to localStorage whenever state modifies
  useEffect(() => {
    store.users = users;
    store.caregivers = caregivers;
    store.clients = clients;
    store.assessments = assessments;
    store.sessions = sessions;
    store.appointments = appointments;
    store.attendance = attendance;
    store.documents = documents;
    store.homePlans = homePlans;
    store.observations = observations;
    store.messages = messages;
    store.saveAll();
  }, [users, caregivers, clients, assessments, sessions, appointments, attendance, documents, homePlans, observations, messages, store]);

  // =========================================================================
  // 3. Database CRUD Simulations (Matching MySQL Queries and Triggers)
  // =========================================================================

  // Equivalent to client ingestion & caregiver registration query
  const handleAddNewClient = (
    newClient: Omit<Client, 'id' | 'createdAt'>, 
    newCaregiver?: Omit<Caregiver, 'id' | 'createdAt'>
  ) => {
    let finalCaregiverId = '';

    if (newCaregiver) {
      // 1. Create matching user
      const cgUserUuid = `usr-care-gen-${Date.now()}`;
      const updatedUsers: User[] = [...users, {
        id: cgUserUuid,
        email: newCaregiver.email || `parent-${Date.now()}@test.org`,
        fullName: newCaregiver.fullName,
        phoneNumber: newCaregiver.phoneNumber,
        role: 'caregiver',
        isActive: true,
        createdAt: new Date().toISOString()
      }];
      setUsers(updatedUsers);

      // 2. Commit Caregivers table entry
      finalCaregiverId = `cg-gen-${Date.now()}`;
      const updatedCaregivers: Caregiver[] = [...caregivers, {
        id: finalCaregiverId,
        userId: cgUserUuid,
        ...newCaregiver,
        createdAt: new Date().toISOString()
      }];
      setCaregivers(updatedCaregivers);
    } else {
      finalCaregiverId = newClient.caregiverId;
    }

    // 3. Commit Clients table entry
    const newClientEntry: Client = {
      id: `cls-gen-${Date.now()}`,
      ...newClient,
      caregiverId: finalCaregiverId,
      createdAt: new Date().toISOString()
    };
    setClients([...clients, newClientEntry]);
    setActiveTab('clients');
  };

  // Log active therapist session (MySQL Insert equivalent)
  const handleLogNewSession = (newSession: Omit<TherapySession, 'id' | 'createdAt'>) => {
    const sessionEntry: TherapySession = {
      id: `ses-gen-${Date.now()}`,
      ...newSession,
      createdAt: new Date().toISOString()
    };
    setSessions([...sessions, sessionEntry]);
  };

  // Log baseline Clinical Assessment (Assessments table Insert)
  const handleLogAssessment = (newAss: Omit<Assessment, 'id' | 'createdAt'>) => {
    const assessmentEntry: Assessment = {
      id: `ass-gen-${Date.now()}`,
      ...newAss,
      createdAt: new Date().toISOString()
    };
    setAssessments([...assessments, assessmentEntry]);
  };

  // Update target milestone progress sliders (Measurable goals array in mysql JSON update)
  const handleUpdateGoalProgress = (assessmentId: string, goalId: string, newPercentage: number, newStatus: any) => {
    const nextAssessments = assessments.map(a => {
      if (a.id === assessmentId) {
        const nextGoals = a.measurableGoals.map(g => {
          if (g.id === goalId) {
            return { ...g, progressPercentage: newPercentage, status: newStatus };
          }
          return g;
        });
        return { ...a, measurableGoals: nextGoals };
      }
      return a;
    });
    setAssessments(nextAssessments);
  };

  // Schedule new Appointment Visit
  const handleAddAppointment = (newAppt: Omit<Appointment, 'id' | 'createdAt'>) => {
    const appointmentEntry: Appointment = {
      id: `app-gen-${Date.now()}`,
      ...newAppt,
      createdAt: new Date().toISOString()
    };
    setAppointments([...appointments, appointmentEntry]);
  };

  // Check In and checkout status + insert matching attendance record (MySQL trigger equivalent)
  const handleCheckIn = (
    appointmentId: string, 
    status: any, 
    attendanceStatus?: any, 
    remarks?: string
  ) => {
    // 1. Update active appointments table
    const nextAppts = appointments.map(appt => {
      if (appt.id === appointmentId) {
        return { ...appt, status: status as any };
      }
      return appt;
    });
    setAppointments(nextAppts);

    // 2. Write matching attendance record entry
    const targetAppt = appointments.find(a => a.id === appointmentId);
    if (targetAppt && attendanceStatus) {
      const attEntry: AttendanceRecord = {
        id: `att-gen-${Date.now()}`,
        appointmentId,
        clientId: targetAppt.clientId,
        therapistId: targetAppt.therapistId,
        recordDate: new Date().toISOString().split('T')[0],
        status: attendanceStatus,
        remarks: remarks || '',
        createdAt: new Date().toISOString()
      };
      setAttendance([...attendance, attEntry]);
    }
  };

  // Attach supportive scanned document
  const handleAddDocument = (newDoc: Omit<Document, 'id' | 'uploadedAt'>) => {
    const documentEntry: Document = {
      id: `doc-gen-${Date.now()}`,
      ...newDoc,
      uploadedAt: new Date().toISOString()
    };
    setDocuments([...documents, documentEntry]);
  };

  // Prescribe specialized Home Exercise plans
  const handleAddHomePlan = (newPlan: Omit<HomeExercisePlan, 'id' | 'createdAt'>) => {
    const planEntry: HomeExercisePlan = {
      id: `hp-gen-${Date.now()}`,
      ...newPlan,
      createdAt: new Date().toISOString()
    };
    setHomePlans([...homePlans, planEntry]);
  };

  // Update Active status of exercise plan
  const handleUpdatePlanStatus = (planId: string, status: any) => {
    const nextPlans = homePlans.map(p => {
      if (p.id === planId) {
        return { ...p, status: status as any };
      }
      return p;
    });
    setHomePlans(nextPlans);
  };

  // File qualitative Home Observation comments
  const handleAddObservation = (newObs: Omit<CaregiverObservation, 'id' | 'createdAt'>) => {
    const obsEntry: CaregiverObservation = {
      id: `obs-gen-${Date.now()}`,
      ...newObs,
      createdAt: new Date().toISOString()
    };
    setObservations([...observations, obsEntry]);
  };

  // Send communication messages matching internal_messages
  const handleSendMessage = (receiverId: string, text: string) => {
    const msgEntry: InternalMessage = {
      id: `msg-gen-${Date.now()}`,
      senderId: currentUserId,
      receiverId,
      messageBody: text,
      isRead: false,
      sentAt: new Date().toISOString()
    };
    setMessages([...messages, msgEntry]);
  };

  // =========================================================================
  // 4. Reactive SQL Views Aggregation Calculations
  // =========================================================================

  const calculatedAttendanceRates = React.useMemo(() => {
    return clients.map(c => {
      const clientRecords = attendance.filter(r => r.clientId === c.id);
      const totalSessionsScheduled = clientRecords.length;
      const attendedCount = clientRecords.filter(r => r.status === 'present').length;
      const missedCount = clientRecords.filter(r => r.status === 'absent').length;
      const excusedCount = clientRecords.filter(r => r.status === 'excused').length;
      const attendancePercentage = totalSessionsScheduled > 0 
        ? Math.round((attendedCount / totalSessionsScheduled) * 1000) / 10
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
  }, [clients, attendance]);

  const calculatedTherapistWorkload = React.useMemo(() => {
    const therapistsList = users.filter(u => u.role === 'therapist');
    return therapistsList.map(t => {
      const activeSessions = sessions.filter(s => s.therapistId === t.id).length;
      const activeAssessments = assessments.filter(a => a.therapistId === t.id).length;
      const appts = appointments.filter(ap => ap.therapistId === t.id).length;
      return {
        therapistId: t.id,
        therapistName: t.fullName,
        totalSessionsConducted: activeSessions,
        totalAssessmentsLogged: activeAssessments,
        totalAppointmentsAssigned: appts
      };
    });
  }, [users, sessions, assessments, appointments]);

  // Handle operation workspace triggers
  const handleDashboardQuickAction = (actionType: string) => {
    if (actionType === 'register_client') {
      setActiveTab('clients');
      setQuickActionShortcut('register_client');
    } else if (actionType === 'record_assessment') {
      setActiveTab('assessments');
    } else if (actionType === 'schedule_appointment') {
      setActiveTab('appointments');
    } else if (actionType === 'prescribe_exercises') {
      setActiveTab('exercises');
    }
  };

  // Clear triggers after delegation finished
  const handleClearQuickAction = () => {
    setQuickActionShortcut(undefined);
  };

  return (
    <div id="app-root-container" className="min-h-screen bg-slate-50 flex flex-col font-sans">
      
      {/* A. SYSTEM ROLE-PLAY SWITCHING DESK (For testing MySQL Role RBAC) */}
      <div id="developer-rbac-switcher" className="bg-slate-950 text-white py-2 px-4 flex flex-col sm:flex-row gap-2 items-center justify-between border-b border-rose-500/20 shadow-lg text-[11px] font-mono select-none">
        <div className="flex items-center gap-1.5 text-xs">
          <ShieldAlert className="w-4 h-4 text-rose-500 animate-pulse" />
          <span className="font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-rose-400 to-indigo-300">
            SIMULATION RBAC CONTROL BAR
          </span>
          <span className="text-slate-400">| Toggle user profiles to test database role structures:</span>
        </div>
        
        <div className="flex items-center gap-2">
          {users.map(u => (
            <button
              key={u.id}
              id={`btn-simulation-user-${u.id}`}
              onClick={() => {
                setCurrentUserId(u.id);
                // Redirect on significant switches
                if (u.role === 'caregiver') setActiveTab('exercises');
                else setActiveTab('dashboard');
              }}
              className={`px-3 py-1.5 rounded-md font-bold text-[10.5px] uppercase border transition duration-150 ${
                currentUserId === u.id 
                  ? 'bg-rose-600 border-rose-400 text-white shadow-sm shadow-rose-500/15 font-bold' 
                  : 'bg-slate-900 border-slate-700 text-slate-400 hover:text-slate-200'
              }`}
            >
              {u.fullName.split(' ')[0]} ({u.role})
            </button>
          ))}
        </div>
      </div>

      {/* B. MAIN PLATFORM HEADER RAILS */}
      <header id="main-navigation-header" className="sticky top-0 z-45 bg-white border-b border-slate-150 shadow-3xs px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-gradient-to-br from-teal-500 to-indigo-600 rounded-xl text-white shadow-sm shadow-teal-500/10">
            <BriefcaseMedical className="w-5.5 h-5.5 stroke-[2.2]" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-base font-black text-slate-950 tracking-tight">Doors of Hope Kenya</span>
              <span className="text-[9px] font-black uppercase tracking-wider bg-teal-50 text-teal-700 px-1.5 py-0.5 rounded-full border border-teal-150 ml-1 bg-teal-50/50">
                Clinic HQ
              </span>
            </div>
            <p className="text-[10.5px] text-slate-500 mt-0.5 font-medium">Therapy Clinic Management &amp; Care Progress Portal</p>
          </div>
        </div>

        {/* User Identity widget */}
        <div id="user-on-duty-indicator" className="flex items-center gap-3 bg-slate-50 pl-3.5 pr-2.5 py-1.5 rounded-xl border shadow-3xs">
          <div className="text-right">
            <span className="text-xs font-extrabold text-slate-900 block">{currentUser.fullName}</span>
            <span className="text-[9.5px] text-indigo-600 uppercase tracking-widest block font-bold font-mono text-left sm:text-right">
              {currentUser.role} PRIVILEGES
            </span>
          </div>
          <div className="w-8 h-8 rounded-lg bg-indigo-100 text-indigo-700 flex items-center justify-center font-black text-xs uppercase shadow-3xs">
            {currentUser.fullName.split(' ').map(n=>n[0]).join('')}
          </div>
        </div>
      </header>

      {/* C. PLATFORM VIEW & NAVIGATION PANES */}
      <div id="platform-viewport" className="flex-1 flex flex-col md:flex-row max-w-[1550px] w-full mx-auto">
        
        {/* Navigation Sidebar */}
        <nav id="platform-sidebar" className="md:w-64 bg-white/60 md:bg-white border-b md:border-b-0 md:border-r border-slate-150 p-4 shrink-0 flex flex-row md:flex-col gap-2.5 overflow-x-auto md:overflow-x-visible custom-scrollbar">
          
          <span className="hidden md:block text-[10px] font-black text-slate-400 uppercase tracking-widest px-3 mb-2 pt-2">
            Workspace Panels
          </span>

          {currentUser.role !== 'caregiver' && (
            <button
              id="nav-link-dashboard"
              onClick={() => setActiveTab('dashboard')}
              className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition w-full whitespace-nowrap md:whitespace-normal ${
                activeTab === 'dashboard' 
                  ? 'bg-slate-900 text-white shadow-md' 
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              <Users className="w-4.5 h-4.5" />
              Overview Dashboard
            </button>
          )}

          <button
            id="nav-link-clients"
            onClick={() => {
              setActiveTab('clients');
              handleClearQuickAction();
            }}
            className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition w-full whitespace-nowrap md:whitespace-normal ${
              activeTab === 'clients' 
                ? 'bg-slate-900 text-white shadow-md' 
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            <BriefcaseMedical className="w-4.5 h-4.5" />
            Client Profiles Registry
          </button>

          {currentUser.role !== 'caregiver' && (
            <button
              id="nav-link-assessments"
              onClick={() => setActiveTab('assessments')}
              className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition w-full whitespace-nowrap md:whitespace-normal ${
                activeTab === 'assessments' 
                  ? 'bg-slate-900 text-white shadow-md' 
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              <ClipboardCheck className="w-4.5 h-4.5" />
              Intake Baseline Evaluator
            </button>
          )}

          <button
            id="nav-link-appointments"
            onClick={() => setActiveTab('appointments')}
            className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition w-full whitespace-nowrap md:whitespace-normal ${
              activeTab === 'appointments' 
                ? 'bg-slate-900 text-white shadow-md' 
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            <Calendar className="w-4.5 h-4.5" />
            Appointments Scheduler
          </button>

          <button
            id="nav-link-exercises"
            onClick={() => setActiveTab('exercises')}
            className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition w-full whitespace-nowrap md:whitespace-normal ${
              activeTab === 'exercises' 
                ? 'bg-slate-900 text-white shadow-md' 
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            <Dumbbell className="w-4.5 h-4.5" />
            Home Rehab Plans (4.7)
          </button>

          <button
            id="nav-link-messages"
            onClick={() => setActiveTab('messages')}
            className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition w-full whitespace-nowrap md:whitespace-normal ${
              activeTab === 'messages' 
                ? 'bg-slate-900 text-white shadow-md' 
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            <MessageSquare className="w-4.5 h-4.5" />
            Messaging Desk
          </button>
        </nav>

        {/* Core Workspace Rendering Port */}
        <main id="platform-core-stage" className="flex-1 p-6 md:p-8 max-h-[calc(100vh-140px)] overflow-y-auto custom-scrollbar">
          
          {activeTab === 'dashboard' && currentUser.role !== 'caregiver' && (
            <Dashboard 
              clients={clients}
              sessions={sessions}
              appointments={appointments}
              therapists={users.filter(u => u.role === 'therapist')}
              attendanceRates={calculatedAttendanceRates}
              therapistWorkload={calculatedTherapistWorkload}
              onNavigate={(tab) => {
                setActiveTab(tab);
                handleClearQuickAction();
              }}
              onQuickAction={handleDashboardQuickAction}
            />
          )}

          {activeTab === 'clients' && (
            <ClientList 
              clients={clients}
              caregivers={caregivers}
              assessments={assessments}
              sessions={sessions}
              documents={documents}
              currentUserId={currentUserId}
              currentUserRole={currentUser.role}
              onAddClient={handleAddNewClient}
              onAddSession={handleLogNewSession}
              onAddDocument={handleAddDocument}
              openActionType={quickActionShortcut}
              onClearQuickAction={handleClearQuickAction}
            />
          )}

          {activeTab === 'assessments' && currentUser.role !== 'caregiver' && (
            <AssessmentsTab 
              assessments={assessments}
              clients={clients}
              therapists={users.filter(u => u.role === 'therapist')}
              currentUserId={currentUserId}
              onAddAssessment={handleLogAssessment}
              onUpdateGoalProgress={handleUpdateGoalProgress}
            />
          )}

          {activeTab === 'appointments' && (
            <AppointmentsTab 
              appointments={appointments}
              clients={clients}
              therapists={users.filter(u => u.role === 'therapist')}
              currentUserRole={currentUser.role}
              onAddAppointment={handleAddAppointment}
              onCheckInAppointment={handleCheckIn}
            />
          )}

          {activeTab === 'exercises' && (
            <HomeExercisesTab 
              homePlans={homePlans}
              observations={observations}
              clients={clients}
              therapists={users.filter(u => u.role === 'therapist')}
              currentUserRole={currentUser.role}
              associatedClientId={currentUser.role === 'caregiver' ? 'cls-1' : undefined} // Emmanuel (default for Grace Atieno)
              onAddHomePlan={handleAddHomePlan}
              onAddObservation={handleAddObservation}
              onUpdatePlanStatus={handleUpdatePlanStatus}
            />
          )}

          {activeTab === 'messages' && (
            <MessagesTab 
              messages={messages}
              users={users}
              currentUserId={currentUserId}
              onSendMessage={handleSendMessage}
            />
          )}

        </main>

      </div>

    </div>
  );
}
