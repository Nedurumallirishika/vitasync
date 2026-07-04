import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserProfile, Disease, PatientLog, Order, PharmacyStore, Alarm, HealthTip, OrderItem, VitalLog, DailyHabit } from '../types';
import { DISEASES, DAILY_TIPS } from '../data';

interface AppContextType {
  currentUser: UserProfile | null;
  users: UserProfile[];
  diseases: Disease[];
  logs: PatientLog[];
  orders: Order[];
  pharmacies: PharmacyStore[];
  alarms: Alarm[];
  vitalsLogs: VitalLog[];
  dailyHabits: DailyHabit[];
  healthTip: HealthTip | null;
  loadingTip: boolean;
  activeRingingAlarm: Alarm | null;
  showSuccessMessage: boolean;
  login: (role: 'patient' | 'doctor' | 'pharmacy', email: string, name: string, extra: Partial<UserProfile>) => Promise<void>;
  logout: () => void;
  updateProfile: (profile: Partial<UserProfile>) => Promise<void>;
  logActivity: (activity: string, problems: string) => Promise<PatientLog>;
  submitDoctorAdvice: (logId: string, advice: string) => Promise<void>;
  placeNewOrder: (storeId: string, storeName: string, items: OrderItem[], total: number) => Promise<Order>;
  updateOrderStatus: (orderId: string, status: Order['status'], details?: string) => Promise<void>;
  addNewAlarm: (alarm: Omit<Alarm, 'id' | 'patientId'>) => void;
  toggleAlarmEnabled: (alarmId: string) => void;
  deleteAlarm: (alarmId: string) => void;
  triggerAlarmManually: (alarm: Alarm) => void;
  dismissRingingAlarm: () => void;
  refreshHealthTip: () => Promise<void>;
  setRingingAlarm: (alarm: Alarm | null) => void;
  addVitalLog: (type: VitalLog['type'], value: number, valueSecondary?: number) => void;
  toggleHabit: (id: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(() => {
    const saved = localStorage.getItem('vitasync_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [logs, setLogs] = useState<PatientLog[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [pharmacies, setPharmacies] = useState<PharmacyStore[]>([]);
  const [alarms, setAlarms] = useState<Alarm[]>(() => {
    const saved = localStorage.getItem('vitasync_alarms');
    return saved ? JSON.parse(saved) : [
      { id: 'al-1', patientId: 'usr-1', diseaseId: 'hypertension', diseaseName: 'Hypertension', type: 'medication', title: 'Take Lisopril 10mg', time: '08:00', tone: 'gentle_piano', active: true, repeat: true },
      { id: 'al-2', patientId: 'usr-1', diseaseId: 'diabetes', diseaseName: 'Diabetes', type: 'meal', title: 'Morning Breakfast & Insulin', time: '08:30', tone: 'morning_birds', active: true, repeat: true, mealType: 'morning' }
    ];
  });
  const [healthTip, setHealthTip] = useState<HealthTip | null>(null);
  const [loadingTip, setLoadingTip] = useState(false);
  const [activeRingingAlarm, setActiveRingingAlarm] = useState<Alarm | null>(null);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);

  const [vitalsLogs, setVitalsLogs] = useState<VitalLog[]>(() => {
    const saved = localStorage.getItem('vitasync_vitals');
    if (saved) return JSON.parse(saved);
    return [
      { id: "v-1", patientId: "usr-1", type: "blood_pressure", value: 128, valueSecondary: 82, unit: "mmHg", status: "warning", date: "2026-07-01", time: "09:00" },
      { id: "v-2", patientId: "usr-1", type: "blood_pressure", value: 125, valueSecondary: 80, unit: "mmHg", status: "normal", date: "2026-07-02", time: "09:00" },
      { id: "v-3", patientId: "usr-1", type: "blood_pressure", value: 122, valueSecondary: 79, unit: "mmHg", status: "normal", date: "2026-07-03", time: "09:00" },
      { id: "v-4", patientId: "usr-1", type: "blood_pressure", value: 119, valueSecondary: 78, unit: "mmHg", status: "normal", date: "2026-07-04", time: "09:00" },

      { id: "vg-1", patientId: "usr-1", type: "blood_glucose", value: 140, unit: "mg/dL", status: "warning", date: "2026-07-01", time: "08:00" },
      { id: "vg-2", patientId: "usr-1", type: "blood_glucose", value: 125, unit: "mg/dL", status: "normal", date: "2026-07-02", time: "08:00" },
      { id: "vg-3", patientId: "usr-1", type: "blood_glucose", value: 115, unit: "mg/dL", status: "normal", date: "2026-07-03", time: "08:00" },
      { id: "vg-4", patientId: "usr-1", type: "blood_glucose", value: 105, unit: "mg/dL", status: "normal", date: "2026-07-04", time: "08:00" },

      { id: "w-1", patientId: "usr-1", type: "water", value: 4, unit: "glasses", status: "low", date: "2026-07-01", time: "20:00" },
      { id: "w-2", patientId: "usr-1", type: "water", value: 6, unit: "glasses", status: "normal", date: "2026-07-02", time: "20:00" },
      { id: "w-3", patientId: "usr-1", type: "water", value: 8, unit: "glasses", status: "normal", date: "2026-07-03", time: "20:00" },
      { id: "w-4", patientId: "usr-1", type: "water", value: 7, unit: "glasses", status: "normal", date: "2026-07-04", time: "20:00" },

      { id: "s-1", patientId: "usr-1", type: "sleep", value: 6.5, unit: "hrs", status: "normal", date: "2026-07-01", time: "07:00" },
      { id: "s-2", patientId: "usr-1", type: "sleep", value: 7.0, unit: "hrs", status: "normal", date: "2026-07-02", time: "07:00" },
      { id: "s-3", patientId: "usr-1", type: "sleep", value: 7.5, unit: "hrs", status: "normal", date: "2026-07-03", time: "07:00" },
      { id: "s-4", patientId: "usr-1", type: "sleep", value: 8.0, unit: "hrs", status: "normal", date: "2026-07-04", time: "07:00" }
    ];
  });

  const [dailyHabits, setDailyHabits] = useState<DailyHabit[]>(() => {
    const saved = localStorage.getItem('vitasync_habits');
    if (saved) return JSON.parse(saved);
    return [
      { id: "h-1", title: "Take Chronic Medications", category: "Meds", completed: false, streak: 4 },
      { id: "h-2", title: "Follow Personalized Kitchen Diet Meal Plan", category: "Nutrition", completed: false, streak: 3 },
      { id: "h-3", title: "Log Activity & Symptoms facing", category: "Journal", completed: false, streak: 2 },
      { id: "h-4", title: "Fulfill Hydration Target (8 Glasses)", category: "Hydration", completed: false, streak: 5 }
    ];
  });

  // Sync alarms to localStorage
  useEffect(() => {
    localStorage.setItem('vitasync_alarms', JSON.stringify(alarms));
  }, [alarms]);

  // Sync vitals to localStorage
  useEffect(() => {
    localStorage.setItem('vitasync_vitals', JSON.stringify(vitalsLogs));
  }, [vitalsLogs]);

  // Sync habits to localStorage
  useEffect(() => {
    localStorage.setItem('vitasync_habits', JSON.stringify(dailyHabits));
  }, [dailyHabits]);

  // Load state from backend APIs
  const loadState = async () => {
    try {
      const uRes = await fetch('/api/users');
      const uData = await uRes.json();
      setUsers(uData);

      const lRes = await fetch('/api/logs');
      const lData = await lRes.json();
      setLogs(lData);

      const oRes = await fetch('/api/orders');
      const oData = await oRes.json();
      setOrders(oData);

      const pRes = await fetch('/api/pharmacies');
      const pData = await pRes.json();
      setPharmacies(pData);
    } catch (err) {
      console.error("Failed to load backend state, using local values.", err);
    }
  };

  useEffect(() => {
    loadState();
    refreshHealthTip();

    // Setup an interval to check for alarms every 10 seconds
    const interval = setInterval(() => {
      const now = new Date();
      const currentHours = String(now.getHours()).padStart(2, '0');
      const currentMinutes = String(now.getMinutes()).padStart(2, '0');
      const currentTimeString = `${currentHours}:${currentMinutes}`;

      alarms.forEach(alarm => {
        if (alarm.active && alarm.time === currentTimeString && !activeRingingAlarm) {
          // Trigger alarm
          setActiveRingingAlarm(alarm);
          // Play a small default synth beep if audio context is allowed
          playSynthBeep(alarm.tone);
        }
      });
    }, 15000);

    return () => clearInterval(interval);
  }, [alarms, activeRingingAlarm]);

  // Helper to play procedural sound for alarms
  const playSynthBeep = (tone: string) => {
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContextClass) return;
      const ctx = new AudioContextClass();
      
      const playBeep = (freq: number, type: OscillatorType, duration: number, delay = 0) => {
        setTimeout(() => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = type;
          osc.frequency.setValueAtTime(freq, ctx.currentTime);
          gain.gain.setValueAtTime(0.3, ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration - 0.05);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start();
          osc.stop(ctx.currentTime + duration);
        }, delay * 1000);
      };

      if (tone === 'gentle_piano') {
        playBeep(261.63, 'triangle', 0.8, 0); // C4
        playBeep(329.63, 'triangle', 0.8, 0.4); // E4
        playBeep(392.00, 'triangle', 0.8, 0.8); // G4
      } else if (tone === 'morning_birds') {
        playBeep(880, 'sine', 0.1, 0);
        playBeep(987, 'sine', 0.15, 0.15);
        playBeep(1174, 'sine', 0.1, 0.3);
        playBeep(880, 'sine', 0.1, 0.6);
      } else if (tone === 'calm_guitar') {
        playBeep(196.00, 'sine', 1.0, 0); // G3
        playBeep(293.66, 'sine', 1.0, 0.3); // D4
        playBeep(329.63, 'sine', 1.0, 0.6); // E4
      } else if (tone === 'digital_chime') {
        playBeep(523.25, 'square', 0.2, 0); // C5
        playBeep(523.25, 'square', 0.2, 0.25);
        playBeep(523.25, 'square', 0.4, 0.5);
      } else {
        // Default beep
        playBeep(440, 'sine', 0.5, 0);
        playBeep(440, 'sine', 0.5, 0.7);
      }
    } catch (e) {
      console.warn("AudioContext playback blocked or failed:", e);
    }
  };

