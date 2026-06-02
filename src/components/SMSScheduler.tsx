/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  BellRing, 
  Plus, 
  Trash2, 
  Send, 
  CheckCircle, 
  Clock, 
  BookOpen, 
  Smartphone, 
  HelpCircle,
  ToggleLeft,
  Calendar,
  Sparkles,
  Info,
  X
} from 'lucide-react';
import { SMSAlert } from '../types';

interface SMSSchedulerProps {
  onRefreshStats: (count: number) => void;
}

export default function SMSScheduler({ onRefreshStats }: SMSSchedulerProps) {
  const [alerts, setAlerts] = useState<SMSAlert[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [errorText, setErrorText] = useState<string | null>(null);

  // Form Fields
  const [phoneNumber, setPhoneNumber] = useState<string>('+254 711 999888');
  const [patientName, setPatientName] = useState<string>('');
  const [eventType, setEventType] = useState<'appointment' | 'medication' | 'pregnancy-tip' | 'immunization'>('appointment');
  const [customMsg, setCustomMsg] = useState<string>('');
  const [scheduleTime, setScheduleTime] = useState<string>('');

  // Mobile simulator sliding SMS notification state
  const [triggeredSimulatedAlert, setTriggeredSimulatedAlert] = useState<SMSAlert | null>(null);

  // SMS Prebuilt templates for easy maternal scheduling
  const SMS_TEMPLATES = {
    'appointment': "ANC Appointment Reminder: Hello, please remember to visit your nearest Village Aid Health outpost tomorrow for your scheduled routine antenatal care checkup.",
    'immunization': "Maternal Tetanus Booster Notification: Hello, your scheduled Tetanus Toxoid Vaccine dose is due this week. Protect yourself and your newborn child by visiting the clinic.",
    'pregnancy-tip': "SalamaCare Maternal Guidance: Tracking kicks is vital during late gestation. Set a reminder daily to monitor at least 10 active fetal movements within 2 hours.",
    'medication': "Supplement Booster Notification: Please remember to consume your iron and folic acid prenatal vitamin today with water to aid infant growth."
  };

  // Set initial template message when selection switches
  useEffect(() => {
    setCustomMsg(SMS_TEMPLATES[eventType]);
    // Set baseline trigger time as tomorrow
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    setScheduleTime(tomorrow.toISOString().split('T')[0] + 'T09:00');
  }, [eventType]);

  // Fetch pending queue
  const fetchQueueAlerts = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/sms/queue");
      if (!res.ok) throw new Error("Could not pull SMS logs.");
      const data = await res.json();
      setAlerts(data);
      // Pass the count up to parent App.tsx state
      onRefreshStats(data.filter((a: any) => a.status === 'PENDING').length);
    } catch (err: any) {
      setErrorText(err.message || "Failed pulling SMS reminders.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQueueAlerts();
  }, []);

  // Submit alert
  const handleQueueAlertSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!phoneNumber.trim() || !patientName.trim() || !customMsg.trim()) return;

    setErrorText(null);
    try {
      const res = await fetch("/api/sms/queue", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          phoneNumber,
          patientName,
          eventType,
          message: customMsg,
          scheduledTime: scheduleTime
        })
      });

      if (!res.ok) throw new Error("Could not schedule alert.");
      
      // Reset Form fields
      setPatientName('');
      fetchQueueAlerts();
    } catch (err: any) {
      setErrorText(err.message);
    }
  };

  // Trigger IMMEDIATE simulated SMS delivery
  const handleReleaseAlertNow = async (id: string) => {
    setErrorText(null);
    try {
      const res = await fetch(`/api/sms/trigger/${id}`, {
        method: "POST"
      });
      if (!res.ok) throw new Error("Immediate SMS trigger call failed.");
      const data = await res.json();
      
      if (data.success && data.alert) {
        // Trigger simulated SMS sliding screen card popup
        setTriggeredSimulatedAlert(data.alert);
        setTimeout(() => {
          setTriggeredSimulatedAlert(null);
        }, 6000);
      }

      fetchQueueAlerts();
    } catch (err: any) {
      setErrorText(err.message);
    }
  };

  // Unschedule alert
  const handleUnscheduleAlert = async (id: string) => {
    setErrorText(null);
    try {
      const res = await fetch(`/api/sms/cancel/${id}`, {
        method: "DELETE"
      });
      if (!res.ok) throw new Error("Unschedule SMS request aborted.");
      fetchQueueAlerts();
    } catch (err: any) {
      setErrorText(err.message);
    }
  };

  return (
    <div className="space-y-8 animate-fade-in text-black" id="sms-scheduler-root">
      
      {/* Floating sliding simulator phone card popup */}
      {triggeredSimulatedAlert && (
        <div id="simulated-sms-popup" className="fixed top-6 right-6 max-w-sm bg-black text-white p-5 border-4 border-black z-50 animate-slide-up flex items-start gap-4 shadow-[#0052FF_5px_5px_0px_0px]">
          <div className="p-2 bg-[#0052FF] text-white border-2 border-black shrink-0 mt-0.5">
            <Smartphone className="w-5 h-5 text-white" />
          </div>
          <div className="space-y-1.5 text-xs font-mono text-left uppercase">
            <div className="flex justify-between items-center text-white/60">
              <span className="font-black text-yellow-400">SMS ROUTER SIMULATION:</span>
              <span className="text-[10px] bg-[#0052FF] text-white px-1">NOW</span>
            </div>
            <p className="font-black text-white">
              TO: {triggeredSimulatedAlert.phoneNumber} ({triggeredSimulatedAlert.patientName.toUpperCase()})
            </p>
            <p className="text-white/85 leading-relaxed italic bg-[#F5F8FF]/10 p-3 border border-white/20 font-sans">
              "{triggeredSimulatedAlert.message}"
            </p>
          </div>
          <button 
            type="button" 
            onClick={() => setTriggeredSimulatedAlert(null)}
            className="text-white hover:text-[#0052FF] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      )}

      {/* Intros Header banner */}
      <div className="space-y-2 border-b-4 border-black pb-5">
        <h1 className="text-3xl font-black text-black uppercase flex items-center gap-2">
          <BellRing className="w-8 h-8 text-[#0052FF]" />
          <span>Active Patient SMS Dispatch</span>
        </h1>
        <p className="text-black font-semibold max-w-xl text-sm leading-relaxed uppercase">
          Track and schedule maternal outpatient notifications to prevent prenatal care isolation. Dispatch critical vaccine reminders, antenatal checkups, and infant nutrition bulletins.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Side: SMS Scheduler Input form */}
        <div className="lg:col-span-12 xl:col-span-6 bg-white border-4 border-black p-6 brutalist-shadow-blue space-y-5">
          <span className="text-[10px] font-black text-black/55 uppercase tracking-widest block border-b-2 border-black pb-1">
            Schedule Maternal Outpatient Alert
          </span>

          <form onSubmit={handleQueueAlertSubmit} className="space-y-5 text-xs font-bold uppercase text-left">
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-black uppercase tracking-wider text-[10px] mb-1.5">
                  Mobile Number (GSM Router):
                </label>
                <input
                  type="text"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  className="w-full px-3 py-2 border-2 border-black bg-white rounded-none focus:outline-none focus:bg-[#F5F8FF] font-mono text-xs"
                  required
                />
              </div>

              <div>
                <label className="block text-black uppercase tracking-wider text-[10px] mb-1.5">
                  Patient/Mother Name:
                </label>
                <input
                  type="text"
                  placeholder="e.g. Asha Omondi"
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  className="w-full px-3 py-2 border-2 border-black bg-white rounded-none focus:outline-none focus:bg-[#F5F8FF] text-xs"
                  required
                />
              </div>
            </div>

            {/* Alert Categories */}
            <div>
              <label className="block text-black uppercase tracking-wider text-[10px] mb-1.5">
                Alert Reminder Theme/Event:
              </label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-left">
                {[
                  { value: 'appointment', label: 'Clinic ANC' },
                  { value: 'medication', label: 'Booster Supp' },
                  { value: 'pregnancy-tip', label: 'Kick Count' },
                  { value: 'immunization', label: 'Vaccines' }
                ].map((item) => (
                  <button
                    key={item.value}
                    type="button"
                    onClick={() => setEventType(item.value as any)}
                    className={`py-2 px-1 border-2 border-black text-[10px] font-black text-center transition cursor-pointer uppercase tracking-wider ${
                      eventType === item.value
                        ? 'bg-[#0052FF] text-white'
                        : 'bg-white text-black hover:bg-slate-100'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Trigger Dates */}
            <div>
              <label className="block text-black uppercase tracking-wider text-[10px] mb-1.5">
                Planned Transmission Date & Time:
              </label>
              <input
                type="datetime-local"
                value={scheduleTime}
                onChange={(e) => setScheduleTime(e.target.value)}
                className="w-full px-3 py-2 bg-white border-2 border-black rounded-none text-xs font-black uppercase tracking-wide focus:outline-none focus:bg-[#F5F8FF]"
                required
              />
            </div>

            {/* Config messages */}
            <div>
              <label className="block text-black uppercase tracking-wider text-[10px] mb-1.5">
                SMS Text Content:
              </label>
              <textarea
                value={customMsg}
                onChange={(e) => setCustomMsg(e.target.value)}
                placeholder="Compose the alert reminder or use template..."
                rows={4}
                className="w-full px-4 py-3 border-2 border-black bg-white rounded-none text-xs leading-relaxed focus:outline-none focus:bg-[#F5F8FF] font-sans font-medium text-black"
                required
              />
            </div>

            <button
              type="submit"
              id="btn-queue-sms"
              className="w-full py-3 bg-[#0052FF] text-white font-black border-2 border-black brutalist-shadow uppercase tracking-widest text-xs cursor-pointer hover:bg-blue-700 transition"
            >
              <span>Queue Alert in Scheduler Server</span>
            </button>

            {errorText && (
              <p className="text-[10px] text-red-650 font-black leading-relaxed block border-l-4 border-red-600 pl-2">
                * Alert Server Issue: {errorText}
              </p>
            )}

          </form>

        </div>


        {/* Right Side: Logged Reminders scheduler database timeline */}
        <div className="lg:col-span-12 xl:col-span-6 space-y-6 text-left">
          
          <div className="bg-white border-4 border-black p-5 brutalist-shadow-blue space-y-4">
            
            <div className="flex items-center justify-between border-b-2 border-black pb-2 uppercase">
              <span className="text-[10px] font-black text-black uppercase tracking-widest block">
                Scheduled SMS Queues
              </span>
              <button 
                onClick={fetchQueueAlerts}
                className="text-[10px] text-[#0052FF] font-black hover:underline tracking-wider"
              >
                Refresh Log Sync &larr;
              </button>
            </div>

            {loading ? (
              <div className="h-44 flex items-center justify-center text-xs font-black uppercase text-black/50 animate-pulse">
                Synchronizing outbound reminders database...
              </div>
            ) : alerts.length === 0 ? (
              <div className="border-4 border-dashed border-black p-8 text-center text-black/60 font-black uppercase text-xs">
                No outbound reminders queued. Initialize a mobile alert configuration on the left.
              </div>
            ) : (
              <div className="space-y-4 max-h-[460px] overflow-y-auto pr-1">
                {alerts.map((al) => (
                  <div key={al.id} className="p-4 bg-white border-2 border-black space-y-3 shadow-[2px_2px_0px_#000] text-xs uppercase text-left">
                    
                    {/* Event badge details */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        <span className="inline-block px-2 py-0.5 bg-black text-white font-black text-[9px] uppercase tracking-wide">
                          {al.eventType}
                        </span>
                        <span className="font-black text-black text-xs uppercase">
                          {al.patientName}
                        </span>
                      </div>

                      {al.status === 'PENDING' ? (
                        <span className="px-2 py-0.5 border border-black bg-yellow-100 text-black font-black text-[9px] flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-black shrink-0" />
                          <span>QUEUED</span>
                        </span>
                      ) : (
                        <span className="px-2 py-0.5 border border-black bg-[#F5F8FF] text-[#0052FF] font-black text-[9px] flex items-center gap-1">
                          <CheckCircle className="w-3.5 h-3.5 text-[#0052FF] shrink-0" />
                          <span>TRANSMITTED</span>
                        </span>
                      )}
                    </div>

                    <p className="text-black/85 leading-relaxed font-semibold italic bg-[#F5F8FF] p-3 border-2 border-black font-sans leading-normal">
                      "{al.message}"
                    </p>

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between text-[10px] text-black/60 font-black border-t-2 border-black/10 pt-2.5 gap-2">
                      <div className="space-y-0.5">
                        <p className="font-black text-black">CELL: {al.phoneNumber}</p>
                        <p className="text-[9px]">TARGET: {new Date(al.scheduledTime).toLocaleString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }).toUpperCase()}</p>
                      </div>

                      <div className="flex items-center gap-1.5 self-end sm:self-auto">
                        {al.status === 'PENDING' && (
                          <button
                            type="button"
                            id={`btn-trigger-now-${al.id}`}
                            onClick={() => handleReleaseAlertNow(al.id)}
                            className="bg-[#0052FF] hover:bg-blue-700 text-white font-black px-2.5 py-1.5 border border-black text-[9px] uppercase transition flex items-center gap-1 cursor-pointer"
                            title="Despatch instant SMS trigger now"
                          >
                            <Send className="w-3 h-3" />
                            <span>Dispatch Now</span>
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => handleUnscheduleAlert(al.id)}
                          className="bg-white hover:bg-red-50 text-black hover:text-red-600 font-extrabold px-2 py-2 border border-black hover:border-red-600 transition"
                          title="Purge queued SMS trigger"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                    </div>

                  </div>
                ))}
              </div>
            )}

          </div>

          {/* Offline community statistics educational helper block */}
          <div className="bg-[#F5F8FF] p-5 border-4 border-black space-y-2 text-xs font-bold uppercase leading-relaxed shadow-[4px_4px_0px_#000]">
            <span className="font-black text-black flex items-center gap-1.5">
              <Info className="w-4.5 h-4.5 text-[#0052FF]" /> SMS Outreach Guidelines
            </span>
            <p className="text-black/80 font-bold leading-relaxed font-sans leading-normal">
              Clinical outcomes prove that systematic automated reminders reduce late-stage maternal pregnancy complications up to 35% and substantially maximize infant vaccine immunization coverage in isolated rural geography segments.
            </p>
          </div>

        </div>

      </div>

    </div>
  );
}
