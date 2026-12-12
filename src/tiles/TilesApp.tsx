import React, { useEffect, useState } from 'react';
import { TilesSite } from './TilesSite';
import { TilesSite2 } from './TilesSite2';
import { TilesAdmin } from './TilesAdmin';
import { useTilesStore } from './useTilesStore';
import type { ShopInfo } from './tilesData';

const designFromUrl = () => (new URLSearchParams(window.location.search).get('v') === '2' ? 2 : 1);

/** Tile shop demo: website at /<slug> (default: clinic-style design; ?v=2: kashi design), admin at /<slug>#admin. */
export const TilesApp: React.FC<{ slug: string; shop: Partial<ShopInfo> }> = ({ slug, shop }) => {
  const { state, update, addLead, reset } = useTilesStore(slug, shop);
  const isAdmin = () => window.location.hash.replace('#', '') === 'admin' || new URLSearchParams(window.location.search).has('admin');
  const [admin, setAdmin] = useState(isAdmin);
  const [design, setDesign] = useState(designFromUrl);
  useEffect(() => {
    const on = () => { setAdmin(isAdmin()); setDesign(designFromUrl()); window.scrollTo(0, 0); };
    window.addEventListener('hashchange', on);
    window.addEventListener('popstate', on);
    return () => { window.removeEventListener('hashchange', on); window.removeEventListener('popstate', on); };
  }, []);
  const pick = (d: number) => {
    const q = new URLSearchParams(window.location.search);
    if (d === 1) q.delete('v'); else q.set('v', String(d));
    const s = q.toString();
    history.pushState(null, '', `${window.location.pathname}${s ? `?${s}` : ''}`);
    setDesign(d); window.scrollTo(0, 0);
  };
  const exit = () => { history.pushState(null, '', window.location.pathname + window.location.search); setAdmin(false); window.scrollTo(0, 0); };

  if (admin) return <TilesAdmin slug={slug} state={state} update={update} reset={reset} onExit={exit} />;
  return (
    <>
      {design === 2 ? <TilesSite state={state} addLead={addLead} /> : <TilesSite2 state={state} addLead={addLead} />}
      <div role="group" aria-label="Choose design" style={{ position: 'fixed', left: 14, bottom: 14, zIndex: 60, display: 'flex', alignItems: 'center', gap: 6, padding: '6px 8px', borderRadius: 999, background: 'rgba(15,23,42,.9)', boxShadow: '0 8px 24px rgba(0,0,0,.3)', fontFamily: 'system-ui, sans-serif' }}>
        <span style={{ color: '#cbd5e1', fontSize: 12, fontWeight: 700, padding: '0 6px' }}>Design</span>
        {[1, 2].map(d => (
          <button key={d} onClick={() => pick(d)} aria-pressed={design === d}
            style={{ width: 30, height: 30, borderRadius: 999, border: 0, cursor: 'pointer', fontWeight: 800, fontSize: 13, background: design === d ? '#fbbf24' : 'rgba(255,255,255,.12)', color: design === d ? '#111' : '#fff' }}>{d}</button>
        ))}
      </div>
    </>
  );
};
