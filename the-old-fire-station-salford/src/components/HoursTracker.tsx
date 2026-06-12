/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Clock, Calendar, AlertCircle, Volume2, Beer, Coffee, ShieldAlert } from 'lucide-react';
import { DayOfWeek, TimeSimulationState } from '../types';
import { OPEN_HOURS } from '../data';

interface HoursTrackerProps {
  simulation: TimeSimulationState;
  setSimulation: React.Dispatch<React.SetStateAction<TimeSimulationState>>;
}

export default function HoursTracker({ simulation, setSimulation }: HoursTrackerProps) {
  const { day, hour } = simulation;

  // Calculate open status based on simulation
  const hoursToday = OPEN_HOURS[day];
  const isOpen = hoursToday !== null && hour >= hoursToday.open && hour < hoursToday.close;
  
  // Decide active mood and highlight based on simulation details
  let activeActivity = 'Closed';
  let activityDetail = "The fire station is currently resting. Our bakers are preparing sourdough starters and brewers are tracking our fermenters.";
  let badgeColor = 'bg-gray-800 text-gray-300 border-gray-700';
  let IconComponent = ShieldAlert;

  if (isOpen) {
    if (day === 'Thu' || day === 'Fri') {
      if (hour >= 16) {
        activeActivity = 'On-Site Brewery & Taproom 🍺';
        activityDetail = 'Lark Hill Brewery is officially open! Our taps are pouring fresh pints, the lights are dimmed, students and locals are unwinding.';
        badgeColor = 'bg-amber-950/40 text-amber-400 border-amber-800';
        IconComponent = Beer;
      } else if (hour >= 11) {
        activeActivity = 'Specialty Lunch & Craft Beer 🥪';
        activityDetail = 'Lunch plates are active! We are serving hot grilled cheese toasties and crisp, sustainable session pales.';
        badgeColor = 'bg-red-950/40 text-red-400 border-red-900';
        IconComponent = Beer;
      } else {
        activeActivity = 'Baker’s Morning & Coffee ☕';
        activityDetail = 'Sourdough loaves are crusty & warm out of the oven! Stop by for freshly rolled cardamom buns and hot local espresso.';
        badgeColor = 'bg-yellow-950/40 text-yellow-500 border-yellow-900';
        IconComponent = Coffee;
      }
    } else {
      // Tue, Wed, Sat
      if (hour >= 11) {
        activeActivity = 'Artisan Lunch & Pastry Lounge 🥐';
        activityDetail = 'Warm flatbreads, fresh salad plates, and fresh cakes are available. Grab a cozy desk and catch up on work.';
        badgeColor = 'bg-orange-950/40 text-orange-400 border-orange-900';
        IconComponent = Coffee;
      } else {
        activeActivity = 'Baker’s Morning & Coffee ☕';
        activityDetail = 'Ovens are active! Hot organic country loaves and flaky breakfast pastries are on the counter.';
        badgeColor = 'bg-yellow-950/40 text-yellow-500 border-yellow-900';
        IconComponent = Coffee;
      }
    }
  } else {
    // Closed scenarios
    if (day === 'Sun' || day === 'Mon') {
      activeActivity = 'Weekly Rest State 💫';
      activityDetail = "Closed Sunday & Monday. We are wild-fermenting our sourdough starters and carbon-brewing Lark Hill beers in prep for Tuesday morning.";
    } else if (hour < 8) {
      activeActivity = 'Bakery Ovens Preheating 🥖';
      activityDetail = `Pre-opening hour. Ovens are running at 250°C. Bakers are loading sourdough baskets into the hearth block. Join us at ${day === 'Sat' ? '9 AM' : '8 AM'}!`;
      badgeColor = 'bg-amber-950/20 text-amber-500 border-amber-900/50';
    } else {
      activeActivity = 'Evening Cool-Down 🌙';
      activityDetail = 'We are wrapped up for today! Bakers are cleaning down our solid beech flour tables. See you tomorrow morning.';
    }
  }

  const days: DayOfWeek[] = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  return (
    <div id="visit-simulator" className="bg-[#1A1A1A] text-white p-6 rounded-[1.75rem] border border-gray-850 shadow-xs">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-6">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <span className="p-1.5 bg-[#2D2926] rounded-lg text-[#8C7E6C]">
              <Clock className="w-5 h-5 animate-pulse" />
            </span>
            <h3 className="font-serif text-lg font-light tracking-tight text-white">
              Dynamic <span className="italic font-serif text-[#8C7E6C]">Experience Simulator</span>
            </h3>
          </div>
          <p className="text-gray-400 text-xs">
            Toggle the controls below to preview the menu items, brewery tap availability, and mood at different hours of the week!
          </p>
        </div>

        {/* Status indicator */}
        <div className="flex items-center gap-3">
          <div className="text-right">
            <span className="text-[10px] uppercase font-mono tracking-widest text-gray-500 block">
              Simulated Status
            </span>
            <span className="text-sm font-semibold text-gray-200 block">
              {day} at {hour.toString().padStart(2, '0')}:00
            </span>
          </div>

          <div className={`px-4 py-2 rounded-xl border flex items-center gap-2.5 transition-all duration-300 ${
            isOpen 
              ? 'bg-emerald-950/50 text-emerald-400 border-emerald-800' 
              : 'bg-red-950/40 text-red-500 border-red-900'
          }`}>
            <span className={`w-2.5 h-2.5 rounded-full ${isOpen ? 'bg-emerald-400 animate-ping' : 'bg-red-500'}`} />
            <span className="font-mono text-xs font-bold uppercase tracking-wider">
              {isOpen ? 'OPEN' : 'CLOSED'}
            </span>
          </div>
        </div>
      </div>

      {/* Interactive Controls Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-[#2D2926]/40 p-4 rounded-xl border border-gray-850">
        {/* Day Selector */}
        <div>
          <label className="text-xs font-mono font-medium tracking-wider text-gray-400 mb-2.5 block uppercase">
            Select Day of the Week
          </label>
          <div className="flex flex-wrap gap-1.5">
            {days.map((d) => (
              <button
                key={d}
                onClick={() => setSimulation((prev) => ({ ...prev, day: d }))}
                className={`flex-1 py-1.5 px-3 rounded-lg text-xs font-mono font-bold transition-all ${
                  day === d
                    ? 'bg-[#8C7E6C] text-[#FDFCFB] shadow-xs'
                    : 'bg-[#292931] text-gray-400 hover:text-white hover:bg-gray-800'
                }`}
              >
                {d}
              </button>
            ))}
          </div>
          <div className="mt-2 text-[10px] text-gray-500 flex items-center gap-1 font-mono">
            <span>Hours:</span>
            <span>Tue-Wed: 8-16 | Thu: 8-20 | Fri: 8-21 | Sat: 9-16 | Sun-Mon: Closed</span>
          </div>
        </div>

        {/* Time Slider */}
        <div>
          <div className="flex justify-between items-center mb-1.5">
            <label className="text-xs font-mono font-medium tracking-wider text-gray-400 uppercase">
              Hour of Day (24h)
            </label>
            <span className="font-mono text-sm text-[#8C7E6C] font-bold">
              {hour === 0 ? '12:00 AM' : hour === 12 ? '12:00 PM' : hour > 12 ? `${hour - 12}:00 PM` : `${hour}:00 AM`}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-[10px] font-mono text-gray-400 bg-gray-800 px-1.5 py-0.5 rounded">00:00</span>
            <input
              type="range"
              min="0"
              max="23"
              value={hour}
              onChange={(e) => setSimulation((prev) => ({ ...prev, hour: parseInt(e.target.value) }))}
              className="flex-1 accent-[#8C7E6C] h-1 bg-gray-700 rounded-lg appearance-none cursor-pointer"
            />
            <span className="text-[10px] font-mono text-gray-400 bg-gray-800 px-1.5 py-0.5 rounded">23:00</span>
          </div>
          <p className="text-[10px] text-gray-400 mt-2 font-mono text-right">
            Drag the slider to walk through the day.
          </p>
        </div>
      </div>

      {/* Live State Card */}
      <div className="mt-5 p-4 rounded-xl border border-gray-800 bg-[#16161b] flex gap-4 items-start">
        <div className={`p-2.5 rounded-lg border shrink-0 ${badgeColor}`}>
          <IconComponent className="w-5 h-5" />
        </div>
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <h4 className="font-display text-sm font-bold text-white tracking-tight">
              {activeActivity}
            </h4>
            {isOpen && (
              <span className="px-1.5 py-0.5 rounded text-[9px] font-mono font-medium tracking-wider uppercase bg-emerald-900/30 text-emerald-400 border border-emerald-800/30">
                ACTIVE
              </span>
            )}
          </div>
          <p className="text-gray-300 text-xs mt-1 leading-relaxed">
            {activityDetail}
          </p>
        </div>
      </div>
    </div>
  );
}
