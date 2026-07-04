import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Heart, User, LogOut, Check, HeartPulse, Stethoscope, Store, Sparkles } from 'lucide-react';

export const Navbar: React.FC = () => {
  const { currentUser, updateProfile, logout } = useApp();
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [profileForm, setProfileForm] = useState({
    name: currentUser?.name || '',
    phone: currentUser?.phone || '',
    address: currentUser?.address || '',
    age: currentUser?.age || 0,
    gender: currentUser?.gender || 'Male',
    specialty: currentUser?.specialty || '',
    hospital: currentUser?.hospital || '',
    storeName: currentUser?.storeName || '',
    storeAddress: currentUser?.storeAddress || '',
  });
  const [saved, setSaved] = useState(false);

  if (!currentUser) return null;

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    await updateProfile(profileForm);
    setSaved(true);
    setTimeout(() => {
      setSaved(false);
      setShowProfileModal(false);
    }, 1200);
  };

  const getRoleIcon = () => {
    switch (currentUser.role) {
      case 'doctor': return <Stethoscope className="w-5 h-5 text-blue-600" />;
      case 'pharmacy': return <Store className="w-5 h-5 text-emerald-600" />;
      default: return <HeartPulse className="w-5 h-5 text-blue-600" />;
    }
  };

  return (
    <>
      <header className="bg-white border-b border-slate-200 sticky top-0 z-40 px-8 h-20 flex items-center justify-between shadow-sm">
        <div className="flex items-center space-x-3">
          <div className="bg-blue-600 p-2.5 rounded-xl text-white shadow-md shadow-blue-500/10">
            <Heart className="w-5 h-5 fill-white/20" />
          </div>
          <div>
            <h1 id="app-title" className="text-xl font-bold text-slate-900 tracking-tight flex items-center gap-1.5">
              VitaSync <span className="text-[10px] uppercase tracking-widest bg-blue-50 text-blue-600 px-2 py-0.5 rounded-full border border-blue-100 font-bold">Active Care</span>
            </h1>
            <p className="text-[11px] text-slate-500 font-mono">Synchronized Health Ecosystem</p>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          {/* Quick Role Profile Indicator */}
          <button 
            id="btn-view-profile"
            onClick={() => {
              setProfileForm({
                name: currentUser.name || '',
                phone: currentUser.phone || '',
                address: currentUser.address || '',
                age: currentUser.age || 0,
                gender: currentUser.gender || 'Male',
                specialty: currentUser.specialty || '',
                hospital: currentUser.hospital || '',
                storeName: currentUser.storeName || '',
                storeAddress: currentUser.storeAddress || '',
              });
              setShowProfileModal(true);
            }}
            className="flex items-center space-x-3 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200/80 border border-slate-200 transition duration-200 text-left group"
          >
            <div className="bg-white p-1.5 rounded-lg border border-slate-200 group-hover:scale-105 transition">
              {getRoleIcon()}
            </div>
            <div className="hidden sm:block">
              <div className="text-xs font-semibold text-slate-700 group-hover:text-blue-600 transition flex items-center gap-1">
                {currentUser.name}
              </div>
              <div className="text-[10px] text-slate-500 font-mono capitalize">
                {currentUser.role} Account
              </div>
            </div>
          </button>

          {/* Logout */}
          <button
            id="btn-logout"
            onClick={logout}
            title="Logout"
            className="p-2.5 rounded-xl bg-slate-100 hover:bg-red-50 hover:border-red-200 text-slate-500 hover:text-red-600 border border-slate-200 transition duration-200"
          >
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Profile Viewing / Edit Modal */}
      {showProfileModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl relative">
            
            {/* Header banner */}
            <div className="h-2 bg-gradient-to-r from-blue-600 via-indigo-600 to-emerald-500" />
            
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                    <User className="w-5 h-5 text-blue-600" />
                    My Vital Profile
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">Manage your personal VitaSync information</p>
                </div>
                <span className="text-xs font-mono bg-blue-50 border border-blue-100 px-3 py-1 rounded-full text-blue-600 uppercase font-semibold">
                  {currentUser.role}
                </span>
              </div>

              <form onSubmit={handleSave} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-slate-500 mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    value={profileForm.name}
                    onChange={e => setProfileForm({ ...profileForm, name: e.target.value })}
                    className="w-full rounded-xl bg-slate-50 border border-slate-200 px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition"
                  />
                </div>

                {/* Patient specifics */}
                {currentUser.role === 'patient' && (
                  <>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-slate-500 mb-1">Age</label>
                        <input
                          type="number"
                          value={profileForm.age || ''}
                          onChange={e => setProfileForm({ ...profileForm, age: parseInt(e.target.value) || 0 })}
                          className="w-full rounded-xl bg-slate-50 border border-slate-200 px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-slate-500 mb-1">Gender</label>
                        <select
                          value={profileForm.gender}
                          onChange={e => setProfileForm({ ...profileForm, gender: e.target.value })}
                          className="w-full rounded-xl bg-slate-50 border border-slate-200 px-4 py-2.5 text-sm text-slate-800 focus:outline-none text-slate-700"
                        >
                          <option value="Male">Male</option>
                          <option value="Female">Female</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-500 mb-1">Contact Phone</label>
                      <input
                        type="text"
                        placeholder="+1 (555) 000-0000"
                        value={profileForm.phone}
                        onChange={e => setProfileForm({ ...profileForm, phone: e.target.value })}
                        className="w-full rounded-xl bg-slate-50 border border-slate-200 px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-500 mb-1">Delivery Address</label>
                      <textarea
                        rows={2}
                        placeholder="123 Health Street, City"
                        value={profileForm.address}
                        onChange={e => setProfileForm({ ...profileForm, address: e.target.value })}
                        className="w-full rounded-xl bg-slate-50 border border-slate-200 px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition resize-none"
                      />
                    </div>
                  </>
                )}

                {/* Doctor specifics */}
                {currentUser.role === 'doctor' && (
                  <>
                    <div>
                      <label className="block text-xs font-medium text-slate-500 mb-1">Medical Specialty</label>
                      <input
                        type="text"
                        value={profileForm.specialty}
                        onChange={e => setProfileForm({ ...profileForm, specialty: e.target.value })}
                        className="w-full rounded-xl bg-slate-50 border border-slate-200 px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-500 mb-1">Affiliated Hospital</label>
                      <input
                        type="text"
                        value={profileForm.hospital}
                        onChange={e => setProfileForm({ ...profileForm, hospital: e.target.value })}
                        className="w-full rounded-xl bg-slate-50 border border-slate-200 px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition"
                      />
                    </div>
                  </>
                )}

                {/* Pharmacy specifics */}
                {currentUser.role === 'pharmacy' && (
                  <>
                    <div>
                      <label className="block text-xs font-medium text-slate-500 mb-1">Registered Store Name</label>
                      <input
                        type="text"
                        value={profileForm.storeName}
                        onChange={e => setProfileForm({ ...profileForm, storeName: e.target.value })}
                        className="w-full rounded-xl bg-slate-50 border border-slate-200 px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-500 mb-1">Store Address</label>
                      <input
                        type="text"
                        value={profileForm.storeAddress}
                        onChange={e => setProfileForm({ ...profileForm, storeAddress: e.target.value })}
                        className="w-full rounded-xl bg-slate-50 border border-slate-200 px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition"
                      />
                    </div>
                  </>
                )}

                <div className="flex items-center space-x-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowProfileModal(false)}
                    className="flex-1 py-2.5 text-sm font-semibold rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-600 transition"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-2.5 text-sm font-semibold rounded-xl bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-500/20 transition duration-150 flex items-center justify-center space-x-2"
                  >
                    {saved ? (
                      <>
                        <Check className="w-4 h-4 text-white" />
                        <span>Saved Successfully!</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4 text-white" />
                        <span>Save Changes</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
