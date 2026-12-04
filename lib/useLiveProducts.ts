'use client';

import { useCallback, useEffect, useState } from 'react';
import { Product } from '@/data/types';

const PRODUCTS_CHANNEL = 'shreora_products_sync';
const PRODUCTS_STORAGE_KEY = 'shreora_products_updated_at';

/**
 * Broadcasts a catalog update to any open SHREORA tabs after an Admin mutation.
 */
export function notifyProductsUpdated(): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(PRODUCTS_STORAGE_KEY, String(Date.now()));
  } catch {}
  try {
    if ('BroadcastChannel' in window) {
      const bc = new BroadcastChannel(PRODUCTS_CHANNEL);
      bc.postMessage({ type: 'PRODUCTS_UPDATED', at: Date.now() });
      bc.close();
    }
  } catch {}
}

/**
 * Keeps public client views synchronized with the latest published Supabase products,
 * bypassing stale Next.js client router caches and updating open tabs automatically.
 */
export function useLiveProducts(initialProducts: Product[]): Product[] {
  const [products, setProducts] = useState<Product[]>(initialProducts);

  useEffect(() => {
    setProducts(initialProducts);
  }, [initialProducts]);

  const refreshProducts = useCallback(async (signal?: AbortSignal) => {
    try {
      const res = await fetch(`/api/products?t=${Date.now()}`, {
        cache: 'no-store',
        signal,
      });
      if (!res.ok) return;
      const data = await res.json();
      if (Array.isArray(data?.products)) {
        setProducts(data.products);
      }
    } catch {
      // Keep current rendered products if offline or aborted
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    refreshProducts(controller.signal);

    const onFocusOrVisible = () => {
      if (document.visibilityState === 'visible') {
        refreshProducts();
      }
    };

    const onStorage = (e: StorageEvent) => {
      if (e.key === PRODUCTS_STORAGE_KEY) {
        refreshProducts();
      }
    };

    window.addEventListener('focus', onFocusOrVisible);
    document.addEventListener('visibilitychange', onFocusOrVisible);
    window.addEventListener('storage', onStorage);

    let bc: BroadcastChannel | null = null;
    try {
      if ('BroadcastChannel' in window) {
        bc = new BroadcastChannel(PRODUCTS_CHANNEL);
        bc.onmessage = () => refreshProducts();
      }
    } catch {}

    return () => {
      controller.abort();
      window.removeEventListener('focus', onFocusOrVisible);
      document.removeEventListener('visibilitychange', onFocusOrVisible);
      window.removeEventListener('storage', onStorage);
      bc?.close();
    };
  }, [refreshProducts]);

  return products;
}
