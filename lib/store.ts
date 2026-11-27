'use client';

import { useState, useEffect } from 'react';
import { Product } from '@/data/types';

const WISHLIST_KEY = 'useful_finds_wishlist';
const COMPARE_KEY = 'useful_finds_compare';
const RECENT_KEY = 'useful_finds_recent';

// Custom event to sync across components without heavy context overhead
function emitChange(event: string) {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event(event));
  }
}

// 1. WISHLIST
export function getSavedFinds(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(WISHLIST_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function toggleSavedFind(productId: string): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const current = getSavedFinds();
    const exists = current.includes(productId);
    let updated: string[];
    if (exists) {
      updated = current.filter(id => id !== productId);
    } else {
      updated = [...current, productId];
    }
    localStorage.setItem(WISHLIST_KEY, JSON.stringify(updated));
    emitChange('useful_finds_wishlist_change');
    return !exists;
  } catch {
    return false;
  }
}

export function useSavedFinds() {
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setSavedIds(getSavedFinds());
    setIsLoaded(true);

    const handler = () => {
      setSavedIds(getSavedFinds());
    };

    window.addEventListener('useful_finds_wishlist_change', handler);
    window.addEventListener('storage', handler);
    return () => {
      window.removeEventListener('useful_finds_wishlist_change', handler);
      window.removeEventListener('storage', handler);
    };
  }, []);

  return { savedIds, isLoaded };
}

// 2. COMPARE TRAY (Max 3 items)
export function getCompareIds(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(COMPARE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function toggleCompareItem(productId: string): { added: boolean; count: number; error?: string } {
  if (typeof window === 'undefined') return { added: false, count: 0 };
  try {
    const current = getCompareIds();
    const exists = current.includes(productId);
    if (exists) {
      const updated = current.filter(id => id !== productId);
      localStorage.setItem(COMPARE_KEY, JSON.stringify(updated));
      emitChange('useful_finds_compare_change');
      return { added: false, count: updated.length };
    } else {
      if (current.length >= 3) {
        return { added: false, count: current.length, error: 'You can compare a maximum of 3 products.' };
      }
      const updated = [...current, productId];
      localStorage.setItem(COMPARE_KEY, JSON.stringify(updated));
      emitChange('useful_finds_compare_change');
      return { added: true, count: updated.length };
    }
  } catch {
    return { added: false, count: 0 };
  }
}

export function clearCompareList(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(COMPARE_KEY);
  emitChange('useful_finds_compare_change');
}

export function useCompareList() {
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setCompareIds(getCompareIds());
    setIsLoaded(true);

    const handler = () => {
      setCompareIds(getCompareIds());
    };

    window.addEventListener('useful_finds_compare_change', handler);
    window.addEventListener('storage', handler);
    return () => {
      window.removeEventListener('useful_finds_compare_change', handler);
      window.removeEventListener('storage', handler);
    };
  }, []);

  return { compareIds, isLoaded };
}

// 3. RECENTLY VIEWED
export function recordRecentlyViewed(productId: string): void {
  if (typeof window === 'undefined') return;
  try {
    const raw = localStorage.getItem(RECENT_KEY);
    const list: string[] = raw ? JSON.parse(raw) : [];
    const filtered = list.filter(id => id !== productId);
    const updated = [productId, ...filtered].slice(0, 10);
    localStorage.setItem(RECENT_KEY, JSON.stringify(updated));
    emitChange('useful_finds_recent_change');
  } catch {}
}

export function getRecentlyViewedIds(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(RECENT_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

