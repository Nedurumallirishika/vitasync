/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useApp } from './context/AppContext';
import { LoginScreen } from './components/LoginScreen';
import { Navbar } from './components/Navbar';
import { PatientDashboard } from './components/PatientDashboard';
import { DoctorDashboard } from './components/DoctorDashboard';
import { PharmacyDashboard } from './components/PharmacyDashboard';
import { AlarmRinger } from './components/AlarmRinger';

export default function App() {
  const { currentUser } = useApp();

  if (!currentUser) {
    return <LoginScreen />;
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-blue-600/10 selection:text-blue-600">
      {/* Visual background pattern matching the Professional Polish theme */}
      <div className="fixed top-0 inset-x-0 h-[500px] bg-gradient-to-b from-blue-50/50 via-slate-50/10 to-transparent pointer-events-none -z-10" />
      <div className="fixed bottom-0 right-0 w-[400px] h-[400px] bg-blue-100/10 rounded-full blur-3xl pointer-events-none -z-10" />

      {/* Global Navigation bar */}
      <Navbar />

      {/* Main Dynamic Workspace depending on User Role */}
      <main className="pb-16">
        {currentUser.role === 'patient' && <PatientDashboard />}
        {currentUser.role === 'doctor' && <DoctorDashboard />}
        {currentUser.role === 'pharmacy' && <PharmacyDashboard />}
      </main>

      {/* Global alarm trigger & post-alarm reinforcement messages */}
      <AlarmRinger />
    </div>
  );
}
