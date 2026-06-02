/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  MapPin, 
  Search, 
  Video, 
  Phone, 
  Stethoscope, 
  Star, 
  Clock, 
  Calendar,
  Check,
  UserRound,
  Compass,
  CornerDownRight,
  VideoOff,
  Mic,
  MicOff,
  Volume2,
  X,
  MessageSquare
} from 'lucide-react';
import { MOCK_DOCTORS } from '../data/healthData';
import { Doctor } from '../types';

export default function TelemedicineHub() {
  // Navigation / search parameters
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedSpecialty, setSelectedSpecialty] = useState<string>('All');
  const [maxDistance, setMaxDistance] = useState<number>(30);
  
  // Interactive Live Call Simulator State
  const [isJoinedCall, setIsJoinedCall] = useState<boolean>(false);
  const [activeCallDoctor, setActiveCallDoctor] = useState<Doctor | null>(null);
  const [isCameraActive, setIsCameraActive] = useState<boolean>(true);
  const [isMuteActive, setIsMuteActive] = useState<boolean>(false);
  const [callDuration, setCallDuration] = useState<number>(0);
  const [callIntervalId, setCallIntervalId] = useState<any | null>(null);
  const [consultLogs, setConsultLogs] = useState<string[]>([]);
  const [newConsultLogText, setNewConsultLogText] = useState<string>('');

  // Doctor booking appointment confirmation State
  const [bookedDoctorId, setBookedDoctorId] = useState<string | null>(null);
  const [bookingDate, setBookingDate] = useState<string>('Mon 9:00 AM');

  // Trigger simulated videocall
  const handleInitiateVideoCall = (doc: Doctor) => {
    setActiveCallDoctor(doc);
    setIsJoinedCall(true);
    setCallDuration(0);
    setConsultLogs([
      `[SYS] SECURE TELEHEALTH ROUTING LINK ENGAGED.`,
      `[CLINIC] LIVE SESSION WITH ${doc.name.toUpperCase()} (${doc.specialty.toUpperCase()}).`
    ]);

    // Timer start
    const intervalIdx = setInterval(() => {
      setCallDuration(prev => prev + 1);
    }, 1000);
    setCallIntervalId(intervalIdx);
  };

  const handleEndCell = () => {
    setIsJoinedCall(false);
    setActiveCallDoctor(null);
    if (callIntervalId) {
      clearInterval(callIntervalId);
      setCallIntervalId(null);
    }
  };

  const handleSendLogMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newConsultLogText.trim()) return;
    setConsultLogs([...consultLogs, `[PATIENT] ${newConsultLogText.trim().toUpperCase()}`]);
    setNewConsultLogText('');

    // Trigger simulated quick response
    setTimeout(() => {
      const answers = [
        "THAT IS DEEMED ACCEPTABLE. PLEASE BE ADVISED TO LIE ON YOUR LEFT FLANK IF NAUSEA LEVEL SPIKES.",
        "YOUR WEEKLY SYMPTOM SCORE SEEMS STABLE. ENSURE ENROLLMENT IN THE NEXT LOCAL AREA CLINICAL OUTREACH CLINIC.",
        "COORDINATING WITH COMMUNITY NURSING DIRECTORIES TO ARRANGE FIELD VERIFICATION VISIT.",
        "EXCELLENT DATA. BE SURE TO KEEP EXECUTING TIMELINE PREGNANCY LOGS THIS AFTERNOON."
      ];
      const randomAnswer = answers[Math.floor(Math.random() * answers.length)];
      setConsultLogs(prev => [...prev, `[STAFF] ${randomAnswer}`]);
    }, 1200);
  };

  const handleBookingTrigger = (docId: string, itemSlot: string) => {
    setBookingDate(itemSlot);
    setBookedDoctorId(docId);
    setTimeout(() => {
      setBookedDoctorId(null);
    }, 4000);
  };

  const formatDuration = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  // Specialties categories filter list
  const Specialties = ['All', 'Maternal Health', 'Pediatrics', 'Family Health', 'Community Health'];

  const filteredDoctors = MOCK_DOCTORS.filter(doc => {
    const matchesSearch = doc.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          doc.hospital.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSpecialty = selectedSpecialty === 'All' || 
                             doc.specialty.toLowerCase().includes(selectedSpecialty.toLowerCase().split(' ')[0]);
    const matchesDistance = doc.distanceKm <= maxDistance;
    return matchesSearch && matchesSpecialty && matchesDistance;
  });

  return (
    <div className="space-y-8 animate-fade-in text-black" id="telemedicine-hub-root">
      
      {/* Search Header banner */}
      <div className="space-y-2 border-b-4 border-black pb-5">
        <h1 className="text-3xl font-black text-black uppercase flex items-center gap-2">
          <Stethoscope className="w-8 h-8 text-[#0052FF]" />
          <span>Telehealth Outposts & Consultations</span>
        </h1>
        <p className="text-black font-semibold max-w-2xl text-sm leading-relaxed uppercase">
          Find Sub-County healthcare cabins, mobile clinics, and remote dispatch centers. Directly schedule antenatal care visits or access high-speed voice simulations with physicians.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Side: Filter and Outpost search lists */}
        <div className="lg:col-span-12 xl:col-span-7 space-y-6">
          
          {/* Controls widget */}
          <div className="bg-white border-4 border-black p-5 space-y-5 brutalist-shadow-sm">
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              {/* Search text */}
              <div className="relative">
                <Search className="w-4 h-4 text-black absolute left-3 top-3.5" />
                <input
                  type="text"
                  placeholder="SEARCH OUTPOSTS, NURSE STATIONS..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 border-2 border-black bg-white rounded-none text-xs font-black uppercase tracking-wider focus:outline-none focus:bg-[#F5F8FF]"
                />
              </div>

              {/* Distance Slider */}
              <div className="space-y-1 text-xs font-black uppercase">
                <div className="flex justify-between items-center text-black">
                  <span>Outpost Distance:</span>
                  <span className="text-[#0052FF] font-black">{maxDistance} KM Max</span>
                </div>
                <input
                  type="range"
                  min="2"
                  max="40"
                  step="2"
                  value={maxDistance}
                  onChange={(e) => setMaxDistance(Number(e.target.value))}
                  className="w-full accent-[#0052FF] h-2 bg-slate-100 border border-black cursor-pointer"
                />
              </div>

            </div>

            {/* Specialties Filter */}
            <div className="space-y-2">
              <span className="text-[10px] uppercase font-black tracking-widest text-[#0052FF] block">Filter Specialty:</span>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {Specialties.map((spec) => (
                  <button
                    key={spec}
                    onClick={() => setSelectedSpecialty(spec)}
                    className={`px-3 py-1.5 text-xs font-black border-2 border-black transition cursor-pointer uppercase tracking-wider ${
                      selectedSpecialty === spec
                        ? 'bg-black text-white'
                        : 'bg-white text-black hover:bg-slate-100'
                    }`}
                  >
                    {spec}
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* List of Clinics & Doctor Cards */}
          <div className="space-y-4">
            <span className="text-[10px] font-black text-black uppercase tracking-widest block border-b-2 border-black pb-1">
              Discovered Providers ({filteredDoctors.length})
            </span>

            {filteredDoctors.length === 0 ? (
              <div className="bg-white border-4 border-dashed border-black p-8 text-center text-black/60 font-black uppercase text-xs">
                No healthcare structures match current distance filters. Adjust parameters on the slider above.
              </div>
            ) : (
              filteredDoctors.map((doc) => (
                <div key={doc.id} className="bg-white border-4 border-black p-5 brutalist-shadow hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[3px_3px_0px_#000] transition-all grid grid-cols-1 md:grid-cols-12 gap-5">
                  
                  {/* Photo details mapping */}
                  <div className="md:col-span-3 flex flex-row md:flex-col items-center justify-center md:border-r-2 md:border-black pr-2 gap-3 text-center">
                    <div className="w-14 h-14 bg-[#F5F8FF] border-2 border-black flex items-center justify-center font-black text-black text-xl uppercase shrink-0">
                      {doc.avatarSeed.slice(0, 2)}
                    </div>
                    <div>
                      <div className="flex items-center justify-center gap-0.5 text-xs text-[#0052FF] font-black">
                        <Star className="w-4 h-4 fill-[#0052FF] text-[#0052FF]" />
                        <span>{doc.rating} RATING</span>
                      </div>
                      <span className="text-[9px] text-black/55 font-black uppercase tracking-wider block mt-0.5">
                        {doc.distanceKm} KM AWAY
                      </span>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="md:col-span-6 space-y-2.5 text-left">
                    <div className="space-y-0.5">
                      <span className="text-[9px] text-white bg-black px-2 py-0.5 font-black uppercase tracking-wider inline-block">
                        {doc.specialty}
                      </span>
                      <h3 className="font-black text-black text-base block uppercase tracking-tight">{doc.name}</h3>
                    </div>
                    
                    <div className="space-y-1 text-xs font-bold uppercase tracking-tight text-black/85 leading-relaxed font-sans">
                      <p className="flex items-center gap-1.5">
                        <MapPin className="w-4 h-4 text-[#0052FF] shrink-0" />
                        <span>{doc.hospital}</span>
                      </p>
                      <p className="flex items-center gap-1.5">
                        <Phone className="w-4 h-4 text-black shrink-0" />
                        <span>Outpost line: {doc.contact}</span>
                      </p>
                    </div>

                    {/* Show quick confirmation state for slot scheduler */}
                    {bookedDoctorId === doc.id ? (
                      <div className="bg-[#0052FF] text-white border-2 border-black p-2 text-xs font-black uppercase tracking-wide flex items-center gap-1.5 animate-pulse">
                        <Check className="w-4 h-4 text-white stroke-[4]" /> APPOINTMENT SECURED! CONFIRMATION SMS ROUTED.
                      </div>
                    ) : (
                      <div className="space-y-1.5 pt-1">
                        <span className="text-[9px] uppercase tracking-wider font-extrabold text-black/55 block">Available Field Access Hours:</span>
                        <div className="flex flex-wrap gap-1.5">
                          {doc.availability.map((slot) => (
                            <button
                              key={slot}
                              type="button"
                              onClick={() => handleBookingTrigger(doc.id, slot)}
                              className="px-2.5 py-1 bg-white hover:bg-black hover:text-white border-2 border-black text-[9px] font-black uppercase transition cursor-pointer"
                            >
                              {slot}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Right hand Action tools */}
                  <div className="md:col-span-3 flex md:flex-col justify-center items-stretch gap-2.5 pt-2 md:pt-0 border-t-2 md:border-t-0 md:border-l-2 md:border-black pl-2">
                    <button
                      type="button"
                      id={`btn-call-${doc.id}`}
                      onClick={() => handleInitiateVideoCall(doc)}
                      className="flex-1 py-3 px-3 bg-[#0052FF] text-white text-xs font-black uppercase tracking-widest border-2 border-black hover:bg-blue-700 transition flex items-center justify-center gap-1.5 cursor-pointer shadow-[2px_2px_0px_#000]"
                    >
                      <Video className="w-3.5 h-3.5" />
                      <span>Start Call</span>
                    </button>
                    
                    <a
                      href={`tel:${doc.contact}`}
                      className="flex-1 py-1.5 px-3 border-2 border-black bg-white hover:bg-slate-100 text-black text-xs font-black uppercase tracking-wider transition flex items-center justify-center gap-1.5"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      <span>Call GSM</span>
                    </a>
                  </div>

                </div>
              ))
            )}

          </div>

        </div>


        {/* Right Side: Virtual Consultations Live Video Simulator */}
        <div className="lg:col-span-12 xl:col-span-5">
          
          {isJoinedCall && activeCallDoctor ? (
            /* ACTIVE VIDEO CALL SCREEN WINDOW */
            <div className="bg-black border-4 border-black p-5 text-white space-y-5 brutalist-shadow-blue relative overflow-hidden animate-slide-up">
              
              {/* Floating Live Duration Indicator */}
              <div className="absolute top-4 left-4 bg-[#0052FF] text-[9px] font-black text-white rounded-none px-2.5 py-1 border border-black flex items-center gap-1.5 z-10">
                <span className="w-2 h-2 bg-white animate-ping rounded-full" />
                <span>LIVE FEED / {formatDuration(callDuration)}</span>
              </div>

              {/* simulated main telehealth video display */}
              <div className="bg-gray-955 h-56 relative flex flex-col items-center justify-center text-center overflow-hidden border-2 border-white">
                {isCameraActive ? (
                  /* Animated soundwaves & staff cartoon mock */
                  <div className="space-y-4 flex flex-col items-center justify-center">
                    <div className="w-16 h-16 bg-white/20 rounded-none flex items-center justify-center border-2 border-white">
                      <Stethoscope className="w-8 h-8 text-white" />
                    </div>
                    <div className="space-y-1">
                      <span className="text-sm font-black uppercase tracking-wide block">{activeCallDoctor.name}</span>
                      <span className="text-[10px] text-white/55 block tracking-wider uppercase font-bold">{activeCallDoctor.specialty}</span>
                    </div>

                    {/* Micro-Soundwave indicator */}
                    <div className="flex items-end justify-center gap-1 h-6">
                      <span className="w-1 bg-[#0052FF] animate-[bounce_0.8s_infinite] h-3" />
                      <span className="w-1 bg-white animate-[bounce_1.1s_infinite] h-5" />
                      <span className="w-1 bg-white/70 animate-[bounce_0.6s_infinite] h-2" />
                      <span className="w-1 bg-[#0052FF] animate-[bounce_0.9s_infinite] h-4" />
                      <span className="w-1 bg-white animate-[bounce_1.4s_infinite] h-1" />
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <VideoOff className="w-8 h-8 text-white/40 mx-auto" />
                    <span className="text-xs text-white/50 font-black uppercase">DOCTOR FEED MUTED</span>
                  </div>
                )}

                {/* Patient self-view nested miniature feed */}
                <div className="absolute bottom-3 right-3 w-16 h-20 bg-black rounded-none border border-white overflow-hidden flex flex-col items-center justify-center">
                  <UserRound className="w-5 h-5 text-white mt-1" />
                  <span className="text-[7px] text-white/70 font-mono mt-1 font-bold uppercase">PATIENT</span>
                </div>
              </div>

              {/* Live interactive call logs / chat bridge */}
              <div className="space-y-2">
                <span className="text-[9px] uppercase font-black tracking-widest text-white/60 block">Consultation Log Stream:</span>
                <div className="bg-gray-955 border border-white/20 rounded-none p-3 h-36 overflow-y-auto space-y-1.5 text-xs font-mono uppercase font-bold text-left">
                  {consultLogs.map((log, idx) => {
                    let col = 'text-white/60';
                    if (log.startsWith('[CLINIC]')) col = 'text-white font-extrabold';
                    if (log.startsWith('[PATIENT]')) col = 'text-[#0052FF]';
                    if (log.startsWith('[SYS]')) col = 'text-yellow-400';
                    return (
                      <p key={idx} className={`${col} leading-relaxed`}>
                        {log}
                      </p>
                    );
                  })}
                </div>
              </div>

              {/* Send messages in call format */}
              <form onSubmit={handleSendLogMessage} className="flex gap-2">
                <input
                  type="text"
                  placeholder="ASK AN EMERGENCY QUESTION..."
                  value={newConsultLogText}
                  onChange={(e) => setNewConsultLogText(e.target.value)}
                  className="flex-1 px-3 py-2 bg-gray-955 border border-white/30 text-xs text-white placeholder-white/40 uppercase font-bold font-mono focus:outline-none"
                />
                <button
                  type="submit"
                  className="bg-white text-black font-black uppercase px-4 text-xs hover:bg-slate-100 transition cursor-pointer"
                >
                  SEND
                </button>
              </form>

              {/* Call Controls dashboard layout */}
              <div className="flex items-center justify-center gap-4 bg-gray-955 p-3 border border-white/20">
                <button
                  type="button"
                  onClick={() => setIsMuteActive(!isMuteActive)}
                  className={`p-2 rounded-none border-2 border-white transition cursor-pointer ${isMuteActive ? 'bg-red-650 text-white' : 'bg-transparent text-white'}`}
                >
                  <MicOff className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => setIsCameraActive(!isCameraActive)}
                  className={`p-2 rounded-none border-2 border-white transition cursor-pointer ${!isCameraActive ? 'bg-red-650 text-white' : 'bg-transparent text-white'}`}
                >
                  <VideoOff className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={handleEndCell}
                  className="p-2 px-4 bg-red-600 text-white font-black uppercase text-xs border-2 border-white hover:bg-red-700 transition cursor-pointer"
                >
                  End Call
                </button>
              </div>

            </div>
          ) : (
            /* MOCK TELEHEALTH IDLE PREVIEW SCREEN */
            <div className="bg-white border-4 border-dashed border-black p-6 h-full flex flex-col items-center justify-center text-center space-y-4 py-20">
              <div className="w-14 h-14 bg-[#F5F8FF] border-2 border-black flex items-center justify-center">
                <Video className="w-7 h-7 text-black animate-pulse" />
              </div>
              <div className="space-y-2 max-w-[320px]">
                <h3 className="font-black text-black text-xs uppercase tracking-tight">No active outpatient visit</h3>
                <p className="text-xs text-black/70 font-bold leading-normal uppercase">
                  Select one of the validated clinic providers on the left and click <strong>"Start Call"</strong> to run high-speed voice simulations.
                </p>
              </div>
            </div>
          )}

        </div>

      </div>

    </div>
  );
}
