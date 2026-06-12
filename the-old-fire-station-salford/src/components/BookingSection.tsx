/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, UserCheck, Heart, MapPin, Award, ShieldAlert, Sparkles, CheckCircle2 } from 'lucide-react';
import { BookingRequest, DayOfWeek } from '../types';
import { OPEN_HOURS } from '../data';

export default function BookingSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [dateStr, setDateStr] = useState('');
  const [timeStr, setTimeStr] = useState('12:00');
  const [guests, setGuests] = useState(2);
  const [isStudent, setIsStudent] = useState(false);
  const [dogFriendly, setDogFriendly] = useState(false);
  const [dogName, setDogName] = useState('');
  const [notes, setNotes] = useState('');
  const [selectedZone, setSelectedZone] = useState<'arches' | 'engine' | 'yard'>('arches');
  const [bookingPlaced, setBookingPlaced] = useState(false);

  // Validate the dates selected by the user
  const validation = useMemo(() => {
    if (!dateStr) return { isValid: true, message: '' };
    
    const dateObj = new Date(dateStr);
    const dayIndex = dateObj.getDay(); // 0 is Sunday, 1 is Monday ... 6 is Saturday
    const daysMap: DayOfWeek[] = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const selectedDayOfWeek = daysMap[dayIndex];
    
    const hours = OPEN_HOURS[selectedDayOfWeek];
    
    if (!hours) {
      return { 
        isValid: false, 
        message: `The Fire Station is closed on ${selectedDayOfWeek}s. Please select a Tuesday through Saturday.` 
      };
    }

    // Validate if the chosen time falls within open hours
    const hourVal = parseInt(timeStr.split(':')[0]);
    if (hourVal < hours.open || hourVal >= hours.close) {
      return { 
        isValid: false, 
        message: `Operating hours on ${selectedDayOfWeek}s are ${hours.open}:00 to ${hours.close}:00. Please adjust your time.` 
      };
    }

    return { isValid: true, message: `Perfect! We are open and serving on this day. (Operating Hours: ${hours.open}am - ${hours.close}pm)` };
  }, [dateStr, timeStr]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validation.isValid) return;

    setBookingPlaced(true);
    setTimeout(() => {
      // clear fields
      setName('');
      setEmail('');
      setPhone('');
      setDateStr('');
      setNotes('');
      setDogName('');
      setDogFriendly(false);
      setIsStudent(false);
      setBookingPlaced(false);
    }, 3500);
  };

  const seatingZones = [
    {
      id: 'arches',
      name: 'The Fire Carriage Arches',
      desc: 'Basking under the huge double-height brick archways, look directly at our active coffee bar. Perfect for studying or light lunches.',
      cap: 'Best for 1-4 people',
      vibe: 'Sunny & Lively',
    },
    {
      id: 'engine',
      name: 'The Engine Room Taps',
      desc: 'Sits adjacent to our stainless steel Lark Hill fermentation tanks. Under warm industrial Edison lighting, with cozy wood bars.',
      cap: 'Best for 2-8 people',
      vibe: 'Cozy & Atmospheric',
    },
    {
      id: 'yard',
      name: 'The Cobbled Patio (Outdoor)',
      desc: 'Housed on the direct fire engine launch yard. Great for summer beers, dog-friendly lunches, and taking in the Salford breeze.',
      cap: 'Open Air',
      vibe: 'Chilled Social',
    }
  ];

  return (
    <div id="booking-table" className="w-full">
      <div className="flex flex-col lg:flex-row gap-12 items-stretch">
        
        {/* Reservation Form column */}
        <div className="flex-1 bg-white rounded-3xl border border-gray-200/50 p-6 md:p-8 shadow-xs">
          <div className="flex items-center gap-3 mb-4">
            <span className="p-1.5 bg-[#F5F2EE] text-[#8C7E6C] rounded-lg">
              <Calendar className="w-5 h-5" />
            </span>
            <h3 className="font-serif text-2xl lg:text-3xl font-light text-gray-900 tracking-tight">
              Table & <span className="italic font-serif text-[#8C7E6C]">Workshop Space</span> Reservation
            </h3>
          </div>

          <p className="text-gray-500 text-xs mb-6 leading-relaxed">
            Planning a study assembly, catchup with a peer, or simply looking to unwind with fresh craft beer on a Friday evening? Reserve your fire station table list. Booking is completely free.
          </p>

          <AnimatePresence mode="wait">
            {bookingPlaced ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="text-center py-16 px-4 space-y-4"
              >
                <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4 border border-emerald-200 shadow-sm shadow-emerald-100">
                  <CheckCircle2 className="w-10 h-10 animate-bounce" />
                </div>
                <h4 className="font-display text-xl font-extrabold text-coal-dark tracking-tight">
                  Reservation Ticket Registered!
                </h4>
                <p className="text-gray-500 text-xs max-w-sm mx-auto leading-relaxed">
                  We have locked in your spot under <strong>{name || 'your details'}</strong> table in <strong>The {selectedZone === 'arches' ? 'Carriage Arches' : selectedZone === 'engine' ? 'Engine Room' : 'Patio Yard'}</strong>. Check your digital wallet for your verified ticket!
                </p>
                {dogFriendly && (
                  <p className="text-[11px] text-coral-600 bg-amber-50 rounded-xl px-4 py-3 border border-amber-200 max-w-xs mx-auto text-amber-900 leading-normal">
                    🐾 Treat preparation initiated! Healthy dog biscuits and fresh chilled oat-broth scheduled for <strong>{dogName || 'your pup'}</strong>.
                  </p>
                )}
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                
                {/* Zone selector */}
                <div>
                  <label className="text-[10px] font-mono font-bold tracking-wider uppercase text-gray-400 block mb-2">
                    Select Your Firehouse Zone:
                  </label>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {seatingZones.map((zone) => (
                      <div
                        key={zone.id}
                        onClick={() => setSelectedZone(zone.id as any)}
                        className={`p-3.5 rounded-xl border cursor-pointer transition-all text-left flex flex-col justify-between ${
                          selectedZone === zone.id
                            ? 'bg-[#1e1e24] border-gray-900 text-white'
                            : 'bg-white hover:bg-gray-50 text-gray-800 border-gray-200'
                        }`}
                      >
                        <div>
                          <div className="flex justify-between items-start">
                            <h4 className="font-display text-xs font-bold leading-tight">{zone.name}</h4>
                          </div>
                          <span className="text-[9px] font-mono uppercase mt-1 tracking-wider text-gray-400 block">
                            {zone.vibe}
                          </span>
                        </div>
                        <span className="text-[10px] text-gray-500 mt-2 block font-mono">
                          {zone.cap}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Name */}
                  <div>
                    <label className="text-[10px] font-mono font-bold tracking-wider uppercase text-gray-400 block mb-1">
                      Full Name
                    </label>
                    <input
                      required
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Liam Gallagher"
                      className="w-full text-xs p-3 rounded-xl border border-gray-200 focus:outline-none focus:border-fire-red focus:ring-1 focus:ring-fire-red focus:bg-white bg-gray-50/50"
                    />
                  </div>
                  {/* Email */}
                  <div>
                    <label className="text-[10px] font-mono font-bold tracking-wider uppercase text-gray-400 block mb-1">
                      Email Address
                    </label>
                    <input
                      required
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. liam@salford.ac.uk"
                      className="w-full text-xs p-3 rounded-xl border border-gray-200 focus:outline-none focus:border-fire-red focus:ring-1 focus:ring-fire-red focus:bg-white bg-gray-50/50"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {/* Date */}
                  <div>
                    <label className="text-[10px] font-mono font-bold tracking-wider uppercase text-gray-400 block mb-1">
                      Date
                    </label>
                    <input
                      required
                      type="date"
                      value={dateStr}
                      onChange={(e) => setDateStr(e.target.value)}
                      min={new Date().toISOString().split('T')[0]}
                      className="w-full text-xs p-3 rounded-xl border border-gray-200 focus:outline-none focus:border-fire-red focus:bg-white bg-gray-50/50"
                    />
                  </div>
                  {/* Time */}
                  <div>
                    <label className="text-[10px] font-mono font-bold tracking-wider uppercase text-gray-400 block mb-1">
                      Time Slot
                    </label>
                    <input
                      required
                      type="time"
                      value={timeStr}
                      onChange={(e) => setTimeStr(e.target.value)}
                      className="w-full text-xs p-3 rounded-xl border border-gray-200 focus:outline-none focus:border-fire-red focus:bg-white bg-gray-50/50 text-center font-mono"
                    />
                  </div>
                  {/* Guests */}
                  <div>
                    <label className="text-[10px] font-mono font-bold tracking-wider uppercase text-gray-400 block mb-1">
                      Guests Count
                    </label>
                    <select
                      value={guests}
                      onChange={(e) => setGuests(parseInt(e.target.value))}
                      className="w-full text-xs p-3 rounded-xl border border-gray-250 focus:outline-none focus:border-fire-red focus:bg-white bg-gray-50/50"
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8].map(n => (
                        <option key={n} value={n}>{n} People</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Date & Time validation notice */}
                {dateStr && (
                  <div className={`p-3.5 rounded-xl border flex gap-3 text-xs items-start ${
                    validation.isValid 
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-800' 
                      : 'bg-red-50 border-red-200 text-red-800'
                  }`}>
                    {validation.isValid ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    ) : (
                      <ShieldAlert className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                    )}
                    <span className="leading-relaxed font-medium text-[11.5px]">{validation.message}</span>
                  </div>
                )}

                {/* Special Toggles list */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border-t border-b border-gray-100 py-4">
                  
                  {/* Dog Friend toggle */}
                  <div className="flex gap-3 items-start select-none">
                    <input
                      type="checkbox"
                      id="dog-friendly-box"
                      checked={dogFriendly}
                      onChange={(e) => setDogFriendly(e.target.checked)}
                      className="relative top-0.5 w-4.5 h-4.5 accent-fire-red rounded cursor-pointer border-gray-300"
                    />
                    <label htmlFor="dog-friendly-box" className="cursor-pointer">
                      <span className="text-xs font-bold text-gray-800 block leading-tight">Dog Friendly Seating</span>
                      <span className="text-[10px] text-gray-500 block leading-tight mt-0.5">We are proud dog hosts. Complimentary spent-grain biscuits prepared!</span>
                    </label>
                  </div>

                  {/* Student verification */}
                  <div className="flex gap-3 items-start select-none">
                    <input
                      type="checkbox"
                      id="student-verify-box"
                      checked={isStudent}
                      onChange={(e) => setIsStudent(e.target.checked)}
                      className="relative top-0.5 w-4.5 h-4.5 accent-fire-red rounded cursor-pointer border-gray-300"
                    />
                    <label htmlFor="student-verify-box" className="cursor-pointer">
                      <span className="text-xs font-bold text-gray-800 block leading-tight flex items-center gap-1.5">
                        Salford Uni affiliate? <Award className="w-3.5 h-3.5 text-fire-red" />
                      </span>
                      <span className="text-[10px] text-gray-500 block leading-tight mt-0.5">Verify student / staff ID card at counter for hot drink & sandwich discounts.</span>
                    </label>
                  </div>
                </div>

                {/* Sub dialog for dog name */}
                <AnimatePresence>
                  {dogFriendly && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden bg-[#faf8f5] border border-[#f4eedd] rounded-xl p-3.5"
                    >
                      <label className="text-[10px] font-mono font-bold tracking-wider uppercase text-yellow-800 block mb-1">
                        Puppy's Name (Optional)
                      </label>
                      <input
                        type="text"
                        value={dogName}
                        onChange={(e) => setDogName(e.target.value)}
                        placeholder="e.g. Winston"
                        className="w-full text-xs p-2.5 rounded-lg border border-gray-250 focus:outline-none focus:border-fire-red bg-white"
                      />
                      <p className="text-[10px] text-yellow-750 font-medium leading-relaxed mt-1.5 flex items-center gap-1">
                        <Heart className="w-3 h-3 text-red-500 fill-red-500" /> Complimentary oat brew and spent grain baking biscuits will be placed on your table!
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Notes query */}
                <div>
                  <label className="text-[10px] font-mono font-bold tracking-wider uppercase text-gray-400 block mb-1">
                    Special notes or group needs
                  </label>
                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="e.g. Need highchair, stroller space, or quiet alcove for study assembly..."
                    rows={2}
                    className="w-full text-xs p-3 rounded-xl border border-gray-200 focus:outline-none focus:border-fire-red focus:bg-white bg-gray-50/50"
                  />
                </div>

                <button
                  type="submit"
                  disabled={!validation.isValid}
                  className="w-full py-3.5 rounded-xl bg-fire-red hover:bg-[#811e1e] disabled:bg-gray-200 disabled:text-gray-400 disabled:hover:bg-gray-200 text-white font-mono text-xs font-bold uppercase tracking-wider transition-all shadow-md shadow-fire-red/10 cursor-pointer disabled:cursor-not-allowed"
                >
                  Verify Seating & Confirm Reserve
                </button>
              </form>
            )}
          </AnimatePresence>
        </div>

        {/* Info Column (Dog Friendly / Local community highlight) */}
        <div className="lg:col-span-1 lg:max-w-sm flex flex-col justify-between gap-6 shrink-0">
          
          {/* Quick specs card */}
          <div className="bg-[#1e1e24] text-[#ecebea] rounded-3xl p-6 border border-gray-800 flex flex-col justify-between h-1/2">
            <div>
              <span className="text-yellow-500 text-[9px] font-mono font-extrabold tracking-widest uppercase block mb-1">
                Historical Heritage
              </span>
              <h4 className="font-display text-lg font-bold text-white tracking-tight">
                Salford Engine House No. 1
              </h4>
              <p className="text-gray-400 text-xs mt-2 leading-relaxed">
                Our building dates back to the late Edwardian era. Beautifully converted, it honors its historical fire brigade structure with raw exposed brick walls, timber wood trusses, and high industrial ceilings. 
              </p>
            </div>

            <div className="mt-6 border-t border-gray-850 pt-4 space-y-3">
              <div className="flex gap-2.5 text-xs text-gray-300">
                <MapPin className="w-4 h-4 text-fire-red shrink-0" />
                <span className="font-medium">The Old Fire Station, Crescent, Salford M5 4NL</span>
              </div>
              <div className="flex gap-2.5 text-xs text-gray-300">
                <UserCheck className="w-4 h-4 text-fire-red shrink-0" />
                <span className="font-medium">Faculty, Local Salford neighbors & Dogs Welcome!</span>
              </div>
            </div>
          </div>

          {/* Environmental Sourcing Map highlight */}
          <div className="bg-white rounded-3xl border border-gray-200 p-6 flex-1 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-1.5 mb-2.5">
                <Sparkles className="w-4 h-4 text-fire-red" />
                <h4 className="font-display text-sm font-bold text-gray-900 tracking-tight">
                  University Ecosystem 🏛️
                </h4>
              </div>
              <p className="text-gray-600 text-[11.5px] leading-relaxed">
                As part of the University of Salford network, we are integrated with student initiatives. Our bakery and brewery hire and train apprentices directly from hospitality student bodies, providing them real-world artisan skills and reducing youth unemployment across Great Manchester.
              </p>
            </div>

            <div className="mt-4 pt-4 border-t border-gray-100 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-red-100 text-fire-red font-mono text-center flex items-center justify-center font-bold text-xs">
                US
              </div>
              <div>
                <span className="text-[11px] font-bold text-gray-800 block">University of Salford Partner</span>
                <span className="text-[10px] text-gray-400 block">Sourcing ethically & investing back locally</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
