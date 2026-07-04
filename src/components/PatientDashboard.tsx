import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Disease, Alarm, OrderItem, PharmacyStore } from '../types';
import { 
  Plus, Bell, Clock, Trash2, Shield, HeartPulse, List, BookOpen, Utensils, 
  Sparkles, ShieldCheck, MapPin, Search, ShoppingCart, Eye, PlusCircle, CheckCircle,
  TrendingDown, Droplet, User, Stethoscope, ChevronRight, Play, RefreshCw, Send, HelpCircle
} from 'lucide-react';

export const PatientDashboard: React.FC = () => {
  const { 
    diseases, alarms, addNewAlarm, toggleAlarmEnabled, deleteAlarm, triggerAlarmManually,
    healthTip, loadingTip, refreshHealthTip, logActivity, logs, pharmacies, placeNewOrder, orders, currentUser,
    vitalsLogs, dailyHabits, addVitalLog, toggleHabit
  } = useApp();

  const [selectedVitalType, setSelectedVitalType] = useState<'blood_pressure' | 'blood_glucose' | 'water' | 'sleep' | 'pulse'>('blood_pressure');
  const [vitalValue, setVitalValue] = useState<number>(120);
  const [vitalValueSecondary, setVitalValueSecondary] = useState<number>(80);

  React.useEffect(() => {
    if (selectedVitalType === 'blood_pressure') {
      setVitalValue(120);
      setVitalValueSecondary(80);
    } else if (selectedVitalType === 'blood_glucose') {
      setVitalValue(110);
    } else if (selectedVitalType === 'water') {
      setVitalValue(4);
    } else if (selectedVitalType === 'sleep') {
      setVitalValue(7.5);
    } else if (selectedVitalType === 'pulse') {
      setVitalValue(72);
    }
  }, [selectedVitalType]);

  // Selected chronic disease dedicated section. Set default so it is always active on load.
  const [selectedDisease, setSelectedDisease] = useState<Disease>(() => diseases[0]);
  const [alarmForm, setAlarmForm] = useState({
    title: '',
    type: 'medication' as 'medication' | 'meal',
    time: '08:00',
    tone: 'gentle_piano',
    mealType: 'morning' as any
  });
  const [diseaseCategoryFilter, setDiseaseCategoryFilter] = useState('All');

  // Symptoms tracking form
  const [activityInput, setActivityInput] = useState('');
  const [problemsInput, setProblemsInput] = useState('');
  const [logging, setLogging] = useState(false);

  // Cart / Shopping
  const [selectedPharmacy, setSelectedPharmacy] = useState<PharmacyStore | null>(null);
  const [cart, setCart] = useState<Record<string, { item: any, qty: number }>>({});
  const [showReceipt, setShowReceipt] = useState(false);
  const [lastPlacedOrder, setLastPlacedOrder] = useState<any | null>(null);

  if (!currentUser) return null;

  // Filter diseases if patient has selected "needs", otherwise show all
  const needsList = currentUser.needs || ['hypertension', 'diabetes'];
  const userNeedsDiseases = diseases.filter(d => needsList.includes(d.id));
  const otherDiseases = diseases.filter(d => !needsList.includes(d.id));

  // Add to shopping cart
  const handleAddToCart = (item: any) => {
    setCart(prev => {
      const existing = prev[item.id];
      if (existing) {
        return {
          ...prev,
          [item.id]: { ...existing, qty: existing.qty + 1 }
        };
      } else {
        return {
          ...prev,
          [item.id]: { item, qty: 1 }
        };
      }
    });
  };

  const handleUpdateCartQty = (itemId: string, diff: number) => {
    setCart(prev => {
      const existing = prev[itemId];
      if (!existing) return prev;
      const nextQty = existing.qty + diff;
      if (nextQty <= 0) {
        const next = { ...prev };
        delete next[itemId];
        return next;
      }
      return {
        ...prev,
        [itemId]: { ...existing, qty: nextQty }
      };
    });
  };

  const cartTotal: number = Object.values(cart).reduce((sum: number, entry) => {
    const e = entry as { item: any; qty: number };
    return sum + (e.item.price * e.qty);
  }, 0) as number;

  const handlePlaceOrder = async () => {
    if (!selectedPharmacy) return;
    const items: OrderItem[] = Object.values(cart).map(c => {
      const entry = c as { item: any; qty: number };
      return {
        id: entry.item.id,
        name: entry.item.name,
        type: entry.item.type,
        quantity: entry.qty,
        price: entry.item.price
      };
    });

    try {
      const order = await placeNewOrder(selectedPharmacy.id, selectedPharmacy.name, items, cartTotal);
      setLastPlacedOrder(order);
      setCart({});
      setShowReceipt(true);
    } catch (err) {
      alert("Order placement failed. Check pharmacy connection.");
    }
  };

  const handleLogSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activityInput && !problemsInput) return;
    setLogging(true);
    try {
      await logActivity(activityInput, problemsInput);
      setActivityInput('');
      setProblemsInput('');
    } catch (err) {
      console.error(err);
    } finally {
      setLogging(false);
    }
  };

  const handleSetAlarmSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDisease) return;
    
    addNewAlarm({
      diseaseId: selectedDisease.id,
      diseaseName: selectedDisease.name.split(' (')[0],
      type: alarmForm.type,
      title: alarmForm.title || `${alarmForm.type === 'medication' ? 'Medication' : 'Meal'} for ${selectedDisease.name.split(' (')[0]}`,
      time: alarmForm.time,
      tone: alarmForm.tone,
      repeat: true,
      active: true,
      mealType: alarmForm.type === 'meal' ? alarmForm.mealType : undefined
    });

    setAlarmForm(prev => ({
      ...prev,
      title: ''
    }));
  };

  const renderSparkline = (data: typeof vitalsLogs) => {
    if (data.length === 0) {
      return (
        <div className="h-44 flex flex-col items-center justify-center bg-slate-50 border border-slate-100 rounded-2xl p-4 text-xs text-slate-400 italic text-center">
          <span>No readings tracked yet for this metric.</span>
          <span className="text-[10px] text-slate-500 mt-1">Use the panel above to input your first vital status!</span>
        </div>
      );
    }
    const width = 500;
    const height = 180;
    const padding = 25;

    const values = data.map(d => d.value);
    const maxVal = Math.max(...values, 10);
    const minVal = Math.min(...values, 0);
    const range = maxVal - minVal || 1;

    const points = data.map((d, i) => {
      const x = padding + (i * (width - padding * 2)) / Math.max(1, data.length - 1);
      const y = height - padding - ((d.value - minVal) * (height - padding * 2)) / range;
      return { x, y, ...d };
    });

    const pathD = points.length === 1 
      ? `M ${points[0].x} ${points[0].y} L ${points[0].x + 1} ${points[0].y}`
      : points.reduce((acc, p, i) => {
          return i === 0 ? `M ${p.x} ${p.y}` : `${acc} L ${p.x} ${p.y}`;
        }, '');

    // Area fill path
    const areaD = points.length === 1
      ? ''
      : `${pathD} L ${points[points.length - 1].x} ${height - padding} L ${points[0].x} ${height - padding} Z`;

    return (
      <div className="relative bg-slate-50 border border-slate-100 rounded-2xl p-4">
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-44 overflow-visible">
          <defs>
            <linearGradient id="sparklineGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#10b981" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#10b981" stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {/* Normal Standard Grid Lines */}
          <line x1={padding} y1={padding} x2={width - padding} y2={padding} stroke="#f1f5f9" strokeWidth="1" />
          <line x1={padding} y1={height / 2} x2={width - padding} y2={height / 2} stroke="#f1f5f9" strokeWidth="1" />
          <line x1={padding} y1={height - padding} x2={width - padding} y2={height - padding} stroke="#e2e8f0" strokeWidth="1.5" />
          
          {/* Shaded Area */}
          {areaD && <path d={areaD} fill="url(#sparklineGrad)" />}

          {/* Smooth Line Path */}
          <path d={pathD} fill="none" stroke="#10b981" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

          {/* Active Circles with tooltips */}
          {points.map((p, i) => (
            <g key={p.id} className="group/dot cursor-pointer">
              <circle
                cx={p.x}
                cy={p.y}
                r="6"
                fill="#ffffff"
                stroke="#10b981"
                strokeWidth="3"
                className="transition duration-150 hover:scale-125"
              />
              
              {/* Tooltip background card */}
              <g className="opacity-0 group-hover/dot:opacity-100 transition-opacity duration-150 pointer-events-none">
                <rect 
                  x={Math.max(10, Math.min(width - 110, p.x - 50))} 
                  y={Math.max(5, p.y - 45)} 
                  width="100" 
                  height="34" 
                  rx="6" 
                  fill="#1e293b" 
                />
                <text
                  x={Math.max(10, Math.min(width - 110, p.x - 50)) + 50}
                  y={Math.max(5, p.y - 45) + 14}
                  textAnchor="middle"
                  className="text-[9px] font-mono fill-white font-black"
                >
                  {p.value}{p.unit === 'mmHg' && p.valueSecondary ? `/${p.valueSecondary}` : ''} {p.unit}
                </text>
                <text
                  x={Math.max(10, Math.min(width - 110, p.x - 50)) + 50}
                  y={Math.max(5, p.y - 45) + 26}
                  textAnchor="middle"
                  className="text-[8px] font-bold fill-slate-300"
                >
                  {p.date} • {p.status.toUpperCase()}
                </text>
              </g>
            </g>
          ))}
        </svg>

        {/* Labels bar */}
        <div className="flex justify-between items-center text-[9px] font-mono text-slate-400 mt-2 border-t border-slate-100 pt-2">
          <span>{data[0].date}</span>
          <span>{data[data.length - 1].date}</span>
        </div>
      </div>
    );
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-8 space-y-8 animate-fade-in">
      
      {/* 1. HEALTHY TIP BANNER */}
      <div className="bg-slate-50 border border-blue-100 rounded-3xl p-6 relative overflow-hidden shadow-sm">
        <div className="absolute right-0 top-0 w-32 h-32 bg-blue-500/5 rounded-full blur-2xl pointer-events-none" />
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-start space-x-4">
            <div className="bg-blue-50 p-3 rounded-2xl border border-blue-200 shrink-0 mt-1 md:mt-0">
              <Sparkles className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <span className="text-[10px] tracking-widest uppercase font-black text-blue-600 font-mono">Daily Health Secret</span>
              {loadingTip ? (
                <div className="h-6 w-48 bg-slate-100 rounded animate-pulse mt-1" />
              ) : (
                <h3 className="text-lg font-black text-slate-800 mt-0.5">{healthTip?.tip || 'Load warm lemon water'}</h3>
              )}
              {healthTip && (
                <p className="text-xs text-slate-600 mt-2 max-w-2xl leading-relaxed">
                  <strong className="text-blue-600">Method:</strong> {healthTip.instructions} <br />
                  <strong className="text-emerald-600">Benefit:</strong> {healthTip.benefit} (Uses <span className="font-semibold text-slate-800">{healthTip.ingredients.join(', ')}</span>)
                </p>
              )}
            </div>
          </div>
          <button
            onClick={refreshHealthTip}
            title="Next Secret"
            className="p-3 bg-white hover:bg-slate-50 rounded-xl border border-slate-200 text-slate-600 transition hover:scale-105 shadow-sm"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Grid: Alarms Panel & Log Activity Journal */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* ALARMS SYSTEM PANEL (Lefthand Column) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-4">
              <div className="flex items-center space-x-3">
                <Bell className="w-5 h-5 text-blue-600" />
                <h3 className="font-bold text-slate-800 text-base">Medication & Meal Alarms</h3>
              </div>
              <span className="text-xs font-mono bg-blue-50 text-blue-700 border border-blue-200 px-2.5 py-1 rounded-full font-semibold">
                {alarms.length} Set
              </span>
            </div>

            {alarms.length === 0 ? (
              <div className="text-center py-8 text-slate-400 text-xs">
                <Clock className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                <p>No active alarms scheduled.</p>
                <p className="text-slate-500 mt-1">Select a chronic condition below to set your daily timers.</p>
              </div>
            ) : (
              <div className="space-y-3 max-h-[350px] overflow-y-auto pr-1">
                {alarms.map(alarm => (
                  <div key={alarm.id} className="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex items-center justify-between gap-4 transition hover:border-slate-350 shadow-sm">
                    <div className="flex items-start space-x-3 min-w-0">
                      <div className={`p-2.5 rounded-xl shrink-0 ${alarm.type === 'medication' ? 'bg-blue-50 text-blue-600 border border-blue-100' : 'bg-amber-50 text-amber-600 border border-amber-100'}`}>
                        <Clock className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <h4 className="font-bold text-slate-800 text-sm truncate">{alarm.title}</h4>
                        <div className="flex items-center gap-1.5 text-xs text-slate-500 mt-0.5">
                          <span className="font-bold text-slate-700 font-mono">{alarm.time}</span>
                          <span>•</span>
                          <span className="truncate capitalize">{alarm.diseaseName}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2 shrink-0">
                      <button
                        onClick={() => triggerAlarmManually(alarm)}
                        title="Test Alarm Immediately"
                        className="p-1.5 bg-white hover:bg-slate-50 border border-slate-200 hover:border-slate-300 rounded-lg text-blue-600 transition shadow-sm"
                      >
                        <Play className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => toggleAlarmEnabled(alarm.id)}
                        className={`w-10 h-6 rounded-full p-1 transition-colors duration-200 focus:outline-none ${alarm.active ? 'bg-blue-600' : 'bg-slate-200'}`}
                      >
                        <div className={`w-4 h-4 rounded-full bg-white transition-transform duration-200 transform ${alarm.active ? 'translate-x-4' : 'translate-x-0'}`} />
                      </button>
                      <button
                        onClick={() => deleteAlarm(alarm.id)}
                        className="p-1.5 text-slate-400 hover:text-red-500 transition"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* DAILY SYMPTOM TRACKER JOURNAL (Righthand Column) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
            <div className="border-b border-slate-100 pb-4 mb-4">
              <h3 className="font-bold text-slate-800 text-base">Personal Health Journal</h3>
              <p className="text-xs text-slate-500 mt-0.5">Log daily activities, state, and symptoms to get immediate home remedies</p>
            </div>

            <form onSubmit={handleLogSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5">Apply your Daily Activity & Habits</label>
                  <textarea
                    rows={3}
                    value={activityInput}
                    onChange={e => setActivityInput(e.target.value)}
                    placeholder="e.g., morning run 4km, had green salad, took my morning tablets, drank 3L water."
                    className="w-full text-xs rounded-2xl bg-slate-50 border border-slate-200 p-3 text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 resize-none placeholder-slate-400"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-red-600 mb-1.5">Problems or Symptoms facing</label>
                  <textarea
                    rows={3}
                    value={problemsInput}
                    onChange={e => setProblemsInput(e.target.value)}
                    placeholder="e.g., slight headache at 2pm, minor acidity after drinking coffee, feeling cold."
                    className="w-full text-xs rounded-2xl bg-slate-50 border border-slate-200 p-3 text-slate-800 focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500 resize-none placeholder-slate-400"
                  />
                </div>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="submit"
                  disabled={logging || (!activityInput && !problemsInput)}
                  className="bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white font-bold text-xs px-6 py-3 rounded-xl transition shadow-lg shadow-blue-500/10 flex items-center space-x-1.5"
                >
                  {logging ? (
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" />
                      <span>Synthesize Smart Remedies</span>
                    </>
                  )}
                </button>
              </div>
            </form>

            {/* Historical Entries & Doctor Feedback */}
            <div className="mt-6 border-t border-slate-100 pt-6">
              <span className="text-xs font-bold text-slate-500 block mb-3">Recent Logs & Doctor Direct Feedback:</span>
              <div className="space-y-4 max-h-[250px] overflow-y-auto pr-1">
                {logs.length === 0 ? (
                  <p className="text-center py-6 text-slate-400 text-xs font-medium">No logs submitted yet.</p>
                ) : (
                  logs.map(log => (
                    <div key={log.id} className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
                      <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                        <span className="text-[10px] text-slate-400 font-mono">{new Date(log.dateCreated).toLocaleDateString()}</span>
                        {log.doctorAdvice && (
                          <span className="text-[9px] uppercase tracking-wider bg-indigo-50 text-indigo-700 border border-indigo-150 px-2 py-0.5 rounded-full font-semibold flex items-center gap-1">
                            <Stethoscope className="w-3 h-3 text-indigo-600" /> Prescribed
                          </span>
                        )}
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-xs">
                        <div>
                          <span className="text-[10px] text-slate-500 block">Activity</span>
                          <p className="text-slate-700 font-medium truncate" title={log.activity}>{log.activity || 'Not logged'}</p>
                        </div>
                        <div>
                          <span className="text-[10px] text-red-500 block">Problems</span>
                          <p className="text-red-700 font-medium truncate" title={log.problems}>{log.problems || 'None'}</p>
                        </div>
                      </div>

                      {/* Doctor Clinical Advice Panel */}
                      {log.doctorAdvice ? (
                        <div className="bg-indigo-50 border border-indigo-150 rounded-xl p-3 text-xs">
                          <span className="font-bold text-indigo-700 flex items-center gap-1 mb-1">
                            <Stethoscope className="w-3.5 h-3.5" /> Doctor Advice ({log.doctorName}):
                          </span>
                          <p className="text-slate-800 italic">"{log.doctorAdvice}"</p>
                        </div>
                      ) : (
                        <div className="bg-slate-100/50 border border-slate-150 rounded-xl p-3 text-xs text-slate-500 flex items-center gap-1.5">
                          <HelpCircle className="w-3.5 h-3.5 text-slate-400" />
                          <span>Awaiting Doctor clinical review</span>
                        </div>
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>

          </div>
        </div>

      </div>

      {/* ACTIVE WELLNESS & CLINICAL METRICS TRACKER */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
        <div className="border-b border-slate-100 pb-4 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-black text-slate-800 flex items-center gap-2">
              <span className="p-1.5 bg-emerald-50 rounded-lg text-emerald-600 border border-emerald-100">
                <HeartPulse className="w-5 h-5 animate-pulse" />
              </span>
              VitaSync™ Active Wellness & Clinical Tracker
            </h3>
            <p className="text-xs text-slate-500 mt-1">Check daily tasks, log vitals, and view clinical trend graphs to stay healthy.</p>
          </div>
          <div className="flex items-center gap-1.5 self-start sm:self-center">
            <span className="inline-flex w-2.5 h-2.5 bg-emerald-500 rounded-full animate-ping" />
            <span className="text-[10px] font-black uppercase text-emerald-600 font-mono tracking-wider">Sync Active</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Column 1: Daily Habits Checklist (5 cols) */}
          <div className="lg:col-span-5 space-y-4 lg:border-r lg:border-slate-150 pr-0 lg:pr-8 border-b lg:border-b-0 pb-6 lg:pb-0">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-black text-slate-800 uppercase tracking-widest flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-emerald-600" /> Daily Habits Checklist
              </h4>
              <span className="text-[10px] font-bold text-slate-500">
                {dailyHabits.filter(h => h.completed).length}/{dailyHabits.length} Complete
              </span>
            </div>

            <div className="space-y-3">
              {dailyHabits.map(habit => (
                <div 
                  key={habit.id}
                  onClick={() => toggleHabit(habit.id)}
                  className={`group p-3.5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                    habit.completed 
                      ? 'bg-emerald-50/50 border-emerald-200 text-slate-500' 
                      : 'bg-slate-50 hover:bg-slate-100/70 border-slate-200 hover:border-slate-300 text-slate-800'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className={`w-5 h-5 rounded-md border flex items-center justify-center transition-colors duration-150 shrink-0 ${
                      habit.completed 
                        ? 'bg-emerald-600 border-emerald-600 text-white' 
                        : 'border-slate-300 bg-white group-hover:border-slate-400'
                    }`}>
                      {habit.completed && (
                        <svg className="w-3.5 h-3.5 stroke-2 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className={`text-xs font-semibold leading-snug truncate ${habit.completed ? 'line-through text-slate-400' : 'text-slate-800'}`}>
                        {habit.title}
                      </p>
                      <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-bold mt-1 inline-block uppercase tracking-wider ${
                        habit.category === 'Meds' ? 'bg-blue-50 text-blue-600' :
                        habit.category === 'Nutrition' ? 'bg-amber-50 text-amber-600' :
                        habit.category === 'Journal' ? 'bg-indigo-50 text-indigo-600' :
                        'bg-teal-50 text-teal-600'
                      }`}>
                        {habit.category}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 shrink-0 bg-white px-2.5 py-1 rounded-xl border border-slate-100 shadow-2xs">
                    <span className="text-amber-500 animate-pulse font-bold text-xs">🔥</span>
                    <span className="text-[10px] font-bold text-slate-600 font-mono">{habit.streak}d</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Micro-motivation box */}
            <div className="bg-blue-50/50 border border-blue-150 rounded-2xl p-4 flex items-start gap-3">
              <div className="p-2 bg-blue-100 text-blue-700 rounded-xl">
                <Sparkles className="w-4 h-4" />
              </div>
              <div className="text-xs">
                <span className="font-bold text-blue-800 block">Streak Power Activated</span>
                <p className="text-blue-600 mt-0.5 leading-relaxed">Checking off habits reinforces brain plasticity. Keep up the momentum to build lifelong wellness resilience!</p>
              </div>
            </div>
          </div>

          {/* Column 2: Vitals Logger and SVG Chart (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            {/* Vitals Selection Header */}
            <div className="flex flex-wrap gap-1.5">
              {(['blood_pressure', 'blood_glucose', 'water', 'sleep', 'pulse'] as const).map(type => {
                const label = type === 'blood_pressure' ? 'Blood Pressure' :
                              type === 'blood_glucose' ? 'Blood Glucose' :
                              type === 'water' ? 'Water Hydration' :
                              type === 'sleep' ? 'Sleep Hours' :
                              'Pulse rate';
                const isSelected = selectedVitalType === type;
                return (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setSelectedVitalType(type)}
                    className={`px-3 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
                      isSelected 
                        ? 'bg-slate-800 text-white shadow-sm' 
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200/70 border border-slate-200/50'
                    }`}
                  >
                    {type === 'blood_pressure' && <HeartPulse className="w-3.5 h-3.5" />}
                    {type === 'blood_glucose' && <Sparkles className="w-3.5 h-3.5 text-amber-500" />}
                    {type === 'water' && <Droplet className="w-3.5 h-3.5 text-blue-500" />}
                    {type === 'sleep' && <Clock className="w-3.5 h-3.5 text-indigo-500" />}
                    {type === 'pulse' && <HeartPulse className="w-3.5 h-3.5 text-red-500 animate-pulse" />}
                    <span>{label}</span>
                  </button>
                );
              })}
            </div>

            {/* Interactive Slider Input Panel */}
            <div className="bg-slate-50 border border-slate-150 rounded-2xl p-5 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-700">Log Current reading:</span>
                <span className="text-[10px] font-mono bg-slate-200/70 text-slate-800 px-2.5 py-0.5 rounded-full font-semibold">
                  Today, {new Date().toLocaleDateString()}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                {selectedVitalType === 'blood_pressure' ? (
                  <>
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-xs font-semibold">
                        <span className="text-slate-600">Systolic (High)</span>
                        <span className="text-blue-600 font-bold font-mono">{vitalValue} mmHg</span>
                      </div>
                      <input 
                        type="range" 
                        min="80" 
                        max="190" 
                        value={vitalValue} 
                        onChange={e => setVitalValue(parseInt(e.target.value))}
                        className="w-full accent-blue-600 h-1.5 bg-slate-200 rounded-lg cursor-pointer"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-xs font-semibold">
                        <span className="text-slate-600">Diastolic (Low)</span>
                        <span className="text-blue-600 font-bold font-mono">{vitalValueSecondary} mmHg</span>
                      </div>
                      <input 
                        type="range" 
                        min="50" 
                        max="120" 
                        value={vitalValueSecondary} 
                        onChange={e => setVitalValueSecondary(parseInt(e.target.value))}
                        className="w-full accent-blue-600 h-1.5 bg-slate-200 rounded-lg cursor-pointer"
                      />
                    </div>
                  </>
                ) : (
                  <div className="col-span-2 space-y-1.5">
                    <div className="flex justify-between text-xs font-semibold">
                      <span className="text-slate-600">
                        {selectedVitalType === 'blood_glucose' ? 'Blood Glucose Level' :
                         selectedVitalType === 'water' ? 'Hydration Intake' :
                         selectedVitalType === 'sleep' ? 'Total Rest Time' :
                         'Heart Rate'}
                      </span>
                      <span className="text-blue-600 font-bold font-mono">
                        {vitalValue} {selectedVitalType === 'blood_glucose' ? 'mg/dL' :
                                      selectedVitalType === 'water' ? 'glasses' :
                                      selectedVitalType === 'sleep' ? 'hrs' :
                                      'bpm'}
                      </span>
                    </div>
                    <input 
                      type="range" 
                      min={selectedVitalType === 'blood_glucose' ? '50' : selectedVitalType === 'water' ? '0' : selectedVitalType === 'sleep' ? '2' : '40'} 
                      max={selectedVitalType === 'blood_glucose' ? '300' : selectedVitalType === 'water' ? '15' : selectedVitalType === 'sleep' ? '14' : '180'} 
                      step={selectedVitalType === 'sleep' ? '0.5' : '1'}
                      value={vitalValue} 
                      onChange={e => setVitalValue(parseFloat(e.target.value))}
                      className="w-full accent-blue-600 h-1.5 bg-slate-200 rounded-lg cursor-pointer"
                    />
                  </div>
                )}
              </div>

              <div className="flex justify-between items-center pt-2">
                {/* Safe Guidance label */}
                <span className="text-[10px] text-slate-500 italic max-w-[280px] leading-tight">
                  {selectedVitalType === 'blood_pressure' && (vitalValue < 120 && vitalValueSecondary < 80 ? '✅ Ideal blood pressure reading.' : '⚠️ Elevated or warning stage. Monitor closely.')}
                  {selectedVitalType === 'blood_glucose' && (vitalValue < 100 ? '✅ Healthy fasting glucose levels.' : '⚠️ High glucose risk level.')}
                  {selectedVitalType === 'water' && (vitalValue >= 8 ? '✅ Hydration target completed!' : '💧 Drink more water for clean kidneys.')}
                  {selectedVitalType === 'sleep' && (vitalValue >= 7 && vitalValue <= 9 ? '✅ Perfect sleep duration.' : '🛌 Standard rest is 7-9 hours.')}
                  {selectedVitalType === 'pulse' && (vitalValue >= 60 && vitalValue <= 100 ? '✅ Normal resting pulse.' : '⚠️ Irregular pulse state.')}
                </span>

                <button
                  type="button"
                  onClick={() => addVitalLog(selectedVitalType, vitalValue, selectedVitalType === 'blood_pressure' ? vitalValueSecondary : undefined)}
                  className="bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs px-5 py-2.5 rounded-xl transition shadow-sm shrink-0 flex items-center gap-1.5"
                >
                  <PlusCircle className="w-4 h-4 text-emerald-400" />
                  <span>Log Reading</span>
                </button>
              </div>
            </div>

            {/* SVG Visual Progress Sparkline */}
            <div className="space-y-2">
              <span className="text-xs font-bold text-slate-700 block">6-Log Trend Analysis:</span>
              {renderSparkline(vitalsLogs.filter(v => v.type === selectedVitalType))}
            </div>

          </div>
        </div>
      </div>

      {/* 2. CHRONIC DISEASES CARE HUB & ALARMS BUILDER */}
      <div className="space-y-6">
        <div className="border-b border-slate-200 pb-4">
          <h3 className="text-xl font-black text-slate-800 tracking-tight flex items-center gap-2">
            <HeartPulse className="w-5 h-5 text-blue-600 animate-pulse" />
            ⚕ Chronic Disease Care Central & Alarms Builder
          </h3>
          <p className="text-xs text-slate-500 mt-1">
            Explore dedicated sections for each chronic disease listed in the app. Browse symptoms, understand clinical care, view kitchen dietary directions, and set custom medication/mealtime alarms with choice of ringtones.
          </p>
        </div>

        <div className="space-y-4">
          {/* Categories Filter Pills */}
          <div className="flex flex-wrap gap-1.5 pb-2 border-b border-slate-100">
            {['All', 'Cardiovascular', 'Metabolic', 'Endocrine', 'Respiratory', 'Neurological', 'Psychiatric', 'Autoimmune', 'Gastrointestinal', 'Renal', 'Infectious', 'Oncology'].map(cat => {
              const count = cat === 'All' ? diseases.length : diseases.filter(d => d.category === cat).length;
              if (count === 0 && cat !== 'All') return null;
              const isSelected = diseaseCategoryFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setDiseaseCategoryFilter(cat)}
                  className={`px-3 py-1.5 rounded-xl text-[11px] font-bold transition flex items-center gap-1.5 ${
                    isSelected 
                      ? 'bg-blue-600 text-white shadow-sm shadow-blue-600/10' 
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  <span>{cat}</span>
                  <span className={`text-[9px] px-1.5 py-0.5 rounded-full ${isSelected ? 'bg-white/20 text-white' : 'bg-slate-200 text-slate-500'}`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Quick-select Disease Pills Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-2 max-h-40 overflow-y-auto p-1 bg-slate-50 border border-slate-200 rounded-2xl">
            {(diseaseCategoryFilter === 'All' ? diseases : diseases.filter(d => d.category === diseaseCategoryFilter)).map(disease => {
              const isSelected = selectedDisease?.id === disease.id;
              const isUserNeed = userNeedsDiseases.some(d => d.id === disease.id);
              return (
                <button
                  key={disease.id}
                  type="button"
                  onClick={() => setSelectedDisease(disease)}
                  className={`p-2.5 rounded-xl text-left transition text-xs flex flex-col justify-between border ${
                    isSelected
                      ? 'bg-blue-50 border-blue-500 text-blue-800 shadow-sm'
                      : 'bg-white border-slate-200 hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  <div className="flex justify-between items-start w-full gap-1">
                    <span className="font-bold truncate" title={disease.name}>
                      {disease.name.split(' (')[0]}
                    </span>
                    {isUserNeed && (
                      <span className="text-[8px] bg-blue-600 text-white px-1 py-0.5 rounded shrink-0 font-extrabold uppercase font-mono">My Care</span>
                    )}
                  </div>
                  <span className="text-[9px] text-slate-400 mt-1 font-mono uppercase">{disease.category}</span>
                </button>
              );
            })}
          </div>
        </div>

        {selectedDisease && (
          <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm animate-fade-in">
            {/* 1. Large Feature Background Image Banner */}
            <div className="h-64 relative">
              <img
                src={selectedDisease.backgroundImage}
                alt={selectedDisease.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <span className="text-[10px] uppercase tracking-widest font-black bg-blue-600 text-white px-3 py-1 rounded-full font-mono">
                  {selectedDisease.category} Care Program
                </span>
                <h3 className="text-2xl md:text-3xl font-black text-white mt-2 tracking-tight drop-shadow-sm">
                  {selectedDisease.name}
                </h3>
                <p className="text-sm text-slate-200 mt-2 max-w-3xl font-medium drop-shadow-sm leading-relaxed">
                  {selectedDisease.overview}
                </p>
              </div>
            </div>

            {/* 2. Disease Profile Columns */}
            <div className="p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              {/* Medical Information Cards (Left) */}
              <div className="lg:col-span-7 space-y-6">
                
                {/* Symptoms & Medication Importance */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div className="bg-red-50/50 p-5 rounded-2xl border border-red-200 shadow-sm space-y-2">
                    <span className="font-extrabold text-red-700 flex items-center gap-1">
                      ⚠️ Common Symptoms to Monitor:
                    </span>
                    <ul className="list-disc pl-4 space-y-1.5 text-slate-700">
                      {selectedDisease.symptoms.map(s => (
                        <li key={s} className="font-medium">{s}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-blue-50/40 p-5 rounded-2xl border border-blue-200 shadow-sm space-y-2">
                    <span className="font-extrabold text-blue-700 flex items-center gap-1">
                      🛡️ Importance of Daily Medication:
                    </span>
                    <p className="text-slate-700 leading-relaxed text-[11px] font-medium">
                      {selectedDisease.medicationImportance}
                    </p>
                    <div className="pt-2 border-t border-blue-150">
                      <span className="text-[10px] font-mono text-slate-500 uppercase block font-semibold">Typical Prescriptions:</span>
                      <span className="text-slate-800 font-bold">{selectedDisease.medications.join(', ')}</span>
                    </div>
                  </div>
                </div>

                {/* Dietary Food Companions */}
                <div className="space-y-3">
                  <div className="flex items-center gap-1.5">
                    <Utensils className="w-4 h-4 text-amber-600" />
                    <span className="text-xs uppercase tracking-wider font-extrabold text-slate-500 block">
                      Therapeutic Dietary Plan (Kitchen Household Solutions)
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {Object.entries(selectedDisease.meals).map(([mealKey, mealVal]) => {
                      const meal = mealVal as { title: string; desc: string; ingredients: string[] };
                      return (
                        <div key={mealKey} className="bg-slate-50 hover:bg-slate-100/50 transition p-4 rounded-2xl border border-slate-200 space-y-2 shadow-sm">
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] uppercase font-black text-amber-700 font-mono tracking-wider">{mealKey} Schedule</span>
                            <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200 capitalize font-medium">{mealKey}</span>
                          </div>
                          <h5 className="font-bold text-slate-800 text-xs">{meal.title}</h5>
                          <p className="text-slate-600 text-[11px] leading-relaxed">{meal.desc}</p>
                          <p className="text-[10px] text-slate-500 font-semibold bg-white border border-slate-200 px-2 py-1 rounded inline-block">
                            Kitchen Items: {meal.ingredients.join(', ')}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>

              </div>

              {/* Alarm Configuration form (Right) */}
              <div className="lg:col-span-5 space-y-6">
                
                {/* Embedded Alarm Creator */}
                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
                  <div className="border-b border-slate-200 pb-2.5">
                    <h4 className="font-extrabold text-slate-800 text-sm flex items-center gap-1.5">
                      <Bell className="w-4 h-4 text-blue-600" />
                      Set Alarm for {selectedDisease.name.split(' (')[0]}
                    </h4>
                    <p className="text-[10px] text-slate-400 mt-0.5">Configure custom daily medication dosage or mealtime alerts below</p>
                  </div>

                  <form onSubmit={handleSetAlarmSubmit} className="space-y-4 text-xs">
                    <div>
                      <label className="block text-slate-600 font-bold mb-1">Alarm Title / Medication Purpose</label>
                      <input
                        type="text"
                        required
                        value={alarmForm.title}
                        onChange={e => setAlarmForm({ ...alarmForm, title: e.target.value })}
                        placeholder={`e.g., Morning ${selectedDisease.name.split(' (')[0]} Meds`}
                        className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-slate-600 font-bold mb-1">Schedule Type</label>
                        <select
                          value={alarmForm.type}
                          onChange={e => setAlarmForm({ ...alarmForm, type: e.target.value as any })}
                          className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                        >
                          <option value="medication">Medication</option>
                          <option value="meal">Mealtime</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-slate-600 font-bold mb-1">Ringtone Music</label>
                        <select
                          value={alarmForm.tone}
                          onChange={e => setAlarmForm({ ...alarmForm, tone: e.target.value })}
                          className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                        >
                          <option value="gentle_piano">🎵 Peaceful Piano</option>
                          <option value="morning_birds">🎵 Morning Birds</option>
                          <option value="calm_guitar">🎵 Ambient Guitar</option>
                          <option value="digital_chime">🔔 Digital Chime</option>
                          <option value="default">⚠️ Default Alert Beep</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-slate-600 font-bold mb-1">Alarm Time</label>
                        <input
                          type="time"
                          required
                          value={alarmForm.time}
                          onChange={e => setAlarmForm({ ...alarmForm, time: e.target.value })}
                          className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-slate-800 focus:outline-none font-mono font-bold focus:ring-2 focus:ring-blue-500/20"
                        />
                      </div>
                      {alarmForm.type === 'meal' ? (
                        <div>
                          <label className="block text-slate-600 font-bold mb-1">Meal Period</label>
                          <select
                            value={alarmForm.mealType}
                            onChange={e => setAlarmForm({ ...alarmForm, mealType: e.target.value as any })}
                            className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                          >
                            <option value="morning">Morning (Breakfast)</option>
                            <option value="afternoon">Afternoon (Lunch)</option>
                            <option value="evening">Evening (Snack)</option>
                            <option value="night">Night (Dinner)</option>
                          </select>
                        </div>
                      ) : (
                        <div className="flex items-end">
                          <span className="text-[10px] text-slate-400 italic leading-tight">Repeats daily to keep you on track.</span>
                        </div>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="w-full py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl transition shadow-md shadow-blue-600/10"
                    >
                      Activate Alarm & Register
                    </button>
                  </form>
                </div>

                {/* Filtered Alarms List for THIS specific disease */}
                <div className="space-y-2">
                  <span className="text-[10px] uppercase tracking-wider font-extrabold text-slate-400 block">
                    Alarms Scheduled for this Condition:
                  </span>
                  {alarms.filter(a => a.diseaseId === selectedDisease.id).length === 0 ? (
                    <p className="text-[11px] text-slate-400 italic">No alarms set specifically for {selectedDisease.name.split(' (')[0]} yet.</p>
                  ) : (
                    <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                      {alarms.filter(a => a.diseaseId === selectedDisease.id).map(alarm => (
                        <div key={alarm.id} className="bg-slate-50 border border-slate-200 rounded-xl p-3 flex items-center justify-between text-xs gap-3">
                          <div className="min-w-0">
                            <span className="font-bold text-slate-800 block truncate">{alarm.title}</span>
                            <div className="flex items-center gap-1.5 text-[10px] text-slate-500 mt-0.5">
                              <span className="font-mono font-bold text-blue-600">{alarm.time}</span>
                              <span>•</span>
                              <span className="capitalize">{alarm.type}</span>
                            </div>
                          </div>
                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              type="button"
                              onClick={() => triggerAlarmManually(alarm)}
                              title="Test alarm sound"
                              className="p-1 bg-white hover:bg-slate-150 border border-slate-200 text-blue-600 rounded-lg transition"
                            >
                              <Play className="w-3 h-3" />
                            </button>
                            <button
                              type="button"
                              onClick={() => toggleAlarmEnabled(alarm.id)}
                              className={`w-8 h-4.5 rounded-full p-0.5 transition-colors duration-200 focus:outline-none ${alarm.active ? 'bg-blue-600' : 'bg-slate-200'}`}
                            >
                              <div className={`w-3.5 h-3.5 rounded-full bg-white transition-transform duration-200 transform ${alarm.active ? 'translate-x-3.5' : 'translate-x-0'}`} />
                            </button>
                            <button
                              type="button"
                              onClick={() => deleteAlarm(alarm.id)}
                              className="p-1 text-slate-400 hover:text-red-500 transition"
                            >
                              <Trash2 className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

              </div>

            </div>
          </div>
        )}
      </div>

      {/* 3. NEARBY PHARMACIES & BUYING CONSOLE */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
        <div className="border-b border-slate-100 pb-4 mb-6">
          <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
            <MapPin className="w-5 h-5 text-blue-600" />
            Buy Medicines & Home Ingredient Foods Nearby
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">Locate certified regional pharmacies containing our therapeutic catalog items with real-time dispatch tracking</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Pharmacy store search */}
          <div className="lg:col-span-4 space-y-4">
            <span className="text-xs font-bold text-slate-500 block mb-2">Regional Stores (GPS Active):</span>
            <div className="space-y-3">
              {pharmacies.map(pharm => {
                const isSelected = selectedPharmacy?.id === pharm.id;
                return (
                  <div
                    key={pharm.id}
                    onClick={() => {
                      setSelectedPharmacy(pharm);
                      setCart({});
                    }}
                    className={`p-4 rounded-2xl border text-left cursor-pointer transition duration-150 ${
                      isSelected
                        ? 'bg-blue-50 border-blue-500 text-blue-700 shadow-sm'
                        : 'bg-slate-50 border-slate-200 text-slate-500 hover:bg-slate-100/80 hover:border-slate-300'
                    }`}
                  >
                    <h4 className={`font-extrabold text-sm ${isSelected ? 'text-blue-700' : 'text-slate-800'}`}>{pharm.name}</h4>
                    <p className="text-[11px] text-slate-500 mt-1 flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-blue-600 shrink-0" /> {pharm.address}
                    </p>
                    <div className="flex items-center justify-between mt-3 text-xs pt-2.5 border-t border-slate-200">
                      <span className="font-semibold text-blue-600">{pharm.distance}</span>
                      <span className="font-semibold text-amber-500">★ {pharm.rating}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Pharmacy Catalog & Shopping Cart */}
          <div className="lg:col-span-8 space-y-6">
            {!selectedPharmacy ? (
              <div className="h-full bg-slate-50 border border-slate-200 rounded-3xl p-8 flex flex-col items-center justify-center text-center text-slate-400">
                <ShoppingCart className="w-12 h-12 text-slate-300 mb-4" />
                <p className="font-bold text-slate-700">Select a pharmacy store to view catalog inventory</p>
                <p className="text-xs text-slate-400 mt-1">Available prescribed medications & health foods will synchronize here.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Catalog items list */}
                <div className="space-y-4">
                  <span className="text-xs font-bold text-slate-500 block mb-1">Store Inventory Stock:</span>
                  <div className="space-y-2.5 max-h-[350px] overflow-y-auto pr-1">
                    {selectedPharmacy.catalog.map(item => (
                      <div key={item.id} className="bg-slate-50 border border-slate-200 rounded-xl p-3 flex justify-between items-center gap-3">
                        <div className="min-w-0">
                          <h5 className="font-bold text-slate-800 text-xs truncate">{item.name}</h5>
                          <span className="text-[9px] uppercase px-1.5 py-0.5 rounded bg-slate-200 text-slate-600 font-mono capitalize">
                            {item.type}
                          </span>
                        </div>
                        <div className="text-right shrink-0">
                          <p className="text-xs font-mono font-bold text-emerald-600">${item.price.toFixed(2)}</p>
                          <button
                            onClick={() => handleAddToCart(item)}
                            className="mt-1.5 px-2.5 py-1 bg-blue-600 hover:bg-blue-500 text-white rounded text-[10px] font-bold transition flex items-center gap-1 shadow-sm"
                          >
                            <Plus className="w-3 h-3" /> Add
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Selected Shopping Cart & Direct Checkout */}
                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex flex-col justify-between h-[390px]">
                  <div>
                    <span className="text-xs font-bold text-slate-600 block border-b border-slate-200 pb-2 mb-3">
                      My Health Basket
                    </span>

                    {Object.keys(cart).length === 0 ? (
                      <div className="text-center py-12 text-slate-400 text-xs">
                        <ShoppingCart className="w-8 h-8 mx-auto mb-2 text-slate-300" />
                        <p>Your basket is empty.</p>
                      </div>
                    ) : (
                      <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1">
                        {Object.values(cart).map(entryVal => {
                          const entry = entryVal as { item: any; qty: number };
                          return (
                            <div key={entry.item.id} className="flex justify-between items-center text-xs bg-white p-2.5 rounded-xl border border-slate-200 shadow-sm">
                              <div className="min-w-0">
                                <p className="font-semibold text-slate-700 truncate">{entry.item.name}</p>
                                <p className="text-[10px] text-emerald-600 font-mono font-bold">${(entry.item.price * entry.qty).toFixed(2)}</p>
                              </div>
                              <div className="flex items-center space-x-2 shrink-0">
                                <button onClick={() => handleUpdateCartQty(entry.item.id, -1)} className="w-5 h-5 bg-slate-100 text-slate-600 rounded font-bold hover:bg-slate-200 flex items-center justify-center">-</button>
                                <span className="text-slate-800 font-mono font-bold">{entry.qty}</span>
                                <button onClick={() => handleUpdateCartQty(entry.item.id, 1)} className="w-5 h-5 bg-slate-100 text-slate-600 rounded font-bold hover:bg-slate-200 flex items-center justify-center">+</button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  {/* Basket Checkout Block */}
                  {Object.keys(cart).length > 0 && (
                    <div className="border-t border-slate-200 pt-3">
                      <div className="flex items-center justify-between text-xs font-semibold mb-3">
                        <span className="text-slate-500">Total Charged:</span>
                        <span className="text-emerald-600 font-mono font-bold text-sm">${cartTotal.toFixed(2)}</span>
                      </div>
                      <button
                        onClick={handlePlaceOrder}
                        className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl transition shadow-lg shadow-emerald-600/10"
                      >
                        Buy Prescribed & Food Items
                      </button>
                    </div>
                  )}
                </div>

              </div>
            )}
          </div>

        </div>

        {/* Real-time Order Tracking Status Updates */}
        {orders.length > 0 && (
          <div className="mt-8 border-t border-slate-200 pt-6">
            <span className="text-xs font-bold text-slate-500 block mb-4">My Orders Status & Live Tracking:</span>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {orders.filter(o => o.patientId === currentUser.id).map(order => (
                <div key={order.id} className="bg-white border border-slate-200 rounded-2xl p-4 text-xs space-y-3 shadow-sm">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                    <div>
                      <span className="text-slate-400 block">Order Reference</span>
                      <span className="font-mono text-emerald-600 font-bold">#{order.id}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-slate-400 block">Store Provider</span>
                      <span className="text-slate-800 font-semibold">{order.storeName}</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <span className="text-slate-400 block">Fulfillment State:</span>
                      <span className="font-bold text-blue-700 uppercase text-[10px] tracking-wide bg-blue-50 border border-blue-200 px-2 py-0.5 rounded inline-block mt-1">
                        {order.status}
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-400 block">Delivery Note:</span>
                      <span className="text-slate-700 font-medium italic block truncate">
                        {order.deliveryDetails || 'Rider preparing dispatch'}
                      </span>
                    </div>
                  </div>

                  <div className="flex justify-between items-center bg-slate-50 p-2.5 rounded-xl text-[10px] border border-slate-200">
                    <span className="text-slate-500">Items: {order.items.map(i => `${i.name} (x${i.quantity})`).join(', ')}</span>
                    <span className="font-bold text-slate-800 shrink-0">${order.total.toFixed(2)}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>



      {/* 5. LIVE BILL RECEIPT MODAL */}
      {showReceipt && lastPlacedOrder && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-3xl p-6 max-w-md w-full relative shadow-2xl">
            <h4 className="text-xl font-bold text-slate-800 text-center flex items-center justify-center gap-1.5">
              <CheckCircle className="w-5 h-5 text-emerald-600" />
              Order Synced Successfully!
            </h4>
            <p className="text-xs text-slate-500 text-center mt-1">Prescriptions and healthy foods are locked for delivery</p>

            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 my-5 space-y-3 text-xs text-slate-700">
              <div className="flex justify-between items-center border-b border-slate-200 pb-2">
                <span className="text-slate-500">Order Reference ID:</span>
                <span className="font-mono text-emerald-600 font-bold">#{lastPlacedOrder.id}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-500">Store Provider:</span>
                <span className="font-semibold text-slate-800">{lastPlacedOrder.storeName}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-500">Patient Delivery Address:</span>
                <span className="font-semibold text-slate-800 truncate w-40 block" title={lastPlacedOrder.patientAddress}>{lastPlacedOrder.patientAddress}</span>
              </div>

              <div className="border-t border-slate-200/85 pt-3 space-y-1.5">
                <span className="text-[10px] text-slate-500 uppercase block font-semibold mb-1">Purchased Catalog:</span>
                {lastPlacedOrder.items.map((item: any) => (
                  <div key={item.id} className="flex justify-between">
                    <span className="text-slate-700">{item.name} (x{item.quantity})</span>
                    <span className="font-mono text-slate-600">${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              <div className="border-t border-slate-200 pt-3 flex justify-between font-bold text-sm">
                <span className="text-slate-600">Total Charged:</span>
                <span className="text-emerald-600 font-mono">${lastPlacedOrder.total.toFixed(2)}</span>
              </div>
            </div>

            <button
              onClick={() => setShowReceipt(false)}
              className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl transition shadow-lg shadow-emerald-600/10"
            >
              Continue to Dashboard
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
