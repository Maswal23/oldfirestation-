/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Beer, Sparkles, RefreshCw, Layers, ArrowRight, GlassWater, Eye, Award } from 'lucide-react';
import { BeerItem, TimeSimulationState } from '../types';
import { BEER_ITEMS } from '../data';

interface BrewerySectionProps {
  simulation: TimeSimulationState;
}

export default function BrewerySection({ simulation }: BrewerySectionProps) {
  const [servingSize, setServingSize] = useState<'pint' | 'half'>('pint');
  const [selectedBeer, setSelectedBeer] = useState<BeerItem>(BEER_ITEMS[3]); // Default to Rescued Crust Session Pale
  const [brewingStep, setBrewingStep] = useState(0);
  const [pourPercent, setPourPercent] = useState(0);
  const [pouring, setPouring] = useState(false);
  const [headHeight, setHeadHeight] = useState(0);

  const closedLoopSteps = [
    {
      title: 'Bread Collection',
      desc: 'At 4:00 PM closing time, any unsaved Sourdough Country loaves and grains are collected from the bakery shelves.',
      icon: '🥖',
    },
    {
      title: 'Hearth Toasting & Crushing',
      desc: 'Our bakers slice and double-toast the bread crusts in our stone hearth oven until caramelized, dry, and super fragrantly crunchy.',
      icon: '🔥',
    },
    {
      title: 'Mashing the Crusts',
      desc: 'Our brewers blend the toasted crumbs into the mashing kettle alongside organic malted barley, replacing 1/3 of typical grains.',
      icon: '🌾',
    },
    {
      title: 'Rescued Crust Session Pale!',
      desc: 'Fermented cleanly on-site with crisp Cascade and Amarillo hops, releasing a beautiful tropical pale ale with subtle toasty grain backing.',
      icon: '🍺',
    }
  ];

  const handlePourVirtualPint = () => {
    if (pouring) return;
    setPouring(true);
    setPourPercent(0);
    setHeadHeight(0);

    const duration = 2000; // 2 seconds
    const intervalTime = 50;
    const steps = duration / intervalTime;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      const progress = (currentStep / steps) * 100;
      setPourPercent(progress);

      if (progress > 80) {
        // foam head rises near the end
        setHeadHeight((progress - 80) * 0.6);
      }

      if (currentStep >= steps) {
        clearInterval(timer);
        setPouring(false);
      }
    }, intervalTime);
  };

  const isTaproomOpen = simulation.day !== 'Sun' && simulation.day !== 'Mon' && 
    ((simulation.day === 'Thu' && simulation.hour >= 16 && simulation.hour < 20) || 
     (simulation.day === 'Fri' && simulation.hour >= 16 && simulation.hour < 21));

  return (
    <div id="brewery-taps" className="w-full">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <span className="text-[#8C7E6C] text-xs font-mono font-bold tracking-widest uppercase block mb-1">
            Fermented in Salford
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-light tracking-tight text-[#1A1A1A]">
            Lark Hill <span className="italic font-serif text-[#8C7E6C]">Brewery</span>
          </h2>
          <p className="text-gray-500 text-sm mt-1 max-w-xl">
            We are one of the very few university-housed commercial microbreweries in the UK. Operating at the back of our historic brick engine, we craft extremely clean, sustainable beers.
          </p>
        </div>

        {/* Serving Size Selector */}
        <div className="flex bg-[#F5F2EE]/90 rounded-xl p-1 border border-gray-200/50 self-start md:self-end">
          <button
            onClick={() => setServingSize('pint')}
            className={`px-4 py-2 rounded-lg text-xs font-mono font-bold uppercase transition-all flex items-center gap-1.5 ${
              servingSize === 'pint' 
                ? 'bg-[#1A1A1A] text-white shadow-xs' 
                : 'text-gray-500 hover:text-coal-dark'
            }`}
          >
            <Beer className="w-3.5 h-3.5" /> Pint (568ml)
          </button>
          <button
            onClick={() => setServingSize('half')}
            className={`px-4 py-2 rounded-lg text-xs font-mono font-bold uppercase transition-all flex items-center gap-1.5 ${
              servingSize === 'half' 
                ? 'bg-[#1A1A1A] text-white shadow-xs' 
                : 'text-gray-500 hover:text-coal-dark'
            }`}
          >
            <Beer className="w-3 h-3" /> Half Pint (284ml)
          </button>
        </div>
      </div>

      {/* Main Grid: Tapboard Chalkboard & Beer Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-12">
        {/* Left Taps Board (7 cols) */}
        <div className="lg:col-span-7 bg-[#212126] text-gray-100 rounded-3xl p-6 shadow-2xl border-4 border-gray-800 relative flex flex-col justify-between overflow-hidden">
          {/* Top Wooden Frame look */}
          <div className="absolute top-0 inset-x-0 h-2.5 bg-[#4e342e]" />
          
          <div>
            <div className="flex justify-between items-center mb-6 pt-2 border-b border-gray-800 pb-3">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 bg-yellow-500 rounded-full animate-pulse" />
                <h3 className="font-display text-base font-extrabold tracking-tight text-white uppercase">
                  Lark Hill Board (TAP LIST)
                </h3>
              </div>
              <span className="font-mono text-xs text-yellow-500">
                {isTaproomOpen ? '● Taproom Active' : '● Off-license Cans & Bottles Only'}
              </span>
            </div>

            {/* Tap list board */}
            <div className="space-y-4">
              {BEER_ITEMS.map((beer) => {
                const isSelected = selectedBeer.id === beer.id;
                const price = servingSize === 'pint' ? beer.pricePint : beer.priceHalf;

                return (
                  <div
                    key={beer.id}
                    onClick={() => setSelectedBeer(beer)}
                    className={`p-4 rounded-xl cursor-pointer border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                      isSelected
                        ? 'bg-[#2d2d35] border-yellow-500 text-white shadow-lg shadow-yellow-500/5'
                        : 'bg-[#18181d] border-transparent hover:border-gray-800 text-gray-300'
                    }`}
                  >
                    <div className="flex gap-3 items-center min-w-0">
                      <span className="w-8 h-8 rounded-lg bg-gray-800 border border-gray-700 font-mono text-sm font-bold flex items-center justify-center text-yellow-500 shrink-0">
                        {beer.tapNum}
                      </span>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <h4 className="font-display text-sm font-bold text-white truncate">
                            {beer.name}
                          </h4>
                          {beer.organic && (
                            <span className="px-1.5 py-0.5 rounded text-[8px] font-mono tracking-wider font-semibold uppercase bg-emerald-900/40 text-emerald-400 border border-emerald-800/40 shrink-0">
                              ECO
                            </span>
                          )}
                        </div>
                        <p className="text-gray-500 text-[11px] font-mono truncate mt-0.5">
                          {beer.style} • {beer.abv.toFixed(1)}% ABV
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-4 border-t sm:border-t-0 border-gray-800 pt-2 sm:pt-0 shrink-0 font-mono">
                      {beer.status && (
                        <span className={`px-2 py-0.5 rounded text-[9px] uppercase tracking-wider font-bold ${
                          beer.status === 'Running Low' 
                            ? 'bg-red-950/40 text-red-400 border border-red-900/40' 
                            : beer.status === 'Freshly Tapped' 
                            ? 'bg-amber-950/40 text-amber-400 border border-amber-800/40'
                            : 'bg-gray-800 text-gray-400 border border-gray-700/50'
                        }`}>
                          {beer.status}
                        </span>
                      )}
                      <span className="text-sm font-extrabold text-white">
                        £{price.toFixed(2)}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-gray-800 text-center flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] text-gray-500 font-mono">
            <span>Specialty local ingredients sourced from Greater Manchester.</span>
            <span>All beers available in growlers and sustainably canned!</span>
          </div>
        </div>

        {/* Right Beer Inspector (5 cols) */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-6">
          {/* Inspected Beer Card */}
          <div className="bg-white rounded-3xl border border-gray-200/80 p-6 shadow-sm flex-1 flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-start gap-3 mb-2">
                <span className="px-2.5 py-1 rounded-xl bg-amber-50 text-amber-700 font-mono text-xs font-bold uppercase tracking-wider flex items-center gap-1.5">
                  <Beer className="w-3.5 h-3.5" /> Tap {selectedBeer.tapNum}
                </span>
                
                <div className="text-right font-mono text-sm font-bold text-gray-900">
                  £{(servingSize === 'pint' ? selectedBeer.pricePint : selectedBeer.priceHalf).toFixed(2)}
                </div>
              </div>

              <h3 className="font-display text-xl font-extrabold text-coal-dark tracking-tight mt-3">
                {selectedBeer.name}
              </h3>
              <p className="text-gray-500 font-mono text-xs mt-0.5">
                {selectedBeer.style}
              </p>

              <div className="grid grid-cols-2 gap-3 my-4 bg-gray-50 p-3 rounded-xl border border-gray-100">
                <div className="text-center py-1">
                  <span className="text-[10px] text-gray-400 font-mono uppercase block">Alcohol By Vol</span>
                  <span className="font-display text-sm font-extrabold text-gray-900 font-mono">{selectedBeer.abv.toFixed(1)}%</span>
                </div>
                <div className="text-center py-1 border-l border-gray-200">
                  <span className="text-[10px] text-gray-400 font-mono uppercase block">Bitterness (IBU)</span>
                  <span className="font-display text-sm font-extrabold text-gray-900 font-mono">{selectedBeer.ibu || 'N/A'}</span>
                </div>
              </div>

              <p className="text-gray-600 text-xs leading-relaxed mt-2 italic">
                "{selectedBeer.description}"
              </p>

              {/* Bitterness visual bar */}
              {selectedBeer.ibu && (
                <div className="mt-4">
                  <div className="flex justify-between text-[10px] text-gray-400 font-mono mb-1">
                    <span>Smooth & Mellow</span>
                    <span>Hoopy Bitter</span>
                  </div>
                  <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div 
                      className="bg-amber-500 h-full rounded-full transition-all duration-500"
                      style={{ width: `${(selectedBeer.ibu / 50) * 100}%` }}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Food Pairing Tag */}
            <div className="mt-6 pt-4 border-t border-gray-100">
              <span className="text-[10px] font-mono uppercase tracking-wider font-semibold text-gray-400 block mb-1">
                Perfect Bakery Companion:
              </span>
              <p className="text-xs font-bold text-gray-800 flex items-center gap-1.5 bg-[#fbf9f4] border border-[#f5efe3] p-2.5 rounded-lg text-emerald-800">
                🥪 {selectedBeer.tapNum === 4 ? "Lancashire Bomb Grilled Cheese!" : selectedBeer.tapNum === 1 ? "Warm sourdough & Eggs" : "Cinnamon Cardamom Swirl"}
              </p>
            </div>
          </div>

          {/* Pour Interactive Glass Card */}
          <div className="bg-[#1e1e24] text-white rounded-3xl p-5 border border-amber-900/30 flex items-center gap-4 shadow-lg min-h-[140px]">
            {/* Visual Glass */}
            <div className="w-16 h-28 bg-gray-800/40 border-l border-r border-b border-gray-600 rounded-b-xl relative overflow-hidden shrink-0 flex items-end">
              {/* Tap line injection */}
              {pouring && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1.5 h-full bg-amber-400/95 animate-pulse" />
              )}
              
              {/* Foam top */}
              {pourPercent > 0 && (
                <div 
                  className="bg-white w-full transition-all rounded-t-sm"
                  style={{ 
                    height: `${headHeight + 8}px`,
                    position: 'absolute',
                    bottom: `${pourPercent * 0.8}%`,
                    left: 0,
                    right: 0
                  }}
                />
              )}

              {/* Poured liquid */}
              <div 
                className="bg-amber-500/90 w-full transition-all duration-100"
                style={{ height: `${pourPercent * 0.8}%` }}
              />

              {/* Bubbles particle layers */}
              {pouring && (
                <div className="absolute inset-0 bg-transparent flex flex-col justify-around items-center">
                  <span className="w-1 h-1 rounded-full bg-white/60 animate-bounce" />
                  <span className="w-1.5 h-1.5 rounded-full bg-white/45 animate-ping" />
                  <span className="w-0.5 h-0.5 rounded-full bg-white/70 animate-bounce delay-100" />
                </div>
              )}
            </div>

            <div className="min-w-0 flex-1">
              <h4 className="font-display text-sm font-bold text-white tracking-tight leading-tight">
                Pour a Simulated Pint!
              </h4>
              <p className="text-gray-400 text-xs mt-1 leading-snug">
                Experience the carbonation of the <strong>{selectedBeer.name}</strong> fresh from tap nozzle.
              </p>

              <button
                onClick={handlePourVirtualPint}
                disabled={pouring}
                className="mt-3 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 disabled:bg-gray-700 text-gray-900 font-mono text-xs font-bold transition-all shadow-sm flex items-center gap-1.5"
              >
                <GlassWater className="w-3.5 h-3.5" /> {pouring ? 'Pouring...' : 'Pour Beer Tap'}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Sustainable Bottom Panel: Closed Loop visualizer */}
      <div className="bg-gradient-to-br from-white to-[#FAF8F5] p-6 rounded-3xl border border-gray-200">
        <div className="flex items-center gap-2 mb-4">
          <span className="p-1.5 bg-emerald-50 text-emerald-700 rounded-lg">
            <RefreshCw className="w-4 h-4 text-emerald-600 animate-spin" style={{ animationDuration: '6s' }} />
          </span>
          <h3 className="font-display text-lg font-bold text-gray-900 tracking-tight">
            Our Closed-Loop Sourdough Brewery Story 🔄
          </h3>
        </div>

        <p className="text-gray-600 text-xs mb-6 max-w-2xl leading-relaxed">
          Breads are packed with high quality barley starches. When our country sourdough doesn't sell out, we don't throw it away. We upcycle it directly into fermentation kettles for our **Sourdough Session Pale Ale (Tap 4)**! Click the stages to see how it works:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {closedLoopSteps.map((step, idx) => (
            <div
              key={step.title}
              onClick={() => setBrewingStep(idx)}
              className={`p-4 rounded-2xl cursor-pointer border transition-all text-left flex flex-col justify-between ${
                brewingStep === idx
                  ? 'bg-[#1b4332] text-white border-emerald-800 shadow-md shadow-emerald-950/20'
                  : 'bg-white hover:bg-gray-55 text-gray-700 border-gray-200'
              }`}
            >
              <div>
                <span className="text-2xl mb-2 block">{step.icon}</span>
                <span className="font-mono text-[9px] font-bold tracking-widest uppercase block mb-1 opacity-60">
                  Step 0{idx + 1}
                </span>
                <h4 className={`font-display text-sm font-bold tracking-tight ${
                  brewingStep === idx ? 'text-white' : 'text-gray-900'
                }`}>
                  {step.title}
                </h4>
                <p className={`text-[11px] mt-1.5 leading-relaxed ${
                  brewingStep === idx ? 'text-gray-200' : 'text-gray-500'
                }`}>
                  {step.desc}
                </p>
              </div>

              {idx < 3 && (
                <div className="hidden md:flex justify-end mt-4">
                  <ArrowRight className={`w-4 h-4 ${
                    brewingStep === idx ? 'text-emerald-400 animate-pulse' : 'text-gray-300'
                  }`} />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
