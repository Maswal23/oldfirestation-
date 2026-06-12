/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'bakery' | 'breakfast' | 'lunch' | 'coffee';
  tags?: string[];
  stock: number; // Artisan items have limited daily quantities
  maxStock: number;
  isVegan?: boolean;
  isVegetarian?: boolean;
  isGlutenFree?: boolean;
}

export interface BeerItem {
  id: string;
  name: string;
  style: string;
  abv: number;
  ibu?: number;
  description: string;
  tapNum: number;
  pricePint: number;
  priceHalf: number;
  status?: 'Freshly Tapped' | 'Running Low' | 'House Classic';
  organic?: boolean;
}

export interface BookingRequest {
  id: string;
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  isStudent: boolean;
  notes: string;
  dogFriendly: boolean;
  dogName?: string;
  status: 'pending' | 'confirmed';
}

export interface PreorderItem {
  id: string;
  menuItem: MenuItem;
  quantity: number;
  collectionDate: string;
}

export type DayOfWeek = 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat' | 'Sun';

export interface TimeSimulationState {
  day: DayOfWeek;
  hour: number; // 0 - 23
}
