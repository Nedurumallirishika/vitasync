import React, { useEffect, useState } from 'react';
import { useApp } from '../context/AppContext';
import { Bell, Check, Clock, Heart, Award, Volume2, ShieldAlert } from 'lucide-react';

export const AlarmRinger: React.FC = () => {
  const { activeRingingAlarm, dismissRingingAlarm, showSuccessMessage } = useApp();
  const [pulseCount, setPulseCount] = useState(0);

  useEffect(() => {
    if (!activeRingingAlarm) return;

    // Pulse animation timer
    const interval = setInterval(() => {
      setPulseCount(p => p + 1);
    }, 1500);

    return () => clearInterval(interval);
  }, [activeRingingAlarm]);

  if (!activeRingingAlarm && !showSuccessMessage) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-md">
      
      {/* 1. ACTIVE ALARM RINGER PLAYER */}
      {activeRingingAlarm && (
        <div className="bg-white border border-slate-200 rounded-3xl p-8 max-w-md w-full text-center relative overflow-hidden shadow-2xl">
          
          {/* Pulsing visual rings */}
          <div className="absolute inset-0 flex items-center justify-center -z-10 pointer-events-none">
            <div className={`absolute w-44 h-44 rounded-full bg-blue-500/5 border border-blue-500/10 transition-transform duration-1000 scale-[1.5] ${pulseCount % 2 === 0 ? 'animate-ping' : ''}`} />
            <div className="absolute w-32 h-32 rounded-full bg-indigo-500/5 border border-indigo-500/10" />
          </div>

          <div className="flex justify-center mb-6">
            <div className="bg-blue-50 p-5 rounded-full border border-blue-100 animate-bounce">
              <Bell className="w-10 h-10 text-blue-600 fill-blue-600/10" />
            </div>
          </div>

          <span className="text-[10px] uppercase tracking-widest bg-blue-50 text-blue-600 px-3 py-1 rounded-full border border-blue-100 font-semibold font-mono">
            Healthy Reminder
          </span>

          <h3 id="ringing-alarm-title" className="text-2xl font-black text-slate-900 mt-4 tracking-tight">
            {activeRingingAlarm.title}
          </h3>

          <p className="text-slate-500 text-sm mt-2 flex items-center justify-center gap-1.5">
            <Clock className="w-4 h-4 text-blue-600" />
            Scheduled for <span className="font-bold text-slate-800">{activeRingingAlarm.time}</span>
          </p>

          <div className="mt-4 p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-500 inline-flex items-center gap-2">
            <Volume2 className="w-3.5 h-3.5 text-blue-600" />
            Tone: <span className="text-slate-800 capitalize font-mono">{activeRingingAlarm.tone.replace('_', ' ')}</span>
          </div>

          {activeRingingAlarm.mealType && (
            <div className="mt-3 text-xs bg-indigo-50 text-indigo-700 py-1.5 px-4 rounded-xl inline-block border border-indigo-100">
              Personalized dietary schedule
            </div>
          )}

          <div className="mt-8">
            <button
              id="btn-dismiss-alarm"
              onClick={dismissRingingAlarm}
              className="w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold rounded-2xl shadow-lg shadow-blue-500/15 transition transform active:scale-95 flex items-center justify-center space-x-2"
            >
              <Check className="w-5 h-5" />
              <span>Mark as Done</span>
            </button>
          </div>
        </div>
      )}

      {/* 2. SUCCESS POST-RINGING REINFORCEMENT MESSAGE */}
      {showSuccessMessage && !activeRingingAlarm && (
        <div className="bg-white border border-emerald-200 rounded-3xl p-8 max-w-md w-full text-center relative overflow-hidden shadow-2xl shadow-emerald-500/5 animate-fade-in">
          <div className="flex justify-center mb-4">
            <div className="bg-emerald-50 p-4 rounded-full border border-emerald-100">
              <Award className="w-12 h-12 text-emerald-600" />
            </div>
          </div>

          <h3 className="text-2xl font-black text-slate-900 tracking-tight">
            Fantastic Effort!
          </h3>

          <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-100 my-4 text-emerald-800 font-medium text-sm leading-relaxed">
            "Good job! Your task is done. Thanks for choosing us."
          </div>

          <p className="text-xs text-slate-500">
            Completing tasks daily maintains normal function, controls symptoms progression, and improves longevity. Keep it up!
          </p>

          <div className="mt-6 flex justify-center">
            <div className="flex items-center space-x-1.5 text-blue-600 font-semibold text-xs bg-blue-50 px-3 py-1.5 rounded-full border border-blue-100">
              <Heart className="w-3.5 h-3.5 fill-blue-600" />
              <span>Stay Healthy, Stay Synchronized</span>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
