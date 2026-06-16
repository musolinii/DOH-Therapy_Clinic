/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  ClipboardCheck, 
  Dumbbell, 
  Plus, 
  Search, 
  Sparkles, 
  User, 
  Brain, 
  MessageCircle, 
  Navigation,
  Milestone,
  CheckCircle2,
  Calendar,
  AlertCircle
} from 'lucide-react';
import { Assessment, Client, User as StaffType, MeasurableGoal } from '../types';

interface AssessmentsTabProps {
  assessments: Assessment[];
  clients: Client[];
  therapists: StaffType[];
  currentUserId: string;
  onAddAssessment: (newAss: Omit<Assessment, 'id' | 'createdAt'>) => void;
  onUpdateGoalProgress: (assessmentId: string, goalId: string, newPercentage: number, newStatus: any) => void;
}

export default function AssessmentsTab({
  assessments,
  clients,
  therapists,
  currentUserId,
  onAddAssessment,
  onUpdateGoalProgress
}: AssessmentsTabProps) {
  
  const [selectedClientId, setSelectedClientId] = useState(clients[0]?.id || '');
  const [physicalDev, setPhysicalDev] = useState('');
  const [cognitiveDev, setCognitiveDev] = useState('');
  const [commAbilities, setCommAbilities] = useState('');
  const [socialSkills, setSocialSkills] = useState('');
  const [funcIndep, setFuncIndep] = useState('');
  const [challenges, setChallenges] = useState('');
  
  // Goals array configuration
  const [goalsList, setGoalsList] = useState<{title: string, date: string}[]>([]);
  const [newGoalTitle, setNewGoalTitle] = useState('');
  const [newGoalDate, setNewGoalDate] = useState('2026-09-30');

  const [activeAssessmentId, setActiveAssessmentId] = useState<string | null>(assessments[0]?.id || null);

  const handleAddGoalToDraft = () => {
    if (!newGoalTitle) return;
    setGoalsList([...goalsList, { title: newGoalTitle, date: newGoalDate }]);
    setNewGoalTitle('');
  };

  const handleRemoveGoalFromDraft = (index: number) => {
    const nextList = [...goalsList];
    nextList.splice(index, 1);
    setGoalsList(nextList);
  };

  const handleSubmitAssessment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedClientId || !challenges) {
      alert("Please select a client and outline primary clinical challenges/strengths.");
      return;
    }

    const compiledGoals: MeasurableGoal[] = goalsList.map((g, idx) => ({
      id: `gl-draft-${Date.now()}-${idx}`,
      title: g.title,
      targetDate: g.date,
      status: 'pending',
      progressPercentage: 10
    }));

    onAddAssessment({
      clientId: selectedClientId,
      therapistId: currentUserId,
      assessmentDate: new Date().toISOString().split('T')[0],
      physicalDevelopment: physicalDev || undefined,
      cognitiveDevelopment: cognitiveDev || undefined,
      communicationAbilities: commAbilities || undefined,
      socialInteractionSkills: socialSkills || undefined,
      functionalIndependence: funcIndep || undefined,
      challengesAndStrengths: challenges,
      measurableGoals: compiledGoals
    });

    // Reset forms
    setPhysicalDev('');
    setCognitiveDev('');
    setCommAbilities('');
    setSocialSkills('');
    setFuncIndep('');
    setChallenges('');
    setGoalsList([]);
    
    alert("System Schema Record: Baseline Assessment Filed Successfully!");
  };

  const activeAssessment = assessments.find(a => a.id === activeAssessmentId);
  const activeClient = activeAssessment 
    ? clients.find(c => c.id === activeAssessment.clientId)
    : null;

  return (
    <div id="assessments-workspace" className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-fade-in text-slate-800">
      
      {/* LEFT COLUMN: THE MASTER ASSESSMENT LOGS LIST */}
      <div id="assessments-index-column" className="lg:col-span-5 space-y-4">
        
        {/* FILING FORM CARD */}
        <div id="add-assessment-card" className="bg-white border border-slate-200 rounded-2xl p-6 shadow-3xs">
          <div className="flex items-center gap-2 mb-4">
            <ClipboardCheck className="w-5 h-5 text-amber-500" />
            <h2 className="text-sm font-black text-slate-950 uppercase tracking-wide">Filing New Assessment (4.2)</h2>
          </div>

          <form onSubmit={handleSubmitAssessment} className="space-y-4 text-xs">
            
            <div>
              <label className="block text-[10px] uppercase tracking-wider font-bold text-slate-500 mb-1">Target Client Profile *</label>
              <select 
                value={selectedClientId}
                onChange={(e) => setSelectedClientId(e.target.value)}
                className="w-full p-2.5 border border-slate-200 rounded-xl bg-slate-50 focus:outline-none"
              >
                {clients.map(c => (
                  <option key={c.id} value={c.id}>
                    {c.firstName} {c.lastName} ({c.clientIdentifier})
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-[10px] uppercase tracking-wider font-bold text-slate-500 mb-1">Physical Development Notes</label>
                <input 
                  type="text"
                  value={physicalDev}
                  onChange={(e) => setPhysicalDev(e.target.value)}
                  placeholder="Bilateral MAS score, spasticity gait, limb triggers..."
                  className="w-full p-2 border border-slate-200 rounded-lg focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-wider font-bold text-slate-500 mb-1">Cognitive Abilities</label>
                <input 
                  type="text"
                  value={cognitiveDev}
                  onChange={(e) => setCognitiveDev(e.target.value)}
                  placeholder="Visual tracking, puzzle solves, instruction focus..."
                  className="w-full p-2 border border-slate-200 rounded-lg focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-[10px] uppercase tracking-wider font-bold text-slate-500 mb-1">Communication Limits</label>
                <input 
                  type="text"
                  value={commAbilities}
                  onChange={(e) => setCommAbilities(e.target.value)}
                  placeholder="Vocalization counts, PECS card awareness, syllable count..."
                  className="w-full p-2 border border-slate-200 rounded-lg focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-wider font-bold text-slate-500 mb-1">Functional Autonomy</label>
                <input 
                  type="text"
                  value={funcIndep}
                  onChange={(e) => setFuncIndep(e.target.value)}
                  placeholder="Dress help needed, toilet transfer, self spoon-feed..."
                  className="w-full p-2 border border-slate-200 rounded-lg focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-wider font-bold text-slate-500 mb-1">Challenges &amp; Sighted Strengths Summary *</label>
              <textarea 
                rows={2}
                required
                value={challenges}
                onChange={(e) => setChallenges(e.target.value)}
                placeholder="Strength: Patient & child is cooperative. Challenge: Easily triggered by loud acoustics."
                className="w-full p-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-amber-500"
              />
            </div>

            {/* DRAFT MEASURABLE GOALS BUILDER */}
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-2.5">
              <span className="block text-[10px] font-bold uppercase text-slate-500">Form Goals Checklist Blueprint ({goalsList.length})</span>
              
              <div className="flex gap-2.5">
                <input 
                  type="text"
                  value={newGoalTitle}
                  onChange={(e) => setNewGoalTitle(e.target.value)}
                  placeholder="Step forward 5 strides using walking bars..."
                  className="flex-1 p-2 border border-slate-200 rounded-lg bg-white"
                />
                <input 
                  type="date"
                  value={newGoalDate}
                  onChange={(e) => setNewGoalDate(e.target.value)}
                  className="p-1 border border-slate-200 rounded-lg bg-white w-28 text-[11px]"
                />
                <button
                  type="button"
                  onClick={handleAddGoalToDraft}
                  className="px-3 bg-amber-500 hover:bg-amber-600 font-extrabold text-white rounded-lg text-xs"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              {goalsList.length > 0 && (
                <div className="space-y-1.5 pt-1.5 border-t border-slate-200">
                  {goalsList.map((g, idx) => (
                    <div key={idx} className="flex justify-between items-center bg-white p-2 rounded-lg border border-slate-150 text-[10.5px]">
                      <span className="truncate pr-2 font-medium max-w-[200px]">{g.title}</span>
                      <div className="flex items-center gap-1.5">
                        <span className="text-[9px] text-slate-400">Target: {g.date}</span>
                        <button 
                          type="button" 
                          onClick={() => handleRemoveGoalFromDraft(idx)}
                          className="text-red-500 hover:scale-110"
                        >
                          &times;
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <button
              type="submit"
              className="w-full py-2.5 bg-amber-500 hover:bg-amber-600 text-white font-black rounded-xl shadow-xs transition uppercase text-xs tracking-wider"
            >
              Commit Baseline File
            </button>

          </form>
        </div>

      </div>

      {/* RIGHT COLUMN: REVIEWS & INTERACTIVE OBJECTIVES ROADMAP */}
      <div id="assessments-timeline-column" className="lg:col-span-12 xl:col-span-7 bg-white border border-slate-200 p-6 rounded-2xl shadow-3xs">
        
        <div className="flex justify-between items-center mb-6 border-b border-slate-100 pb-4">
          <div>
            <h2 className="text-base font-extrabold text-slate-900 tracking-tight">Development Goal Maps</h2>
            <p className="text-xs text-slate-500">Update and audit active patient rehabilitation levels</p>
          </div>
          
          <div className="flex items-center gap-2">
            <span className="text-[10px] text-slate-400 font-medium">Select Evaluation File:</span>
            <select 
              value={activeAssessmentId || ''} 
              onChange={(e) => setActiveAssessmentId(e.target.value)}
              className="p-1.5 border border-slate-200 rounded-lg text-xs bg-slate-50 font-bold"
            >
              {assessments.map(ass => {
                const targetCli = clients.find(c => c.id === ass.clientId);
                return (
                  <option key={ass.id} value={ass.id}>
                    {targetCli?.firstName} {targetCli?.lastName} ({new Date(ass.assessmentDate).toLocaleDateString(undefined, {month:'short', year:'2-digit'})})
                  </option>
                );
              })}
            </select>
          </div>
        </div>

        {activeAssessment && activeClient ? (
          <div className="space-y-6">
            
            {/* Core Overview banner */}
            <div className="p-4 bg-amber-50 rounded-2xl border border-amber-200/60 flex items-start gap-3.5">
              <div className="p-2.5 bg-white rounded-xl text-amber-600">
                <Brain className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <span className="text-[10.5px] uppercase font-bold text-amber-700 tracking-wider font-semibold">Diagnostic Target Details</span>
                <h3 className="text-sm font-extrabold text-slate-950 mt-0.5">
                  {activeClient.firstName} {activeClient.lastName} — {activeClient.disabilityOrDiagnosis}
                </h3>
                <p className="text-xs text-slate-600 max-w-xl">
                  {activeAssessment.challengesAndStrengths}
                </p>
              </div>
            </div>

            {/* Categorized Developmental Milestones */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              <div className="p-4 bg-slate-50 border border-slate-150 rounded-xl space-y-1.5 text-xs text-slate-700">
                <span className="block font-black text-slate-950 uppercase text-[9.5px] tracking-wider border-b border-slate-200/80 pb-1 flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 bg-sky-500 rounded-full" />
                  Physical Path
                </span>
                <p className="leading-relaxed font-normal text-slate-600 text-[11.5px] p-0.5">
                  {activeAssessment.physicalDevelopment || "None logged"}
                </p>
              </div>

              <div className="p-4 bg-slate-50 border border-slate-150 rounded-xl space-y-1.5 text-xs text-slate-700">
                <span className="block font-black text-slate-950 uppercase text-[9.5px] tracking-wider border-b border-slate-200/80 pb-1 flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
                  Cognitive Progress Profile
                </span>
                <p className="leading-relaxed font-normal text-slate-600 text-[11.5px] p-0.5">
                  {activeAssessment.cognitiveDevelopment || "None logged"}
                </p>
              </div>

              <div className="p-4 bg-slate-50 border border-slate-150 rounded-xl space-y-1.5 text-xs text-slate-700">
                <span className="block font-black text-slate-950 uppercase text-[9.5px] tracking-wider border-b border-slate-200/80 pb-1 flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 bg-orange-500 rounded-full" />
                  Speech &amp; Communication Actions
                </span>
                <p className="leading-relaxed font-normal text-slate-600 text-[11.5px] p-0.5">
                  {activeAssessment.communicationAbilities || "None logged"}
                </p>
              </div>

              <div className="p-4 bg-slate-50 border border-slate-150 rounded-xl space-y-1.5 text-xs text-slate-700">
                <span className="block font-black text-slate-950 uppercase text-[9.5px] tracking-wider border-b border-slate-200/80 pb-1 flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 bg-purple-500 rounded-full" />
                  Self Sufficiency &amp; Independence
                </span>
                <p className="leading-relaxed font-normal text-slate-600 text-[11.5px] p-0.5">
                  {activeAssessment.functionalIndependence || "None logged"}
                </p>
              </div>

            </div>

            {/* Interactive Measurable Goals Progress Updater (MySQL JSON Column mapping) */}
            <div className="p-5 border border-slate-150 rounded-2xl bg-white space-y-4 shadow-3xs">
              <span className="block text-xs font-black text-slate-950 uppercase tracking-wider flex items-center gap-2 border-b border-slate-100 pb-2">
                <Milestone className="w-4.5 h-4.5 text-amber-500" />
                Audit Target Milestones (JSON column: measurable_goals)
              </span>

              {activeAssessment.measurableGoals.length > 0 ? (
                <div className="space-y-4">
                  {activeAssessment.measurableGoals.map((g) => {
                    const isCompleted = g.progressPercentage >= 100 || g.status === 'achieved';
                    
                    return (
                      <div key={g.id} className="p-4 bg-slate-50/70 border border-slate-200 rounded-xl hover:border-slate-300 transition duration-150 flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
                        
                        <div className="space-y-1 cursor-default min-w-0 flex-1">
                          <p className={`text-xs font-bold leading-relaxed ${isCompleted ? 'line-through text-slate-400' : 'text-slate-900'}`}>
                            {g.title}
                          </p>
                          <div className="flex gap-3 text-[10px] text-slate-400 font-semibold uppercase tracking-wider">
                            <span>Target Horizon: {new Date(g.targetDate).toLocaleDateString(undefined, {month:'short', day:'numeric', year:'numeric'})}</span>
                            <span>Status: {g.status.replace('_', ' ')}</span>
                          </div>
                        </div>

                        {/* Interactive Range inputs for real-time slider updating */}
                        <div className="flex items-center gap-4 w-full md:w-auto self-stretch md:self-auto">
                          <div className="flex-1 md:flex-initial flex items-center gap-2">
                            <span className="text-[10px] text-slate-500 font-bold shrink-0">Progress:</span>
                            <input 
                              type="range"
                              min="0"
                              max="100"
                              step="5"
                              value={g.progressPercentage}
                              disabled={isCompleted}
                              onChange={(e) => {
                                const val = parseInt(e.target.value);
                                const status = val >= 100 ? 'achieved' : 'in_progress';
                                onUpdateGoalProgress(activeAssessment.id, g.id, val, status);
                              }}
                              className="accent-amber-500 h-1.5 bg-slate-200 rounded-lg cursor-pointer max-w-[130px]"
                            />
                            <span className="text-xs font-black text-slate-800 w-10 text-right">{g.progressPercentage}%</span>
                          </div>
                          
                          {isCompleted ? (
                            <span className="p-1 bg-emerald-50 text-emerald-600 border border-emerald-200 rounded-full shadow-3xs" title="Goal Achieved">
                              <CheckCircle2 className="w-5 h-5 fill-white" />
                            </span>
                          ) : (
                            <span className="p-1 bg-amber-50 text-amber-600 border border-amber-200 rounded-full shadow-3xs" title="In Progress">
                              <Milestone className="w-5 h-5" />
                            </span>
                          )}
                        </div>

                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-6 text-xs text-slate-400 border border-dashed border-slate-200 rounded-xl bg-slate-50">
                  <AlertCircle className="w-5 h-5 text-slate-300 mx-auto mb-1" />
                  No specific clinical milestones tracked on this baseline evaluation file yet.
                </div>
              )}
            </div>

          </div>
        ) : (
          <div className="text-center py-12 text-slate-400 text-xs">
            <ClipboardCheck className="w-10 h-10 text-slate-300 mx-auto mb-2" />
            No baseline records discovered. File an evaluation on the left panel.
          </div>
        )}

      </div>

    </div>
  );
}
