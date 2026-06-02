/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  HeartPulse, 
  Activity, 
  LayoutGrid, 
  Brain, 
  Baby, 
  Stethoscope, 
  BellRing, 
  Heart,
  Info
} from 'lucide-react';

import DashboardOverview from './components/DashboardOverview';
import SymptomChecker from './components/SymptomChecker';
import MaternalTracker from './components/MaternalTracker';
import TelemedicineHub from './components/TelemedicineHub';
import SMSScheduler from './components/SMSScheduler';

import { PregnancyLog, DiagnosisResult } from './types';

// Prepopulate initial pregnancy log timeline data to show off interactive trend graphs on first boot
const INITIAL_PREGNANCY_LOGS: PregnancyLog[] = [
  {
    id: 'init-log-1',
    week: 12,
    date: 'Mar 15, 2026',
    weightKg: 61.2,
    kickCount: 0,
    systolicBp: 115,
    diastolicBp: 75,
    symptoms: ['Morning Nausea'],
    mood: 'Exhausted',
    notes: 'ANC Clinic Visit 1 completed successfully.'
  },
  {
    id: 'init-log-2',
    week: 16,
    date: 'Apr 12, 2026',
    weightKg: 62.4,
    kickCount: 4,
    systolicBp: 118,
    diastolicBp: 78,
    symptoms: ['None'],
    mood: 'Happy & Energetic',
    notes: 'Primary flutters felt. Fetal hearttones heard.'
  },
  {
    id: 'init-log-3',
    week: 20,
    date: 'May 10, 2026',
    weightKg: 63.8,
    kickCount: 8,
    systolicBp: 120,
    diastolicBp: 80,
    symptoms: ['None'],
    mood: 'Calm & Peaceful',
    notes: 'Midway scan checks normal fetal positioning.'
  },
  {
    id: 'init-log-4',
    week: 24,
    date: 'Jun 02, 2026',
    weightKg: 65.0,
    kickCount: 12,
    systolicBp: 122,
    diastolicBp: 82,
    symptoms: ['Ankle Swelling'],
    mood: 'Slightly Unwell',
    notes: 'Mild foot swelling towards active hot afternoons.'
  }
];

