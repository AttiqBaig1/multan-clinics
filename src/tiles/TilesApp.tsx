import React, { useEffect, useState } from 'react';
import { TilesSite } from './TilesSite';
import { TilesAdmin } from './TilesAdmin';
import { useTilesStore } from './useTilesStore';
import type { ShopInfo } from './tilesData';

/** Tile shop demo: website at /<slug>, admin panel at /<slug>#admin. */
export const TilesApp: React.FC<{ slug: string; shop: Partial<ShopInfo> }> = ({ slug, shop }) => {
  const { state, update, addLead, reset } = useTilesStore(slug, shop);
  const isAdmin = () => window.location.hash.replace('#', '') === 'admin' || new URLSearchParams(window.location.search).has('admin');
  const [admin, setAdmin] = useState(isAdmin);
  useEffect(() => {
    const on = () => { setAdmin(isAdmin()); window.scrollTo(0, 0); };
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  const exit = () => { history.pushState(null, '', window.location.pathname); setAdmin(false); window.scrollTo(0, 0); };
  return admin
    ? <TilesAdmin slug={slug} state={state} update={update} reset={reset} onExit={exit} />
    : <TilesSite state={state} addLead={addLead} />;
};
