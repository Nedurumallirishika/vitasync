import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { PatientLog, UserProfile } from '../types';
import { Stethoscope, User, Calendar, MessageSquare, Check, BrainCircuit, HeartPulse, Send } from 'lucide-react';

export const DoctorDashboard: React.FC = () => {
  const { logs, users, submitDoctorAdvice, currentUser } = useApp();
  const [adviceInputs, setAdviceInputs] = useState<Record<string, string>>({});
  const [activeTab, setActiveTab] = useState<'logs' | 'patients'>('logs');

  if (!currentUser) return null;

  const handleAdviceSubmit = async (logId: string) => {
    const text = adviceInputs[logId];
    if (!text || text.trim() === '') return;
    await submitDoctorAdvice(logId, text);
    setAdviceInputs(prev => ({ ...prev, [logId]: '' }));
  };

  const patients = users.filter(u => u.role === 'patient');

  return (
    <div className="max-w-6xl mx-auto px-6 py-8">
      
      {/* Banner / Header */}
      <div className="bg-gradient-to-r from-blue-900 to-slate-900 border border-blue-800 rounded-3xl p-6 md:p-8 mb-8 text-white relative overflow-hidden shadow-xl">
        <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl -z-10" />
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center space-x-4">
            <div className="bg-white/10 p-4 rounded-2xl border border-white/20">
              <Stethoscope className="w-8 h-8 text-blue-300" />
            </div>
            <div>
              <h2 className="text-2xl font-black tracking-tight">{currentUser.name}</h2>
              <p className="text-sm text-blue-200 font-medium mt-0.5">{currentUser.specialty || 'General Practitioner'} | {currentUser.hospital || 'Metro Health Network'}</p>
              <p className="text-xs text-blue-300/70 font-mono mt-1">Provider ID: Vita-Doc-{currentUser.id.split('-')[1] || '7482'}</p>
            </div>
          </div>
          
          <div className="flex bg-slate-950/40 p-1 rounded-2xl border border-white/10 self-start md:self-center">
            <button
              onClick={() => setActiveTab('logs')}
              className={`px-5 py-2.5 rounded-xl text-xs font-semibold transition flex items-center space-x-2 ${
                activeTab === 'logs' ? 'bg-white text-slate-900 shadow-md' : 'text-slate-300 hover:text-white'
              }`}
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Incoming Patient Logs</span>
              {logs.filter(l => !l.doctorAdvice).length > 0 && (
                <span className="bg-red-500 text-white font-black text-[10px] w-4.5 h-4.5 rounded-full flex items-center justify-center animate-pulse">
                  {logs.filter(l => !l.doctorAdvice).length}
                </span>
              )}
            </button>
            <button
              onClick={() => setActiveTab('patients')}
              className={`px-5 py-2.5 rounded-xl text-xs font-semibold transition flex items-center space-x-2 ${
                activeTab === 'patients' ? 'bg-white text-slate-900 shadow-md' : 'text-slate-300 hover:text-white'
              }`}
            >
              <User className="w-3.5 h-3.5" />
              <span>Linked Patients</span>
              <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold ${activeTab === 'patients' ? 'bg-slate-100 text-slate-800' : 'bg-white/10 text-white'}`}>
                {patients.length}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Sections */}
      {activeTab === 'logs' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-bold text-slate-800">Daily Symptoms & Activity Reports</h3>
              <p className="text-xs text-slate-500">Review symptoms submitted by linked patients and write real-time advice</p>
            </div>
          </div>

          {logs.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-3xl p-12 text-center text-slate-400">
              <HeartPulse className="w-12 h-12 text-slate-300 mx-auto mb-4" />
              <p className="font-semibold text-slate-600">No patient logs submitted yet.</p>
              <p className="text-xs text-slate-400 mt-1">Logs posted by patients will appear here in real-time for clinical analysis.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6">
              {logs.map(log => {
                const hasAdvice = !!log.doctorAdvice;
                return (
                  <div
                    key={log.id}
                    className={`bg-white border rounded-3xl p-6 transition duration-200 shadow-sm hover:shadow-md ${
                      hasAdvice ? 'border-slate-200 opacity-95' : 'border-blue-300 ring-4 ring-blue-500/5'
                    }`}
                  >
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-4 mb-4">
                      <div className="flex items-center space-x-3">
                        <div className="bg-slate-50 p-2 rounded-xl border border-slate-200">
                          <User className="w-5 h-5 text-blue-600" />
                        </div>
                        <div>
                          <h4 className="font-bold text-slate-900 text-base">{log.patientName}</h4>
                          <p className="text-xs text-slate-500 font-medium">
                            Age: {log.patientAge || 'N/A'} | Gender: {log.patientId === 'usr-1' ? 'Male' : 'N/A'}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center space-x-3">
                        <span className="text-xs font-mono text-slate-600 flex items-center gap-1.5 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-200">
                          <Calendar className="w-3.5 h-3.5 text-blue-600" />
                          {log.date}
                        </span>
                        {hasAdvice ? (
                          <span className="text-[10px] uppercase tracking-wider font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 px-2.5 py-1 rounded-full flex items-center gap-1">
                            <Check className="w-3.5 h-3.5" /> Advised
                          </span>
                        ) : (
                          <span className="text-[10px] uppercase tracking-wider font-bold bg-amber-50 text-amber-700 border border-amber-200 px-2.5 py-1 rounded-full animate-pulse">
                            Needs Advice
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
                      {/* Left: Patient reporting */}
                      <div className="space-y-3 bg-slate-50 p-4 rounded-2xl border border-slate-200">
                        <div>
                          <span className="text-[10px] uppercase tracking-wider font-semibold text-slate-500 block mb-1">
                            Daily Activity & Habits
                          </span>
                          <p className="text-sm text-slate-800 font-medium">{log.activity || "None logged."}</p>
                        </div>
                        <div>
                          <span className="text-[10px] uppercase tracking-wider font-semibold text-red-600 block mb-1">
                            Symptoms & Problems Facing
                          </span>
                          <p className="text-sm text-red-700 font-semibold">{log.problems || "None reported."}</p>
                        </div>
                      </div>

                      {/* Right: AI solution & Medical context */}
                      <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 flex flex-col justify-between">
                        <div>
                          <span className="text-[10px] uppercase tracking-wider font-semibold text-blue-600 flex items-center gap-1 mb-2">
                            <BrainCircuit className="w-4 h-4" /> Smart Ingredient Assist
                          </span>
                          <div className="text-xs text-slate-600 leading-relaxed font-sans line-clamp-6 overflow-y-auto pr-1">
                            {log.solution || "No local solutions synthesized."}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Doctor advice action */}
                    <div className="border-t border-slate-100 pt-4 mt-4">
                      {hasAdvice ? (
                        <div className="bg-indigo-50 border border-indigo-200 rounded-2xl p-4">
                          <span className="text-[10px] uppercase tracking-wider font-semibold text-indigo-700 flex items-center gap-1 mb-1">
                            <Stethoscope className="w-3.5 h-3.5" /> {log.doctorName || 'Doctor'} Advice
                          </span>
                          <p className="text-sm text-slate-800 font-medium italic">"{log.doctorAdvice}"</p>
                        </div>
                      ) : (
                        <div className="flex items-center gap-3">
                          <input
                            type="text"
                            placeholder="Write medical advice, prescription directions, or wellness guidance..."
                            value={adviceInputs[log.id] || ''}
                            onChange={e => setAdviceInputs({ ...adviceInputs, [log.id]: e.target.value })}
                            onKeyDown={e => { if (e.key === 'Enter') handleAdviceSubmit(log.id); }}
                            className="flex-1 rounded-xl bg-slate-50 border border-slate-200 px-4 py-3 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition"
                          />
                          <button
                            onClick={() => handleAdviceSubmit(log.id)}
                            className="bg-blue-600 hover:bg-blue-500 text-white px-5 py-3 rounded-xl text-xs font-bold transition flex items-center gap-1.5 shrink-0 shadow-lg shadow-blue-600/10"
                          >
                            <Send className="w-3.5 h-3.5" />
                            <span>Prescribe</span>
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {activeTab === 'patients' && (
        <div className="space-y-6 animate-fade-in">
          <div>
            <h3 className="text-lg font-bold text-slate-800">Your Managed Patients</h3>
            <p className="text-xs text-slate-500">View chronic condition metrics and contact profiles</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {patients.map(patient => (
              <div key={patient.id} className="bg-white border border-slate-200 rounded-3xl p-6 relative overflow-hidden shadow-sm hover:shadow-md transition">
                <div className="absolute top-4 right-4 text-slate-300">
                  <User className="w-12 h-12 stroke-[1]" />
                </div>
                <h4 className="text-lg font-bold text-slate-900">{patient.name}</h4>
                <p className="text-xs text-slate-500 mt-1">Age: {patient.age || '45'} | Gender: {patient.gender || 'Male'}</p>
                
                <div className="mt-4 space-y-2">
                  <div className="text-xs">
                    <span className="text-slate-500 block mb-1">Diagnosed Needs:</span>
                    <div className="flex flex-wrap gap-1.5">
                      {(patient.needs || ['hypertension', 'diabetes']).map(n => (
                        <span key={n} className="bg-indigo-50 text-indigo-700 border border-indigo-150 px-2 py-0.5 rounded text-[10px] capitalize font-semibold">
                          {n}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 pt-3 border-t border-slate-100 text-xs">
                    <div>
                      <span className="text-slate-500 block">Contact Phone:</span>
                      <span className="text-slate-800 font-bold">{patient.phone || '+1 (555) 987-6543'}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 block">Delivery Address:</span>
                      <span className="text-slate-800 font-bold truncate block" title={patient.address}>{patient.address || '789 Pine Street, Green Valley'}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
