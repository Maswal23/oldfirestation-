/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Flame, 
  MapPin, 
  Leaf, 
  Clock, 
  Info, 
  Heart, 
  ArrowRight, 
  Sparkles, 
  ShoppingBag,
  Award,
  ChevronRight,
  ShieldCheck,
  Instagram,
  Facebook,
  Mail,
  Phone,
  BookmarkCheck,
  CheckCircle,
  Coffee,
  Calendar
} from 'lucide-react';

import { MenuItem, PreorderItem, TimeSimulationState } from './types';
import { 
  OPEN_HOURS,
  HERO_BARISTA,
  ESPRESSO_MASTERPIECE,
  ICED_FAVOURITES,
  ORGANIC_BEANS,
  PROMO_DOUBLE_ICED,
  PROMO_WHIPPED_COCOA,
  CROISSANT_COFFEE,
  COFFEE_BEANS_BG
} from './data';
import HoursTracker from './components/HoursTracker';
import BakerySection from './components/BakerySection';
import BrewerySection from './components/BrewerySection';
import BookingSection from './components/BookingSection';

export default function App() {
  // Set default simulation hour & day to Friday 5 PM (17:00) to showcase taproom vibe
  const [simulation, setSimulation] = useState<TimeSimulationState>(() => {
    return { day: 'Fri', hour: 17 };
  });

  const [cart, setCart] = useState<PreorderItem[]>([]);
  const [activeTab, setActiveTab] = useState<'all' | 'menu' | 'brewery' | 'about' | 'booking'>('all');

  // Interactive Newsletter subscription state
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false);

  // Claim Deal banner feedback state
  const [claimDealState, setClaimDealState] = useState<'idle' | 'claiming' | 'claimed'>('idle');
  const [claimedCode, setClaimedCode] = useState('');

  // Sourdough dynamic deal feedback state
  const [morningDealClaimed, setMorningDealClaimed] = useState(false);

  // Active detail modal for Espresso/Brewery showcase
  const [promoMessage, setPromoMessage] = useState<string | null>(null);

  // Handle addition to checkout cart
  const addToCart = (item: MenuItem, quantity: number, date: string) => {
    setCart((prevCart) => {
      const existing = prevCart.find((c) => c.menuItem.id === item.id);
      if (existing) {
        return prevCart.map((c) =>
          c.menuItem.id === item.id
            ? { ...c, quantity: Math.min(item.maxStock, c.quantity + quantity) }
            : c
        );
      }
      return [...prevCart, { id: `cart-${Date.now()}-${item.id}`, menuItem: item, quantity, collectionDate: date }];
    });
    setPromoMessage(`Added ${item.name} to pre-orders. Scroll to the Menu cart to finalize.`);
    setTimeout(() => setPromoMessage(null), 4000);
  };

  const removeFromCart = (id: string) => {
    setCart((prev) => prev.filter((c) => c.id !== id));
  };

  const updateCartQuantity = (id: string, qty: number) => {
    if (qty <= 0) {
      removeFromCart(id);
      return;
    }
    setCart((prev) => prev.map((c) => (c.id === id ? { ...c, quantity: qty } : c)));
  };

  const clearCart = () => {
    setCart([]);
  };

  // Smooth scroll handler to local anchor IDs with filter presets
  const scrollToAnchorIdx = (id: string, filterCategory?: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    
    // If we want to change active tabs or filter categories dynamically, we can scroll and let the sub-section know
    if (filterCategory) {
      const button = document.querySelector(`button[data-category="${filterCategory}"]`) as HTMLButtonElement;
      if (button) {
        button.click();
      }
    }
  };

  // Dynamic state: find current operating session info based on active simulated hour
  const openDetails = OPEN_HOURS[simulation.day];
  const isCurrentlyOpen = openDetails !== null && simulation.hour >= openDetails.open && simulation.hour < openDetails.close;

  // Handles claiming the special offer codes in real time
  const handleClaimPromoCode = (discountType: string, code: string) => {
    setClaimDealState('claiming');
    setTimeout(() => {
      setClaimDealState('claimed');
      setClaimedCode(code);
      setPromoMessage(`Code "${code}" verified! Show this code at the counter for your discount!`);
      setTimeout(() => setPromoMessage(null), 5000);
    }, 700);
  };

  // Handles newsletter signups
  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail || !newsletterEmail.includes('@')) {
      alert("Please enter a valid email address.");
      return;
    }
    setNewsletterSubmitted(true);
    setNewsletterEmail('');
    setPromoMessage("Sign up complete! 15% discount voucher code emailed to you.");
    setTimeout(() => setPromoMessage(null), 5000);
  };

  return (
    <div className="min-h-screen bg-coffee-tan font-sans antialiased text-coffee-deep flex flex-col justify-between selection:bg-coffee-caramel/20 selection:text-coffee-deep relative">
      
      {/* Toast popup notifications */}
      <AnimatePresence>
        {promoMessage && (
          <motion.div 
            initial={{ opacity: 0, y: -50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="fixed top-24 left-1/2 -translate-x-1/2 bg-[#2A170F] text-[#FAF6F0] px-6 py-4 rounded-xl shadow-2xl z-[100] border border-coffee-highlight/30 flex items-center gap-3 max-w-md text-sm font-medium"
          >
            <Sparkles className="w-5 h-5 text-coffee-highlight shrink-0 animate-pulse" />
            <p>{promoMessage}</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Dynamic Top Announcement Ribbon */}
      <div className="bg-[#1E100A] text-[#FAF6F0] py-2 px-4 text-center text-[11px] font-mono tracking-wider flex items-center justify-center gap-2 relative z-50 border-b border-[#2A170F]/30 shadow-xs">
        <Sparkles className="w-3.5 h-3.5 text-coffee-highlight animate-pulse" />
        <span className="text-white/95">University of Salford Campus Hub • Show Student ID for <span className="text-coffee-highlight font-semibold italic">15% Off Hand-Bakes & Hot Coffee Grills</span></span>
        <span className="hidden md:inline-block px-2 py-0.5 rounded text-[8px] bg-coffee-caramel/90 text-white uppercase ml-2 select-none tracking-widest font-bold">
          Apprentice Lounge
        </span>
      </div>

      {/* Main Corporate Header & Navbar - RENDERED EXACTLY AS SCREENSHOT */}
      <header className="sticky top-0 bg-[#1E100A] text-[#FAF6F0] z-40 border-b border-[#2A170F]/45 shadow-sm py-4">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
          
          {/* Left Navigation Links */}
          <div className="flex items-center gap-5 text-xs font-semibold tracking-wider uppercase text-[#FAF6F0]/80">
            <button 
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} 
              className="hover:text-white transition-colors cursor-pointer"
            >
              Home
            </button>
            <button 
              onClick={() => scrollToAnchorIdx('featured-drinks')} 
              className="hover:text-white transition-colors cursor-pointer"
            >
              Featured
            </button>
            <button 
              onClick={() => scrollToAnchorIdx('menu-anchor')} 
              className="hover:text-white transition-colors cursor-pointer"
            >
              Preorder Cafe
            </button>
            <button 
              onClick={() => scrollToAnchorIdx('visit-simulator')} 
              className="hover:text-white transition-colors cursor-pointer"
            >
              Simulator
            </button>
          </div>

          {/* Central Elegant Script Logo Header */}
          <div 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} 
            className="flex flex-col items-center cursor-pointer select-none shrink-0 group py-1"
          >
            <h1 className="font-script text-3xl md:text-4xl text-white group-hover:text-coffee-highlight transition-colors duration-300 drop-shadow-xs">
              Coffee Eco
            </h1>
            <span className="text-[8px] font-mono font-medium tracking-widest text-coffee-highlight/80 uppercase block mt-0.5 leading-none">
              BY SALFORD HUB
            </span>
          </div>

          {/* Right Navigation Links & Button */}
          <div className="flex items-center gap-6">
            <div className="hidden lg:flex items-center gap-5 text-xs font-semibold tracking-wider uppercase text-[#FAF6F0]/80">
              <button 
                onClick={() => scrollToAnchorIdx('brewery-anchor')} 
                className="hover:text-white transition-colors cursor-pointer"
              >
                Lark Hill Brewery
              </button>
              <button 
                onClick={() => scrollToAnchorIdx('booking-anchor')} 
                className="hover:text-white transition-colors cursor-pointer"
              >
                Space Reservations
              </button>
            </div>

            <button
              onClick={() => scrollToAnchorIdx('menu-anchor')}
              className="px-5 py-2 rounded-full border border-coffee-caramel text-coffee-caramel hover:bg-coffee-caramel hover:text-white font-mono text-xxs font-bold uppercase tracking-widest transition-all duration-300 shadow-xs active:scale-95"
            >
              Order Online {cart.length > 0 && `(${cart.reduce((s, i) => s + i.quantity, 0)})`}
            </button>
          </div>

        </div>
      </header>

      {/* Hero Section Banner - PERFECT MATCH WITH SCREENSHOT */}
      <section className="relative overflow-hidden w-full h-[400px] md:h-[550px] shadow-lg flex flex-col justify-center text-left bg-[#1E100A]">
        {/* Dark image overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src={HERO_BARISTA}
            alt="Barista pouring steamed milk to make specialty latte art"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-60 object-center scale-[1.01] transition-transform duration-1000"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#170C08]/85 via-[#170C08]/40 to-transparent" />
        </div>

        {/* Content Container */}
        <div className="max-w-7xl mx-auto w-full px-4 md:px-8 relative z-10 flex flex-col gap-4 text-white">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[9px] font-mono uppercase tracking-widest font-bold bg-coffee-caramel/45 border border-coffee-highlight/35 text-[#FAF6F0] mb-3 max-w-max backdrop-blur-xs">
            <Coffee className="w-3.5 h-3.5 text-coffee-highlight" /> Direct Trade micro-roasting
          </span>
          
          <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.05] tracking-tight max-w-3xl drop-shadow-md">
            Brewed to <br />
            Perfection,
          </h2>
          
          <p className="text-[#FAF6F0]/85 text-xs md:text-sm mt-2 max-w-xl leading-relaxed">
            Housed in the beautifully transformed 1903 Salford Fire Station, we mill local heirloom wheat on stones, roast ethical shade-grown organic coffee under 2 miles, and brew craft beers.
          </p>

          <div className="mt-4 flex flex-wrap gap-4 items-center">
            <button
              onClick={() => scrollToAnchorIdx('menu-anchor', 'coffee')}
              className="px-6 py-3 rounded-full bg-coffee-caramel hover:bg-coffee-highlight text-white hover:text-coffee-deep font-mono text-xs font-bold uppercase tracking-wider transition-all shadow-md"
            >
              Order Fresh Craft Draft
            </button>

            {/* Simulated Operating Badge */}
            <div className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-black/40 border border-white/10 backdrop-blur-xs">
              <span className={`w-2.5 h-2.5 rounded-full ${isCurrentlyOpen ? 'bg-emerald-500 animate-ping' : 'bg-[#A37854]'}`} />
              <span className="text-xs font-mono font-bold tracking-wide text-white">
                {isCurrentlyOpen ? 'WE ARE OPEN NOW' : 'CLOSED IN SIMULATED HOUR'} • {simulation.day} {simulation.hour === 0 ? '12am' : simulation.hour === 12 ? '12pm' : simulation.hour > 12 ? `${simulation.hour - 12}pm` : `${simulation.hour}am`}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED DRINKS SECTION - 3 COLUMNS REDESIGN AS SCREENSHOT */}
      <section id="featured-drinks" className="py-16 bg-coffee-beige/25 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          
          {/* Header Title Accent */}
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-coffee-caramel text-xs font-mono font-bold tracking-widest uppercase block mb-1">
              Selections of Excellence
            </span>
            <h2 className="font-display font-black text-3xl md:text-4xl text-coffee-deep tracking-widest uppercase">
              FEATURED DRINKS
            </h2>
            <div className="flex items-center justify-center gap-3 my-4">
              <div className="h-[1px] w-12 bg-coffee-deep/20"></div>
              <span className="text-[10px] uppercase tracking-widest font-mono text-coffee-caramel font-bold">Premium Blend Co</span>
              <div className="h-[1px] w-12 bg-coffee-deep/20"></div>
            </div>
            <p className="text-gray-600 text-xs md:text-sm mt-2 font-sans max-w-lg mx-auto">
              Every draft recipe is micro-roasted, slowly filtered, and poured through sustainable closed-loop processing.
            </p>
          </div>

          {/* Core 3-Column Product Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch max-w-6xl mx-auto font-sans">
            
            {/* Card 1: Espresso Masterpieces */}
            <div className="bg-coffee-cream rounded-[1.5rem] border border-coffee-beige shadow-xs hover:shadow-md hover:-translate-y-1 transition-all duration-300 p-5 flex flex-col justify-between group">
              <div>
                <div className="overflow-hidden rounded-xl h-56 xl:h-64 bg-[#EBE3D5] relative shadow-xs">
                  <img 
                    src={ESPRESSO_MASTERPIECE} 
                    alt="Espresso caramel layered masterpiece" 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 px-2 py-1 rounded bg-[#1E100A]/80 text-coffee-highlight text-[9px] font-mono tracking-wider font-bold uppercase">
                    Signature Sweets
                  </div>
                </div>
                <h3 className="font-serif font-bold text-xl text-coffee-deep mt-5 group-hover:text-coffee-caramel transition-colors text-center">
                  Espresso Masterpieces
                </h3>
                <p className="text-gray-500 text-xs md:text-sm mt-3 leading-relaxed text-center">
                  Rich aromatic layers of double espresso brewed in micro-batches, organic oat milk, and thick buttery caramel gold creams.
                </p>
              </div>
              <div className="mt-6 text-center">
                <button
                  onClick={() => scrollToAnchorIdx('menu-anchor', 'coffee')}
                  className="w-full max-w-[200px] py-2.5 px-6 rounded-full bg-[#1E100A] hover:bg-coffee-caramel text-white font-mono text-[10px] font-bold uppercase tracking-widest transition-colors duration-300 shadow-sm"
                >
                  Order Espresso
                </button>
              </div>
            </div>

            {/* Card 2: Iced Favorites */}
            <div className="bg-coffee-cream rounded-[1.5rem] border border-coffee-beige shadow-xs hover:shadow-md hover:-translate-y-1 transition-all duration-300 p-5 flex flex-col justify-between group">
              <div>
                <div className="overflow-hidden rounded-xl h-56 xl:h-64 bg-[#EBE3D5] relative shadow-xs">
                  <img 
                    src={ICED_FAVOURITES} 
                    alt="Brewed hot cappuccino with leaf foam art" 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 px-2 py-1 rounded bg-coffee-caramel/95 text-white text-[9px] font-mono tracking-wider font-bold uppercase">
                    Micro Foam Art
                  </div>
                </div>
                <h3 className="font-serif font-bold text-xl text-coffee-deep mt-5 group-hover:text-coffee-caramel transition-colors text-center">
                  Iced Favorites
                </h3>
                <p className="text-gray-500 text-xs md:text-sm mt-3 leading-relaxed text-center">
                  Classically simple double espresso pulled over cold-sphere cubes, finished with cold-pressed organic jersey milk top layers.
                </p>
              </div>
              <div className="mt-6 text-center">
                <button
                  onClick={() => scrollToAnchorIdx('menu-anchor', 'coffee')}
                  className="w-full max-w-[200px] py-2.5 px-6 rounded-full bg-[#1E100A] hover:bg-coffee-caramel text-white font-mono text-[10px] font-bold uppercase tracking-widest transition-colors duration-300 shadow-sm"
                >
                  Explore Drinks
                </button>
              </div>
            </div>

            {/* Card 3: Organic Beans */}
            <div className="bg-coffee-cream rounded-[1.5rem] border border-coffee-beige shadow-xs hover:shadow-md hover:-translate-y-1 transition-all duration-300 p-5 flex flex-col justify-between group">
              <div>
                <div className="overflow-hidden rounded-xl h-56 xl:h-64 bg-[#EBE3D5] relative shadow-xs">
                  <img 
                    src={ORGANIC_BEANS} 
                    alt="Teal coffee cup with fresh beans backdrop" 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 px-2 py-1 rounded bg-[#3E2413]/80 text-[#FAF6F0] text-[9px] font-mono tracking-wider font-bold uppercase">
                    Regenerative Organic
                  </div>
                </div>
                <h3 className="font-serif font-bold text-xl text-coffee-deep mt-5 group-hover:text-coffee-caramel transition-colors text-center">
                  Organic Beans
                </h3>
                <p className="text-gray-500 text-xs md:text-sm mt-3 leading-relaxed text-center">
                  Hand-picked specialty beans directly sourced from women-led cooperatives in Colombia and roasted by bicycle courier fuel under 2 miles.
                </p>
              </div>
              <div className="mt-6 text-center">
                <button
                  onClick={() => scrollToAnchorIdx('menu-anchor', 'coffee')}
                  className="w-full max-w-[200px] py-2.5 px-6 rounded-full bg-[#1E100A] hover:bg-coffee-caramel text-white font-mono text-[10px] font-bold uppercase tracking-widest transition-colors duration-300 shadow-sm"
                >
                  Buy Retail Pack
                </button>
              </div>
            </div>

          </div>

          {/* DUAL PROMO BANNER CARDS - BOTTOM MIDDLE PORTION OF MOCKUP */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto mt-16 scroll-mt-20">
            
            {/* Promo 1 Card (Double Iced) */}
            <div className="relative rounded-[2rem] overflow-hidden bg-[#2A170F] h-[340px] flex flex-col justify-end p-8 group border border-[#1E100A] shadow-md">
              <div className="absolute inset-0 z-0">
                <img 
                  src={PROMO_DOUBLE_ICED} 
                  alt="Double Iced Craft Latte" 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover opacity-50 group-hover:scale-[1.03] transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A0F0A]/95 via-[#1A0F0A]/50 to-transparent" />
              </div>
              
              <div className="relative z-10 text-white font-sans text-left">
                <span className="text-[10px] font-mono tracking-widest uppercase text-coffee-highlight font-bold block mb-1">
                  Apprentice Program Benefit
                </span>
                <h4 className="font-serif font-bold text-2xl mb-2 text-white">
                  Get 1 Free Coffee Today
                </h4>
                <p className="text-white/80 text-xs leading-relaxed max-w-md mb-6">
                  Check-in using our local Campus Hub app during active hours, or display your student ID card to active apprentices to claim dynamic free espresso refills.
                </p>
                <button
                  onClick={() => handleClaimPromoCode('FREE_COFFEE', 'ECO_STUDENT_FREE')}
                  className="px-5 py-2 rounded-full bg-[#FAF6F0] hover:bg-coffee-caramel text-[#1E100A] hover:text-white font-mono text-[10px] font-bold uppercase tracking-widest transition-colors shadow-xs"
                >
                  {claimedCode === 'ECO_STUDENT_FREE' ? 'Claimed Verified ✔' : 'Claim Voucher Code'}
                </button>
              </div>
            </div>

            {/* Promo 2 Card (Whipped Cocoa) */}
            <div className="relative rounded-[2rem] overflow-hidden bg-[#2D2926] h-[340px] flex flex-col justify-end p-8 group border border-[#1E100A] shadow-md">
              <div className="absolute inset-0 z-0">
                <img 
                  src={PROMO_WHIPPED_COCOA} 
                  alt="Decadent whipped chocolate sprinkles cup" 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover opacity-50 group-hover:scale-[1.03] transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D0B09]/95 via-[#0D0B09]/50 to-transparent" />
              </div>
              
              <div className="relative z-10 text-white font-sans text-left">
                <span className="text-[10px] font-mono tracking-widest uppercase text-coffee-highlight font-bold block mb-1">
                  Handcrafted Specials
                </span>
                <h4 className="font-serif font-bold text-2xl mb-2 text-white">
                  Indulgent Whipped Cocoas
                </h4>
                <p className="text-white/80 text-xs leading-relaxed max-w-md mb-6">
                  Finely ground Belgian chocolate shavings, organic raw sweetener paste, hand-beaten double creams, and a splash of craft cardamom espresso swirl.
                </p>
                <button
                  onClick={() => handleClaimPromoCode('COCOA_SPECIAL', 'CAMPUS_COCOA_SWEET')}
                  className="px-5 py-2 rounded-full bg-[#FAF6F0] hover:bg-coffee-caramel text-[#1E100A] hover:text-white font-mono text-[10px] font-bold uppercase tracking-widest transition-colors shadow-xs"
                >
                  {claimedCode === 'CAMPUS_COCOA_SWEET' ? 'Claimed Verified ✔' : 'More Details'}
                </button>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* DAILY DEAL / COFFEE BEANS CONTAINER - EXTREMELY IMMERSIVE SCREENSHOT ACCORDING */}
      <section className="relative overflow-hidden w-full py-20 px-4 md:px-8 border-t border-b border-[#2A170F]/50 scroll-mt-20">
        
        {/* Solid repeating roasted coffee bean overlay texture background */}
        <div className="absolute inset-0 z-0 bg-[#1E100A]">
          <img 
            src={COFFEE_BEANS_BG} 
            alt="Roasted coffee beans textures" 
            className="w-full h-full object-cover opacity-60 scale-[1.02]"
          />
          <div className="absolute inset-0 bg-[#1A0F0A]/85 backdrop-blur-xxs" />
        </div>

        {/* Content Centered Overlay Grid */}
        <div className="relative z-10 max-w-6xl mx-auto flex flex-col items-center">
          
          <div className="text-center text-white mb-12">
            <h3 className="font-display font-black text-2xl tracking-widest text-[#FAF6F0] uppercase">
              Daily Deal
            </h3>
            <div className="h-[2px] w-12 bg-coffee-caramel mx-auto mt-2"></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch w-full max-w-5xl">
            
            {/* Box 1: Left Daily Deal detail ticket card */}
            <div className="bg-coffee-cream/95 backdrop-blur-xs rounded-[2rem] p-6 flex flex-col justify-between border border-white/10 text-coffee-deep shadow-md transform hover:scale-[1.01] transition-transform">
              <div className="text-center font-sans">
                <div className="w-12 h-12 bg-coffee-caramel/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Coffee className="w-6 h-6 text-coffee-caramel" />
                </div>
                <h4 className="font-display font-bold text-lg uppercase tracking-wider mb-2">
                  Daily Deal
                </h4>
                <p className="text-gray-500 text-xs leading-relaxed mt-2">
                  Claim a free, freshly baked stone-hearth butter croissant or cardamom bun with any large specialty espresso beverage order! Valid for all students and work-hub members until 11:30 AM daily.
                </p>
              </div>
              
              <div className="mt-6 text-center">
                <button
                  onClick={() => {
                    setMorningDealClaimed(true);
                    setPromoMessage("Deal Activated! Please let the server know when verifying your student credentials.");
                    setTimeout(() => setPromoMessage(null), 4000);
                  }}
                  className="w-full py-2.5 rounded-full bg-coffee-deep hover:bg-coffee-caramel text-white font-mono text-[10px] font-bold uppercase tracking-widest transition-all"
                >
                  {morningDealClaimed ? '✓ Coupon Active' : 'Claim Daily Deal'}
                </button>
              </div>
            </div>

            {/* Box 2: Center Floating Circular croissant mockup representing screenshot perfectly */}
            <div className="flex items-center justify-center p-4 self-center">
              <div className="relative w-60 h-60 md:w-64 md:h-64 rounded-full border-4 border-coffee-cream overflow-hidden shadow-2xl bg-[#EBE3D5] group cursor-pointer">
                <img 
                  src={CROISSANT_COFFEE} 
                  alt="Top view croissant and espresso cup combo" 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:rotate-[15deg] transition-transform duration-1000"
                />
                
                {/* Micro branding overlay in centered circle */}
                <div className="absolute inset-0 bg-black/10 hover:bg-black/0 transition-colors" />
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-coffee-deep px-3 py-1 rounded bg-[#1C0D08]/90 border border-coffee-highlight/50 text-[8px] font-mono tracking-widest text-[#FAF6F0] whitespace-nowrap uppercase">
                  Salford Hearth Combo
                </div>
              </div>
            </div>

            {/* Box 3: Newsletter Sign actual form with complete validation */}
            <div className="bg-coffee-cream/95 backdrop-blur-xs rounded-[2rem] p-6 flex flex-col justify-between border border-white/10 text-coffee-deep shadow-md transform hover:scale-[1.01] transition-transform">
              <div>
                <div className="w-12 h-12 bg-coffee-caramel/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Mail className="w-6 h-6 text-coffee-caramel" />
                </div>
                <h4 className="font-display font-semibold text-lg uppercase tracking-wider text-center">
                  Newsletter Sign
                </h4>
                <p className="text-gray-500 text-xs leading-relaxed mt-2 text-center">
                  Join the Salford Cafe Club. Subscribe your email below to receive secret discount codes, recipe tutorials, and early ticket access.
                </p>

                {newsletterSubmitted ? (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="mt-6 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-800 text-xs text-center font-medium flex flex-col items-center gap-1.5"
                  >
                    <CheckCircle className="w-5 h-5 text-emerald-600 animate-bounce" />
                    <span>Coupon V15_SALFORD mailed successfully!</span>
                  </motion.div>
                ) : (
                  <form onSubmit={handleNewsletterSubmit} className="mt-5 space-y-2.5 font-sans">
                    <input 
                      type="email"
                      value={newsletterEmail}
                      onChange={(e) => setNewsletterEmail(e.target.value)}
                      placeholder="Enter email address"
                      className="w-full px-4 py-2.5 rounded-full border border-gray-300 text-xs bg-white text-coffee-deep focus:outline-none focus:border-coffee-caramel"
                      required
                    />
                    <button
                      type="submit"
                      className="w-full py-2.5 rounded-full bg-coffee-caramel hover:bg-coffee-deep text-white font-mono text-[10px] font-bold uppercase tracking-widest transition-all"
                    >
                      Subscribe & Save 15%
                    </button>
                  </form>
                )}
              </div>

              <div className="mt-4 text-center">
                <span className="text-[10px] font-mono tracking-widest text-coffee-caramel/80 uppercase font-semibold">
                  *Unsubscribe at any click
                </span>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* DYNAMIC BACKEND SIMULATORS & INTERACTIVE SECTIONS */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 md:px-8 py-8 space-y-16">
        
        {/* TIME SIMULATOR WIDGET SECTION */}
        <section id="visit-simulator" className="scroll-mt-24">
          <HoursTracker simulation={simulation} setSimulation={setSimulation} />
        </section>

        {/* INTERACTIVE PREORDER SOURDOUGH & BAKERY MENU SECTION */}
        <section id="menu-anchor" className="scroll-mt-24">
          <BakerySection
            simulation={simulation}
            cart={cart}
            addToCart={addToCart}
            removeFromCart={removeFromCart}
            updateCartQuantity={updateCartQuantity}
            clearCart={clearCart}
          />
        </section>

        {/* COMMERCIAL BEER BREWERY SECTION */}
        <section id="brewery-anchor" className="scroll-mt-24 pt-8">
          <BrewerySection simulation={simulation} />
        </section>

        {/* WORKSPACE & SEATING BOOKING RESERVATION SECTION */}
        <section id="booking-anchor" className="scroll-mt-24 pt-8">
          <BookingSection />
        </section>

        {/* ECOLOGICAL SUSTAINABILITY MANIFESTO */}
        <section className="bg-gradient-to-tr from-[#2A170F] to-[#3E2413] text-[#FAF6F0] rounded-3xl p-8 shadow-xl border border-[#1E100A] relative overflow-hidden">
          {/* Decorative blur rings */}
          <div className="absolute -bottom-24 -right-24 w-60 h-60 bg-coffee-caramel/10 rounded-full blur-2xl pointer-events-none" />
          <div className="absolute top-12 left-12 w-32 h-32 bg-coffee-highlight/5 rounded-full blur-xl pointer-events-none" />

          <div className="max-w-3xl relative z-10 text-left">
            <span className="px-2.5 py-1 rounded-full text-[9px] font-mono font-bold tracking-widest uppercase bg-[#1C0D08]/80 border border-coffee-highlight/30 text-coffee-highlight block max-w-max mb-3">
              Eco Manifesto & Waste Resilience
            </span>
            <h3 className="font-serif text-2xl md:text-3xl font-light text-white tracking-tight leading-tight">
              Honest Flour, Closed Loops, <span className="italic font-serif text-coffee-highlight">Strong Local Roots</span> 🌱
            </h3>
            <p className="text-white/80 text-xs md:text-sm leading-relaxed mt-4">
              We operate under a strict, hyper-local ecological mandate. Direct-trade shade coffee beans support biodiversity directly in origin, while kitchen sourdough discards are utilized on-site in collaborative brewing, fully recycling surplus hand-bakes into progressive Lark Hill craft beer.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-8 pt-8 border-t border-white/10 text-left">
              <div className="flex gap-2.5 items-start">
                <span className="text-2xl mt-0.5">🌾</span>
                <div>
                  <h4 className="font-display text-sm font-bold text-[#FAF6F0] leading-tight">100% British Grains</h4>
                  <p className="text-white/70 text-[10.5px] mt-1 leading-normal">Stoneground wheat and rye from ethical, regenerative organic UK farms.</p>
                </div>
              </div>

              <div className="flex gap-2.5 items-start">
                <span className="text-2xl mt-0.5">🥪</span>
                <div>
                  <h4 className="font-display text-sm font-bold text-[#FAF6F0] leading-tight">Zero Bread Landfill</h4>
                  <p className="text-white/70 text-[10.5px] mt-1 leading-normal">Day-old bread is sliced into croutons, turned to feed, or fermented into Lark Hill beer.</p>
                </div>
              </div>

              <div className="flex gap-2.5 items-start">
                <span className="text-2xl mt-0.5">🚴</span>
                <div>
                  <h4 className="font-display text-sm font-bold text-[#FAF6F0] leading-tight">Local Salford Loop</h4>
                  <p className="text-white/70 text-[10.5px] mt-1 leading-normal">Specialty coffee roasted under 2 miles away, delivered purely via zero-emission bicycle freight.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

      </main>

      {/* Structured Footer - REDESIGN WITH DEEP BROWN BACKGROUND */}
      <footer className="bg-[#1E100A] text-[#FAF6F0]/80 py-12 px-4 border-t border-[#2A170F]/50 mt-16 text-left">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Col 1: Identity */}
          <div className="space-y-4">
            <div className="flex flex-col select-none">
              <h3 className="font-script text-3xl text-white tracking-wide">
                Coffee Eco
              </h3>
              <span className="text-[8px] font-mono tracking-widest text-coffee-highlight uppercase leading-none mt-1">
                Edwardian Fire Station converted
              </span>
            </div>
            <p className="text-xs text-gray-400 leading-relaxed font-sans">
              A breathtakingly transformed 1903 Edwardian Fire Station catering specialty direct-trade coffee, organic stoneground sourdough pastries, and sustainable microbrewery taps. Under University of Salford hospitality.
            </p>
            <div className="flex gap-3 pt-2">
              <a href="#instagram" className="p-1.5 rounded-lg bg-[#2A170F] border border-white/5 text-gray-400 hover:text-white transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#facebook" className="p-1.5 rounded-lg bg-[#2A170F] border border-white/5 text-gray-400 hover:text-white transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Opening Hours */}
          <div>
            <h4 className="font-display text-xs font-semibold text-white uppercase tracking-widest mb-4">
              Opening Hours
            </h4>
            <ul className="space-y-2 font-mono text-xs">
              <li className="flex justify-between border-b border-[#2A170F] pb-1.5">
                <span className="text-gray-400">Tue - Wed:</span>
                <span className="text-gray-200">8:00 AM - 4:00 PM</span>
              </li>
              <li className="flex justify-between border-b border-[#2A170F] pb-1.5">
                <span className="text-gray-400">Thursday:</span>
                <span className="text-gray-200">8:00 AM - 8:00 PM</span>
              </li>
              <li className="flex justify-between border-b border-[#2A170F] pb-1.5">
                <span className="text-gray-400">Friday:</span>
                <span className="text-gray-200">8:00 AM - 9:00 PM</span>
              </li>
              <li className="flex justify-between border-b border-[#2A170F] pb-1.5">
                <span className="text-gray-400">Saturday:</span>
                <span className="text-gray-200">9:00 AM - 4:00 PM</span>
              </li>
              <li className="flex justify-between text-coffee-highlight font-semibold">
                <span>Sun - Mon:</span>
                <span className="text-xxs tracking-wider uppercase bg-coffee-caramel/15 px-2 py-0.5 rounded">CLOSED</span>
              </li>
            </ul>
          </div>

          {/* Col 3: Quick Navigation */}
          <div>
            <h4 className="font-display text-xs font-semibold text-white uppercase tracking-widest mb-4">
              Explore Our Hub
            </h4>
            <ul className="space-y-2.5 text-xs font-sans">
              <li>
                <button onClick={() => scrollToAnchorIdx('featured-drinks')} className="hover:text-white text-gray-400 transition-colors cursor-pointer block text-left">
                  Featured Recommendations
                </button>
              </li>
              <li>
                <button onClick={() => scrollToAnchorIdx('menu-anchor')} className="hover:text-white text-gray-400 transition-colors cursor-pointer block text-left">
                  Sourdough Pre-orders list
                </button>
              </li>
              <li>
                <button onClick={() => scrollToAnchorIdx('brewery-anchor')} className="hover:text-white text-gray-400 transition-colors cursor-pointer block text-left">
                  Lark Hill Craft Brew board
                </button>
              </li>
              <li>
                <button onClick={() => scrollToAnchorIdx('booking-anchor')} className="hover:text-white text-gray-400 transition-colors cursor-pointer block text-left">
                  Co-working space reservation
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Location & Contact */}
          <div>
            <h4 className="font-display text-xs font-semibold text-white uppercase tracking-widest mb-4">
              Headquarters
            </h4>
            <p className="text-xs text-gray-400 leading-relaxed mb-4">
              <strong>The Old Fire Station • Campus Hub</strong> <br />
              Crescent, Salford, Greater Manchester <br />
              M5 4NL, United Kingdom
            </p>
            <div className="pt-2 border-t border-[#2A170F]">
              <span className="text-[9px] text-gray-500 font-mono uppercase block">Hospitality Email</span>
              <span className="text-xs text-coffee-highlight font-bold font-mono">firestation@salford.ac.uk</span>
            </div>
          </div>

        </div>

        {/* Bottom copyright ribbon */}
        <div className="max-w-7xl mx-auto px-4 md:px-8 border-t border-[#2A170F]/60 mt-12 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-gray-400">
          <span>&copy; {new Date().getFullYear()} The Old Fire Station. Supported under University of Salford Hospitality.</span>
          <span className="flex items-center gap-1.5">
            Made with <Heart className="w-3.5 h-3.5 text-coffee-caramel fill-coffee-caramel" /> in Greater Manchester
          </span>
        </div>
      </footer>

    </div>
  );
}
