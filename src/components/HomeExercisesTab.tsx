/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Dumbbell, 
  Plus, 
  Sparkles, 
  HelpCircle, 
  Calendar, 
  Eye, 
  User, 
  Clipboard, 
  HeartHandshake,
  Heart,
  FileText,
  AlertCircle,
  Clock,
  CheckCircle,
  FileCheck
} from 'lucide-react';
import { HomeExercisePlan, CaregiverObservation, Client, User as StaffType } from '../types';

interface HomeExercisesTabProps {
  homePlans: HomeExercisePlan[];
  observations: CaregiverObservation[];
  clients: Client[];
  therapists: StaffType[];
  currentUserRole: string;
  associatedClientId?: string; // Caregiver's matched patient ID if applicable
  onAddHomePlan: (newPlan: Omit<HomeExercisePlan, 'id' | 'createdAt'>) => void;
  onAddObservation: (newObs: Omit<CaregiverObservation, 'id' | 'createdAt'>) => void;
  onUpdatePlanStatus: (planId: string, status: any) => void;
}

export default function HomeExercisesTab({
  homePlans,
  observations,
  clients,
  therapists,
  currentUserRole,
  associatedClientId,
  onAddHomePlan,
  onAddObservation,
  onUpdatePlanStatus
}: HomeExercisesTabProps) {
  
  // Therapist Form states
  const [selectedClientId, setSelectedClientId] = useState(clients[0]?.id || '');
  const [instructions, setInstructions] = useState('');
  const [frequency, setFrequency] = useState('Twice daily (mornings & evenings)');

  // Caregiver Form states
  const [obsDate, setObsDate] = useState(new Date().toISOString().split('T')[0]);
  const [obsDetails, setObsDetails] = useState('');
  const [obsProgress, setObsProgress] = useState('');
  const [obsChallenges, setObsChallenges] = useState('');

  const clientMap = React.useMemo(() => {
    return new Map(clients.map(c => [c.id, `${c.firstName} ${c.lastName}`]));
  }, [clients]);

  const identifierMap = React.useMemo(() => {
    return new Map(clients.map(c => [c.id, c.clientIdentifier]));
  }, [clients]);

  const therapistMap = React.useMemo(() => {
    return new Map(therapists.map(t => [t.id, t.fullName]));
  }, [therapists]);

  // Submit new Home Exercise Plan by Therapist
  const handleHomePlanSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedClientId || !instructions) {
      alert("Please fill in the client and instructional guidelines.");
      return;
    }

    onAddHomePlan({
      clientId: selectedClientId,
      therapistId: 'usr-ther-1', // Default on-duty therapist
      instructions,
      estimatedFrequency: frequency || undefined,
      status: 'active'
    });

    setInstructions('');
    alert("Record Saved: Specialized Home Exercise Plan Prescribed to Guardian!");
  };

  // Submit Home Observation by Caregiver
  const handleObservationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In Caregiver mode, the observation belongs to their associated kid
    const targetId = associatedClientId || selectedClientId;
    
    if (!targetId || !obsDetails) {
      alert("Please specify the details of the child's home behavior / training observation.");
      return;
    }

    onAddObservation({
      clientId: targetId,
      caregiverId: 'cg-1', // Associated caregiver reference
      observationDate: obsDate,
      details: obsDetails,
      progressSighted: obsProgress || undefined,
      challengesNoted: obsChallenges || undefined
    });

    setObsDetails('');
    setObsProgress('');
    setObsChallenges('');
    alert("Database Synced: Observation Filed for Clinical Staff Audit!");
  };

  // Filter lists based on role
  const matchesCurrentCaregiver = (targetClientId: string) => {
    if (currentUserRole !== 'caregiver') return true;
    return targetClientId === associatedClientId;
  };

  const visiblePlans = homePlans.filter(p => matchesCurrentCaregiver(p.clientId));
  const visibleObservations = observations.filter(o => matchesCurrentCaregiver(o.clientId))
    .sort((a,b) => b.observationDate.localeCompare(a.observationDate));

  return (
    <div id="home-exercises-workspace" className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-fade-in text-slate-800">
      
      {/* 1. LEFT COLUMN: DIRECTIVE CREATORS */}
      <div id="exercise-creators-panel" className="lg:col-span-5 space-y-4">
        
        {/* THERAPIST PANEL: PRESCRIBE NEW HOME PLANS */}
        {currentUserRole !== 'caregiver' ? (
          <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-3xs">
            <h3 className="text-sm font-black text-slate-950 uppercase tracking-wide flex items-center gap-2 mb-4">
              <Dumbbell className="w-5 h-5 text-purple-600 hover:scale-105 transition" />
              Prescribe Home Exercise Plan
            </h3>

            <form onSubmit={handleHomePlanSubmit} className="space-y-4 text-xs">
              
              <div>
                <label className="block text-[10px] uppercase tracking-wider font-bold text-slate-500 mb-1">Target Patient Profile *</label>
                <select 
                  value={selectedClientId}
                  onChange={(e) => setSelectedClientId(e.target.value)}
                  className="w-full p-2.5 border border-slate-200 rounded-xl bg-slate-50 focus:outline-none focus:ring-1 focus:ring-purple-500"
                >
                  {clients.map(c => (
                    <option key={c.id} value={c.id}>
                      {c.firstName} {c.lastName} ({c.clientIdentifier})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-wider font-bold text-slate-500 mb-1">Instructional Directives &amp; Tasks *</label>
                <textarea 
                  rows={4}
                  required
                  value={instructions}
                  onChange={(e) => setInstructions(e.target.value)}
                  placeholder="Specify passive range stretching routines, pelvic floor upright posture games, PECS matching practices at meals..."
                  className="w-full p-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-purple-500"
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-wider font-bold text-slate-500 mb-1">Estimated Frequency / Schedule</label>
                <input 
                  type="text" 
                  value={frequency}
                  onChange={(e) => setFrequency(e.target.value)}
                  placeholder="e.g. Twice daily (morning stretching & evening play hours)"
                  className="w-full p-2.5 border border-slate-200 rounded-xl focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs rounded-xl shadow-sm transition uppercase tracking-wide text-center"
              >
                Release Home Program
              </button>

            </form>
          </div>
        ) : (
          /* CAREGIVER PANEL: SUBMIT CLINICAL OBSERVATIONS FROM HOME */
          <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-3xs">
            <h3 className="text-sm font-black text-teal-950 uppercase tracking-wide flex items-center gap-2 mb-4">
              <Heart className="w-5 h-5 text-teal-500 fill-teal-100 hover:scale-105 transition" />
              File Home Progress Note (4.7)
            </h3>

            <form onSubmit={handleObservationSubmit} className="space-y-4 text-xs">
              
              <div className="p-3 bg-teal-50 rounded-xl border border-teal-200/60 text-xs text-teal-800">
                <span>
                  <strong>Caregiver Support Loop:</strong> Fill in dynamic home feedback observations regarding 
                  <strong> {clients.find(c => c.id === associatedClientId)?.firstName || "your child"}</strong>. Click commit to sync.
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] uppercase tracking-wider font-bold text-slate-500 mb-1">Observation Date</label>
                  <input 
                    type="date" 
                    required
                    value={obsDate}
                    onChange={(e) => setObsDate(e.target.value)}
                    className="w-full p-2 border border-slate-200 rounded-xl focus:outline-none bg-slate-50"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-wider font-bold text-slate-500 mb-1">Target Patient Profile</label>
                  <div className="p-2 bg-slate-100 rounded-xl border text-slate-700 font-bold font-mono">
                    {clients.find(c => c.id === associatedClientId)?.firstName || "Emmanuel"}
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-wider font-bold text-slate-500 mb-1">Home Session Details &amp; Actions *</label>
                <textarea 
                  rows={3}
                  required
                  value={obsDetails}
                  onChange={(e) => setObsDetails(e.target.value)}
                  placeholder="e.g. Emmanuel succeeded in upright floor sitting on the mat for 45s while following my pointer toy..."
                  className="w-full p-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-teal-500"
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-wider font-bold text-slate-500 mb-1">Observed Milestones / Wins Sighted</label>
                <input 
                  type="text" 
                  value={obsProgress}
                  onChange={(e) => setObsProgress(e.target.value)}
                  placeholder="Seemed highly enthusiastic, did not lean left..."
                  className="w-full p-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-teal-500"
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-wider font-bold text-slate-500 mb-1 font-semibold">Stumbling Blocks Sighted</label>
                <textarea 
                  rows={2}
                  value={obsChallenges}
                  onChange={(e) => setObsChallenges(e.target.value)}
                  placeholder="Ankle hyper-tonics triggered spastic crying fits near minute 10..."
                  className="w-full p-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-teal-500"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs rounded-xl shadow-sm transition uppercase tracking-wide text-center"
              >
                Log Progress Observations
              </button>

            </form>
          </div>
        )}

      </div>

      {/* 2. RIGHT COLUMN: HOME DIRECTORY STREAMS */}
      <div id="rehab-logs-column" className="lg:col-span-7 space-y-6">
        
        {/* Active Home Exercise Prescriptions */}
        <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-3xs">
          <h2 className="text-base font-extrabold text-slate-900 mb-4 tracking-tight flex items-center justify-between pb-2 border-b border-slate-100">
            <span>Prescribed Home Programs (home_exercise_plans table)</span>
            <span className="text-xs bg-purple-50 text-purple-700 px-2 py-0.5 rounded-full font-bold">
              {visiblePlans.length} active plans
            </span>
          </h2>

          <div className="space-y-4">
            {visiblePlans.length > 0 ? (
              visiblePlans.map((plan) => {
                const isDiscontinued = plan.status === 'discontinued';
                const isCompleted = plan.status === 'completed';

                return (
                  <div key={plan.id} className="p-4 bg-slate-50/60 rounded-xl border border-slate-200 flex flex-col gap-3">
                    <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-1.5 border-b border-slate-200/40 pb-2">
                      <div>
                        <div className="flex items-center gap-1.5">
                          <strong className="text-xs font-black text-slate-950">
                            {clientMap.get(plan.clientId)}
                          </strong>
                          <span className="font-mono text-[9px] bg-slate-200 text-slate-600 font-bold px-1.5 py-0.5 rounded">
                            {identifierMap.get(plan.clientId)}
                          </span>
                        </div>
                        <span className="text-[10px] text-slate-400 mt-0.5 block font-medium">
                          Created by: {therapistMap.get(plan.therapistId) || "Clinical Staff"}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        {currentUserRole !== 'caregiver' ? (
                          <select 
                            value={plan.status}
                            onChange={(e: any) => onUpdatePlanStatus(plan.id, e.target.value)}
                            className="p-1 border border-slate-200 rounded text-[10px] font-bold bg-white focus:outline-none"
                          >
                            <option value="active">Active Plan</option>
                            <option value="completed">Completed / Arch</option>
                            <option value="discontinued">Discontinued</option>
                          </select>
                        ) : (
                          <span className={`px-2 py-0.5 rounded-md font-bold text-[9px] uppercase ${
                            isCompleted ? 'bg-emerald-100 text-emerald-800' : isDiscontinued ? 'bg-rose-100 text-rose-800' : 'bg-purple-100 text-purple-800'
                          }`}>
                            {plan.status}
                          </span>
                        )}
                      </div>
                    </div>

                    <p className={`text-xs text-slate-700 leading-relaxed font-normal bg-white p-3 rounded-lg border border-slate-100 ${isDiscontinued ? 'line-through text-slate-400 opacity-65':''}`}>
                      {plan.instructions}
                    </p>

                    {plan.estimatedFrequency && (
                      <div className="flex items-center gap-1 text-[11px] text-slate-500 font-medium">
                        <Clock className="w-3.5 h-3.5 text-slate-400" />
                        <span>Frequency: {plan.estimatedFrequency}</span>
                      </div>
                    )}
                  </div>
                );
              })
            ) : (
              <p className="text-center py-6 text-xs text-slate-400">No home exercise lists prescribed on record currently.</p>
            )}
          </div>
        </div>

        {/* Caregiver Observation Feeds */}
        <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-3xs">
          <h2 className="text-base font-extrabold text-slate-900 mb-4 tracking-tight flex items-center justify-between pb-2 border-b border-slate-100">
            <span>Guardian Observations Feed (caregiver_observations table)</span>
            <span className="text-xs font-mono bg-teal-50 text-teal-700 px-2 py-0.5 rounded-full font-bold">
              Submissions Log
            </span>
          </h2>

          <div className="space-y-4">
            {visibleObservations.length > 0 ? (
              visibleObservations.map((obs) => (
                <div key={obs.id} className="p-4 bg-white border border-slate-150 rounded-xl hover:border-slate-350 transition flex flex-col gap-2.5">
                  <div className="flex justify-between items-center bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100">
                    <div className="flex items-center gap-1.5">
                      <strong className="text-xs font-black text-slate-900">{clientMap.get(obs.clientId)}</strong>
                      <span className="font-mono text-[9px] bg-slate-200 text-slate-500 px-1 py-0.5 rounded font-bold">{identifierMap.get(obs.clientId)}</span>
                    </div>
                    
                    <span className="text-[10px] text-slate-400 font-bold font-mono">
                      Filed: {new Date(obs.observationDate).toLocaleDateString(undefined, {month: 'short', day: 'numeric', year: 'numeric'})}
                    </span>
                  </div>

                  <p className="text-xs text-slate-700 leading-relaxed font-normal">
                    {obs.details}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[10.5px] mt-1 text-slate-600 font-medium">
                    {obs.progressSighted && (
                      <div className="p-2 bg-emerald-50/50 border border-emerald-100 rounded-lg text-emerald-900">
                        <span className="font-bold text-emerald-800 block text-[8px] uppercase tracking-wider mb-0.5">Sighted Progress:</span>
                        {obs.progressSighted}
                      </div>
                    )}
                    {obs.challengesNoted && (
                      <div className="p-2 bg-rose-50/50 border border-rose-100 rounded-lg text-rose-900">
                        <span className="font-bold text-rose-800 block text-[8px] uppercase tracking-wider mb-0.5">Challenges:</span>
                        {obs.challengesNoted}
                      </div>
                    )}
                  </div>
                </div>
              ))
            ) : (
              <p className="text-center py-6 text-xs text-slate-300">No home observation logs filed yet.</p>
            )}
          </div>
        </div>

      </div>

    </div>
  );
}
