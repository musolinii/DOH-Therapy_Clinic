/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  BriefcaseMedical, 
  Plus, 
  Search, 
  User, 
  Calendar, 
  Sparkles,
  ChevronRight, 
  Clipboard, 
  Activity, 
  FileText, 
  FolderOpen,
  Eye, 
  Upload,
  AlertCircle,
  Stethoscope,
  HeartHandshake,
  CheckCircle,
  FileBadge
} from 'lucide-react';
import { Client, Caregiver, Assessment, TherapySession, Document, DocumentType, UserRole } from '../types';

interface ClientListProps {
  clients: Client[];
  caregivers: Caregiver[];
  assessments: Assessment[];
  sessions: TherapySession[];
  documents: Document[];
  currentUserId: string;
  currentUserRole: UserRole;
  onAddClient: (newClient: Omit<Client, 'id' | 'createdAt'>, newCaregiver?: Omit<Caregiver, 'id' | 'createdAt'>) => void;
  onAddSession: (session: Omit<TherapySession, 'id' | 'createdAt'>) => void;
  onAddDocument: (doc: Omit<Document, 'id' | 'uploadedAt'>) => void;
  openActionType?: string; // Quick action shortcut trigger
  onClearQuickAction?: () => void;
}

export default function ClientList({
  clients,
  caregivers,
  assessments,
  sessions,
  documents,
  currentUserId,
  currentUserRole,
  onAddClient,
  onAddSession,
  onAddDocument,
  openActionType,
  onClearQuickAction
}: ClientListProps) {
  
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDiagnosis, setSelectedDiagnosis] = useState('all');
  const [selectedClientId, setSelectedClientId] = useState<string | null>(clients[0]?.id || null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showLogSessionModal, setShowLogSessionModal] = useState(false);
  const [showDocUploadModal, setShowDocUploadModal] = useState(false);

  // Form states for New Client
  const [cliId, setCliId] = useState(`DOHK-2026-${String(clients.length + 1).padStart(3, '0')}`);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [dob, setDob] = useState('2019-01-01');
  const [gender, setGender] = useState<'male' | 'female' | 'other'>('male');
  const [diagnosis, setDiagnosis] = useState('');
  const [schoolInfo, setSchoolInfo] = useState('');
  const [referralSrc, setReferralSrc] = useState('');
  const [medHistory, setMedHistory] = useState('');
  
  // Caregiver selection or creation
  const [caregiverOption, setCaregiverOption] = useState<'select' | 'new'>('select');
  const [selectedCaregiverId, setSelectedCaregiverId] = useState(caregivers[0]?.id || '');
  
  // New Caregiver details
  const [cgName, setCgName] = useState('');
  const [cgRel, setCgRel] = useState('Mother');
  const [cgPhone, setCgPhone] = useState('');
  const [cgEmail, setCgEmail] = useState('');
  const [cgAddress, setCgAddress] = useState('');

  // Form states for Logging Session
  const [sessionTherapyType, setSessionTherapyType] = useState('Physiotherapy');
  const [sessionActivities, setSessionActivities] = useState('');
  const [sessionProgress, setSessionProgress] = useState('');
  const [sessionChallenges, setSessionChallenges] = useState('');
  const [sessionRecs, setSessionRecs] = useState('');

  // Form states for Uploading doc
  const [docType, setDocType] = useState<DocumentType>('evaluation');
  const [docName, setDocName] = useState('');
  const [docNotes, setDocNotes] = useState('');

  // Trigger quick actions if asked
  React.useEffect(() => {
    if (openActionType === 'register_client') {
      setCliId(`DOHK-2026-${String(clients.length + 1).padStart(3, '0')}`);
      setShowAddModal(true);
      if (onClearQuickAction) onClearQuickAction();
    } else if (openActionType === 'record_assessment') {
      // Handled by parent or default to alerts setup
      if (onClearQuickAction) onClearQuickAction();
    } else if (openActionType === 'record_session') {
      setShowLogSessionModal(true);
      if (onClearQuickAction) onClearQuickAction();
    }
  }, [openActionType, clients.length, onClearQuickAction]);

  // Handle Client Submission
  const handleClientSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName || !lastName || !diagnosis) {
      alert("Please fill in first name, last name and clinical diagnosis.");
      return;
    }

    if (caregiverOption === 'select' && !selectedCaregiverId) {
      alert("Please select a valid caregiver on record.");
      return;
    }

    if (caregiverOption === 'new' && (!cgName || !cgPhone)) {
      alert("Please write the new caregiver's name and contact phone.");
      return;
    }

    const payloadClient: Omit<Client, 'id' | 'createdAt'> = {
      clientIdentifier: cliId,
      firstName,
      lastName,
      dateOfBirth: dob,
      gender,
      photographUrl: gender === 'female' 
        ? 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=200&auto=format&fit=crop'
        : 'https://images.unsplash.com/photo-1544717305-2782549b5136?w=200&auto=format&fit=crop',
      disabilityOrDiagnosis: diagnosis,
      schoolInformation: schoolInfo || "Not Enrolled",
      referralSource: referralSrc || "Self-referred",
      medicalHistory: medHistory || "No additional acute medical history logged on ingestion.",
      caregiverId: caregiverOption === 'select' ? selectedCaregiverId : ''  // Handled by callback
    };

    let payloadCaregiver: Omit<Caregiver, 'id' | 'createdAt'> | undefined = undefined;
    if (caregiverOption === 'new') {
      payloadCaregiver = {
        fullName: cgName,
        relationshipToClient: cgRel,
        phoneNumber: cgPhone,
        email: cgEmail,
        address: cgAddress
      };
    }

    onAddClient(payloadClient, payloadCaregiver);
    setShowAddModal(false);
    
    // Reset forms
    setFirstName('');
    setLastName('');
    setDiagnosis('');
    setSchoolInfo('');
    setReferralSrc('');
    setMedHistory('');
    setCgName('');
    setCgPhone('');
  };

  // Handle Session Logging Submit
  const handleSessionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedClientId) return;
    if (!sessionActivities || !sessionProgress) {
      alert("Please enter the specific therapy activities conducted and progress findings.");
      return;
    }

    onAddSession({
      clientId: selectedClientId,
      therapistId: currentUserId,
      sessionDate: new Date().toISOString().split('T')[0],
      therapyType: sessionTherapyType,
      activitiesConducted: sessionActivities,
      progressObserved: sessionProgress,
      challengesIdentified: sessionChallenges || undefined,
      recommendations: sessionRecs || undefined
    });

    setShowLogSessionModal(false);
    // Reset forms
    setSessionActivities('');
    setSessionProgress('');
    setSessionChallenges('');
    setSessionRecs('');
  };

  // Handle Document Upload
  const handleDocSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedClientId) return;
    if (!docName) {
      alert("Please provide a file name.");
      return;
    }

    onAddDocument({
      clientId: selectedClientId,
      uploadedBy: currentUserId,
      docType: docType,
      fileName: docName.endsWith('.pdf') ? docName : `${docName}.pdf`,
      fileUrl: '#mock_secure_url',
      notes: docNotes || undefined
    });

    setShowDocUploadModal(false);
    setDocName('');
    setDocNotes('');
  };

  // Filtering Logic
  const filteredClients = clients.filter(c => {
    const fullName = `${c.firstName} ${c.lastName}`.toLowerCase();
    const matchesSearch = fullName.includes(searchTerm.toLowerCase()) || 
                          c.clientIdentifier.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          c.disabilityOrDiagnosis.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (selectedDiagnosis === 'all') return matchesSearch;
    return matchesSearch && c.disabilityOrDiagnosis.toLowerCase().includes(selectedDiagnosis.toLowerCase());
  });

  const selectedClient = clients.find(c => c.id === selectedClientId);
  const selectedCaregiver = selectedClient 
    ? caregivers.find(cg => cg.id === selectedClient.caregiverId)
    : null;

  const clientAssessments = selectedClientId 
    ? assessments.filter(a => a.clientId === selectedClientId)
    : [];

  const clientSessions = selectedClientId 
    ? sessions.filter(s => s.clientId === selectedClientId).sort((a,b) => b.sessionDate.localeCompare(a.sessionDate))
    : [];

  const clientDocuments = selectedClientId 
    ? documents.filter(d => d.clientId === selectedClientId)
    : [];

  return (
    <div id="client-list-workspace" className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-fade-in text-slate-800">
      
      {/* LEFT COLUMN: CLIENT DIRECTORY & SEARCH */}
      <div id="clients-index-pane" className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-4 flex flex-col h-[calc(100vh-140px)] min-h-[500px]">
        
        <div className="flex justify-between items-center mb-4">
          <div>
            <h2 className="text-base font-extrabold text-slate-900 tracking-tight">Active Client Ledger</h2>
            <p className="text-xs text-slate-500">Directory matching database identifier indexing</p>
          </div>
          {currentUserRole !== 'caregiver' && (
            <button 
              id="btn-add-client-modal"
              onClick={() => {
                setCliId(`DOHK-2026-${String(clients.length + 1).padStart(3, '0')}`);
                setShowAddModal(true);
              }}
              className="p-2 bg-teal-600 hover:bg-teal-700 text-white rounded-lg transition"
              title="Add Client"
            >
              <Plus className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Filters and Inputs */}
        <div className="space-y-2 mb-4">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
            <input 
              id="client-search-input"
              type="text"
              placeholder="Search by name, ID, diagnosis..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-3 py-2 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-teal-500 focus:outline-none"
            />
          </div>

          <select 
            id="diagnosis-filter-select"
            value={selectedDiagnosis}
            onChange={(e) => setSelectedDiagnosis(e.target.value)}
            className="w-full border border-slate-200 rounded-xl p-2 text-xs focus:ring-2 focus:ring-teal-500 focus:outline-none bg-slate-50 font-medium"
          >
            <option value="all">Diagnosis Category: All</option>
            <option value="cerebral">Cerebral Palsy</option>
            <option value="autism">Autism Spectrum Disorder</option>
            <option value="down">Down Syndrome</option>
          </select>
        </div>

        {/* Directory Scrolling List */}
        <div id="client-scroller" className="flex-1 overflow-y-auto space-y-2 pr-1 custom-scrollbar">
          {filteredClients.length > 0 ? (
            filteredClients.map((client) => {
              const isSelected = client.id === selectedClientId;
              return (
                <button
                  key={client.id}
                  id={`btn-client-select-${client.id}`}
                  onClick={() => setSelectedClientId(client.id)}
                  className={`w-full text-left p-3 rounded-xl border flex items-center justify-between transition group duration-200 ${
                    isSelected 
                      ? 'border-teal-500 bg-teal-50/60 shadow-xs' 
                      : 'border-slate-100 bg-white hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <img 
                      src={client.photographUrl} 
                      alt={client.firstName} 
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1544717305-2782549b5136?w=200";
                      }}
                      className="w-10 h-10 object-cover rounded-full border border-slate-200"
                    />
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="font-bold text-xs text-slate-900 group-hover:text-teal-700 transition">
                          {client.firstName} {client.lastName}
                        </span>
                        <span className={`w-1.5 h-1.5 rounded-full ${client.gender === 'male' ? 'bg-sky-500' : 'bg-pink-500'}`} />
                      </div>
                      <span className="text-[10px] font-bold text-slate-500 block uppercase font-mono tracking-wider mt-0.5">
                        {client.clientIdentifier}
                      </span>
                      <p className="text-[10.5px] text-slate-500 truncate mt-0.5 max-w-[170px] font-medium">
                        {client.disabilityOrDiagnosis}
                      </p>
                    </div>
                  </div>
                  <ChevronRight className={`w-4 h-4 transition ${isSelected ? 'text-teal-600 translate-x-1' : 'text-slate-300'}`} />
                </button>
              );
            })
          ) : (
            <div className="text-center py-12 text-slate-400 text-xs">
              <AlertCircle className="w-8 h-8 mx-auto text-slate-300 mb-2" />
              No matching profiles found
            </div>
          )}
        </div>
      </div>

      {/* RIGHT COLUMN: CORE PROFILE & RECORD TIMELINE */}
      <div id="client-history-pane" className="lg:col-span-8 flex flex-col gap-6">
        
        {selectedClient ? (
          <>
            {/* Header Widget */}
            <div id="profile-summary-header" className="bg-white border border-slate-200 rounded-2xl p-6 shadow-3xs flex flex-col sm:flex-row gap-5 items-start sm:items-center justify-between">
              <div className="flex items-center gap-4">
                <img 
                  src={selectedClient.photographUrl} 
                  alt={selectedClient.firstName}
                  className="w-18 h-18 object-cover rounded-2xl border-2 border-slate-200 shadow-sm"
                />
                <div>
                  <div className="flex items-center gap-2">
                    <h1 className="text-lg font-black text-slate-900">
                      {selectedClient.firstName} {selectedClient.lastName}
                    </h1>
                    <span className="font-mono text-[10.5px] bg-slate-100 text-slate-600 font-bold px-2 py-0.5 rounded border border-slate-200/60">
                      {selectedClient.clientIdentifier}
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-teal-600 mt-1 flex items-center gap-1.5">
                    <Stethoscope className="w-3.5 h-3.5" />
                    {selectedClient.disabilityOrDiagnosis}
                  </p>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    Born: {new Date(selectedClient.dateOfBirth).toLocaleDateString(undefined, {month: 'long', day: 'numeric', year: 'numeric'})}
                  </p>
                </div>
              </div>

              {currentUserRole !== 'caregiver' && (
                <div className="flex items-center gap-2 self-stretch sm:self-auto justify-end">
                  <button
                    id="btn-log-session-trigger"
                    onClick={() => setShowLogSessionModal(true)}
                    className="flex-1 sm:flex-initial flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition shadow-sm"
                  >
                    <Activity className="w-4 h-4" />
                    Log Therapy Note
                  </button>
                  <button
                    id="btn-upload-doc-trigger"
                    onClick={() => setShowDocUploadModal(true)}
                    className="p-2.5 text-slate-700 hover:text-teal-700 hover:bg-teal-50/60 border border-slate-200 hover:border-teal-300 rounded-xl transition bg-white"
                    title="Upload Medical Records"
                  >
                    <Upload className="w-4.5 h-4.5" />
                  </button>
                </div>
              )}
            </div>

            {/* Complete Bio / Intake Record */}
            <div id="profile-bio-card" className="bg-white border border-slate-200 rounded-2xl p-6 shadow-3xs">
              <h3 className="text-xs font-black uppercase tracking-wider text-slate-500 mb-4 flex items-center gap-2 pb-2 border-b border-slate-100">
                <FileText className="w-4 h-4 text-teal-600" />
                Ingestion Details &amp; Bio Information
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                <div className="space-y-3.5 text-xs text-slate-700">
                  <p>
                    <strong className="text-slate-500 uppercase text-[10.5px] block font-bold mb-0.5">Medical History Summary:</strong>
                    <span className="leading-relaxed font-normal bg-slate-50 p-2.5 rounded-xl border border-dotted border-slate-200 block">
                      {selectedClient.medicalHistory || "None logged"}
                    </span>
                  </p>
                  <p>
                    <strong className="text-slate-500 uppercase text-[10.5px] block font-bold mb-0.5">Referral Pipeline Source:</strong>
                    <span className="font-medium inline-block bg-teal-50 text-teal-800 px-3 py-1 rounded-full text-[10.5px]">
                      {selectedClient.referralSource || "Self-referred"}
                    </span>
                  </p>
                  <p>
                    <strong className="text-slate-500 uppercase text-[10.5px] block font-bold mb-0.5">Integrative Education / School:</strong>
                    <span className="font-medium text-slate-800 bg-slate-100 px-2.5 py-1 rounded-md block border border-slate-200/50 mt-1 text-[11px]">
                      {selectedClient.schoolInformation || "Not enrolled"}
                    </span>
                  </p>
                </div>

                <div className="space-y-3.5 text-xs text-slate-700 border-t md:border-t-0 md:border-l border-slate-100 md:pl-6">
                  {selectedCaregiver ? (
                    <>
                      <div className="p-4 bg-teal-50/40 rounded-xl border border-teal-200/80">
                        <h4 className="flex items-center gap-1.5 font-black text-xs text-teal-900 mb-3 uppercase tracking-wider">
                          <HeartHandshake className="w-4 h-4 text-teal-600" />
                          Primary Caregiver Profile (Caregivers Table)
                        </h4>
                        <div className="space-y-2 text-slate-700">
                          <p>
                            <span className="text-slate-400 font-medium">Name:</span>{' '}
                            <strong className="text-slate-900 font-bold">{selectedCaregiver.fullName}</strong>
                          </p>
                          <p>
                            <span className="text-slate-400 font-medium">Relationship:</span>{' '}
                            <span className="bg-white border border-slate-200 px-2 py-0.5 rounded-md font-semibold text-slate-800">
                              {selectedCaregiver.relationshipToClient}
                            </span>
                          </p>
                          <p>
                            <span className="text-slate-400 font-medium">Telephone Address:</span>{' '}
                            <strong className="text-slate-900">{selectedCaregiver.phoneNumber}</strong>
                          </p>
                          {selectedCaregiver.address && (
                            <p>
                              <span className="text-slate-400 font-medium">Resident:</span>{' '}
                              <span className="text-slate-600 italic block mt-0.5">{selectedCaregiver.address}</span>
                            </p>
                          )}
                        </div>
                      </div>
                    </>
                  ) : (
                    <div className="text-slate-400 text-xs text-center py-6 flex flex-col justify-center items-center">
                      <Users className="w-8 h-8 text-slate-300 mb-1" />
                      Loading caregiver metadata...
                    </div>
                  )}
                </div>

              </div>
            </div>

            {/* Baseline Assessments List Context - Table Link */}
            {clientAssessments.length > 0 && (
              <div id="assessments-quick-summary" className="bg-white border border-slate-200 rounded-2xl p-6 shadow-3xs">
                <h3 className="text-xs font-black uppercase tracking-wider text-slate-500 mb-4 flex items-center justify-between pb-2 border-b border-slate-100">
                  <span className="flex items-center gap-2">
                    <Clipboard className="w-4 h-4 text-amber-500" />
                    Clinically Logged Baseline Assessment Report
                  </span>
                  <span className="text-[10px] bg-amber-50 text-amber-800 font-semibold px-2 py-0.5 rounded border border-amber-200">
                    Latest Record
                  </span>
                </h3>

                {clientAssessments.map(ass => (
                  <div key={ass.id} className="space-y-4 text-xs text-slate-700">
                    <div className="flex justify-between text-slate-500 mt-1 text-[11px] pb-2 border-b border-slate-100/60 font-semibold">
                      <span>Assessment Date: {new Date(ass.assessmentDate).toLocaleDateString(undefined, {month: 'long', day: 'numeric', year: 'numeric'})}</span>
                      <span className="font-mono">ID Reference: {ass.id}</span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
                      <div className="space-y-2 bg-slate-50 p-3 rounded-xl border border-slate-150">
                        <h4 className="font-bold text-slate-800 border-b border-slate-200/80 pb-1 text-[11px]">Primary Development Logs:</h4>
                        <div className="space-y-1.5 leading-relaxed font-normal text-slate-600">
                          {ass.physicalDevelopment && (
                            <p><strong>Physical:</strong> {ass.physicalDevelopment}</p>
                          )}
                          {ass.cognitiveDevelopment && (
                            <p><strong>Cognitive:</strong> {ass.cognitiveDevelopment}</p>
                          )}
                          {ass.communicationAbilities && (
                            <p><strong>Speech:</strong> {ass.communicationAbilities}</p>
                          )}
                        </div>
                      </div>

                      <div className="space-y-2 bg-slate-50 p-3 rounded-xl border border-slate-150">
                        <h4 className="font-bold text-slate-800 border-b border-slate-200/80 pb-1 text-[11px]">Goals &amp; Constraints:</h4>
                        <p className="text-slate-600 leading-relaxed font-normal p-1 bg-white/60 rounded">
                          <strong>Challenges Identified:</strong> {ass.challengesAndStrengths}
                        </p>
                        
                        {ass.measurableGoals.length > 0 && (
                          <div className="mt-2 space-y-1.5">
                            <h5 className="font-bold text-slate-700 text-[10px] uppercase">Client Goals ({ass.measurableGoals.length})</h5>
                            {ass.measurableGoals.map((g, gi) => (
                              <div key={gi} className="flex justify-between items-center text-[10.5px] bg-white p-1.5 rounded border border-slate-200/50">
                                <span className="truncate pr-2 font-medium max-w-[160px]">{g.title}</span>
                                <span className={`px-1.5 py-0.5 rounded text-[9px] font-bold ${
                                  g.status === 'achieved' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                                }`}>
                                  {g.progressPercentage}%
                                </span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Document Store Component */}
            <div id="documents-store" className="bg-white border border-slate-200 rounded-2xl p-6 shadow-3xs">
              <h3 className="text-xs font-black uppercase tracking-wider text-slate-500 mb-4 flex items-center justify-between pb-2 border-b border-slate-100">
                <span className="flex items-center gap-2">
                  <FolderOpen className="w-4.5 h-4.5 text-teal-600" />
                  Linked Document Repository (documents table)
                </span>
                <span className="text-[10px] font-bold font-mono text-slate-400">
                  {clientDocuments.length} files attached
                </span>
              </h3>

              {clientDocuments.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {clientDocuments.map((doc) => (
                    <div key={doc.id} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 hover:border-slate-300 transition flex items-start gap-3">
                      <div className="p-2.5 bg-rose-50 border border-rose-200 rounded-lg text-rose-600 shrink-0">
                        <FileBadge className="w-5.5 h-5.5" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h4 className="font-bold text-slate-900 text-xs truncate" title={doc.fileName}>
                          {doc.fileName}
                        </h4>
                        <span className="inline-block mt-1 font-mono text-[9px] uppercase bg-slate-200 text-slate-600 px-1.5 py-0.5 rounded">
                          {doc.docType.replace('_', ' ')}
                        </span>
                        {doc.notes && (
                          <p className="text-[10.5px] text-slate-500 mt-1 line-clamp-1">{doc.notes}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-6 border border-dashed border-slate-200 rounded-xl bg-slate-50/50 text-[11px] text-slate-400">
                  No scan forms or medical referral files linked to this user's registry.
                </div>
              )}
            </div>

            {/* Interactive Timeline & Logging history */}
            <div id="clinical-rehab-timeline" className="bg-white border border-slate-200 rounded-2xl p-6 shadow-3xs">
              <h3 className="text-xs font-black uppercase tracking-wider text-slate-500 mb-6 flex items-center gap-2 pb-2 border-b border-slate-100">
                <Activity className="w-4 h-4 text-indigo-500" />
                Intervention &amp; Progress Log History (therapy_sessions table)
              </h3>

              {clientSessions.length > 0 ? (
                <div className="relative border-l ml-2 border-slate-150 pl-5 space-y-6">
                  {clientSessions.map((ses, sIdx) => (
                    <div key={ses.id} className="relative">
                      {/* Timeline Dot Indicator */}
                      <span className="absolute -left-[26.5px] top-1 w-3 h-3 rounded-full bg-indigo-500 border border-white outline-4 outline-indigo-50 ring-1 ring-slate-100" />
                      
                      <div className="p-4 bg-slate-50/70 hover:bg-slate-50 border border-slate-150 rounded-xl transition">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-black text-slate-900">{ses.therapyType}</span>
                            <span className="text-[10px] font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded">
                              Session Logged
                            </span>
                          </div>
                          <span className="text-[11px] text-slate-400 font-medium">
                            {new Date(ses.sessionDate).toLocaleDateString(undefined, {month: 'short', day: 'numeric', year: 'numeric'})}
                          </span>
                        </div>

                        <div className="text-xs text-slate-600 space-y-1.5">
                          <p>
                            <span className="text-slate-400 text-[10px] uppercase font-bold block">Activities Administered:</span>
                            <span className="font-normal block text-[11px]">{ses.activitiesConducted}</span>
                          </p>
                          <p>
                            <span className="text-slate-400 text-[10px] uppercase font-bold block">Sighted Progress Indicators:</span>
                            <span className="font-normal block text-[11px]">{ses.progressObserved}</span>
                          </p>
                          {ses.challengesIdentified && (
                            <p>
                              <span className="text-amber-700 text-[10px] uppercase font-bold block border-l-2 border-amber-300 pl-1.5 mt-1">Stumbling blocks identified:</span>
                              <span className="font-normal block text-[11px] text-amber-800">{ses.challengesIdentified}</span>
                            </p>
                          )}
                          {ses.recommendations && (
                            <p className="bg-emerald-50 text-emerald-900 p-2 rounded-lg mt-2 text-[11px] font-medium italic border border-emerald-100">
                              <span className="font-semibold block uppercase text-[8.5px] text-emerald-800 tracking-wider">Therapist Recommendation Guidance:</span>
                              {ses.recommendations}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-10 text-slate-400 text-xs">
                  No sessions recorded on this patient profile yet.
                </div>
              )}
            </div>
          </>
        ) : (
          <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center text-slate-400">
            Select a child profile on the left column directory to track record streams.
          </div>
        )}

      </div>

      {/* ======================= MODAL: REGISTER NEW CLIENT ======================= */}
      {showAddModal && (
        <div id="modal-backdrop-client" className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white max-w-2xl w-full rounded-2xl shadow-xl overflow-hidden flex flex-col max-h-[90vh]">
            
            <div className="bg-teal-600 p-4 text-white flex justify-between items-center">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-yellow-300" />
                <h3 className="font-extrabold text-sm tracking-tight">Ingest New Client (client_registration table)</h3>
              </div>
              <button 
                onClick={() => setShowAddModal(false)}
                className="text-white/80 hover:text-white font-bold"
              >
                &times;
              </button>
            </div>

            <form onSubmit={handleClientSubmit} id="client-registration-form" className="p-6 overflow-y-auto space-y-4 flex-1 custom-scrollbar">
              
              <div className="p-3 bg-teal-50 rounded-xl border border-teal-200/60 text-xs text-teal-800 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 text-teal-600" />
                <span>
                  <strong>Custom System Format ID:</strong> Ingest files will map to ID: <code>{cliId}</code> automatically inside standard tracking routines.
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] uppercase tracking-wider font-bold text-slate-500 mb-1">First Name *</label>
                  <input 
                    type="text" 
                    required
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="e.g. Emmanuel"
                    className="w-full text-xs p-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-teal-500"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-wider font-bold text-slate-500 mb-1">Last Name *</label>
                  <input 
                    type="text" 
                    required
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder="e.g. Omondi"
                    className="w-full text-xs p-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-teal-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] uppercase tracking-wider font-bold text-slate-500 mb-1">Date of Birth *</label>
                  <input 
                    type="date" 
                    required
                    value={dob}
                    onChange={(e) => setDob(e.target.value)}
                    className="w-full text-xs p-2.5 border border-slate-200 rounded-lg focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-wider font-bold text-slate-500 mb-1">Gender *</label>
                  <select 
                    value={gender}
                    onChange={(e: any) => setGender(e.target.value)}
                    className="w-full text-xs p-2.5 border border-slate-200 rounded-lg focus:outline-none"
                  >
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-wider font-bold text-slate-500 mb-1">Clinical Disability or Diagnosis *</label>
                <input 
                  type="text" 
                  required
                  value={diagnosis}
                  onChange={(e) => setDiagnosis(e.target.value)}
                  placeholder="e.g. Spastic Diplegia Cerebral Palsy, Autism Level 2..."
                  className="w-full text-xs p-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-teal-500"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] uppercase tracking-wider font-bold text-slate-500 mb-1">Schooling Support Program</label>
                  <input 
                    type="text" 
                    value={schoolInfo}
                    onChange={(e) => setSchoolInfo(e.target.value)}
                    placeholder="e.g. Kibera Special Needs School"
                    className="w-full text-xs p-2.5 border border-slate-200 rounded-lg focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-wider font-bold text-slate-500 mb-1">Referral Pipeline Source</label>
                  <input 
                    type="text" 
                    value={referralSrc}
                    onChange={(e) => setReferralSrc(e.target.value)}
                    placeholder="e.g. Kenyatta National Hospital"
                    className="w-full text-xs p-2.5 border border-slate-200 rounded-lg focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-wider font-bold text-slate-500 mb-1">Initial Medical Pre-existing Conditions History</label>
                <textarea 
                  rows={2}
                  value={medHistory}
                  onChange={(e) => setMedHistory(e.target.value)}
                  placeholder="Pre-term labor details, early developmental delays, surgery timelines..."
                  className="w-full text-xs p-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-teal-500"
                />
              </div>

              {/* CAREGIVER LINK PANEL */}
              <div className="pt-4 border-t border-slate-100">
                <span className="block text-xs font-black text-teal-800 uppercase tracking-wider mb-2">Caregiver Affiliation Strategy</span>
                
                <div className="flex gap-4 mb-3">
                  <label className="flex items-center gap-1.5 text-xs font-semibold cursor-pointer text-slate-700">
                    <input 
                      type="radio" 
                      name="caregiverOption" 
                      checked={caregiverOption === 'select'} 
                      onChange={() => setCaregiverOption('select')} 
                    />
                    Associate Existing Caregiver on File
                  </label>
                  <label className="flex items-center gap-1.5 text-xs font-semibold cursor-pointer text-slate-700">
                    <input 
                      type="radio" 
                      name="caregiverOption" 
                      checked={caregiverOption === 'new'} 
                      onChange={() => setCaregiverOption('new')} 
                    />
                    Register a New Caregiver Account
                  </label>
                </div>

                {caregiverOption === 'select' ? (
                  <div>
                    <label className="block text-[10px] uppercase tracking-wider font-bold text-slate-500 mb-1">Select Caregiver Relation</label>
                    <select 
                      value={selectedCaregiverId}
                      onChange={(e) => setSelectedCaregiverId(e.target.value)}
                      className="w-full text-xs p-2.5 border border-slate-200 rounded-lg focus:outline-none bg-slate-50"
                    >
                      {caregivers.map(cg => (
                        <option key={cg.id} value={cg.id}>
                          {cg.fullName} ({cg.relationshipToClient}) — {cg.phoneNumber}
                        </option>
                      ))}
                    </select>
                  </div>
                ) : (
                  <div className="space-y-3.5 bg-slate-50/80 p-4 border border-slate-200 rounded-xl">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                      <div>
                        <label className="block text-[10px] uppercase tracking-wider font-bold text-slate-500 mb-1">Guardian Full Name *</label>
                        <input 
                          type="text" 
                          value={cgName}
                          onChange={(e) => setCgName(e.target.value)}
                          placeholder="Grace Atieno"
                          className="w-full text-xs p-2 border border-slate-200 rounded-lg bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] uppercase tracking-wider font-bold text-slate-500 mb-1">Relationship to Client *</label>
                        <input 
                          type="text" 
                          value={cgRel}
                          onChange={(e) => setCgRel(e.target.value)}
                          placeholder="e.g. Mother, Father, Aunt"
                          className="w-full text-xs p-2 border border-slate-200 rounded-lg bg-white"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                      <div>
                        <label className="block text-[10px] uppercase tracking-wider font-bold text-slate-500 mb-1">Phone Number *</label>
                        <input 
                          type="text" 
                          value={cgPhone}
                          onChange={(e) => setCgPhone(e.target.value)}
                          placeholder="e.g. +254 712 345678"
                          className="w-full text-xs p-2 border border-slate-200 rounded-lg bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] uppercase tracking-wider font-bold text-slate-500 mb-1">Optional Email Address</label>
                        <input 
                          type="email" 
                          value={cgEmail}
                          onChange={(e) => setCgEmail(e.target.value)}
                          placeholder="e.g. example@gmail.com"
                          className="w-full text-xs p-2 border border-slate-200 rounded-lg bg-white"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase tracking-wider font-bold text-slate-500 mb-1">Residential Address</label>
                      <input 
                        type="text" 
                        value={cgAddress}
                        onChange={(e) => setCgAddress(e.target.value)}
                        placeholder="e.g. Kibera, House 42, Nairobi"
                        className="w-full text-xs p-2 border border-slate-200 rounded-lg bg-white"
                      />
                    </div>
                  </div>
                )}
              </div>

              <div className="pt-4 border-t border-slate-100 flex justify-end gap-2">
                <button 
                  type="button" 
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 text-slate-500 hover:text-slate-800 text-xs font-bold transition"
                >
                  Discard
                </button>
                <button 
                  type="submit" 
                  className="px-5 py-2.5 bg-teal-600 hover:bg-teal-700 text-white text-xs font-extrabold rounded-xl shadow-sm transition"
                >
                  Commit Ingestion Record
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

      {/* ======================= MODAL: LOG DAILY SESSION (4.3) ======================= */}
      {showLogSessionModal && selectedClient && (
        <div id="modal-backdrop-session" className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white max-w-xl w-full rounded-2xl shadow-xl overflow-hidden flex flex-col max-h-[90vh]">
            
            <div className="bg-indigo-600 p-4 text-white flex justify-between items-center bg-indigo-650">
              <div className="flex items-center gap-2">
                <Activity className="w-5 h-5 text-indigo-200" />
                <h3 className="font-extrabold text-sm tracking-tight">Record Live Therapy Card - {selectedClient.firstName}</h3>
              </div>
              <button 
                onClick={() => setShowLogSessionModal(false)}
                className="text-white hover:scale-105 font-bold"
              >
                &times;
              </button>
            </div>

            <form onSubmit={handleSessionSubmit} id="therapy-logging-form" className="p-6 overflow-y-auto space-y-4 flex-1 custom-scrollbar">
              
              <div>
                <label className="block text-[10px] uppercase tracking-wider font-bold text-slate-500 mb-1">Therapy Service Type *</label>
                <select 
                  value={sessionTherapyType}
                  onChange={(e) => setSessionTherapyType(e.target.value)}
                  className="w-full text-xs p-2.5 border border-slate-200 rounded-lg focus:outline-none"
                >
                  <option value="Physiotherapy">Physiotherapy (Physical muscle strength/gait)</option>
                  <option value="Occupational Therapy">Occupational Therapy (Fine motor skill/feeding)</option>
                  <option value="Speech Therapy">Speech Therapy (Phonetics/PECS boards)</option>
                  <option value="Behavior Therapy">Sensory &amp; Behavior Management</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-wider font-bold text-slate-500 mb-1">Activities Conducted In-Session *</label>
                <textarea 
                  rows={3}
                  required
                  value={sessionActivities}
                  onChange={(e) => setSessionActivities(e.target.value)}
                  placeholder="Specify therapeutic stretches, core balance exercises, interactive schedules modeled..."
                  className="w-full text-xs p-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-wider font-bold text-slate-500 mb-1">Clinical Progress Findings Sighted *</label>
                <textarea 
                  rows={2}
                  required
                  value={sessionProgress}
                  onChange={(e) => setSessionProgress(e.target.value)}
                  placeholder="e.g.Emmanuel stood for 45s without assistance, displayed reduced knee flexion..."
                  className="w-full text-xs p-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-wider font-bold text-slate-500 mb-1">Stumbling Blocks or Challenges Sighted</label>
                <input 
                  type="text" 
                  value={sessionChallenges}
                  onChange={(e) => setSessionChallenges(e.target.value)}
                  placeholder="Ankle hyper-tonics triggered spastic scissors gait after 10 mins..."
                  className="w-full text-xs p-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-wider font-bold text-slate-500 mb-1">Specialized Home Exercises Recommendations</label>
                <textarea 
                  rows={2}
                  value={sessionRecs}
                  onChange={(e) => setSessionRecs(e.target.value)}
                  placeholder="Prompt caregiver to run ankle orthotics and passive stretches twice daily..."
                  className="w-full text-xs p-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
              </div>

              <div className="pt-4 border-t border-slate-100 flex justify-end gap-2">
                <button 
                  type="button" 
                  onClick={() => setShowLogSessionModal(false)}
                  className="px-4 py-2 text-slate-500 hover:text-slate-800 text-xs font-bold transition"
                >
                  Discard
                </button>
                <button 
                  type="submit" 
                  className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold rounded-xl shadow-sm transition"
                >
                  Commit Live Note
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

      {/* ======================= MODAL: LINK COMPLETED EXAM/DOC (4.5) ======================= */}
      {showDocUploadModal && selectedClient && (
        <div id="modal-backdrop-doc" className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white max-w-md w-full rounded-2xl shadow-xl overflow-hidden flex flex-col">
            
            <div className="bg-slate-700 p-4 text-white flex justify-between items-center">
              <div className="flex items-center gap-2">
                <FolderOpen className="w-5 h-5 text-slate-300" />
                <h3 className="font-extrabold text-sm tracking-tight">Attach Scan / Referral Note</h3>
              </div>
              <button 
                onClick={() => setShowDocUploadModal(false)}
                className="text-white hover:scale-105 font-bold"
              >
                &times;
              </button>
            </div>

            <form onSubmit={handleDocSubmit} id="document-attachment-form" className="p-6 space-y-4">
              
              <div>
                <label className="block text-[10px] uppercase tracking-wider font-bold text-slate-500 mb-1">Document Stream Classification *</label>
                <select 
                  value={docType}
                  onChange={(e: any) => setDocType(e.target.value)}
                  className="w-full text-xs p-2.5 border border-slate-200 rounded-lg focus:outline-none"
                >
                  <option value="medical_report">Hospital Discharge Medical Report</option>
                  <option value="referral_letter">Clinical Reference Letter</option>
                  <option value="assessment_form">Intake Assessment Checklist</option>
                  <option value="x_ray_scan">X-Ray / MRI Neuro-imaging scans</option>
                  <option value="consent_form">Caregiver Consent Documentation</option>
                  <option value="other">Other supportive file</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-wider font-bold text-slate-500 mb-1">File Name Title *</label>
                <input 
                  type="text" 
                  required
                  value={docName}
                  onChange={(e) => setDocName(e.target.value)}
                  placeholder="e.g. X_Ray_Emmanuel_LowerLimb_2026"
                  className="w-full text-xs p-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-teal-500"
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-wider font-bold text-slate-500 mb-1">Supportive Analytical Notes</label>
                <textarea 
                  rows={2}
                  value={docNotes}
                  onChange={(e) => setDocNotes(e.target.value)}
                  placeholder="E.g. Clear alignment constraints, hamstring contractures of approx 10 degrees."
                  className="w-full text-xs p-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-teal-500"
                />
              </div>

              <div className="pt-4 border-t border-slate-100 flex justify-end gap-2">
                <button 
                  type="button" 
                  onClick={() => setShowDocUploadModal(false)}
                  className="px-4 py-2 text-slate-500 hover:text-slate-800 text-xs font-bold transition"
                >
                  Discard
                </button>
                <button 
                  type="submit" 
                  className="px-5 py-2.5 bg-slate-700 hover:bg-slate-800 text-white text-xs font-extrabold rounded-xl shadow-sm transition"
                >
                  Commit Attachment
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}
