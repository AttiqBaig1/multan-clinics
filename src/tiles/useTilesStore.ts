import { useCallback, useEffect, useState } from 'react';
import { defaultState, type Lead, type ShopInfo, type TilesState } from './tilesData';

/**
 * Demo storage: everything the admin changes is saved in this browser (localStorage),
 * one record per shop link. Good for showing the owner how the panel works.
 */
const key = (slug: string) => `tiles:${slug || 'demo'}`;

export function useTilesStore(slug: string, shopFromLink: Partial<ShopInfo>) {
  const [state, setState] = useState<TilesState>(() => {
    const base = defaultState(shopFromLink);
    try {
      const raw = localStorage.getItem(key(slug));
      if (raw) { const s = JSON.parse(raw) as TilesState; return { ...base, ...s, shop: { ...base.shop, ...s.shop } }; }
    } catch { /* */ }
    return base;
  });

  useEffect(() => {
    try { localStorage.setItem(key(slug), JSON.stringify(state)); } catch { /* storage full: photos too big */ }
  }, [slug, state]);

  // keep two tabs (site + admin) in sync
  useEffect(() => {
    const on = (e: StorageEvent) => {
      if (e.key !== key(slug) || !e.newValue) return;
      try { setState(JSON.parse(e.newValue)); } catch { /* */ }
    };
    window.addEventListener('storage', on);
    return () => window.removeEventListener('storage', on);
  }, [slug]);

  const update = useCallback((fn: (s: TilesState) => TilesState) => setState(s => fn(s)), []);
  const addLead = useCallback((l: Omit<Lead, 'id' | 'at'>) =>
    setState(s => ({ ...s, leads: [{ ...l, id: Math.random().toString(36).slice(2), at: Date.now() }, ...s.leads].slice(0, 200) })), []);
  const reset = useCallback(() => setState(defaultState(shopFromLink)), [shopFromLink]);

  return { state, update, addLead, reset };
}

/** Shrinks an uploaded photo so many tiles fit in browser storage. */
export function resizeImage(file: File, max = 700): Promise<string> {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onerror = () => reject(new Error('read'));
    r.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('image'));
      img.onload = () => {
        const s = Math.min(1, max / Math.max(img.width, img.height));
        const c = document.createElement('canvas');
        c.width = Math.round(img.width * s); c.height = Math.round(img.height * s);
        c.getContext('2d')!.drawImage(img, 0, 0, c.width, c.height);
        resolve(c.toDataURL('image/jpeg', 0.82));
      };
      img.src = r.result as string;
    };
    r.readAsDataURL(file);
  });
}
