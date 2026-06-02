/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Baby, 
  Sparkles, 
  Heart, 
  Calendar, 
  Scale, 
  Gauge, 
  Plus, 
  TrendingUp, 
  ChevronRight, 
  AlertCircle, 
  Smile, 
  FileText, 
  Search,
  Activity,
  HeartPulse,
  Trash2
} from 'lucide-react';
import { PREGNANCY_WEEKLY_TIPS } from '../data/healthData';
import { PregnancyLog } from '../types';

interface MaternalTrackerProps {
  logs: PregnancyLog[];
  onAddLog: (newLog: PregnancyLog) => void;
  onDeleteLog: (id: string) => void;
  activeWeek: number;
  setActiveWeek: (week: number) => void;
}

export default function MaternalTracker({
  logs,
  onAddLog,
  onDeleteLog,
  activeWeek,
  setActiveWeek
}: MaternalTrackerProps) {
  // Input form states for logging health parameters
  const [weightKg, setWeightKg] = useState<string>('64.5');
  const [kickCount, setKickCount] = useState<string>('12');
  const [systolicBp, setSystolicBp] = useState<string>('120');
  const [diastolicBp, setDiastolicBp] = useState<string>('80');
  const [notes, setNotes] = useState<string>('');
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [mood, setMood] = useState<string>('Happy & Energetic');

  // Interactive Live Kick Counter State
  const [isCounting, setIsCounting] = useState<boolean>(false);
  const [liveKicks, setLiveKicks] = useState<number>(0);
  const [timerSec, setTimerSec] = useState<number>(0);
  const [timerIntervalId, setTimerIntervalId] = useState<any | null>(null);

  const AVAILABLE_SYMPTOMS = [
    'None',
    'Morning Nausea',
    'Ankle Swelling',
    'Mild Fatigue',
    'Braxton Hicks Tightening',
    'Back Cramping',
    'Heartburn'
  ];

  const MOODS = [
    'Happy & Energetic',
    'Calm & Peaceful',
    'Exhausted',
    'Anxious / Sensitive',
    'Slightly Unwell'
  ];

  // Fetch the week-by-week static health card info
  const activeTip = PREGNANCY_WEEKLY_TIPS.find(t => t.week === activeWeek) || PREGNANCY_WEEKLY_TIPS[4];

  // Handle symptom multi-select
  const handleToggleSymptom = (sym: string) => {
    if (sym === 'None') {
      setSelectedSymptoms(['None']);
      return;
    }
    const updated = selectedSymptoms.filter(x => x !== 'None');
    if (updated.includes(sym)) {
      setSelectedSymptoms(updated.filter(x => x !== sym));
    } else {
      setSelectedSymptoms([...updated, sym]);
    }
  };

  // Submit maternal log form
  const handleLogSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newLog: PregnancyLog = {
      id: `log-${Date.now()}`,
      week: activeWeek,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      weightKg: Number(weightKg) || 0,
      kickCount: Number(kickCount) || 0,
      systolicBp: Number(systolicBp) || 120,
      diastolicBp: Number(diastolicBp) || 80,
      symptoms: selectedSymptoms.length === 0 ? ['None'] : selectedSymptoms,
      mood,
      notes: notes.trim()
    };

    onAddLog(newLog);
    // Reset values
    setNotes('');
    setSelectedSymptoms([]);
  };

  // Live Kick Counter session triggers
  const startLiveKickCounter = () => {
    if (isCounting) return;
    setIsCounting(true);
    setLiveKicks(0);
    setTimerSec(0);
    const intId = setInterval(() => {
      setTimerSec((prev) => prev + 1);
    }, 1000);
    setTimerIntervalId(intId);
  };

  const stopAndSaveKicks = () => {
    if (!isCounting) return;
    setIsCounting(false);
    clearInterval(timerIntervalId);
    setTimerIntervalId(null);
    setKickCount(liveKicks.toString());
  };

  const handleIncrementLiveKick = () => {
    setLiveKicks(prev => prev + 1);
  };

  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // SVG Chart generator: High-reliability handmade SVG visualizer
  const renderSvgTrendChart = () => {
    if (logs.length === 0) {
      return (
        <div className="h-44 flex items-center justify-center text-xs text-black/55 font-bold uppercase italic">
          Log at least 2 entries to generate trend logs.
        </div>
      );
    }

    // Sort logs by week for rendering safety
    const sortedLogs = [...logs].sort((a, b) => a.week - b.week);
    const minWeek = 4;
    const maxWeek = 40;
    const minWeight = Math.min(...logs.map(l => l.weightKg)) - 2;
    const maxWeight = Math.max(...logs.map(l => l.weightKg)) + 2;
    const weightRange = maxWeight - minWeight || 1;

    // Chart dimensions
    const width = 360;
    const height = 150;
    const paddingX = 40;
    const paddingY = 20;

    // Coordinates mapper
    const points = sortedLogs.map(log => {
      const x = paddingX + ((log.week - minWeek) / (maxWeek - minWeek)) * (width - 2 * paddingX);
      const y = height - paddingY - ((log.weightKg - minWeight) / weightRange) * (height - 2 * paddingY);
      return { x, y, week: log.week, wt: log.weightKg };
    });

    // Create polyline path
    const pathD = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');

    return (
      <div className="space-y-3">
        <div className="flex items-center justify-between text-xs font-black uppercase tracking-wider text-black">
          <span>Weight Dynamics Trend (KG):</span>
          <span className="text-[#0052FF] font-black">Weeks 4 to 40</span>
        </div>
        <div className="border-2 border-black bg-[#F5F8FF] p-2.5 shadow-[2px_2px_0px_#000]">
          <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto">
            {/* Grid Lines */}
            <line x1={paddingX} y1={height - paddingY} x2={width - paddingX} y2={height - paddingY} stroke="#000000" strokeWidth="1.5" />
            <line x1={paddingX} y1={paddingY} x2={paddingX} y2={height - paddingY} stroke="#000000" strokeWidth="1.5" />
            
            {/* Horizontal helper dashes */}
            <line x1={paddingX} y1={height - paddingY - (height - 2 * paddingY)/2} x2={width - paddingX} y2={height - paddingY - (height - 2 * paddingY)/2} stroke="#cbd5e1" strokeWidth="1" strokeDasharray="4 4" />

            {/* Path */}
            {points.length > 1 && (
              <path d={pathD} fill="none" stroke="#0052FF" strokeWidth="3" strokeLinecap="square" strokeLinejoin="miter" />
            )}

            {/* Verticals and circles */}
            {points.map((p, idx) => (
              <g key={idx}>
                <line x1={p.x} y1={height - paddingY} x2={p.x} y2={p.y} stroke="#000000" strokeWidth="1.2" strokeDasharray="2 2" />
                <rect x={p.x - 3} y={p.y - 3} width="6" height="6" fill="#0052FF" stroke="#000000" strokeWidth="1.5" />
                {/* Text for weight */}
                <text x={p.x} y={p.y - 8} fontSize="8" fill="#000000" fontWeight="900" textAnchor="middle">
                  {p.wt}
                </text>
                {/* Text for week */}
                <text x={p.x} y={height - 6} fontSize="8" fill="#000000" fontWeight="700" textAnchor="middle">
                  W{p.week}
                </text>
              </g>
            ))}
          </svg>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-8 animate-fade-in text-black" id="maternal-tracker-root">
      
      {/* Tracker Intro and Gestational Selection */}
      <div className="space-y-5 border-b-4 border-black pb-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-3xl font-black text-black uppercase flex items-center gap-2">
              <Baby className="w-8 h-8 text-[#0052FF]" />
              <span>Pregnancy Insights & Milestones</span>
            </h1>
            <p className="text-black font-semibold max-w-xl text-sm leading-relaxed uppercase">
              Provides expectant mothers with customized weekly guidelines, baby developmental milestone tracking, nutrition metrics, and real-time kick analyzers.
            </p>
          </div>
          
          {/* Due calculator widget mockup */}
          <div className="bg-[#0052FF] text-white border-2 border-black p-4 flex items-center gap-3 shrink-0 brutalist-shadow-sm">
            <Calendar className="w-6 h-6 stroke-[2.5]" />
            <div className="text-xs uppercase font-black">
              <span className="block tracking-wider">GESTATIONAL GRID</span>
              <span className="text-[10px] block opacity-85">Select active week block:</span>
            </div>
          </div>
        </div>

        {/* Gestational week timeline slider/selector */}
        <div className="space-y-2.5">
          <label className="block text-xs font-black text-black uppercase tracking-widest">
            Gestation Target: Week {activeWeek}
          </label>
          
          <div className="flex flex-wrap gap-1.5 pt-1">
            {[4, 8, 12, 16, 20, 24, 28, 32, 36, 40].map((wk) => (
              <button
                key={wk}
                type="button"
                onClick={() => setActiveWeek(wk)}
                className={`flex-1 min-w-[70px] py-2 border-2 border-black text-xs font-black uppercase tracking-wider transition duration-150 cursor-pointer ${
                  activeWeek === wk 
                    ? 'bg-[#0052FF] text-white' 
                    : 'bg-white text-black hover:bg-slate-100'
                }`}
              >
                Wk {wk}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Week milestone details (Left column) */}
        <div className="lg:col-span-12 xl:col-span-7 space-y-6">
          
          <div className="bg-white border-4 border-black p-6 brutalist-shadow-blue space-y-6">
            
            {/* Header Milestone */}
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b-2 border-black pb-4">
              <div className="space-y-0.5">
                <span className="text-[10px] font-black text-black/55 uppercase tracking-widest block">ACTIVE PREGNANCY MILESTONE UNIT:</span>
                <span className="text-xl font-black text-black uppercase">
                  {activeTip.topic}
                </span>
              </div>
              <div className="px-3 py-1.5 bg-[#0052FF] text-white border-2 border-black font-black text-xs uppercase inline-flex items-center gap-1.5 shadow-[2px_2px_0px_rgba(0,0,0,1)]">
                <Sparkles className="w-4 h-4 text-white" />
                <span>{activeTip.babySize}</span>
              </div>
            </div>

            {/* Quick Sizing Stats */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white border-2 border-black p-4 space-y-1 shadow-[2px_2px_0px_#000]">
                <span className="text-[10px] font-black text-black/50 uppercase block">ESTIMATED WEIGHT:</span>
                <span className="text-base font-black text-[#0052FF] block uppercase">{activeTip.babyWeight}</span>
              </div>
              <div className="bg-white border-2 border-black p-4 space-y-1 shadow-[2px_2px_0px_#000]">
                <span className="text-[10px] font-black text-black/50 uppercase block">EQUIVALENT SCALE:</span>
                <span className="text-base font-black text-black block uppercase">{activeTip.babySize}</span>
              </div>
            </div>

            {/* Core details */}
            <div className="space-y-5">
              
              <div className="space-y-1">
                <span className="text-[10px] font-black text-black uppercase tracking-widest block">Maternal Biological Shifts:</span>
                <p className="text-xs text-black/85 leading-relaxed bg-[#F5F8FF] p-3 border-2 border-black uppercase font-bold">
                  {activeTip.maternalChanges}
                </p>
              </div>

              <div className="space-y-1">
                <span className="text-[10px] font-black text-black uppercase tracking-widest block">Outpatient Diet Guidelines:</span>
                <p className="text-xs text-black/85 leading-relaxed bg-white p-3 border-2 border-black border-dashed font-bold uppercase">
                  {activeTip.nutritionTip}
                </p>
              </div>

              {/* Clinic outreach health alert recommendation */}
              <div className="bg-red-50 border-2 border-red-600 p-4 flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-red-650 shrink-0 mt-0.5" />
                <div className="space-y-1 text-xs">
                  <span className="font-black text-red-950 block uppercase tracking-wide">Critical Week Diagnostics Checklist:</span>
                  <p className="text-black/85 leading-relaxed font-semibold uppercase">
                    {activeTip.actionItem}
                  </p>
                </div>
              </div>

            </div>

          </div>

          {/* Interactive Daily Fetal Kick Counter Timer Tool */}
          <div className="bg-white border-4 border-black p-6 space-y-4 brutalist-shadow">
            <div className="flex justify-between items-center border-b-2 border-black pb-3">
              <div className="space-y-0.5">
                <span className="text-[10px] font-black text-[#0052FF] uppercase tracking-widest block">AUXILIARY CLINICAL TOOLS:</span>
                <h3 className="font-black text-black text-sm uppercase">Interactive Live Fetal Kick Calculator</h3>
              </div>
              <span className="px-2 py-0.5 text-[9px] bg-black text-white font-black uppercase tracking-wider">
                DAILY VERIFICATIONS
              </span>
            </div>

            <div className="flex flex-col md:flex-row items-center justify-between gap-6 py-2">
              <div className="space-y-2 text-center md:text-left max-w-sm">
                <p className="text-xs text-black/75 font-semibold leading-relaxed uppercase">
                  Recline on your left side during high fetal activity. Launch count. Register kick on every flutter or rotation wiggles. Protect your baby by ensuring at least 10 active kicks inside a 2 hour timeframe.
                </p>
                {isCounting && (
                  <div className="flex items-center gap-2 justify-center md:justify-start">
                    <span className="w-2.5 h-2.5 bg-red-650 animate-ping rounded-full" />
                    <span className="text-xs font-mono font-black text-black bg-[#F5F8FF] px-2 py-0.5 border border-black">
                      SESSION TIME: {formatTimer(timerSec)}
                    </span>
                  </div>
                )}
              </div>

              <div className="flex items-center gap-4 shrink-0 w-full md:w-auto justify-center md:justify-end">
                <div className="bg-white border-2 border-black text-center px-4 py-3 min-w-[90px] shadow-[2px_2px_0px_#000]">
                  <span className="text-[9px] text-black/50 font-black block uppercase">KICKS</span>
                  <span className="text-4xl font-black text-[#0052FF]">{liveKicks}</span>
                </div>

                <div className="space-y-2 flex flex-col shrink-0">
                  {isCounting ? (
                    <>
                      <button
                        type="button"
                        id="btn-increment-kick"
                        onClick={handleIncrementLiveKick}
                        className="py-2.5 px-4 bg-[#0052FF] text-white font-black uppercase tracking-widest border-2 border-black hover:bg-blue-700 cursor-pointer text-xs shadow-[2px_2px_0px_#000]"
                      >
                        Register Kick +1
                      </button>
                      <button
                        type="button"
                        onClick={stopAndSaveKicks}
                        className="py-1.5 px-4 bg-black text-white font-black uppercase tracking-widest text-[10px] cursor-pointer"
                      >
                        Stop and Save
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      id="btn-start-kick-counter"
                      onClick={startLiveKickCounter}
                      className="py-3 px-5 bg-white border-2 border-black text-black font-black uppercase tracking-widest hover:bg-black hover:text-white transition-all cursor-pointer text-xs shadow-[3px_3px_0px_#0052FF]"
                    >
                      Start Session Focus
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>

        </div>


        {/* Logs Form and History trends (Right column) */}
        <div className="lg:col-span-12 xl:col-span-5 space-y-6">
          
          {/* Add Health Log Form block */}
          <div className="bg-white border-4 border-black p-5 brutalist-shadow-blue space-y-4">
            <h3 className="font-black text-black text-xs flex items-center gap-1.5 border-b-2 border-black pb-2 uppercase tracking-wide">
              <Plus className="w-4 h-4 text-[#0052FF] stroke-[3]" /> Log Week {activeWeek} Vital Checks
            </h3>

            <form onSubmit={handleLogSubmit} className="space-y-4 text-xs">
              
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-black font-black uppercase tracking-widest text-[9px] mb-1">
                    Weight (KG):
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    value={weightKg}
                    onChange={(e) => setWeightKg(e.target.value)}
                    className="w-full px-2.5 py-1.5 border-2 border-black bg-white rounded-none text-xs font-bold focus:outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-black font-black uppercase tracking-widest text-[9px] mb-1">
                    Kick Count (Daily):
                  </label>
                  <input
                    type="number"
                    value={kickCount}
                    onChange={(e) => setKickCount(e.target.value)}
                    className="w-full px-2.5 py-1.5 border-2 border-black bg-white rounded-none text-xs font-bold focus:outline-none"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-black font-black uppercase tracking-widest text-[9px] mb-1">
                    Systolic BP:
                  </label>
                  <input
                    type="number"
                    value={systolicBp}
                    onChange={(e) => setSystolicBp(e.target.value)}
                    placeholder="120"
                    className="w-full px-2.5 py-1.5 border-2 border-black bg-white rounded-none text-xs font-bold focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-black font-black uppercase tracking-widest text-[9px] mb-1">
                    Diastolic BP:
                  </label>
                  <input
                    type="number"
                    value={diastolicBp}
                    onChange={(e) => setDiastolicBp(e.target.value)}
                    placeholder="80"
                    className="w-full px-2.5 py-1.5 border-2 border-black bg-white rounded-none text-xs font-bold focus:outline-none"
                  />
                </div>
              </div>

              {/* Mood picker */}
              <div>
                <label className="block text-black font-black uppercase tracking-widest text-[9px] mb-1">
                  Active Clinical Emotional Mood:
                </label>
                <select
                  value={mood}
                  onChange={(e) => setMood(e.target.value)}
                  className="w-full px-2 py-1.5 border-2 border-black bg-white rounded-none focus:outline-none text-xs font-bold"
                >
                  {MOODS.map((m, idx) => (
                    <option key={idx} value={m}>{m}</option>
                  ))}
                </select>
              </div>

              {/* Symptoms selector */}
              <div>
                <label className="block text-black font-black uppercase tracking-widest text-[9px] mb-1.5">
                  Are you experiencing physical symptoms?
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {AVAILABLE_SYMPTOMS.map((sym, idx) => {
                    const active = selectedSymptoms.includes(sym);
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleToggleSymptom(sym)}
                        className={`py-1 px-2 border-2 border-black text-[9px] font-black uppercase tracking-wider transition duration-150 cursor-pointer ${
                          active
                            ? 'bg-black text-white'
                            : 'bg-white text-black hover:bg-slate-100'
                        }`}
                      >
                        {sym}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Notes */}
              <div>
                <label className="block text-black font-black uppercase tracking-widest text-[9px] mb-1">
                  Add Confidential Progress Notes:
                </label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Record maternal milestones, comments or questions to ask outpost doctors..."
                  rows={2}
                  className="w-full px-2 py-1.5 border-2 border-black bg-white rounded-none text-xs focus:outline-none font-medium"
                />
              </div>

              <button
                type="submit"
                id="btn-add-maternal-log"
                className="w-full py-2.5 bg-[#0052FF] text-white border-2 border-black font-black uppercase tracking-widest text-xs cursor-pointer hover:bg-blue-700 transition"
              >
                <span>Save Local Vital Log Entry</span>
              </button>

            </form>

          </div>

          {/* Svg trends section */}
          <div className="bg-white border-4 border-black p-4 brutalist-shadow-sm">
            {renderSvgTrendChart()}
          </div>

          {/* Saved History logs block */}
          <div className="bg-white border-4 border-black p-4 brutalist-shadow-sm space-y-3">
            <span className="text-[10px] font-black text-black uppercase tracking-widest block border-b-2 border-black pb-1">
              Logged Timeline Vital History ({logs.length})
            </span>
            {logs.length === 0 ? (
              <span className="text-xs text-black/50 block font-bold uppercase">No logs recorded.</span>
            ) : (
              <div className="space-y-3.5 max-h-[220px] overflow-y-auto pr-1">
                {logs.map((it) => (
                  <div key={it.id} className="p-3 bg-[#F5F8FF] border-2 border-black flex items-start justify-between gap-2 text-xs shadow-[2px_2px_0px_#000]">
                    <div className="space-y-1">
                      <div className="flex items-center gap-1.5">
                        <span className="font-extrabold uppercase text-black">Week {it.week} Checkup</span>
                        <span className="text-[10px] font-mono font-bold text-black/50">{it.date}</span>
                      </div>
                      <div className="flex flex-wrap gap-x-3 gap-y-1 text-[10px] text-black font-bold uppercase tracking-tight">
                        <span>Weight: {it.weightKg} kg</span>
                        <span>Kicks: {it.kickCount}</span>
                        <span>BP: {it.systolicBp}/{it.diastolicBp}</span>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {it.symptoms.map((s, sIdx) => (
                          <span key={sIdx} className="px-1.5 py-0.2 bg-black text-white text-[9px] font-black uppercase">
                            {s}
                          </span>
                        ))}
                      </div>
                      {it.notes && (
                        <p className="text-[10px] text-black/60 italic font-mono uppercase font-semibold">
                          "{it.notes}"
                        </p>
                      )}
                    </div>
                    {/* Delete entry */}
                    <button
                      type="button"
                      onClick={() => onDeleteLog(it.id)}
                      className="p-1 hover:bg-red-50 text-black hover:text-red-600 rounded-none border border-transparent hover:border-black transition cursor-pointer"
                      title="Discard log"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}
