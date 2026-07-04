export type UserRole = 'patient' | 'doctor' | 'pharmacy';

export interface UserProfile {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  // Patient specific
  needs?: string[];
  age?: number;
  gender?: string;
  phone?: string;
  address?: string;
  // Doctor specific
  specialty?: string;
  hospital?: string;
  licenseNumber?: string;
  // Pharmacy specific
  storeName?: string;
  storeAddress?: string;
  deliveryRange?: string;
}

export interface Disease {
  id: string;
  name: string;
  category: string;
  overview: string;
  symptoms: string[];
  medicationImportance: string;
  medications: string[];
  backgroundImage: string;
  accentColor: string;
  iconName: string;
  meals: {
    morning: { title: string; desc: string; ingredients: string[] };
    afternoon: { title: string; desc: string; ingredients: string[] };
    evening: { title: string; desc: string; ingredients: string[] };
    night: { title: string; desc: string; ingredients: string[] };
  };
}

export interface Alarm {
  id: string;
  patientId: string;
  diseaseId: string;
  diseaseName: string;
  type: 'medication' | 'meal';
  title: string;
  time: string; // "HH:MM"
  tone: string; // "default" | "calm_guitar" | "gentle_piano" | "morning_birds" | "digital_chime"
  active: boolean;
  repeat: boolean;
  mealType?: 'morning' | 'afternoon' | 'evening' | 'night';
}

export interface PatientLog {
  id: string;
  patientId: string;
  patientName: string;
  patientAge?: number;
  date: string;
  activity: string;
  problems: string;
  doctorAdvice?: string;
  doctorName?: string;
  solution?: string; // AI generated or automated local advice
  dateCreated: string;
}

export interface CatalogItem {
  id: string;
  name: string;
  type: 'medicine' | 'food';
  price: number;
  description: string;
  category: string;
  inStock: boolean;
}

export interface PharmacyStore {
  id: string;
  name: string;
  address: string;
  phone: string;
  distance: string;
  rating: number;
  catalog: CatalogItem[];
}

export interface OrderItem {
  id: string;
  name: string;
  type: 'medicine' | 'food';
  quantity: number;
  price: number;
}

export interface Order {
  id: string;
  patientId: string;
  patientName: string;
  patientPhone: string;
  patientAddress: string;
  storeId: string;
  storeName: string;
  items: OrderItem[];
  status: 'pending' | 'processing' | 'dispatched' | 'delivered';
  total: number;
  deliveryDetails?: string;
  estimatedTime?: string;
  dateCreated: string;
}

export interface VitalLog {
  id: string;
  patientId: string;
  type: 'blood_pressure' | 'blood_glucose' | 'water' | 'sleep' | 'pulse';
  value: number; // For BP, we can store systolic as value, or map as standard numbers
  valueSecondary?: number; // For BP diastolic
  unit: string;
  status: 'normal' | 'low' | 'high' | 'warning';
  date: string; // YYYY-MM-DD
  time: string; // HH:MM
}

export interface DailyHabit {
  id: string;
  title: string;
  category: string;
  completed: boolean;
  streak: number;
}

export interface HealthTip {
  id: string;
  tip: string;
  ingredients: string[];
  instructions: string;
  benefit: string;
  category: string;
}