export default function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'symptom' | 'maternal' | 'telemedicine' | 'sms'>('home');
  
  // Shared States
  const [smsQueueCount, setSmsQueueCount] = useState<number>(2);
  const [pregnancyLogs, setPregnancyLogs] = useState<PregnancyLog[]>(INITIAL_PREGNANCY_LOGS);
  const [pastDiagnoses, setPastDiagnoses] = useState<Array<DiagnosisResult & { id: string; symptoms: string; timestamp: string }>>([]);
  const [maternalWeek, setMaternalWeek] = useState<number>(28);

  // Synchronize SMS Alerts counts on dynamic shifts
  const handleUpdateActiveSmsStats = (num: number) => {
    setSmsQueueCount(num);
  };

  const handleAddPregnancyLog = (newLog: PregnancyLog) => {
    setPregnancyLogs([newLog, ...pregnancyLogs]);
    setMaternalWeek(newLog.week);
  };

  const handleDeletePregnancyLog = (id: string) => {
    setPregnancyLogs(pregnancyLogs.filter(item => item.id !== id));
  };

  const handleAddDiagnosisResult = (result: DiagnosisResult & { id: string; symptoms: string; timestamp: string }) => {
    setPastDiagnoses([result, ...pastDiagnoses]);
  };

  // Helper renderer for active viewport
  const renderActiveTabContent = () => {
    switch (activeTab) {
      case 'home':
        return (
          <DashboardOverview 
            onNavigate={(tab) => setActiveTab(tab)}
            activeSmsQueueCount={smsQueueCount}
            pastDiagnosisCount={pastDiagnoses.length} 
            maternalWeek={maternalWeek}
          />
        );
      case 'symptom':
        return (
          <SymptomChecker 
            onAddDiagnosis={handleAddDiagnosisResult}
            pastDiagnoses={pastDiagnoses}
          />
        );
      case 'maternal':
        return (
          <MaternalTracker 
            logs={pregnancyLogs}
            onAddLog={handleAddPregnancyLog}
            onDeleteLog={handleDeletePregnancyLog}
            activeWeek={maternalWeek}
            setActiveWeek={setMaternalWeek}
          />
        );
      case 'telemedicine':
        return <TelemedicineHub />;
      case 'sms':
        return (
          <SMSScheduler 
            onRefreshStats={handleUpdateActiveSmsStats}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F8FF] text-black font-sans antialiased selection:bg-[#0052FF]/20 selection:text-black p-0 md:p-6" id="app-root">
      
      {/* Outer brutalist border wrapper */}
      <div className="max-w-7xl mx-auto bg-white border-[6px] md:border-[12px] border-[#0052FF] min-h-screen flex flex-col shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
        
        {/* Top Main Navigation Header */}
        <header className="bg-white border-b-4 border-black sticky top-0 z-40 transition-all p-4 md:p-6" id="main-header">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            
            {/* Logo Brand layout */}
            <div 
              onClick={() => setActiveTab('home')}
              className="flex items-center gap-3 cursor-pointer select-none group focus:outline-hidden self-start"
            >
              <div className="w-10 h-10 bg-[#0052FF] border-2 border-black flex items-center justify-center text-white shadow-[2px_2px_0px_0px_#000] duration-200 group-hover:scale-105">
                <HeartPulse className="w-6 h-6 animate-pulse" />
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] font-bold tracking-[0.3em] uppercase opacity-40">Healthcare Platform</span>
                <span className="text-xl font-black uppercase italic leading-none text-black">
                  SalamaCare
                </span>
              </div>
            </div>

            {/* Desktop Nav Items */}
            <nav className="hidden md:flex flex-wrap items-center gap-3" aria-label="Main Navigation">
              <button
                id="nav-home"
                onClick={() => setActiveTab('home')}
                className={`px-4 py-2 text-xs font-black uppercase tracking-widest border-2 transition-all ${
                  activeTab === 'home' 
                    ? 'bg-black text-white border-black brutalist-shadow-blue' 
                    : 'bg-white text-black border-black hover:bg-black hover:text-white hover:scale-[1.02]'
                }`}
              >
                Dashboard
              </button>
              <button
                id="nav-symptom"
                onClick={() => setActiveTab('symptom')}
                className={`px-4 py-2 text-xs font-black uppercase tracking-widest border-2 transition-all ${
                  activeTab === 'symptom' 
                    ? 'bg-[#0052FF] text-white border-black brutalist-shadow' 
                    : 'bg-white text-black border-black hover:bg-[#0052FF] hover:text-white hover:scale-[1.02]'
                }`}
              >
                AI Symptom Triage
              </button>
              <button
                id="nav-maternal"
                onClick={() => setActiveTab('maternal')}
                className={`px-4 py-2 text-xs font-black uppercase tracking-widest border-2 transition-all ${
                  activeTab === 'maternal' 
                    ? 'bg-black text-white border-black brutalist-shadow-blue' 
                    : 'bg-white text-black border-black hover:bg-black hover:text-white hover:scale-[1.02]'
                }`}
              >
                Maternal Care
              </button>
              <button
                id="nav-telemedicine"
                onClick={() => setActiveTab('telemedicine')}
                className={`px-4 py-2 text-xs font-black uppercase tracking-widest border-2 transition-all ${
                  activeTab === 'telemedicine' 
                    ? 'bg-[#0052FF] text-white border-black brutalist-shadow' 
                    : 'bg-white text-black border-black hover:bg-[#0052FF] hover:text-white hover:scale-[1.02]'
                }`}
              >
                Telehealth Outposts
              </button>
              <button
                id="nav-sms"
                onClick={() => setActiveTab('sms')}
                className={`px-4 py-2 text-xs font-black uppercase tracking-widest border-2 transition-all relative ${
                  activeTab === 'sms' 
                    ? 'bg-black text-white border-black brutalist-shadow-blue' 
                    : 'bg-white text-black border-black hover:bg-black hover:text-white hover:scale-[1.02]'
                }`}
              >
                SMS Alerts
                {smsQueueCount > 0 && (
                  <span className="absolute -top-2.5 -right-2 px-1.5 py-0.5 bg-[#0052FF] border border-black text-white font-black text-[9px] rounded-none shadow-[1px_1px_0px_#000] leading-none">
                    {smsQueueCount}
                  </span>
                )}
              </button>
            </nav>

            {/* Live indicator mimic */}
            <div className="hidden lg:block text-right">
              <span className="text-[10px] font-black tracking-widest uppercase py-1 px-3 border-2 border-black bg-white brutalist-shadow-sm">
                SYSTEM DISPATCH: ONLINE
              </span>
            </div>

          </div>
        </header>

        {/* Main Core Screen Container */}
        <main className="flex-1 p-4 md:p-8 space-y-8 bg-white" id="main-content">
          
          {/* Render actual component view */}
          {renderActiveTabContent()}

        </main>

        {/* Persistent global footer */}
        <footer className="border-t-4 border-black bg-[#F5F8FF] py-8 px-6 text-xs text-black/70 space-y-3" id="main-footer">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 font-sans font-bold">
            <div className="flex items-center gap-2 text-black font-black uppercase tracking-wide">
              <span className="text-[10px] bg-black text-white px-2 py-0.5 font-bold uppercase">Safe-Mother</span>
              <span>SalamaCare — Bridging remote medical barriers</span>
            </div>
            <div className="text-[11px] font-medium tracking-tight text-center md:text-right max-w-xl">
              All preliminary screens are AI triage assistants. Under physician shortage, seek direct primary reference outposts.
            </div>
          </div>
        </footer>

      </div>

      {/* Mobile Sticky Button Bottom Nav Bar (For quick responsive support) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t-4 border-black py-2 px-4 flex items-center justify-around z-40 shadow-2xl" id="mobile-navigation">
        <button 
          onClick={() => setActiveTab('home')}
          className={`flex flex-col items-center gap-1 ${activeTab === 'home' ? 'text-[#0052FF]' : 'text-slate-500'}`}
        >
          <LayoutGrid className="w-5 h-5 stroke-[2.5]" />
          <span className="text-[9px] font-black uppercase tracking-widest leading-none">Home</span>
        </button>

        <button 
          onClick={() => setActiveTab('symptom')}
          className={`flex flex-col items-center gap-1 ${activeTab === 'symptom' ? 'text-[#0052FF] font-bold' : 'text-slate-500'}`}
        >
          <Brain className="w-5 h-5 stroke-[2.5]" />
          <span className="text-[9px] font-black uppercase tracking-widest leading-none">Triage</span>
        </button>

        <button 
          onClick={() => setActiveTab('maternal')}
          className={`flex flex-col items-center gap-1 ${activeTab === 'maternal' ? 'text-[#0052FF] font-bold' : 'text-slate-500'}`}
        >
          <Baby className="w-5 h-5 stroke-[2.5]" />
          <span className="text-[9px] font-black uppercase tracking-widest leading-none">Baby</span>
        </button>

        <button 
          onClick={() => setActiveTab('telemedicine')}
          className={`flex flex-col items-center gap-1 ${activeTab === 'telemedicine' ? 'text-[#0052FF] font-bold' : 'text-slate-500'}`}
        >
          <Stethoscope className="w-5 h-5 stroke-[2.5]" />
          <span className="text-[9px] font-black uppercase tracking-widest leading-none">Call</span>
        </button>

        <button 
          onClick={() => setActiveTab('sms')}
          className={`flex flex-col items-center gap-1 relative ${activeTab === 'sms' ? 'text-[#0052FF] font-bold' : 'text-slate-500'}`}
        >
          <BellRing className="w-5 h-5 stroke-[2.5]" />
          <span className="text-[9px] font-black uppercase tracking-widest leading-none">SMS</span>
          {smsQueueCount > 0 && (
            <span className="absolute -top-1.5 -right-1.5 px-1 py-0.5 bg-[#0052FF] border border-black text-white font-extrabold text-[8px] rounded-none leading-none">
              {smsQueueCount}
            </span>
          )}
        </button>
      </div>

    </div>
  );
}