  const refreshHealthTip = async () => {
    setLoadingTip(true);
    try {
      const res = await fetch('/api/health-tip');
      const data = await res.json();
      setHealthTip(data);
    } catch (err) {
      console.error("Failed to fetch health tip, using local fallback.", err);
      // Fallback local tips
      setHealthTip(DAILY_TIPS[Math.floor(Math.random() * DAILY_TIPS.length)]);
    } finally {
      setLoadingTip(false);
    }
  };

  const login = async (role: 'patient' | 'doctor' | 'pharmacy', email: string, name: string, extra: Partial<UserProfile>) => {
    const payload: UserProfile = {
      id: '', // Will be assigned by backend
      email,
      name,
      role,
      ...extra
    };

    try {
      const res = await fetch('/api/users/update', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (data.success) {
        setCurrentUser(data.profile);
        localStorage.setItem('vitasync_user', JSON.stringify(data.profile));
        await loadState();
      }
    } catch (err) {
      console.error("Login backend error, creating local session", err);
      const localProfile: UserProfile = {
        id: `usr-${Date.now()}`,
        email,
        name,
        role,
        ...extra
      };
      setCurrentUser(localProfile);
      localStorage.setItem('vitasync_user', JSON.stringify(localProfile));
    }
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('vitasync_user');
  };

  const updateProfile = async (profile: Partial<UserProfile>) => {
    if (!currentUser) return;
    const updated = { ...currentUser, ...profile };
    try {
      const res = await fetch('/api/users/update', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updated)
      });
      const data = await res.json();
      if (data.success) {
        setCurrentUser(data.profile);
        localStorage.setItem('vitasync_user', JSON.stringify(data.profile));
        loadState();
      }
    } catch (err) {
      console.error("Profile update error, saving locally", err);
      setCurrentUser(updated);
      localStorage.setItem('vitasync_user', JSON.stringify(updated));
    }
  };

  const logActivity = async (activity: string, problems: string): Promise<PatientLog> => {
    if (!currentUser) throw new Error("No active session");
    const payload = {
      patientId: currentUser.id,
      patientName: currentUser.name,
      patientAge: currentUser.age,
      activity,
      problems
    };

    try {
      // First, fetch smart symptom analysis
      const analysisRes = await fetch('/api/analyze-symptoms', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ activity, problems })
      });
      const analysisData = await analysisRes.json();

      // Submit actual log with the generated solution
      const res = await fetch('/api/logs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...payload,
          solution: analysisData.analysis
        })
      });
      const data = await res.json();
      if (data.success) {
        setLogs(prev => [data.log, ...prev]);
        return data.log;
      }
      throw new Error("Failed to save log");
    } catch (err) {
      console.error("Log activity error, handling locally", err);
      // Local fallback
      const localLog: PatientLog = {
        id: `log-${Date.now()}`,
        patientId: currentUser.id,
        patientName: currentUser.name,
        patientAge: currentUser.age,
        date: new Date().toISOString().split('T')[0],
        activity,
        problems,
        solution: `### Automated Local Solutions\n\n* **Stay Hydrated**: Keep sipping lukewarm water.\n* **Rest Well**: Allow your body time to recover.\n* **Avoid triggers**: Stay warm and avoid processed food.`,
        dateCreated: new Date().toISOString()
      };
      setLogs(prev => [localLog, ...prev]);
      return localLog;
    }
  };

  const submitDoctorAdvice = async (logId: string, advice: string) => {
    if (!currentUser || currentUser.role !== 'doctor') return;
    try {
      const res = await fetch(`/api/logs/${logId}/advice`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          doctorAdvice: advice,
          doctorName: currentUser.name
        })
      });
      const data = await res.json();
      if (data.success) {
        setLogs(prev => prev.map(l => l.id === logId ? data.log : l));
      }
    } catch (err) {
      console.error("Error submitting doctor advice", err);
      setLogs(prev => prev.map(l => {
        if (l.id === logId) {
          return {
            ...l,
            doctorAdvice: advice,
            doctorName: currentUser.name
          };
        }
        return l;
      }));
    }
  };

  const placeNewOrder = async (storeId: string, storeName: string, items: OrderItem[], total: number): Promise<Order> => {
    if (!currentUser) throw new Error("Must be logged in to place an order");
    const payload = {
      patientId: currentUser.id,
      patientName: currentUser.name,
      patientPhone: currentUser.phone || '+1 (555) 000-0000',
      patientAddress: currentUser.address || 'Address not set',
      storeId,
      storeName,
      items,
      total
    };

    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (data.success) {
        setOrders(prev => [data.order, ...prev]);
        return data.order;
      }
      throw new Error("Failed to place order in backend");
    } catch (err) {
      console.error("Place order error, creating locally", err);
      const localOrder: Order = {
        id: `ord-${Math.floor(100 + Math.random() * 900)}`,
        patientId: currentUser.id,
        patientName: currentUser.name,
        patientPhone: currentUser.phone || '+1 (555) 000-0000',
        patientAddress: currentUser.address || 'Address not set',
        storeId,
        storeName,
        items,
        status: 'pending',
        total,
        estimatedTime: '30-45 mins',
        dateCreated: new Date().toISOString()
      };
      setOrders(prev => [localOrder, ...prev]);
      return localOrder;
    }
  };

  const updateOrderStatus = async (orderId: string, status: Order['status'], details?: string) => {
    try {
      const res = await fetch(`/api/orders/${orderId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status, deliveryDetails: details })
      });
      const data = await res.json();
      if (data.success) {
        setOrders(prev => prev.map(o => o.id === orderId ? data.order : o));
      }
    } catch (err) {
      console.error("Order status update failed, setting locally", err);
      setOrders(prev => prev.map(o => {
        if (o.id === orderId) {
          return {
            ...o,
            status,
            deliveryDetails: details || o.deliveryDetails
          };
        }
        return o;
      }));
    }
  };

  const addNewAlarm = (newAlarm: Omit<Alarm, 'id' | 'patientId'>) => {
    if (!currentUser) return;
    const alarm: Alarm = {
      ...newAlarm,
      id: `al-${Date.now()}`,
      patientId: currentUser.id
    };
    setAlarms(prev => [...prev, alarm]);
  };

  const toggleAlarmEnabled = (alarmId: string) => {
    setAlarms(prev => prev.map(a => a.id === alarmId ? { ...a, active: !a.active } : a));
  };

  const deleteAlarm = (alarmId: string) => {
    setAlarms(prev => prev.filter(a => a.id !== alarmId));
  };

  const triggerAlarmManually = (alarm: Alarm) => {
    setActiveRingingAlarm(alarm);
    playSynthBeep(alarm.tone);
  };

  const dismissRingingAlarm = () => {
    setActiveRingingAlarm(null);
    setShowSuccessMessage(true);
    setTimeout(() => {
      setShowSuccessMessage(false);
    }, 5000);
  };

  const addVitalLog = (type: VitalLog['type'], value: number, valueSecondary?: number) => {
    if (!currentUser) return;
    const now = new Date();
    const dateStr = now.toISOString().split('T')[0];
    const timeStr = now.toTimeString().split(' ')[0].substring(0, 5);

    let unit = 'units';
    let status: VitalLog['status'] = 'normal';

    if (type === 'blood_pressure') {
      unit = 'mmHg';
      if (value >= 140 || (valueSecondary && valueSecondary >= 90)) status = 'high';
      else if (value >= 130 || (valueSecondary && valueSecondary >= 85)) status = 'warning';
      else if (value < 90 || (valueSecondary && valueSecondary < 60)) status = 'low';
    } else if (type === 'blood_glucose') {
      unit = 'mg/dL';
      if (value > 125) status = 'high';
      else if (value < 70) status = 'low';
      else if (value > 100) status = 'warning';
    } else if (type === 'water') {
      unit = 'glasses';
      if (value < 5) status = 'low';
      else if (value >= 8) status = 'normal';
    } else if (type === 'sleep') {
      unit = 'hrs';
      if (value < 6 || value > 9) status = 'warning';
    } else if (type === 'pulse') {
      unit = 'bpm';
      if (value > 100) status = 'high';
      else if (value < 60) status = 'low';
    }

    const newLog: VitalLog = {
      id: `v-${Date.now()}`,
      patientId: currentUser.id,
      type,
      value,
      valueSecondary,
      unit,
      status,
      date: dateStr,
      time: timeStr
    };

    setVitalsLogs(prev => [...prev, newLog]);
  };

  const toggleHabit = (id: string) => {
    setDailyHabits(prev => prev.map(h => {
      if (h.id === id) {
        const nextCompleted = !h.completed;
        return {
          ...h,
          completed: nextCompleted,
          streak: nextCompleted ? h.streak + 1 : Math.max(0, h.streak - 1)
        };
      }
      return h;
    }));
  };

  return (
    <AppContext.Provider value={{
      currentUser,
      users,
      diseases: DISEASES,
      logs,
      orders,
      pharmacies,
      alarms: alarms.filter(a => a.patientId === currentUser?.id),
      vitalsLogs: vitalsLogs.filter(v => v.patientId === currentUser?.id),
      dailyHabits,
      healthTip,
      loadingTip,
      activeRingingAlarm,
      showSuccessMessage,
      login,
      logout,
      updateProfile,
      logActivity,
      submitDoctorAdvice,
      placeNewOrder,
      updateOrderStatus,
      addNewAlarm,
      toggleAlarmEnabled,
      deleteAlarm,
      triggerAlarmManually,
      dismissRingingAlarm,
      refreshHealthTip,
      setRingingAlarm: setActiveRingingAlarm,
      addVitalLog,
      toggleHabit
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
