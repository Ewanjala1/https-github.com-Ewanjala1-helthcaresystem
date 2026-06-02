/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  Activity, 
  MapPin, 
  FileText, 
  MessageSquare, 
  BellRing, 
  HeartHandshake, 
  UserRoundCheck, 
  Baby, 
  Bookmark, 
  Users 
} from 'lucide-react';
import { MOCK_DOCTORS, GENERAL_HEALTH_EDUCATION } from '../data/healthData';

interface DashboardProps {
  onNavigate: (tab: 'home' | 'symptom' | 'maternal' | 'telemedicine' | 'sms') => void;
  activeSmsQueueCount: number;
  pastDiagnosisCount: number;
  maternalWeek: number | null;
}

export default function DashboardOverview({ 
  onNavigate, 
  activeSmsQueueCount, 
  pastDiagnosisCount,
  maternalWeek 
}: DashboardProps) {
  return (
    <div className="space-y-10 animate-fade-in" id="dashboard-overview">
      
      {/* Hero Welcome Banner */}
      <div className="border-4 border-black p-6 md:p-8 bg-white brutalist-shadow-blue flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
        <div className="space-y-4 max-w-xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-black text-white text-xs font-black uppercase tracking-widest">
            <Activity className="w-4 h-4 animate-pulse text-[#0052FF]" /> RURAL HEALTH INITIATIVE
          </div>
          <h1 className="text-4xl md:text-5xl font-black tracking-tight text-black uppercase">
            BRIDGING THE <span className="text-[#0052FF] italic">DISTANCE</span>
          </h1>
          <p className="text-black font-semibold leading-relaxed text-sm md:text-base border-l-4 border-[#0052FF] pl-4 uppercase">
            Empowering remote populations with virtual doctor outposts, maternal analytics trackers, SMS clinic appointment routers, and secure AI-supported clinical triage.
          </p>
          <div className="flex flex-wrap gap-2 pt-2">
            <span className="bg-white border-2 border-black text-black text-[10px] font-black uppercase tracking-widest px-2.5 py-1">
              • DOCTOR-SHORTAGE OPTIMIZED
            </span>
            <span className="bg-white border-2 border-black text-black text-[10px] font-black uppercase tracking-widest px-2.5 py-1">
              • LOW-LATENCY CHANNELS
            </span>
          </div>
        </div>

        {/* Diagnostic Stats Bar */}
        <div className="grid grid-cols-2 gap-4 w-full md:w-auto min-w-[280px]">
          <div className="bg-white border-4 border-black p-4 flex flex-col items-center text-center brutalist-shadow-sm">
            <span className="text-[10px] font-black text-black/60 uppercase tracking-widest">SCHEDULED ALERTS</span>
            <span className="text-4xl font-black text-[#0052FF] mt-1">{activeSmsQueueCount}</span>
            <span className="text-[10px] bg-black text-white px-2 py-0.5 font-bold uppercase mt-1">SMS QUEUE</span>
          </div>
          <div className="bg-white border-4 border-black p-4 flex flex-col items-center text-center brutalist-shadow-sm">
            <span className="text-[10px] font-black text-black/60 uppercase tracking-widest">PREGNANCY WEEK</span>
            <span className="text-4xl font-black text-black mt-1">
              {maternalWeek ? `${maternalWeek}` : 'OFF'}
            </span>
            <span className="text-[10px] bg-[#0052FF] text-white px-2 py-0.5 font-bold uppercase mt-1">ACTIVE LOGS</span>
          </div>
        </div>
      </div>

      {/* Core Technology Solutions (4 Hub Blocks) */}
      <div className="space-y-6">
        <h2 className="text-2xl font-black text-black uppercase tracking-tight flex items-center gap-2 border-b-4 border-black pb-2">
          <span className="bg-[#0052FF] text-white px-2.5 py-1 text-sm font-bold uppercase">PRIMARY</span>
          <span>Care Access Solutions</span>
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Solution 1: AI Symptom Checker */}
          <button 
            id="btn-goto-symptom"
            onClick={() => onNavigate('symptom')}
            className="group text-left bg-white border-4 border-black p-6 brutalist-shadow hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all cursor-pointer flex flex-col justify-between min-h-[190px] hover:bg-[#F5F8FF]"
          >
            <div className="flex justify-between items-start w-full">
              <span className="text-4xl font-black italic text-[#0052FF] tracking-tighter">01</span>
              <span className="text-[10px] bg-black text-white px-2.5 py-0.5 font-bold uppercase tracking-widest">
                Gemini AI Triage
              </span>
            </div>
            <div className="mt-4 space-y-1">
              <h3 className="font-black text-black text-lg uppercase tracking-tight leading-tight">
                AI Clinical Symptom Triage
              </h3>
              <p className="text-xs text-black/80 leading-relaxed font-bold">
                Enter symptoms and prenatal context to calculate high-probability conditions, assess triage urgency levels, and access instant home care directives under physician access shortages.
              </p>
              <span className="inline-flex items-center gap-1 text-xs font-black text-[#0052FF] pt-2 group-hover:translate-x-1 transition-transform uppercase">
                Check symptoms now &rarr;
              </span>
            </div>
          </button>

          {/* Solution 2: Maternal Health Tracker */}
          <button 
            id="btn-goto-maternal"
            onClick={() => onNavigate('maternal')}
            className="group text-left bg-white border-4 border-black p-6 brutalist-shadow hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all cursor-pointer flex flex-col justify-between min-h-[190px] hover:bg-[#F5F8FF]"
          >
            <div className="flex justify-between items-start w-full">
              <span className="text-4xl font-black italic text-[#0052FF] tracking-tighter">02</span>
              <span className="text-[10px] bg-black text-white px-2.5 py-0.5 font-bold uppercase tracking-widest">
                Pregnancy Tracker
              </span>
            </div>
            <div className="mt-4 space-y-1">
              <h3 className="font-black text-black text-lg uppercase tracking-tight leading-tight">
                Maternal Health Monitor
              </h3>
              <p className="text-xs text-black/80 leading-relaxed font-bold">
                Track maternal milestones, log biological health metrics (weight, blood pressures, kick records), and render dynamic comparison charts paired with ultrasound checklists.
              </p>
              <span className="inline-flex items-center gap-1 text-xs font-black text-[#0052FF] pt-2 group-hover:translate-x-1 transition-transform uppercase">
                Monitor growth timeline &rarr;
              </span>
            </div>
          </button>

          {/* Solution 3: Telemedicine and Field Clinics */}
          <button 
            id="btn-goto-telemedicine"
            onClick={() => onNavigate('telemedicine')}
            className="group text-left bg-white border-4 border-black p-6 brutalist-shadow hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all cursor-pointer flex flex-col justify-between min-h-[190px] hover:bg-[#F5F8FF]"
          >
            <div className="flex justify-between items-start w-full">
              <span className="text-4xl font-black italic text-[#0052FF] tracking-tighter">03</span>
              <span className="text-[10px] bg-[#0052FF] text-white px-2.5 py-0.5 font-bold uppercase tracking-widest">
                Outpost Map & Consultation
              </span>
            </div>
            <div className="mt-4 space-y-1">
              <h3 className="font-black text-black text-lg uppercase tracking-tight leading-tight">
                Telehealth Clinic Hub
              </h3>
              <p className="text-xs text-black/80 leading-relaxed font-bold">
                Locate critical remote outposts, filter doctors based on travel distances, and simulate mock emergency hotlines paired with diagnostic logs proxy routers.
              </p>
              <span className="inline-flex items-center gap-1 text-xs font-black text-[#0052FF] pt-2 group-hover:translate-x-1 transition-transform uppercase">
                Launch outpost consult &rarr;
              </span>
            </div>
          </button>

          {/* Solution 4: SMS Reminders */}
          <button 
            id="btn-goto-sms"
            onClick={() => onNavigate('sms')}
            className="group text-left bg-white border-4 border-black p-6 brutalist-shadow hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all cursor-pointer flex flex-col justify-between min-h-[190px] hover:bg-[#F5F8FF]"
          >
            <div className="flex justify-between items-start w-full">
              <span className="text-4xl font-black italic text-[#0052FF] tracking-tighter">04</span>
              <span className="text-[10px] bg-black text-white px-2.5 py-0.5 font-bold uppercase tracking-widest">
                SMS Alert System
              </span>
            </div>
            <div className="mt-4 space-y-1">
              <h3 className="font-black text-black text-lg uppercase tracking-tight leading-tight">
                Maternal SMS Scheduler
              </h3>
              <p className="text-xs text-black/80 leading-relaxed font-bold">
                Deploy SMS reminders automatically. Send antenatal clinic reminders, newborn immunizations schedules, and maternal nutrition advice to simplify rural messaging outreach.
              </p>
              <span className="inline-flex items-center gap-1 text-xs font-black text-[#0052FF] pt-2 group-hover:translate-x-1 transition-transform uppercase">
                Manage SMS reminders &rarr;
              </span>
            </div>
          </button>

        </div>
      </div>

      {/* Health Education Digest */}
      <div className="border-4 border-black p-6 bg-[#F5F8FF] space-y-4">
        <h3 className="font-black text-black text-sm tracking-widest uppercase flex items-center gap-1.5 text-slate-700">
          <Bookmark className="w-4.5 h-4.5 text-[#0052FF] fill-[#0052FF]" /> 
          <span>Validated Outreach Educational Guides</span>
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {GENERAL_HEALTH_EDUCATION.map((item, index) => {
            const indexStr = String(index + 1).padStart(2, '0');
            return (
              <div key={item.id} className="bg-white border-4 border-black p-5 space-y-3 brutalist-shadow-sm hover:-translate-y-0.5 transition-all">
                <div className="flex justify-between items-center">
                  <span className="inline-block px-2 py-0.5 text-[9px] font-black tracking-wider text-white bg-black uppercase">
                    {item.category}
                  </span>
                  <span className="text-lg font-black italic text-[#0052FF]">{indexStr}</span>
                </div>
                <h4 className="font-black text-black text-sm uppercase leading-tight">
                  {item.title}
                </h4>
                <p className="text-xs text-black/85 leading-relaxed">
                  {item.content}
                </p>
                <div className="flex items-center gap-1.5 border-t border-black/10 pt-2 text-[9px] font-bold text-black/50 uppercase tracking-wider">
                  <UserRoundCheck className="w-3.5 h-3.5 text-[#0052FF]" />
                  <span>Clinical Oversight: {item.author}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
