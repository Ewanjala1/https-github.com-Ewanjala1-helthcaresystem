/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Activity, 
  Brain, 
  Sparkles, 
  AlertTriangle, 
  Clock, 
  CheckCircle2, 
  HelpCircle, 
  UserRound, 
  Info, 
  TrendingUp,
  RotateCcw,
  BookOpen
} from 'lucide-react';
import { DiagnosisResult } from '../types';

interface SymptomCheckerProps {
  onAddDiagnosis: (result: DiagnosisResult & { id: string; symptoms: string; timestamp: string }) => void;
  pastDiagnoses: Array<DiagnosisResult & { id: string; symptoms: string; timestamp: string }>;
}

export default function SymptomChecker({ onAddDiagnosis, pastDiagnoses }: SymptomCheckerProps) {
  // Form States
  const [sex, setSex] = useState<'female' | 'male' | 'other'>('female');
  const [age, setAge] = useState<string>('28');
  const [pregnancyStatus, setPregnancyStatus] = useState<boolean>(true);
  const [weekOfPregnancy, setWeekOfPregnancy] = useState<string>('24');
  const [symptoms, setSymptoms] = useState<string>('');
  const [duration, setDuration] = useState<string>('2 days');
  
  // App States
  const [loading, setLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [loadingStep, setLoadingStep] = useState<string>('');
  const [currentResult, setCurrentResult] = useState<DiagnosisResult | null>(null);

  // Common quick symptom templates to allow fast user interaction
  const QUICK_TEMPLATES = [
    {
      label: "Pregnancy Swollen Ankles & Headaches",
      text: "Swelling in both feet and ankles for 3 days. Experiencing a persistent throbbing headache and slightly blurred vision this morning.",
      sex: "female" as const,
      preg: true,
      week: "28"
    },
    {
      label: "Intermittent Fever & Shivers",
      text: "High fever that comes and goes every 24 hours. Experiencing cold chills, severe shivering, and aching joints.",
      sex: "female" as const,
      preg: false,
      week: ""
    },
    {
      label: "Mild Abdominal Cramp Wk 12",
      text: "Very mild lower abdominal cramps with no bleeding, feeling tired but otherwise OK.",
      sex: "female" as const,
      preg: true,
      week: "12"
    }
  ];

  const handleApplyTemplate = (tpl: typeof QUICK_TEMPLATES[0]) => {
    setSymptoms(tpl.text);
    setSex(tpl.sex);
    setPregnancyStatus(tpl.preg);
    if (tpl.week) setWeekOfPregnancy(tpl.week);
  };

  const handleScreenSymptoms = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!symptoms.trim()) {
      setErrorMsg("Please describe your health symptoms first.");
      return;
    }

    setLoading(true);
    setErrorMsg(null);
    setCurrentResult(null);

    // Simulated medical thinking updates
    const steps = [
      "Securing connection to clinical triage engine...",
      "Parsing patient demographic profiles & pregnancy state...",
      "Analyzing symptoms against rural maternal/child databases...",
      "Formulating emergency safety recommendation thresholds..."
    ];

    let stepIndex = 0;
    setLoadingStep(steps[0]);
    const stepInterval = setInterval(() => {
      stepIndex++;
      if (stepIndex < steps.length) {
        setLoadingStep(steps[stepIndex]);
      }
    }, 900);

    try {
      const response = await fetch("/api/symptom-checker", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          sex,
          ageString: age,
          pregnancyStatus,
          weekOfPregnancy: pregnancyStatus ? Number(weekOfPregnancy) : undefined,
          symptoms,
          duration
        })
      });

      clearInterval(stepInterval);

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "An error occurred during screening.");
      }

      if (data.success && data.result) {
        setCurrentResult(data.result);
        // Save to past history
        onAddDiagnosis({
          ...data.result,
          id: `diag-${Date.now()}`,
          symptoms: symptoms.trim(),
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + ', Today'
        });
      } else {
        throw new Error("Invalid output layout from server. Please check your credentials.");
      }
    } catch (err: any) {
      clearInterval(stepInterval);
      setErrorMsg(err?.message || "Failed to contact diagnostic server. Verify that secrets are fully initialized.");
    } finally {
      setLoading(false);
    }
  };

  // Helper styles based on Triage Level
  const getTriageStyles = (level: string) => {
    switch (level) {
      case 'CRITICAL':
        return {
          bg: 'bg-red-50 border-4 border-red-600',
          badge: 'bg-red-600 text-white border-2 border-black',
          text: 'text-red-950',
          iconColor: 'text-red-600',
          beacon: 'bg-red-600 animate-ping mr-2'
        };
      case 'WARNING':
        return {
          bg: 'bg-amber-50 border-4 border-amber-500',
          badge: 'bg-amber-500 text-black border-2 border-black',
          text: 'text-amber-950',
          iconColor: 'text-amber-600',
          beacon: 'bg-amber-500 animate-pulse mr-2'
        };
      case 'ROUTINE':
        return {
          bg: 'bg-[#F5F8FF] border-4 border-[#0052FF]',
          badge: 'bg-[#0052FF] text-white border-2 border-black',
          text: 'text-[#0052FF]',
          iconColor: 'text-[#0052FF]',
          beacon: 'bg-[#0052FF] mr-2'
        };
      default: // ADVICE
        return {
          bg: 'bg-emerald-50 border-4 border-emerald-600',
          badge: 'bg-emerald-600 text-white border-2 border-black',
          text: 'text-emerald-950',
          iconColor: 'text-emerald-600',
          beacon: 'bg-emerald-500 mr-2'
        };
    }
  };

  return (
    <div className="space-y-8 animate-fade-in text-black" id="symptom-checker-root">
      
      {/* Introduction Header */}
      <div className="space-y-2 border-b-4 border-black pb-5">
        <h1 className="text-3xl font-black text-black uppercase flex items-center gap-2">
          <Brain className="w-8 h-8 text-[#0052FF]" />
          <span>AI Symptom Triage Center</span>
        </h1>
        <p className="text-black font-semibold max-w-2xl text-sm leading-relaxed uppercase">
          Provides remote populations with immediate screening support. Describe your medical symptoms to receive preliminary severity level warnings, practical home assistance, and direct specialist referrals.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Screening Questionnaire Block */}
        <div className="lg:col-span-7 bg-white border-4 border-black p-6 brutalist-shadow-blue space-y-6">
          <div className="flex items-center gap-2 border-b-2 border-black pb-3">
            <Activity className="w-5 h-5 text-[#0052FF]" />
            <h2 className="font-black text-black text-xs tracking-widest uppercase">
              Triage Questionnaire Profile
            </h2>
          </div>

          {/* Quick template triggers */}
          <div className="space-y-2">
            <span className="text-[10px] font-black text-black/50 uppercase tracking-widest block">
              Quick Test Templates:
            </span>
            <div className="flex flex-wrap gap-2">
              {QUICK_TEMPLATES.map((tpl, idx) => (
                <button
                  key={idx}
                  id={`quick-temp-${idx}`}
                  type="button"
                  onClick={() => handleApplyTemplate(tpl)}
                  className="px-3 py-1.5 bg-white border-2 border-black text-black font-black text-[10px] uppercase tracking-wider hover:bg-black hover:text-white hover:scale-[1.01] transition-all cursor-pointer"
                >
                  {tpl.label}
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={handleScreenSymptoms} className="space-y-5">
            
            {/* Demographics row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-black text-black uppercase tracking-wider mb-1.5">
                  Biological Sex:
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(['female', 'male', 'other'] as const).map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => {
                        setSex(s);
                        if (s !== 'female') setPregnancyStatus(false);
                      }}
                      className={`py-2 px-3 border-2 border-black text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
                        sex === s
                          ? 'bg-black text-white'
                          : 'bg-white text-black hover:bg-slate-150'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-black text-black uppercase tracking-wider mb-1.5">
                  Current Age (Years):
                </label>
                <input
                  type="number"
                  min="1"
                  max="120"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  className="w-full px-3 py-1.5 border-2 border-black text-sm font-bold bg-white focus:outline-none focus:bg-[#F5F8FF]"
                  required
                />
              </div>
            </div>

            {/* Maternal pregnancy status section (Only visible for female/other) */}
            {sex !== 'male' && (
              <div className="bg-white border-2 border-black p-4 flex flex-col md:flex-row items-center justify-between gap-4 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                <div className="space-y-0.5 max-w-[280px]">
                  <span className="text-sm font-black text-black uppercase block">Are you pregnant?</span>
                  <span className="text-[10px] text-black/60 font-bold uppercase tracking-wider block">Required for maternal health parameter weighting</span>
                </div>
                <div className="flex items-center gap-2 w-full md:w-auto">
                  <button
                    type="button"
                    onClick={() => setPregnancyStatus(true)}
                    className={`flex-1 md:flex-initial py-1.5 px-4 border-2 border-black text-xs font-black uppercase tracking-wide transition cursor-pointer ${
                      pregnancyStatus
                        ? 'bg-black text-white'
                        : 'bg-white text-black'
                    }`}
                  >
                    Yes
                  </button>
                  <button
                    type="button"
                    onClick={() => setPregnancyStatus(false)}
                    className={`flex-1 md:flex-initial py-1.5 px-4 border-2 border-black text-xs font-black uppercase tracking-wide transition cursor-pointer ${
                      !pregnancyStatus
                        ? 'bg-black text-white'
                        : 'bg-white text-black'
                    }`}
                  >
                    No
                  </button>
                </div>

                {pregnancyStatus && (
                  <div className="flex items-center gap-2 w-full md:w-auto">
                    <span className="text-[10px] font-black text-black uppercase tracking-wider">Gest-Week:</span>
                    <input
                      type="number"
                      min="1"
                      max="43"
                      value={weekOfPregnancy}
                      onChange={(e) => setWeekOfPregnancy(e.target.value)}
                      className="w-16 px-2 py-1 border-2 border-black text-xs font-black text-center"
                    />
                  </div>
                )}
              </div>
            )}

            {/* Duration Input */}
            <div>
              <label className="block text-[10px] font-black text-black uppercase tracking-wide mb-1.5">
                How long have you felt these symptoms?
              </label>
              <input
                type="text"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                placeholder="e.g. 3 hours, 2 days, 1 week"
                className="w-full px-3 py-2 border-2 border-black text-sm font-bold focus:outline-none focus:bg-[#F5F8FF]"
                required
              />
            </div>

            {/* Symptoms Description Text area */}
            <div>
              <label className="block text-[10px] font-black text-black uppercase tracking-wide mb-1.5">
                Describe Symptoms Detail & Context:
              </label>
              <textarea
                value={symptoms}
                onChange={(e) => setSymptoms(e.target.value)}
                placeholder="Describe your symptoms in detail. Let us know if you have fever, persistent head pressure, active swelling, or other issues..."
                rows={5}
                className="w-full px-4 py-3 border-2 border-black text-sm leading-relaxed font-sans focus:outline-none focus:bg-[#F5F8FF]"
                required
              />
              <span className="text-[10px] font-bold text-black/55 mt-1.5 block uppercase tracking-tight">
                * Note: Under primary remote limits, AI screens are preliminary advisory tools. Confirm via outposts.
              </span>
            </div>

            {/* Form actions */}
            <div className="pt-2">
              <button
                type="submit"
                id="btn-trigger-diagnose"
                disabled={loading}
                className="w-full py-3 bg-[#0052FF] text-white font-black uppercase tracking-widest border-2 border-black brutalist-shadow text-xs transition-transform transform active:translate-x-0.5 active:translate-y-0.5 hover:scale-[1.01] cursor-pointer"
              >
                {loading ? (
                  <div className="flex items-center justify-center gap-2">
                    <Activity className="w-5 h-5 animate-spin" />
                    <span>ALGORITHMIC THINKING ACTIVATED...</span>
                  </div>
                ) : (
                  <div className="flex items-center justify-center gap-2">
                    <Sparkles className="w-4 h-4 text-white" />
                    <span>Run AI Triage Check &rarr;</span>
                  </div>
                )}
              </button>
            </div>

            {/* Error notifications */}
            {errorMsg && (
              <div className="bg-red-50 border-4 border-red-650 text-red-950 p-4 font-sans space-y-1.5">
                <span className="font-extrabold text-sm block uppercase tracking-wide flex items-center gap-1.5">
                  <AlertTriangle className="w-5 h-5 text-red-600" /> Triage Engine Fault
                </span>
                <p className="leading-relaxed text-xs font-semibold">{errorMsg}</p>
                <span className="block text-[10px] uppercase font-bold text-red-800">
                  Verify that your API keys are attached in Settings &Secrets.
                </span>
              </div>
            )}
          </form>
        </div>


        {/* Results Block & History Log */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Active Result screen */}
          {loading ? (
            <div className="bg-[#F5F8FF] border-4 border-black p-8 min-h-[350px] flex flex-col items-center justify-center text-center space-y-4 brutalist-shadow animate-pulse">
              <div className="relative">
                <div className="w-14 h-14 border-4 border-black border-t-[#0052FF] rounded-full animate-spin" />
                <Brain className="w-6 h-6 text-black absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
              </div>
              <div className="space-y-2">
                <span className="text-xs font-black text-black uppercase tracking-widest block">Triaging Emergency V3</span>
                <p className="text-xs font-bold text-[#0052FF] max-w-[280px] leading-relaxed uppercase">
                  "{loadingStep}"
                </p>
              </div>
            </div>
          ) : currentResult ? (
            // Output layout
            (() => {
              const styles = getTriageStyles(currentResult.triageLevel);
              return (
                <div className={`${styles.bg} p-6 space-y-6 brutalist-shadow-blue animate-slide-up`}>
                  
                  {/* Triage Banner */}
                  <div className="flex items-center justify-between border-b-2 border-black pb-4">
                    <div className="flex items-center">
                      <span className={`w-4 h-4 rounded-full ${styles.beacon}`} />
                      <span className="text-xs font-black text-black uppercase tracking-widest pl-1">
                        Triage Assessment:
                      </span>
                    </div>
                    <span className={`px-3 py-1 text-xs font-black uppercase ${styles.badge}`}>
                      {currentResult.triageLevel}
                    </span>
                  </div>

                  {/* Conditions Matched */}
                  <div className="space-y-3">
                    <span className="text-[10px] font-black text-black/60 uppercase tracking-widest block">
                      Probable Diagnostic Matches:
                    </span>
                    <div className="space-y-3.5">
                      {currentResult.possibleConditions?.map((cond, idx) => (
                        <div key={idx} className="bg-white p-4 border-2 border-black flex items-start gap-3 shadow-[2px_2px_0px_#000]">
                          <CheckCircle2 className="w-5 h-5 text-[#0052FF] shrink-0 mt-0.5" />
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-black uppercase text-black">{cond.name}</span>
                              <span className="bg-[#0052FF] text-white text-[9px] font-black uppercase tracking-widest.px-1.5.py-0.5">
                                {cond.probability} PROBABILITY
                              </span>
                            </div>
                            <p className="text-xs text-black/80 font-bold leading-relaxed">
                              {cond.description}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Urgency Recommendation */}
                  <div className="space-y-1.5">
                    <span className="text-[10px] font-black text-black/60 uppercase tracking-widest block">
                      Urgency Intervention Step:
                    </span>
                    <p className="text-xs font-black text-black leading-relaxed bg-white p-4 border-2 border-black uppercase shadow-[2px_2px_5px_rgba(0,0,0,0.05)]">
                      {currentResult.urgencyRecommendation}
                    </p>
                  </div>

                  {/* Homecare instructions */}
                  <div className="space-y-2">
                    <span className="text-[10px] font-black text-black/60 uppercase tracking-widest block">
                      Clinical Outpost Home Advisory:
                    </span>
                    <ul className="space-y-2 pl-0.5">
                      {currentResult.homeCareAdvice?.map((adv, idx) => (
                        <li key={idx} className="text-xs font-bold text-black leading-relaxed flex items-start gap-2 uppercase">
                          <span className="text-[#0052FF] font-black">▶</span>
                          <span>{adv}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Specialist Referral Match */}
                  <div className="bg-white p-4 border-2 border-black flex items-center justify-between shadow-[2px_2px_0px_#000]">
                    <div className="space-y-0.5">
                      <span className="text-[9px] text-black/50 font-black uppercase tracking-wider block">Referral Channel:</span>
                      <span className="text-xs font-black text-black uppercase block">
                        {currentResult.recommendedSpecialist}
                      </span>
                    </div>
                    <span className="text-[9px] font-black text-white bg-black px-2 py-1 uppercase">
                      Recommended
                    </span>
                  </div>

                </div>
              );
            })()
          ) : (
            // Static educational banner when empty
            <div className="bg-white border-4 border-dashed border-black p-6 py-10 text-center flex flex-col items-center justify-center space-y-3">
              <div className="w-12 h-12 bg-[#F5F8FF] rounded-none border-2 border-black flex items-center justify-center">
                <Info className="w-6 h-6 text-black" />
              </div>
              <div className="space-y-1.5 max-w-[280px]">
                <h3 className="font-black text-black text-xs uppercase tracking-tight">Symptoms Input Queue empty</h3>
                <p className="text-xs text-black/70 font-bold leading-relaxed uppercase">
                  Complete your profile characteristics or hit a quick template on the left, then select "Run AI Triage" to begin.
                </p>
              </div>
            </div>
          )}

          {/* Past Triage History Logs */}
          <div className="border-4 border-black p-5 bg-white space-y-4 brutalist-shadow-sm">
            <span className="text-[10px] font-black text-black uppercase tracking-widest block border-b-2 border-black pb-1">
              Active Session Screening Log ({pastDiagnoses.length})
            </span>
            {pastDiagnoses.length === 0 ? (
              <span className="text-xs text-black/50 block font-bold uppercase">No records found.</span>
            ) : (
              <div className="space-y-3.5 max-h-[220px] overflow-y-auto pr-1">
                {pastDiagnoses.map((hist, idx) => (
                  <div key={idx} className="p-3 bg-[#F5F8FF] border-2 border-black space-y-2 shadow-[2px_2px_0px_#000]">
                    <div className="flex justify-between items-center text-[9px] font-black uppercase">
                      <span className="font-mono">{hist.timestamp}</span>
                      <span className={`px-1.5 py-0.5 border ${
                        hist.triageLevel === 'CRITICAL' ? 'bg-red-650 text-white border-black' : 'bg-black text-white'
                      }`}>
                        {hist.triageLevel}
                      </span>
                    </div>
                    <p className="text-xs font-black text-black leading-tight uppercase line-clamp-1">
                      "{hist.symptoms}"
                    </p>
                    <div className="text-[9px] text-[#0052FF] font-black uppercase">
                      Specialist Channel: {hist.recommendedSpecialist}
                    </div>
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
