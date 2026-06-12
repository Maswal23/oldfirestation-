/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, Flame, Coffee, Check, AlertTriangle, Plus, Minus, Trash2, Calendar, Leaf } from 'lucide-react';
import { MenuItem, PreorderItem, TimeSimulationState } from '../types';
import { MENU_ITEMS, OPEN_HOURS } from '../data';

interface BakerySectionProps {
  simulation: TimeSimulationState;
  cart: PreorderItem[];
  addToCart: (item: MenuItem, quantity: number, date: string) => void;
  removeFromCart: (id: string) => void;
  updateCartQuantity: (id: string, qty: number) => void;
  clearCart: () => void;
}

export default function BakerySection({
  simulation,
  cart,
  addToCart,
  removeFromCart,
  updateCartQuantity,
  clearCart
}: BakerySectionProps) {
  const [activeCategory, setActiveCategory] = useState<'all' | 'bakery' | 'breakfast' | 'lunch' | 'coffee'>('all');
  const [selectedDiet, setSelectedDiet] = useState<'all' | 'vegan' | 'vegetarian'>('all');
  const [collectionDate, setCollectionDate] = useState<string>(() => {
    // Default collection date: next opening day
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  });
  const [orderSubmitted, setOrderSubmitted] = useState(false);
  const [preorderModalOpen, setPreorderModalOpen] = useState(false);

  // Calculate current simulated stock of bakery items based on simulation hour
  // Sourdough and buns bake at 6am. They sell out progressively.
  // Past 11am, bakery stock is very low. Past 1pm, bakery stock is usually 0 unless simulated.
  const getSimulatedStock = (item: MenuItem) => {
    if (item.category !== 'bakery') return item.stock; // breakfast & lunch made to order

    const h = simulation.hour;
    // Closed on Sun/Mon: sourdough stock is 0
    if (simulation.day === 'Sun' || simulation.day === 'Mon') return 0;

    // Before opening
    if (h < 8) return item.maxStock;

    // Progressive sell-out calculation
    let ratio = 1;
    if (h >= 8 && h < 10) ratio = 0.8;
    else if (h >= 10 && h < 11) ratio = 0.45;
    else if (h >= 11 && h < 12) ratio = 0.2;
    else if (h >= 12 && h < 14) ratio = 0.05;
    else ratio = 0; // Sold out for the day!

    // Calculate baseline stock based on time
    let baselineStock = Math.ceil(item.maxStock * ratio);

    // Deduct quantity already in the user's preorder cart for the simulated session
    const cartMatches = cart.filter(c => c.menuItem.id === item.id);
    const cartQuantity = cartMatches.reduce((acc, curr) => acc + curr.quantity, 0);
    
    return Math.max(0, baselineStock - cartQuantity);
  };

  // Filter menu items
  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      const matchCat = activeCategory === 'all' || item.category === activeCategory;
      const matchDiet =
        selectedDiet === 'all' ||
        (selectedDiet === 'vegan' && item.isVegan) ||
        (selectedDiet === 'vegetarian' && item.isVegetarian);
      return matchCat && matchDiet;
    });
  }, [activeCategory, selectedDiet]);

  const cartTotal = useMemo(() => {
    return cart.reduce((acc, curr) => acc + curr.menuItem.price * curr.quantity, 0);
  }, [cart]);

  const handlePreorderCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    setOrderSubmitted(true);
    setTimeout(() => {
      setOrderSubmitted(false);
      setPreorderModalOpen(false);
      clearCart();
    }, 2500);
  };

  return (
    <div id="bakery-menu" className="w-full">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <span className="text-[#8C7E6C] text-xs font-mono font-bold tracking-widest uppercase block mb-1">
            Taste Salford Heritage
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-light tracking-tight text-[#1A1A1A]">
            Our Bread & <span className="italic font-serif text-[#8C7E6C]">Food Menu</span>
          </h2>
          <p className="text-gray-500 text-sm mt-1 max-w-xl">
            Sourdough naturally leavened over 30 hours, baked on site dynamically. Pair with freshly roasted organic coffees from our local roasting partner.
          </p>
        </div>

        {/* Dietary Filters */}
        <div className="flex gap-2 p-1.5 bg-[#F5F2EE]/90 rounded-xl border border-gray-200/50 inline-flex max-w-max self-start md:self-end">
          <button
            onClick={() => setSelectedDiet('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              selectedDiet === 'all'
                ? 'bg-[#1A1A1A] text-white shadow-xs'
                : 'text-gray-650 hover:text-coal-dark'
            }`}
          >
            All Diets
          </button>
          <button
            onClick={() => setSelectedDiet('vegetarian')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 transition-all ${
              selectedDiet === 'vegetarian'
                ? 'bg-[#1b4332] text-white'
                : 'text-gray-600 hover:text-green-800'
            }`}
          >
            <Leaf className="w-3 h-3" /> Veggie
          </button>
          <button
            onClick={() => setSelectedDiet('vegan')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 transition-all ${
              selectedDiet === 'vegan'
                ? 'bg-[#2d6a4f] text-white'
                : 'text-gray-650 hover:text-green-800'
            }`}
          >
            <Leaf className="w-3 h-3" /> Vegan
          </button>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="flex flex-wrap gap-2 pb-6 border-b border-gray-205 mb-8">
        {(['all', 'bakery', 'breakfast', 'lunch', 'coffee'] as const).map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold font-mono uppercase tracking-wider transition-all border ${
              activeCategory === cat
                ? 'bg-[#1A1A1A] text-[#FDFCFB] border-transparent shadow-xs'
                : 'bg-white hover:bg-[#F5F2EE] text-gray-700 border-gray-200'
            }`}
          >
            {cat === 'all' ? 'Full Menu' : cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Left 2 Columns: Food Grid */}
        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout animate-pulse">
            {filteredItems.map((item) => {
              const stock = getSimulatedStock(item);
              const isBakery = item.category === 'bakery';
              const isClosed = simulation.day === 'Sun' || simulation.day === 'Mon';
              const isSoldOut = isBakery && (stock === 0 || isClosed);

              return (
                <motion.div
                  layout
                  id={`item-${item.id}`}
                  key={item.id}
                  className={`bg-white rounded-2xl border transition-all duration-300 p-5 shadow-sm group relative flex flex-col justify-between h-[230px] ${
                    isSoldOut 
                      ? 'border-gray-100 opacity-60' 
                      : 'border-gray-200/80 hover:border-fire-red/40 hover:shadow-md'
                  }`}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                >
                  <div>
                    {/* Header tags and labels */}
                    <div className="flex justify-between items-start gap-2 mb-2">
                      <div className="flex flex-wrap gap-1">
                        {item.tags?.map(t => (
                          <span key={t} className="px-2 py-0.5 rounded text-[9px] font-mono tracking-wider uppercase font-semibold bg-red-50 text-fire-red">
                            {t}
                          </span>
                        ))}
                      </div>

                      <span className="font-mono text-sm font-bold text-gray-900 shrink-0">
                        £{item.price.toFixed(2)}
                      </span>
                    </div>

                    {/* Name */}
                    <h3 className="font-display text-base font-bold text-coal-dark tracking-tight leading-tight group-hover:text-fire-red transition-colors">
                      {item.name}
                    </h3>

                    {/* Description */}
                    <p className="text-gray-500 text-xs mt-1.5 leading-relaxed line-clamp-3">
                      {item.description}
                    </p>
                  </div>

                  {/* Stock counter or details */}
                  <div className="flex items-center justify-between border-t border-gray-100 pt-3 mt-4">
                    {isBakery ? (
                      <div>
                        {isClosed ? (
                          <span className="text-[10px] uppercase font-mono tracking-wider font-semibold text-red-600 flex items-center gap-1">
                            <AlertTriangle className="w-3.5 h-3.5" /> Bakery Closed
                          </span>
                        ) : isSoldOut ? (
                          <span className="text-[10px] uppercase font-mono tracking-wider font-semibold text-gray-400">
                            Sold Out Today
                          </span>
                        ) : (
                          <div className="flex flex-col">
                            <span className="text-[10px] text-gray-400 font-mono">
                              Simulated Daily Stock
                            </span>
                            <span className={`text-[11px] font-mono font-bold ${
                              stock <= 3 ? 'text-fire-red animate-pulse' : 'text-emerald-700'
                            }`}>
                              {stock} of {item.maxStock} loaves left
                            </span>
                          </div>
                        )}
                      </div>
                    ) : (
                      <span className="text-[10px] text-emerald-700 font-mono bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded-md uppercase font-semibold tracking-wider">
                        Bade Fresh Daily
                      </span>
                    )}

                    {/* Pre-order Action */}
                    <div>
                      {isSoldOut ? (
                        <button 
                          disabled 
                          className="px-3 py-1.5 rounded-lg bg-gray-100 text-gray-400 text-xs font-semibold cursor-not-allowed"
                        >
                          Sold Out
                        </button>
                      ) : (
                        <button
                          onClick={() => addToCart(item, 1, collectionDate)}
                          className="px-3.5 py-1.5 rounded-lg bg-fire-red hover:bg-fire-dark text-white font-mono text-xs font-bold transition-all shadow-sm hover:shadow active:scale-95 flex items-center gap-1.5 border border-fire-red"
                        >
                          <Plus className="w-3.5 h-3.5" /> Preorder
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Sold out mask */}
                  {isSoldOut && (
                    <div className="absolute inset-0 bg-white/40 rounded-2xl flex items-center justify-center backdrop-grayscale-[0.5] pointer-events-none">
                      <div className="bg-coal-dark text-white text-[10px] font-mono font-bold tracking-widest uppercase py-1.5 px-3 rounded-lg border border-gray-700 flex items-center gap-1">
                        {isClosed ? 'Closed Sun-Mon' : 'Sold Out for Today'}
                      </div>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Right 1 Column: Sourdough Pre-order Collection Box */}
        <div id="preorder-cart" className="bg-white rounded-2xl border-2 border-dashed border-fire-red/30 p-6 shadow-sm sticky top-6">
          <div className="flex items-center gap-2 mb-4">
            <ShoppingBag className="w-5 h-5 text-fire-red" />
            <h3 className="font-display text-lg font-bold text-gray-900 tracking-tight">
              Pre-order Reserve Bag
            </h3>
          </div>

          <p className="text-gray-500 text-xs mb-5 leading-relaxed">
            Sourdough sell-out times vary. Secure your batch of sourdough bread and signature buns for collection tomorrow morning!
          </p>

          <AnimatePresence mode="popLayout">
            {cart.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-center py-8 px-4 rounded-xl border border-gray-100 bg-gray-50/50"
              >
                <div className="inline-flex p-3 rounded-full bg-red-50 text-fire-red/50 mb-3">
                  <ShoppingBag className="w-6 h-6" />
                </div>
                <h4 className="font-semibold text-xs text-gray-700">Reserve Bag is Empty</h4>
                <p className="text-[11px] text-gray-400 mt-1">
                  Add warm artisan loaves, buns, or pastries to secure breakfast tomorrow.
                </p>
              </motion.div>
            ) : (
              <div className="space-y-4 max-h-[280px] overflow-y-auto pr-1">
                {cart.map((cartItem) => (
                  <motion.div
                    key={cartItem.id}
                    layoutId={`cart-item-${cartItem.id}`}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="flex justify-between items-center gap-3 pb-3 border-b border-gray-100"
                  >
                    <div className="min-w-0">
                      <h4 className="font-display text-xs font-bold text-gray-900 truncate">
                        {cartItem.menuItem.name}
                      </h4>
                      <p className="font-mono text-[10px] text-fire-red font-medium mt-0.5">
                        £{(cartItem.menuItem.price * cartItem.quantity).toFixed(2)}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => updateCartQuantity(cartItem.id, cartItem.quantity - 1)}
                        className="p-1 rounded bg-gray-100 hover:bg-gray-200 text-gray-600 transition-colors"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="font-mono text-xs font-bold text-gray-900 min-w-[12px] text-center">
                        {cartItem.quantity}
                      </span>
                      <button
                        onClick={() => updateCartQuantity(cartItem.id, Math.min(preorderCartLimit(cartItem), cartItem.quantity + 1))}
                        className="p-1 rounded bg-gray-100 hover:bg-gray-200 text-gray-600 transition-colors"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                      <button
                        onClick={() => removeFromCart(cartItem.id)}
                        className="p-1 rounded bg-red-50 hover:bg-red-100 text-fire-red transition-colors ml-1"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </AnimatePresence>

          {cart.length > 0 && (
            <div className="mt-6 border-t border-gray-100 pt-4 space-y-4">
              <div className="space-y-2">
                {/* Collection date selection */}
                <div className="flex items-center justify-between gap-2">
                  <label className="text-[10px] font-mono tracking-wider font-semibold uppercase text-gray-400 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-fire-red" /> Match Collection Date
                  </label>
                  <input
                    type="date"
                    value={collectionDate}
                    onChange={(e) => setCollectionDate(e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                    className="p-1 rounded text-[11px] font-mono border border-gray-200 font-bold focus:border-fire-red focus:outline-none"
                  />
                </div>
                
                <div className="flex justify-between items-center text-sm font-bold text-gray-900">
                  <span>Bag Total</span>
                  <span className="font-mono font-extrabold text-fire-red text-base">£{cartTotal.toFixed(2)}</span>
                </div>
              </div>

              <button
                onClick={() => setPreorderModalOpen(true)}
                className="w-full py-2.5 rounded-xl bg-coal-dark hover:bg-fire-red text-white hover:text-white font-mono text-xs font-bold uppercase tracking-wider transition-all shadow-md shadow-gray-200/50 flex items-center justify-center gap-2"
              >
                Secure Collection
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Pre-order Booking Confirmation Modal */}
      <AnimatePresence>
        {preorderModalOpen && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-3xl border border-gray-100 max-w-md w-full p-6 shadow-2xl relative"
            >
              <button
                onClick={() => setPreorderModalOpen(false)}
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 bg-gray-50 p-1.5 rounded-full"
              >
                ✕
              </button>

              <h3 className="font-display text-xl font-bold text-coal-dark tracking-tight mb-2">
                Finalise Bread Pre-order
              </h3>
              <p className="text-gray-500 text-xs mb-4">
                Enter your details to register your bakery reserve bag list. Collection is from the Firehouse Coffee counter tomorrow from 8:00 AM. No upfront payment required; pay on collection!
              </p>

              {orderSubmitted ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4 border-2 border-emerald-300">
                    <Check className="w-8 h-8 font-extrabold stroke-[3px]" />
                  </div>
                  <h4 className="font-display text-lg font-bold text-gray-900">Reserve Confirmed!</h4>
                  <p className="text-gray-500 text-xs mt-1.5">
                    We've saved your artisan loaves. A confirmation email and queue ticket has been sent to your inbox. Sweet dreams, crust is waiting!
                  </p>
                </div>
              ) : (
                <form onSubmit={handlePreorderCheckout} className="space-y-4">
                  <div>
                    <label className="text-[10px] font-mono font-bold tracking-wider uppercase text-gray-400 block mb-1">
                      Full Name
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="e.g. Samuel Peeps"
                      className="w-full text-xs p-3 rounded-lg border border-gray-200 focus:outline-none focus:border-fire-red focus:ring-1 focus:ring-fire-red"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-mono font-bold tracking-wider uppercase text-gray-400 block mb-1">
                      Email Address
                    </label>
                    <input
                      required
                      type="email"
                      placeholder="e.g. sam@salford.ac.uk"
                      className="w-full text-xs p-3 rounded-lg border border-gray-200 focus:outline-none focus:border-fire-red focus:ring-1 focus:ring-fire-red"
                    />
                  </div>

                  <div className="p-3.5 bg-yellow-50/70 border border-yellow-200/50 rounded-xl flex gap-3 text-xs text-yellow-800">
                    <AlertTriangle className="w-4 h-4 text-yellow-600 shrink-0 mt-0.5" />
                    <p className="leading-relaxed text-[11px]">
                      Your items are reserved until <strong>12:00 PM</strong> on your requested collection date {collectionDate}. After 12 PM, we release unclaimed loaves to students and general walk-ins!
                    </p>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl bg-fire-red hover:bg-fire-dark text-white font-mono text-xs font-bold uppercase tracking-wider transition-all shadow-md shadow-fire-red/20 flex items-center justify-center gap-2 mt-4"
                  >
                    Confirm Oven Reserve List (£{cartTotal.toFixed(2)})
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Helper to determine single cart item limit
function preorderCartLimit(c: PreorderItem) {
  return c.menuItem.category === 'bakery' ? 5 : 20;
}
