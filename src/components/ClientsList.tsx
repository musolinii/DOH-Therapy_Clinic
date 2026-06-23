/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { 
  Users, 
  Search, 
  Plus, 
  Calendar, 
  MapPin, 
  Phone, 
  Briefcase, 
  Heart, 
  ArrowLeft,
  FileSignature,
  FileText,
  User,
  Activity,
  UserPlus
} from "lucide-react";
import { Client, Caregiver, DailySession, PediatricInitialAssessment } from "../types";

export interface ClientsListProps {
  clients: Client[];
  caregivers: Caregiver[];
  clientCaregiverLinks: { client_id: number; caregiver_id: number }[];
  dailySessions: DailySession[];
  pediatricAssessments: PediatricInitialAssessment[];
  onAddClient: (clientData: Partial<Client> & { caregiver: Partial<Caregiver> }) => void;
  onEditClient: (clientId: number, clientData: Partial<Client>) => void;
  onInitiateSession: (clientId: number) => void;
  onInitiateAssessment: (clientId: number) => void;
  selectedClientId: number | null;
  setSelectedClientId: (id: number | null) => void;
  openAddModal: boolean;
  setOpenAddModal: (open: boolean) => void;
}

export default function ClientsList({
  clients,
  caregivers,
  clientCaregiverLinks,
  dailySessions,
  pediatricAssessments,
  onAddClient,
  onEditClient,
  onInitiateSession,
  onInitiateAssessment,
  selectedClientId,
  setSelectedClientId,
  openAddModal,
  setOpenAddModal
}: ClientsListProps) {
  
  const [searchTerm, setSearchTerm] = useState("");
  const [isEditing, setIsEditing] = useState(false);

  // Form states for creating client & caregiver
  const [newClient, setNewClient] = useState({
    first_name: "",
    last_name: "",
    date_of_birth: "",
    gender: "Male",
    religion: "",
    residence: "",
    diagnosis: "",
    chief_complaint: ""
  });

  const [newCaregiver, setNewCaregiver] = useState({
    first_name: "",
    last_name: "",
    phone_number: "",
    occupation: "",
    relationship_to_client: "Mother"
  });

  // Form states for editing client
  const [editClientData, setEditClientData] = useState<Partial<Client>>({});

  // Age utility
  const getAge = (dobString: string) => {
    if (!dobString) return "N/A";
    const dob = new Date(dobString);
    const today = new Date();
    let age = today.getFullYear() - dob.getFullYear();
    const m = today.getMonth() - dob.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) {
      age--;
    }
    return age > 0 ? `${age} yrs` : "Under 1 yr";
  };

  const currentSelectedClient = clients.find(c => c.id === selectedClientId);

  const caregiverForClient = (clientId: number) => {
    const link = clientCaregiverLinks.find(cc => cc.client_id === clientId);
    if (!link) return null;
    return caregivers.find(c => c.id === link.caregiver_id) || null;
  };

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newClient.first_name || !newClient.last_name || !newClient.date_of_birth) {
      alert("Please fill in the required patient name and Date of Birth.");
      return;
    }
    if (!newCaregiver.first_name || !newCaregiver.last_name || !newCaregiver.phone_number) {
      alert("Please fill in caregiver registration details.");
      return;
    }

    onAddClient({
      first_name: newClient.first_name,
      last_name: newClient.last_name,
      date_of_birth: newClient.date_of_birth,
      gender: newClient.gender,
      religion: newClient.religion || null,
      residence: newClient.residence || null,
      diagnosis: newClient.diagnosis || null,
      chief_complaint: newClient.chief_complaint || null,
      caregiver: newCaregiver
    });

    // Reset forms
    setNewClient({
      first_name: "",
      last_name: "",
      date_of_birth: "",
      gender: "Male",
      religion: "",
      residence: "",
      diagnosis: "",
      chief_complaint: ""
    });
    setNewCaregiver({
      first_name: "",
      last_name: "",
      phone_number: "",
      occupation: "",
      relationship_to_client: "Mother"
    });
    setOpenAddModal(false);
  };

  const handleEditSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedClientId) {
      onEditClient(selectedClientId, editClientData);
      setIsEditing(false);
    }
  };

  const startEdit = (client: Client) => {
    setEditClientData(client);
    setIsEditing(true);
  };

  const filteredClients = clients.filter(client => {
    const term = searchTerm.toLowerCase();
    const fullName = `${client.first_name} ${client.last_name}`.toLowerCase();
    const num = client.client_num.toLowerCase();
    const diag = (client.diagnosis || "").toLowerCase();
    return fullName.includes(term) || num.includes(term) || diag.includes(term);
  });

  return (
    <div className="space-y-6" id="client-management-screen">
      {selectedClientId === null ? (
        // CLIENT DIRECTORY LIST VIEW
        <div className="space-y-6" id="client-directory-view">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h2 className="font-sans text-xl font-bold text-slate-900 flex items-center gap-2">
                <Users className="h-5 w-5 text-violet-600" /> Client Directory
              </h2>
              <p className="text-xs text-slate-500 font-sans">
                Search, audit and manage registered pediatric and adult clients.
              </p>
            </div>
            
            <button
              onClick={() => setOpenAddModal(true)}
              className="inline-flex items-center gap-2 bg-violet-600 hover:bg-violet-700 text-white px-4 py-2 rounded-xl text-sm font-semibold shadow-md transition-all hover:scale-[1.01]"
              id="btn-trigger-register"
            >
              <UserPlus className="h-4 w-4" /> Register New Patient
            </button>
          </div>

          {/* Filters Bar */}
          <div className="flex items-center gap-4 bg-white/45 backdrop-blur-md p-4 rounded-xl border border-white/40 shadow-xs" id="filter-bar">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search patient names, ID codes, or diagnoses..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-4 py-2 text-sm bg-white/35 backdrop-blur-xs hover:bg-white/55 focus:bg-white/80 rounded-lg border border-white/45 focus:border-violet-500/50 focus:outline-none transition-all placeholder-slate-400 text-slate-900"
              />
            </div>
            <div className="text-xs text-slate-500 font-mono font-semibold">
              Showing {filteredClients.length} of {clients.length}
            </div>
          </div>

          {filteredClients.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 bg-white/45 backdrop-blur-md border border-white/40 rounded-xl space-y-3">
              <Users className="h-12 w-12 text-slate-350 stroke-[1.2]" />
              <p className="text-sm text-slate-500 font-medium">No registered clients found matching your query.</p>
              <button 
                onClick={() => setOpenAddModal(true)}
                className="text-xs font-bold text-violet-700 hover:underline"
              >
                Register a new profile
              </button>
            </div>
          ) : (
            /* Clients Data Grid */
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="clients-grid">
              {filteredClients.map((client) => {
                const cg = caregiverForClient(client.id);
                const sCount = dailySessions.filter(s => s.client_id === client.id).length;
                const aCount = pediatricAssessments.filter(pa => pa.client_id === client.id).length;
                
                return (
                  <div 
                    key={client.id}
                    onClick={() => setSelectedClientId(client.id)}
                    className="group cursor-pointer flex flex-col justify-between rounded-xl border border-white/45 bg-white/45 backdrop-blur-md p-5 shadow-xs hover:bg-white/65 hover:border-violet-500/40 hover:shadow-md transition-all duration-300"
                  >
                    <div className="space-y-3">
                      <div className="flex justify-between items-start">
                        <span className="font-mono text-[10px] font-bold tracking-wider bg-white/60 border border-white/50 text-slate-650 px-2.5 py-0.5 rounded-md shadow-3xs">
                          {client.client_num}
                        </span>
                        <span className="text-xs font-semibold text-slate-500">{getAge(client.date_of_birth)} ({client.gender})</span>
                      </div>
                      
                      <div>
                        <h3 className="font-sans text-base font-bold text-slate-900 group-hover:text-violet-800 transition-colors">
                          {client.first_name} {client.last_name}
                        </h3>
                        {client.diagnosis ? (
                          <p className="text-xs text-slate-650 font-medium line-clamp-1 mt-0.5 flex items-center gap-1">
                            <Activity className="h-3 w-3 text-violet-500 shrink-0" /> {client.diagnosis}
                          </p>
                        ) : (
                          <p className="text-xs text-slate-400 font-sans italic mt-0.5">No official diagnosis stated</p>
                        )}
                      </div>

                      {cg && (
                        <div className="pt-2 border-t border-white/30 flex items-center gap-2 text-xs text-slate-500">
                          <User className="h-3.5 w-3.5 text-slate-400" />
                          <span>
                            <strong className="text-slate-700">{cg.first_name}</strong> ({cg.relationship_to_client})
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="mt-4 pt-3 border-t border-white/30 flex items-center justify-between text-[11px] font-semibold text-slate-500">
                      <div className="flex gap-3">
                        <span className="flex items-center gap-1 bg-white/40 border border-white/45 px-1.5 py-0.5 rounded shadow-3xs">
                          <FileText className="h-3.5 w-3.5 text-slate-400" /> {sCount} Notes
                        </span>
                        <span className="flex items-center gap-1 bg-white/40 border border-white/45 px-1.5 py-0.5 rounded shadow-3xs">
                          <FileSignature className="h-3.5 w-3.5 text-slate-400" /> {aCount} Milestones
                        </span>
                      </div>
                      <span className="text-violet-700 font-sans font-bold group-hover:translate-x-0.5 transition-transform">
                        Open File &rarr;
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      ) : (
        // CLIENT DETAILED HISTORIC FILE VIEW
        <div className="space-y-6" id="client-detailed-file">
          {/* Back Navigation Bar */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                setSelectedClientId(null);
                setIsEditing(false);
              }}
              className="p-1 px-3 py-1.5 inline-flex items-center gap-1.5 rounded-xl border border-white/40 bg-white/40 hover:bg-white/60 text-slate-700 text-xs font-bold transition-all shadow-xs"
              id="btn-back-to-directory"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Back to Directory
            </button>
            <span className="text-white/40">|</span>
            <span className="text-xs text-slate-500 font-mono font-medium">Viewing Card File: {currentSelectedClient?.client_num}</span>
          </div>

          {currentSelectedClient && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6" id="details-split-grid">
              {/* Demographics Information Sheet */}
              <div className="lg:col-span-4 space-y-6">
                <div className="rounded-2xl border border-white/45 bg-white/45 backdrop-blur-md p-5 shadow-sm space-y-4">
                  <div className="flex items-stretch gap-4 pb-4 border-b border-slate-100">
                    <div className="h-14 w-14 rounded-full bg-violet-100 text-violet-800 flex items-center justify-center font-sans font-bold text-xl uppercase shadow-xs shrink-0 select-none">
                      {currentSelectedClient.first_name[0]}{currentSelectedClient.last_name[0]}
                    </div>
                    <div>
                      <h3 className="font-sans text-lg font-bold text-slate-900">
                        {currentSelectedClient.first_name} {currentSelectedClient.last_name}
                      </h3>
                      <p className="text-xs text-slate-500 font-mono mt-0.5">{currentSelectedClient.client_num}</p>
                    </div>
                  </div>

                  {isEditing ? (
                    <form onSubmit={handleEditSubmit} className="space-y-3" id="edit-client-form">
                      <div>
                        <label className="block text-[11px] uppercase tracking-wider font-semibold text-slate-500 mb-1">First Name</label>
                        <input
                          type="text"
                          value={editClientData.first_name || ""}
                          onChange={(e) => setEditClientData({ ...editClientData, first_name: e.target.value })}
                          className="w-full text-xs p-2 rounded border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:border-violet-500"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] uppercase tracking-wider font-semibold text-slate-500 mb-1">Last Name</label>
                        <input
                          type="text"
                          value={editClientData.last_name || ""}
                          onChange={(e) => setEditClientData({ ...editClientData, last_name: e.target.value })}
                          className="w-full text-xs p-2 rounded border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:border-violet-500"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] uppercase tracking-wider font-semibold text-slate-500 mb-1">Diagnosis</label>
                        <textarea
                          rows={2}
                          value={editClientData.diagnosis || ""}
                          onChange={(e) => setEditClientData({ ...editClientData, diagnosis: e.target.value })}
                          className="w-full text-xs p-2 rounded border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:border-violet-500"
                        ></textarea>
                      </div>
                      <div>
                        <label className="block text-[11px] uppercase tracking-wider font-semibold text-slate-500 mb-1">Chief Complaint</label>
                        <textarea
                          rows={3}
                          value={editClientData.chief_complaint || ""}
                          onChange={(e) => setEditClientData({ ...editClientData, chief_complaint: e.target.value })}
                          className="w-full text-xs p-2 rounded border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:border-violet-500"
                        ></textarea>
                      </div>
                      <div className="flex justify-end gap-2 pt-2">
                        <button
                          type="button"
                          onClick={() => setIsEditing(false)}
                          className="px-2.5 py-1 text-xs font-semibold rounded bg-slate-100 text-slate-700 hover:bg-slate-200"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          className="px-2.5 py-1 text-xs font-semibold rounded bg-violet-600 text-white hover:bg-violet-700"
                        >
                          Save
                        </button>
                      </div>
                    </form>
                  ) : (
                    <div className="space-y-4">
                      {/* Demographic Rows */}
                      <div className="grid grid-cols-2 gap-y-3 gap-x-1 text-xs border-b border-slate-100 pb-3">
                        <div>
                          <p className="text-[10px] text-slate-400 font-semibold uppercase">Gender</p>
                          <p className="font-medium text-slate-700 mt-0.5">{currentSelectedClient.gender}</p>
                        </div>
                        <div>
                          <p className="text-[10px] text-slate-400 font-semibold uppercase">Age</p>
                          <p className="font-medium text-slate-700 mt-0.5">{getAge(currentSelectedClient.date_of_birth)}</p>
                        </div>
                        <div>
                          <p className="text-[10px] text-slate-400 font-semibold uppercase">Date of Birth</p>
                          <p className="font-medium text-slate-700 mt-0.5">{currentSelectedClient.date_of_birth}</p>
                        </div>
                        <div>
                          <p className="text-[10px] text-slate-400 font-semibold uppercase">Registry Entry</p>
                          <p className="font-medium text-slate-700 mt-0.5">{currentSelectedClient.date_of_entry}</p>
                        </div>
                        <div className="col-span-2">
                          <p className="text-[10px] text-slate-400 font-semibold uppercase">Residence</p>
                          <p className="font-medium text-slate-700 mt-0.5 flex items-center gap-1">
                            <MapPin className="h-3 w-3 text-slate-400" /> {currentSelectedClient.residence || "Not specified"}
                          </p>
                        </div>
                        {currentSelectedClient.religion && (
                          <div className="col-span-2">
                            <p className="text-[10px] text-slate-400 font-semibold uppercase">Religion</p>
                            <p className="font-medium text-slate-700 mt-0.5">{currentSelectedClient.religion}</p>
                          </div>
                        )}
                      </div>

                      {/* Clinical Summary Rows */}
                      <div className="space-y-3 pb-3 border-b border-slate-100 text-xs">
                        <div>
                          <h4 className="text-[10px] text-slate-400 font-semibold uppercase">Clinical Diagnosis</h4>
                          <p className="mt-1 font-medium text-slate-800 bg-violet-50/50 p-2.5 border border-violet-100 rounded">
                            {currentSelectedClient.diagnosis || "No specific code diagnostics reported yet."}
                          </p>
                        </div>
                        <div>
                          <h4 className="text-[10px] text-slate-400 font-semibold uppercase">Chief Complaint</h4>
                          <p className="mt-1 text-slate-600 leading-relaxed bg-slate-50 p-2.5 border border-slate-100 rounded-lg">
                            {currentSelectedClient.chief_complaint || "None logged"}
                          </p>
                        </div>
                      </div>

                      {/* Caregiver relationship data card */}
                      {caregiverForClient(currentSelectedClient.id) ? (
                        <div className="space-y-3 text-xs bg-slate-50 p-3 rounded-lg border border-slate-150">
                          <h4 className="text-[10px] text-slate-500 font-bold uppercase tracking-wider flex items-center gap-1 text-violet-800">
                            <Heart className="h-3.5 w-3.5 text-violet-600 fill-violet-500" /> Caregiver Guardian
                          </h4>
                          <div className="space-y-2">
                            <p className="font-semibold text-slate-800 text-[13px]">
                              {caregiverForClient(currentSelectedClient.id)?.first_name} {caregiverForClient(currentSelectedClient.id)?.last_name}
                            </p>
                            <div className="grid grid-cols-1 gap-1 text-slate-600">
                              <p className="flex items-center gap-1">
                                <span className="font-medium text-slate-400">Relationship:</span> {caregiverForClient(currentSelectedClient.id)?.relationship_to_client}
                              </p>
                              {caregiverForClient(currentSelectedClient.id)?.occupation && (
                                <p className="flex items-center gap-1">
                                  <Briefcase className="h-3 w-3 text-slate-400" /> {caregiverForClient(currentSelectedClient.id)?.occupation}
                                </p>
                              )}
                              <p className="flex items-center gap-1 font-mono">
                                <Phone className="h-3 w-3 text-slate-400" /> {caregiverForClient(currentSelectedClient.id)?.phone_number}
                              </p>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <p className="text-xs text-slate-400 italic">No associated caregiver relationship discovered.</p>
                      )}

                      <div className="pt-2 flex flex-col gap-2">
                        <button
                          onClick={() => startEdit(currentSelectedClient)}
                          className="w-full text-center bg-white/40 backdrop-blur-sm border border-white/45 hover:bg-white/75 text-slate-800 text-xs font-bold py-2 rounded-xl transition-all shadow-3xs"
                          id="btn-edit-patient"
                        >
                          Modify Patient Details
                        </button>
                        <button
                          onClick={() => onInitiateSession(currentSelectedClient.id)}
                          className="w-full text-center bg-violet-600 hover:bg-violet-700 text-white text-xs font-bold py-2 rounded-xl transition-all shadow-md shadow-violet-500/10"
                          id="btn-quick-log"
                        >
                          Log New Session for {currentSelectedClient.first_name}
                        </button>
                        <button
                          onClick={() => onInitiateAssessment(currentSelectedClient.id)}
                          className="w-full text-center bg-violet-600 hover:bg-violet-700 text-white text-xs font-bold py-2 rounded-xl transition-all shadow-md shadow-violet-500/10"
                          id="btn-quick-assess"
                        >
                          Perform Pediatric Initial Assessment
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Historic Notes Timeline (Daily Sessions + Pediatric Initial Assessments) */}
              <div className="lg:col-span-8 space-y-6">
                {/* Initial Pediatric Assessment Card */}
                <div className="rounded-2xl border border-white/45 bg-white/45 backdrop-blur-md p-6 shadow-xs">
                  <h3 className="font-sans text-base font-bold text-slate-900 mb-4 flex items-center gap-2 border-b border-white/30 pb-3">
                    <FileSignature className="h-4 w-4 text-violet-600" /> Pediatric Initial Assessment Report
                  </h3>

                  {pediatricAssessments.filter(pa => pa.client_id === currentSelectedClient.id).length === 0 ? (
                    <div className="text-center py-6 text-slate-400 text-xs space-y-2">
                      <p className="font-medium">No recorded developmental initial assessments exist for this child.</p>
                      <button
                        onClick={() => onInitiateAssessment(currentSelectedClient.id)}
                        className="text-violet-700 font-bold hover:underline"
                      >
                        Create Initial Assessment Form
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {pediatricAssessments
                        .filter(pa => pa.client_id === currentSelectedClient.id)
                        .map(assessment => (
                          <div 
                            key={assessment.id}
                            className="bg-white/30 border border-white/45 rounded-xl p-4 space-y-3"
                          >
                            <div className="flex justify-between items-start">
                              <div>
                                <h4 className="text-sm font-bold text-slate-900">{assessment.facility_name}</h4>
                                <p className="text-xs text-slate-500 font-medium">Date Assessed: {assessment.assessment_date}</p>
                              </div>
                              <button
                                onClick={() => onInitiateAssessment(currentSelectedClient.id)}
                                className="text-xs text-violet-700 font-bold hover:underline bg-white/75 border border-white/50 px-3 py-1 rounded-lg shadow-3xs hover:bg-white"
                              >
                                View Detailed Report Chart
                              </button>
                            </div>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs border-t border-white/30 pt-3">
                              <div>
                                <span className="font-semibold text-slate-500">Problem Identified:</span>
                                <p className="text-slate-600 line-clamp-2 mt-0.5 whitespace-pre-line">{assessment.problem_identified}</p>
                              </div>
                              <div>
                                <span className="font-semibold text-slate-500">Short-Term Objective:</span>
                                <p className="text-slate-600 line-clamp-2 mt-0.5 whitespace-pre-line">{assessment.short_term_objective}</p>
                              </div>
                            </div>
                          </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Chronicled Clinical Notes Panel */}
                <div className="rounded-2xl border border-white/45 bg-white/45 backdrop-blur-md p-6 shadow-xs">
                  <h3 className="font-sans text-base font-bold text-slate-900 mb-4 flex items-center gap-2 border-b border-white/30 pb-3">
                    <FileText className="h-4 w-4 text-violet-600" /> Historic Clinical Notes Timeline
                  </h3>

                  {dailySessions.filter(s => s.client_id === currentSelectedClient.id).length === 0 ? (
                    <p className="text-center py-12 text-slate-400 text-xs bg-white/30 rounded-xl border border-dashed border-white/50">
                      No clinical notes logged for {currentSelectedClient.first_name}...
                    </p>
                  ) : (
                    <div className="relative border-l border-white/40 pl-6 space-y-6">
                      {dailySessions
                        .filter(s => s.client_id === currentSelectedClient.id)
                        .sort((a,b) => new Date(b.session_date).getTime() - new Date(a.session_date).getTime())
                        .map((session) => (
                          <div key={session.id} className="relative group">
                            {/* Dot */}
                            <div className="absolute -left-[29px] top-1.5 h-3 w-3 bg-violet-500 border-2 border-white rounded-full transition-transform group-hover:scale-125 shadow-xs"></div>
                            
                            <div className="bg-white/55 border border-white/45 hover:border-violet-400/50 p-4 rounded-xl shadow-xs space-y-2.5 transition-all duration-300">
                              <div className="flex justify-between items-center text-xs">
                                <span className="font-mono font-bold text-slate-800 flex items-center gap-1">
                                  <Calendar className="h-3 w-3 text-slate-400" /> {session.session_date}
                                </span>
                                <span className="text-[10px] uppercase font-semibold text-slate-400">
                                  Session #{session.id}
                                </span>
                              </div>

                              <div className="space-y-2 text-xs">
                                <div>
                                  <span className="font-semibold text-violet-800 block uppercase tracking-wide text-[10px]">Intervention</span>
                                  <p className="text-slate-700 mt-0.5 leading-relaxed">{session.intervention}</p>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2 mt-2 border-t border-white/30">
                                  <div>
                                    <span className="font-semibold text-slate-500 block uppercase tracking-wide text-[10px]">Clinical Progress</span>
                                    <p className="text-slate-600 mt-0.5 italic">{session.progress}</p>
                                  </div>
                                  <div>
                                    <span className="font-semibold text-slate-500 block uppercase tracking-wide text-[10px]">Active Evaluation</span>
                                    <p className="text-slate-600 mt-0.5">{session.diagnosis}</p>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* REGISTER NEW CLIENT MODAL DIALOG */}
      {openAddModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/30 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white/80 backdrop-blur-xl rounded-2xl border border-white/45 max-w-2xl w-full shadow-2xl p-6 relative max-h-[90vh] overflow-y-auto space-y-6 animate-in zoom-in-95 duration-200">
            <div className="flex justify-between items-start border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <UserPlus className="h-5 w-5 text-violet-600" /> Patient Registry Form
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">Please provide core client indicators and primary caregiver details.</p>
              </div>
              <button 
                onClick={() => setOpenAddModal(false)}
                className="text-slate-400 hover:text-slate-600 font-sans text-lg font-bold p-1 bg-slate-50 rounded"
              >
                &times;
              </button>
            </div>

            <form onSubmit={handleCreate} className="space-y-6">
              {/* Client Demographics Section */}
              <div className="space-y-4">
                <h4 className="text-xs font-bold text-violet-800 uppercase tracking-wider pb-1 border-b border-slate-100">
                  Section 1: Client Demographics
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 uppercase">First Name <span className="text-red-500">*</span></label>
                    <input
                      type="text"
                      required
                      value={newClient.first_name}
                      onChange={(e) => setNewClient({ ...newClient, first_name: e.target.value })}
                      placeholder="e.g. Liam"
                      className="mt-1 w-full text-xs p-2.5 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:border-violet-500 placeholder-slate-400"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 uppercase">Last Name <span className="text-red-500">*</span></label>
                    <input
                      type="text"
                      required
                      value={newClient.last_name}
                      onChange={(e) => setNewClient({ ...newClient, last_name: e.target.value })}
                      placeholder="e.g. Mwangi"
                      className="mt-1 w-full text-xs p-2.5 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:border-violet-500 placeholder-slate-400"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 uppercase">Date of Birth <span className="text-red-500">*</span></label>
                    <input
                      type="date"
                      required
                      value={newClient.date_of_birth}
                      onChange={(e) => setNewClient({ ...newClient, date_of_birth: e.target.value })}
                      className="mt-1 w-full text-xs p-2.5 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:border-violet-500 text-slate-700"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 uppercase">Gender <span className="text-red-500">*</span></label>
                    <select
                      value={newClient.gender}
                      onChange={(e) => setNewClient({ ...newClient, gender: e.target.value })}
                      className="mt-1 w-full text-xs p-2.5 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:border-violet-500 text-slate-700"
                    >
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 uppercase font-sans">Residence / Area</label>
                    <input
                      type="text"
                      value={newClient.residence}
                      onChange={(e) => setNewClient({ ...newClient, residence: e.target.value })}
                      placeholder="e.g. Westlands, Nairobi"
                      className="mt-1 w-full text-xs p-2.5 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:border-violet-500 placeholder-slate-400"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 uppercase font-sans">Religion (Optional)</label>
                    <input
                      type="text"
                      value={newClient.religion}
                      onChange={(e) => setNewClient({ ...newClient, religion: e.target.value })}
                      placeholder="e.g. Christianity, Islam"
                      className="mt-1 w-full text-xs p-2.5 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:border-violet-500 placeholder-slate-400"
                    />
                  </div>
                  <div className="col-span-1 md:col-span-2">
                    <label className="block text-[11px] font-bold text-slate-500 uppercase">Initial Diagnosis / Clinical Observations</label>
                    <input
                      type="text"
                      value={newClient.diagnosis}
                      onChange={(e) => setNewClient({ ...newClient, diagnosis: e.target.value })}
                      placeholder="e.g. Sensory over-responsiveness, minor spastic gait delay"
                      className="mt-1 w-full text-xs p-2.5 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:border-violet-500 placeholder-slate-400"
                    />
                  </div>
                  <div className="col-span-1 md:col-span-2">
                    <label className="block text-[11px] font-bold text-slate-500 uppercase">Chief Complaint</label>
                    <textarea
                      rows={2}
                      value={newClient.chief_complaint}
                      onChange={(e) => setNewClient({ ...newClient, chief_complaint: e.target.value })}
                      placeholder="e.g. Exhibiting hand hand shaking when targeting small blocks, and sensitivity to speaker systems."
                      className="mt-1 w-full text-xs p-2.5 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:border-violet-500 placeholder-slate-400"
                    ></textarea>
                  </div>
                </div>
              </div>

              {/* Caregiver registration subform */}
              <div className="space-y-4">
                <h4 className="text-xs font-bold text-violet-800 uppercase tracking-wider pb-1 border-b border-slate-100">
                  Section 2: Primary Caregiver indicator
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 uppercase">Caregiver First Name <span className="text-red-500">*</span></label>
                    <input
                      type="text"
                      required
                      value={newCaregiver.first_name}
                      onChange={(e) => setNewCaregiver({ ...newCaregiver, first_name: e.target.value })}
                      placeholder="First Name"
                      className="mt-1 w-full text-xs p-2.5 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:border-violet-500 placeholder-slate-400"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 uppercase">Caregiver Last Name <span className="text-red-500">*</span></label>
                    <input
                      type="text"
                      required
                      value={newCaregiver.last_name}
                      onChange={(e) => setNewCaregiver({ ...newCaregiver, last_name: e.target.value })}
                      placeholder="Last Name"
                      className="mt-1 w-full text-xs p-2.5 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:border-violet-500 placeholder-slate-400"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 uppercase">Phone Number <span className="text-red-500">*</span></label>
                    <input
                      type="tel"
                      required
                      value={newCaregiver.phone_number}
                      onChange={(e) => setNewCaregiver({ ...newCaregiver, phone_number: e.target.value })}
                      placeholder="e.g. +254 700 123 456"
                      className="mt-1 w-full text-xs p-2.5 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:border-violet-500 placeholder-slate-400 font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 uppercase">Relationship to Client <span className="text-red-500">*</span></label>
                    <select
                      value={newCaregiver.relationship_to_client}
                      onChange={(e) => setNewCaregiver({ ...newCaregiver, relationship_to_client: e.target.value })}
                      className="mt-1 w-full text-xs p-2.5 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:border-violet-500 text-slate-700"
                    >
                      <option value="Mother">Mother</option>
                      <option value="Father">Father</option>
                      <option value="Grandmother">Grandmother</option>
                      <option value="Grandfather">Grandfather</option>
                      <option value="Aunt">Aunt</option>
                      <option value="Uncle">Uncle</option>
                      <option value="Guardian">Legal Guardian</option>
                    </select>
                  </div>
                  <div className="col-span-1 md:col-span-2">
                    <label className="block text-[11px] font-bold text-slate-500 uppercase">Occupation (Optional)</label>
                    <input
                      type="text"
                      value={newCaregiver.occupation}
                      onChange={(e) => setNewCaregiver({ ...newCaregiver, occupation: e.target.value })}
                      placeholder="e.g. Business Administrator"
                      className="mt-1 w-full text-xs p-2.5 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:border-violet-500 placeholder-slate-400"
                    />
                  </div>
                </div>
              </div>

              {/* Form Actions */}
              <div className="flex justify-end gap-3 pt-4 border-t border-white/30">
                <button
                  type="button"
                  onClick={() => setOpenAddModal(false)}
                  className="px-4 py-2 font-bold text-slate-600 border border-white/45 rounded-xl text-xs bg-white/50 hover:bg-white/75 transition-colors"
                >
                  Cancel Close
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 font-bold text-white bg-violet-600 hover:bg-violet-700 border border-violet-500/20 rounded-xl text-xs shadow-md shadow-violet-500/10 transition-colors"
                  id="btn-confirm-register"
                >
                  Register Client File
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
