import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Heart, Stethoscope, Store, Sparkles, User, Mail, Shield, Check, HeartHandshake } from 'lucide-react';

export const LoginScreen: React.FC = () => {
  const { login, diseases } = useApp();
  const [role, setRole] = useState<'patient' | 'doctor' | 'pharmacy'>('patient');
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  
  // Patient details
  const [selectedNeeds, setSelectedNeeds] = useState<string[]>(['hypertension', 'diabetes']);
  const [age, setAge] = useState(45);
  const [gender, setGender] = useState('Male');
  const [phone, setPhone] = useState('+1 (555) 987-6543');
  const [address, setAddress] = useState('789 Pine Street, Green Valley');

  // Doctor details
  const [specialty, setSpecialty] = useState('Cardiologist & General Practice');
  const [hospital, setHospital] = useState('Metro General Clinic');

  // Pharmacy details
  const [storeName, setStoreName] = useState('SyncCare Medical & Healthy Foods');
  const [storeAddress, setStoreAddress] = useState('450 Health Avenue, Suite A');

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    let extraFields: any = {};
    if (role === 'patient') {
      extraFields = { needs: selectedNeeds, age, gender, phone, address };
    } else if (role === 'doctor') {
      extraFields = { specialty, hospital };
    } else if (role === 'pharmacy') {
      extraFields = { storeName, storeAddress };
    }

    // Default simulation emails if empty
    const finalEmail = email || `${role}@vitasync.com`;
    const finalName = name || (role === 'patient' ? 'John Doe' : role === 'doctor' ? 'Dr. Sarah Carter' : 'SyncCare Pharmacy');

    await login(role, finalEmail, finalName, extraFields);
    setLoading(false);
  };

  const toggleNeed = (id: string) => {
    if (selectedNeeds.includes(id)) {
      setSelectedNeeds(selectedNeeds.filter(n => n !== id));
    } else {
      setSelectedNeeds([...selectedNeeds, id]);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4 relative overflow-hidden text-slate-800">
      
      {/* Visual background lights */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-100/40 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-100/40 rounded-full blur-3xl -z-10" />

      {/* Brand logo container */}
      <div className="text-center mb-8 flex flex-col items-center animate-fade-in">
        <div className="bg-blue-600 p-3.5 rounded-2xl shadow-blue-500/10 shadow-lg mb-3 text-white">
          <Heart className="w-9 h-9 fill-white/20" />
        </div>
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
          Vita<span className="text-blue-600">Sync</span>
        </h1>
        <p className="text-slate-500 text-sm mt-1 max-w-md">
          Synchronized Care for Patients, Doctors, and Pharmacies. Let's make wellness easy, interactive, and beautifully managed.
        </p>
      </div>

      <div className="bg-white border border-slate-200 rounded-3xl w-full max-w-2xl p-6 md:p-8 shadow-xl relative overflow-hidden">
        {/* Subtle top highlights */}
        <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-blue-600 via-indigo-600 to-emerald-500" />
        
        <h2 className="text-lg font-bold text-slate-800 mb-6 text-center">
          Choose your role to get started
        </h2>

        {/* Role Selector Grid */}
        <div className="grid grid-cols-3 gap-3 md:gap-4 mb-8">
          <button
            type="button"
            onClick={() => setRole('patient')}
            className={`p-4 rounded-2xl border text-center transition flex flex-col items-center justify-center relative ${
              role === 'patient'
                ? 'bg-blue-50/70 border-blue-500 text-blue-700 shadow-md shadow-blue-500/5'
                : 'bg-slate-50 border-slate-200 text-slate-500 hover:bg-slate-100/80 hover:border-slate-300'
            }`}
          >
            {role === 'patient' && (
              <span className="absolute top-2 right-2 bg-blue-600 rounded-full p-0.5 text-white">
                <Check className="w-3 h-3" />
              </span>
            )}
            <HeartHandshake className={`w-7 h-7 mb-2 transition ${role === 'patient' ? 'text-blue-600' : 'text-slate-500'}`} />
            <span className="text-xs md:text-sm font-semibold">Patient / User</span>
          </button>

          <button
            type="button"
            onClick={() => setRole('doctor')}
            className={`p-4 rounded-2xl border text-center transition flex flex-col items-center justify-center relative ${
              role === 'doctor'
                ? 'bg-indigo-50/70 border-indigo-500 text-indigo-700 shadow-md shadow-indigo-500/5'
                : 'bg-slate-50 border-slate-200 text-slate-500 hover:bg-slate-100/80 hover:border-slate-300'
            }`}
          >
            {role === 'doctor' && (
              <span className="absolute top-2 right-2 bg-indigo-600 rounded-full p-0.5 text-white">
                <Check className="w-3 h-3" />
              </span>
            )}
            <Stethoscope className={`w-7 h-7 mb-2 transition ${role === 'doctor' ? 'text-indigo-600' : 'text-slate-500'}`} />
            <span className="text-xs md:text-sm font-semibold">Doctor Hub</span>
          </button>

          <button
            type="button"
            onClick={() => setRole('pharmacy')}
            className={`p-4 rounded-2xl border text-center transition flex flex-col items-center justify-center relative ${
              role === 'pharmacy'
                ? 'bg-emerald-50/70 border-emerald-500 text-emerald-700 shadow-md shadow-emerald-500/5'
                : 'bg-slate-50 border-slate-200 text-slate-500 hover:bg-slate-100/80 hover:border-slate-300'
            }`}
          >
            {role === 'pharmacy' && (
              <span className="absolute top-2 right-2 bg-emerald-600 rounded-full p-0.5 text-white">
                <Check className="w-3 h-3" />
              </span>
            )}
            <Store className={`w-7 h-7 mb-2 transition ${role === 'pharmacy' ? 'text-emerald-600' : 'text-slate-500'}`} />
            <span className="text-xs md:text-sm font-semibold">Pharmacy</span>
          </button>
        </div>

        {/* Dynamic Entry Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1.5 flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-blue-600" />
                Your Name
              </label>
              <input
                type="text"
                placeholder={role === 'patient' ? 'e.g. John Doe' : role === 'doctor' ? 'e.g. Dr. Sarah Carter' : 'e.g. SyncCare Pharmacy'}
                value={name}
                onChange={e => setName(e.target.value)}
                className="w-full rounded-xl bg-slate-50 border border-slate-200 px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1.5 flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-blue-600" />
                Email Address
              </label>
              <input
                type="email"
                placeholder={role === 'patient' ? 'patient@vitasync.com' : role === 'doctor' ? 'doctor@vitasync.com' : 'pharmacy@vitasync.com'}
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="w-full rounded-xl bg-slate-50 border border-slate-200 px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition"
              />
            </div>
          </div>

          {/* Role specific inputs */}
          {role === 'patient' && (
            <div className="space-y-4 pt-4 border-t border-slate-100">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-500 mb-1">Age</label>
                  <input
                    type="number"
                    value={age}
                    onChange={e => setAge(parseInt(e.target.value) || 0)}
                    className="w-full rounded-xl bg-slate-50 border border-slate-200 px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-500 mb-1">Gender</label>
                  <select
                    value={gender}
                    onChange={e => setGender(e.target.value)}
                    className="w-full rounded-xl bg-slate-50 border border-slate-200 px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition text-slate-700"
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-500 mb-1">Phone Number</label>
                  <input
                    type="text"
                    value={phone}
                    onChange={e => setPhone(e.target.value)}
                    className="w-full rounded-xl bg-slate-50 border border-slate-200 px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-500 mb-1">Shipping / Home Address</label>
                  <input
                    type="text"
                    value={address}
                    onChange={e => setAddress(e.target.value)}
                    className="w-full rounded-xl bg-slate-50 border border-slate-200 px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-500 mb-2">
                  Select Chronic Needs / Conditions you are managing (Multi-Select):
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-40 overflow-y-auto p-2 bg-slate-50 rounded-xl border border-slate-200">
                  {diseases.map(d => {
                    const isSelected = selectedNeeds.includes(d.id);
                    return (
                      <button
                        type="button"
                        key={d.id}
                        onClick={() => toggleNeed(d.id)}
                        className={`px-3 py-2 rounded-xl text-left text-xs font-medium transition flex items-center justify-between border ${
                          isSelected
                            ? 'bg-blue-50 border-blue-500 text-blue-700'
                            : 'bg-white border-slate-200 text-slate-500 hover:bg-slate-50'
                        }`}
                      >
                        <span className="truncate mr-1">{d.name.split(' (')[0]}</span>
                        {isSelected && <Check className="w-3.5 h-3.5 text-blue-600 shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {role === 'doctor' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-slate-100">
              <div>
                <label className="block text-xs font-medium text-slate-500 mb-1">Specialty & Field</label>
                <input
                  type="text"
                  value={specialty}
                  onChange={e => setSpecialty(e.target.value)}
                  className="w-full rounded-xl bg-slate-50 border border-slate-200 px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-500 mb-1">Affiliated Clinic / Hospital</label>
                <input
                  type="text"
                  value={hospital}
                  onChange={e => setHospital(e.target.value)}
                  className="w-full rounded-xl bg-slate-50 border border-slate-200 px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition"
                />
              </div>
            </div>
          )}

          {role === 'pharmacy' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-slate-100">
              <div>
                <label className="block text-xs font-medium text-slate-500 mb-1">Registered Pharmacy Name</label>
                <input
                  type="text"
                  value={storeName}
                  onChange={e => setStoreName(e.target.value)}
                  className="w-full rounded-xl bg-slate-50 border border-slate-200 px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-500 mb-1">Physical Location Address</label>
                <input
                  type="text"
                  value={storeAddress}
                  onChange={e => setStoreAddress(e.target.value)}
                  className="w-full rounded-xl bg-slate-50 border border-slate-200 px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition"
                />
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold text-sm transition duration-200 shadow-lg shadow-blue-500/10 flex items-center justify-center space-x-2"
          >
            {loading ? (
              <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Initialize VitaSync Core</span>
              </>
            )}
          </button>
        </form>
      </div>

      <div className="text-center mt-6 text-xs text-slate-400 font-mono">
        <p>VitaSync Health Suite v2.6.0 | Secure Workspace Sandbox</p>
      </div>
    </div>
  );
};
