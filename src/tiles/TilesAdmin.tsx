import React, { useEffect, useState } from 'react';
import { LayoutDashboard, Grid3x3, Tags, Settings, Inbox, ExternalLink, LogOut, Plus, Pencil, Trash2, RotateCcw, Upload, Save } from 'lucide-react';
import { CATEGORIES, FINISHES, SIZES, toWa, type Tile, type TilesState } from './tilesData';
import { resizeImage } from './useTilesStore';
import './tiles.css';

const DEMO_USER = 'admin';
const DEMO_PASS = 'tiles123';

interface Props {
  slug: string;
  state: TilesState;
  update: (fn: (s: TilesState) => TilesState) => void;
  reset: () => void;
  onExit: () => void;
}

type Tab = 'overview' | 'tiles' | 'brands' | 'settings' | 'leads';
const blankTile = (): Tile => ({ id: '', name: '', brand: 'Master', category: 'Floor', size: '60x60 cm', finish: 'Glossy', material: 'Porcelain', price: 300, image: '', inStock: true });
const rs = (n: number) => `Rs ${Math.round(n).toLocaleString('en-PK')}`;

export const TilesAdmin: React.FC<Props> = ({ slug, state, update, reset, onExit }) => {
  const authKey = `tiles-admin:${slug}`;
  const [ok, setOk] = useState(() => { try { return sessionStorage.getItem(authKey) === '1'; } catch { return false; } });
  const [u, setU] = useState('');
  const [p, setP] = useState('');
  const [err, setErr] = useState('');

  useEffect(() => {
    document.title = `Admin · ${state.shop.name}`;
    if (document.getElementById('tl-fonts')) return;
    const l = Object.assign(document.createElement('link'), { id: 'tl-fonts', rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Marcellus&family=Outfit:wght@400;500;600;700&display=swap' });
    document.head.appendChild(l);
  }, [state.shop.name]);

  if (!ok) {
    return (
      <div className="ta"><div className="login">
        <form onSubmit={e => {
          e.preventDefault();
          if (u.trim().toLowerCase() === DEMO_USER && p === DEMO_PASS) { try { sessionStorage.setItem(authKey, '1'); } catch { /* */ } setOk(true); }
          else setErr('Wrong username or password.');
        }}>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
            <span style={{ width: 36, height: 36, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2, background: '#dfe4eb', padding: 2, borderRadius: 6 }}>
              <i style={{ background: '#1d4ea0', borderRadius: 2 }} /><i style={{ background: '#2aa3a6', borderRadius: 2 }} /><i style={{ background: '#2aa3a6', borderRadius: 2 }} /><i style={{ background: '#1d4ea0', borderRadius: 2 }} />
            </span>
            <b style={{ fontSize: 15 }}>{state.shop.name}</b>
          </div>
          <h1>Admin login</h1>
          <div className="demo-cred">Demo login · Username: <b>{DEMO_USER}</b> · Password: <b>{DEMO_PASS}</b></div>
          <label className="f">Username<input autoFocus autoComplete="username" value={u} onChange={e => setU(e.target.value)} /></label>
          <label className="f">Password<input type="password" autoComplete="current-password" value={p} onChange={e => setP(e.target.value)} /></label>
          {err && <div className="err">{err}</div>}
          <button className="b pri" type="submit" style={{ padding: '12px' }}>Log in</button>
          <button className="b" type="button" onClick={onExit}>← Back to website</button>
        </form>
      </div></div>
    );
  }
  return <Panel {...{ state, update, reset, onExit }} logout={() => { try { sessionStorage.removeItem(authKey); } catch { /* */ } setOk(false); }} />;
};

const Panel: React.FC<Omit<Props, 'slug'> & { logout: () => void }> = ({ state, update, reset, onExit, logout }) => {
  const [tab, setTab] = useState<Tab>('overview');
  const [edit, setEdit] = useState<Tile | null>(null);
  const [q, setQ] = useState('');
  const [catF, setCatF] = useState('');
  const [flash, setFlash] = useState('');
  const say = (m: string) => { setFlash(m); setTimeout(() => setFlash(''), 2500); };
  const newLeads = state.leads.filter(l => !l.done).length;

  const nav: [Tab, string, typeof LayoutDashboard, number?][] = [
    ['overview', 'Overview', LayoutDashboard], ['tiles', 'Tiles', Grid3x3], ['brands', 'Brands', Tags],
    ['settings', 'Shop & offer', Settings], ['leads', 'Enquiries', Inbox, newLeads],
  ];
  const tiles = state.tiles.filter(t => (!catF || t.category === catF) && (!q || `${t.name} ${t.brand} ${t.size}`.toLowerCase().includes(q.toLowerCase())));

  const saveTile = (t: Tile) => {
    update(s => ({ ...s, tiles: t.id ? s.tiles.map(x => (x.id === t.id ? t : x)) : [{ ...t, id: 't' + Date.now().toString(36) }, ...s.tiles] }));
    setEdit(null); say(t.id ? 'Tile updated.' : 'Tile added. It is now live on the website.');
  };

  return (
    <div className="ta"><div className="shell">
      <aside>
        <div className="who">
          <span style={{ width: 34, height: 34, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2, background: '#1c2a40', padding: 2, borderRadius: 6, flexShrink: 0 }}>
            <i style={{ background: '#1d4ea0' }} /><i style={{ background: '#2aa3a6' }} /><i style={{ background: '#2aa3a6' }} /><i style={{ background: '#1d4ea0' }} />
          </span>
          <div><b>{state.shop.name}</b><small>Admin panel</small></div>
        </div>
        {nav.map(([id, label, Icon, n]) => (
          <button key={id} className="nav" aria-current={tab === id ? 'page' : undefined} onClick={() => setTab(id)}>
            <Icon />{label}{n ? <span className="n">{n}</span> : null}
          </button>
        ))}
        <div className="bottom">
          <button className="nav" onClick={onExit}><ExternalLink />View website</button>
          <button className="nav" onClick={logout}><LogOut />Log out</button>
        </div>
      </aside>

      <main>
        {flash && <div className="ok" role="status">{flash}</div>}

        {tab === 'overview' && <>
          <div className="top"><div><h1>Welcome back</h1><p>Manage your tiles, prices, offers and customer enquiries.</p></div>
            <button className="b pri" onClick={() => { setTab('tiles'); setEdit(blankTile()); }}><Plus />Add tile</button></div>
          <div className="cards">
            <div className="stat"><b>{state.tiles.length}</b><span>Tiles listed</span></div>
            <div className="stat"><b>{state.tiles.filter(t => !t.inStock).length}</b><span>Out of stock</span></div>
            <div className="stat"><b>{state.brands.length}</b><span>Brands</span></div>
            <div className="stat"><b>{newLeads}</b><span>New enquiries</span></div>
          </div>
          <div className="box"><h2>Latest enquiries</h2>
            {state.leads.length === 0 ? <p className="hint">No enquiries yet. When a customer sends the quote form on your website, it shows up here.</p> : (
              <div className="tblwrap"><table><tbody>{state.leads.slice(0, 5).map(l => (
                <tr key={l.id}><td><b>{l.name}</b><br /><span className="hint">{new Date(l.at).toLocaleString()}</span></td><td>{l.need}</td><td><a href={`https://wa.me/${toWa(l.phone)}`} target="_blank" rel="noopener noreferrer">{l.phone}</a></td></tr>
              ))}</tbody></table></div>
            )}
          </div>
          <div className="box"><h2>Current offer banner</h2><p style={{ margin: 0 }}>{state.offer.on ? state.offer.text : <span className="hint">No offer is showing on the website.</span>}</p>
            <button className="b sm" style={{ marginTop: 12 }} onClick={() => setTab('settings')}><Pencil />Edit offer</button></div>
        </>}

        {tab === 'tiles' && <>
          <div className="top"><div><h1>Tiles</h1><p>Add new designs, change prices and mark stock. Changes show on the website straight away.</p></div>
            <button className="b pri" onClick={() => setEdit(blankTile())}><Plus />Add tile</button></div>
          <div className="toolbar">
            <input aria-label="Search tiles" placeholder="Search name, brand or size" value={q} onChange={e => setQ(e.target.value)} />
            <select aria-label="Category" value={catF} onChange={e => setCatF(e.target.value)}><option value="">All categories</option>{CATEGORIES.map(c => <option key={c}>{c}</option>)}</select>
            <span className="hint">{tiles.length} of {state.tiles.length}</span>
          </div>
          <div className="box tblwrap" style={{ padding: 0 }}>
            <table>
              <thead><tr><th></th><th>Tile</th><th>Category</th><th>Size · finish</th><th>Price / sq ft</th><th>Stock</th><th></th></tr></thead>
              <tbody>{tiles.map(t => (
                <tr key={t.id}>
                  <td style={{ width: 60 }}>{t.image ? <img className="thumb" src={t.image} alt="" /> : <span className="thumb" />}</td>
                  <td><b>{t.name}</b>{t.featured && <span className="hint"> · featured</span>}<br /><span className="hint">{t.brand}{t.tag ? ` · ${t.tag}` : ''}</span></td>
                  <td>{t.category}</td>
                  <td>{t.size}<br /><span className="hint">{t.finish}</span></td>
                  <td><input aria-label={`Price of ${t.name}`} type="number" value={t.price} style={{ width: 96, padding: '6px 8px', border: '1.5px solid var(--line)', borderRadius: 8 }}
                    onChange={e => { const v = +e.target.value; update(s => ({ ...s, tiles: s.tiles.map(x => (x.id === t.id ? { ...x, price: v } : x)) })); }} /></td>
                  <td><button className={`pill ${t.inStock ? '' : 'off'}`} style={{ border: 0 }} onClick={() => update(s => ({ ...s, tiles: s.tiles.map(x => (x.id === t.id ? { ...x, inStock: !x.inStock } : x)) }))}>{t.inStock ? 'In stock' : 'Out of stock'}</button></td>
                  <td style={{ whiteSpace: 'nowrap' }}>
                    <button className="b sm" aria-label={`Edit ${t.name}`} onClick={() => setEdit(t)}><Pencil /></button>{' '}
                    <button className="b sm danger" aria-label={`Delete ${t.name}`} onClick={() => { update(s => ({ ...s, tiles: s.tiles.filter(x => x.id !== t.id) })); say(`${t.name} deleted.`); }}><Trash2 /></button>
                  </td>
                </tr>
              ))}</tbody>
            </table>
          </div>
        </>}

        {tab === 'brands' && <Brands state={state} update={update} say={say} />}
        {tab === 'settings' && <ShopSettings key={JSON.stringify(state.shop) + state.offer.text + state.offer.on} state={state} update={update} say={say} reset={reset} />}

        {tab === 'leads' && <>
          <div className="top"><div><h1>Enquiries</h1><p>Quote requests sent from the website's contact form.</p></div></div>
          <div className="box tblwrap" style={{ padding: state.leads.length ? 0 : 20 }}>
            {state.leads.length === 0 ? <p className="hint" style={{ margin: 0 }}>No enquiries yet.</p> : (
              <table>
                <thead><tr><th>Customer</th><th>Needs</th><th>Details</th><th>Status</th><th></th></tr></thead>
                <tbody>{state.leads.map(l => (
                  <tr key={l.id}>
                    <td><b>{l.name}</b><br /><a href={`https://wa.me/${toWa(l.phone)}`} target="_blank" rel="noopener noreferrer">{l.phone}</a><br /><span className="hint">{new Date(l.at).toLocaleString()}</span></td>
                    <td>{l.need}</td><td style={{ maxWidth: 280 }}>{l.message || <span className="hint">—</span>}</td>
                    <td><button className={`pill ${l.done ? '' : 'off'}`} style={{ border: 0 }} onClick={() => update(s => ({ ...s, leads: s.leads.map(x => (x.id === l.id ? { ...x, done: !x.done } : x)) }))}>{l.done ? 'Contacted' : 'New'}</button></td>
                    <td><button className="b sm danger" aria-label="Delete enquiry" onClick={() => update(s => ({ ...s, leads: s.leads.filter(x => x.id !== l.id) }))}><Trash2 /></button></td>
                  </tr>
                ))}</tbody>
              </table>
            )}
          </div>
        </>}
      </main>

      {edit && <TileForm tile={edit} brands={state.brands.map(b => b.name)} onCancel={() => setEdit(null)} onSave={saveTile} />}
    </div></div>
  );
};

const TileForm: React.FC<{ tile: Tile; brands: string[]; onCancel: () => void; onSave: (t: Tile) => void }> = ({ tile, brands, onCancel, onSave }) => {
  const [t, setT] = useState<Tile>(tile);
  const [upErr, setUpErr] = useState('');
  const set = <K extends keyof Tile>(k: K, v: Tile[K]) => setT(x => ({ ...x, [k]: v }));
  useEffect(() => { const k = (e: KeyboardEvent) => { if (e.key === 'Escape') onCancel(); }; window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k); }, [onCancel]);
  return (
    <div className="modal" role="dialog" aria-modal="true" aria-label={tile.id ? 'Edit tile' : 'Add tile'} onClick={e => { if (e.target === e.currentTarget) onCancel(); }}>
      <form className="sheet" onSubmit={e => { e.preventDefault(); if (t.name.trim()) onSave(t); }}>
        <h2>{tile.id ? `Edit ${tile.name}` : 'Add a new tile'}</h2>
        <div className="upload" style={{ marginBottom: 16 }}>
          {t.image ? <img src={t.image} alt="Tile preview" /> : <div className="ph" />}
          <div style={{ display: 'grid', gap: 8 }}>
            <label className="b" style={{ width: 'fit-content' }}><Upload />Upload photo
              <input type="file" accept="image/*" style={{ display: 'none' }} onChange={async e => {
                const f = e.target.files?.[0]; if (!f) return; setUpErr('');
                try { set('image', await resizeImage(f)); } catch { setUpErr('Could not read that image. Try a JPG or PNG.'); }
              }} />
            </label>
            <label className="f">or paste an image link<input value={t.image.startsWith('data:') ? '' : t.image} onChange={e => set('image', e.target.value)} placeholder="https://…" /></label>
            {upErr && <span className="err">{upErr}</span>}
          </div>
        </div>
        <div className="grid2">
          <label className="f">Tile name<input required value={t.name} onChange={e => set('name', e.target.value)} placeholder="Statuario Bianco" /></label>
          <label className="f">Brand<input list="tl-brands" value={t.brand} onChange={e => set('brand', e.target.value)} /><datalist id="tl-brands">{brands.map(b => <option key={b} value={b} />)}</datalist></label>
        </div>
        <div className="grid3" style={{ marginTop: 14 }}>
          <label className="f">Category<select value={t.category} onChange={e => set('category', e.target.value as Tile['category'])}>{CATEGORIES.map(c => <option key={c}>{c}</option>)}</select></label>
          <label className="f">Size<input list="tl-sizes" value={t.size} onChange={e => set('size', e.target.value)} /><datalist id="tl-sizes">{SIZES.map(s => <option key={s} value={s} />)}</datalist></label>
          <label className="f">Finish<select value={t.finish} onChange={e => set('finish', e.target.value)}>{FINISHES.map(c => <option key={c}>{c}</option>)}</select></label>
        </div>
        <div className="grid3" style={{ marginTop: 14 }}>
          <label className="f">Material<input value={t.material} onChange={e => set('material', e.target.value)} placeholder="Porcelain" /></label>
          <label className="f">Price (Rs per sq ft)<input type="number" min={0} value={t.price} onChange={e => set('price', +e.target.value)} /></label>
          <label className="f">Label<select value={t.tag || ''} onChange={e => set('tag', e.target.value || undefined)}>
            <option value="">None</option>{['New', 'Best seller', 'Imported', 'Handmade', 'Sale'].map(x => <option key={x}>{x}</option>)}
          </select></label>
        </div>
        <div style={{ display: 'flex', gap: 20, marginTop: 16, flexWrap: 'wrap' }}>
          <label className="check"><input type="checkbox" checked={t.inStock} onChange={e => set('inStock', e.target.checked)} /> In stock</label>
          <label className="check"><input type="checkbox" checked={!!t.featured} onChange={e => set('featured', e.target.checked)} /> Show first on website (featured)</label>
        </div>
        <div className="actions"><button type="button" className="b" onClick={onCancel}>Cancel</button><button className="b pri" type="submit"><Save />{tile.id ? 'Save changes' : 'Add tile'}</button></div>
      </form>
    </div>
  );
};

const Brands: React.FC<{ state: TilesState; update: Props['update']; say: (m: string) => void }> = ({ state, update, say }) => {
  const [name, setName] = useState('');
  const [origin, setOrigin] = useState('Pakistan');
  return <>
    <div className="top"><div><h1>Brands</h1><p>The brands shown on your website.</p></div></div>
    <div className="box">
      <form className="toolbar" onSubmit={e => { e.preventDefault(); if (!name.trim()) return; update(s => ({ ...s, brands: [...s.brands, { name: name.trim(), origin }] })); setName(''); say('Brand added.'); }}>
        <input aria-label="Brand name" placeholder="Brand name" value={name} onChange={e => setName(e.target.value)} />
        <input aria-label="Country" placeholder="Country" value={origin} onChange={e => setOrigin(e.target.value)} />
        <button className="b pri" type="submit"><Plus />Add brand</button>
      </form>
      <table><tbody>{state.brands.map((b, i) => (
        <tr key={b.name + i}><td><b>{b.name}</b></td><td>{b.origin}</td><td className="hint">{state.tiles.filter(t => t.brand === b.name).length} tiles</td>
          <td style={{ textAlign: 'right' }}><button className="b sm danger" aria-label={`Remove ${b.name}`} onClick={() => update(s => ({ ...s, brands: s.brands.filter((_, j) => j !== i) }))}><Trash2 /></button></td></tr>
      ))}</tbody></table>
    </div>
  </>;
};

const ShopSettings: React.FC<{ state: TilesState; update: Props['update']; say: (m: string) => void; reset: () => void }> = ({ state, update, say, reset }) => {
  const [shop, setShop] = useState(state.shop);
  const [offer, setOffer] = useState(state.offer);
  const f = (k: keyof typeof shop, label: string, ph = '') => (
    <label className="f">{label}<input value={shop[k]} placeholder={ph} onChange={e => setShop({ ...shop, [k]: e.target.value })} /></label>
  );
  return <>
    <div className="top"><div><h1>Shop & offer</h1><p>Your shop details, website headline and the offer banner.</p></div></div>
    <form onSubmit={e => { e.preventDefault(); update(s => ({ ...s, shop: { ...shop, whatsapp: shop.whatsapp || toWa(shop.phone) }, offer })); say('Saved. The website is updated.'); }}>
      <div className="box"><h2>Offer banner</h2>
        <label className="check" style={{ marginBottom: 12 }}><input type="checkbox" checked={offer.on} onChange={e => setOffer({ ...offer, on: e.target.checked })} /> Show the offer banner on the website</label>
        <label className="f">Offer text<textarea rows={2} value={offer.text} onChange={e => setOffer({ ...offer, text: e.target.value })} /></label>
      </div>
      <div className="box"><h2>Shop details</h2>
        <div className="grid2">
          {f('name', 'Shop name')}{f('headline', 'Website headline (H1)', 'Best Tile Shop in Multan')}
          {f('phone', 'Phone')}{f('whatsapp', 'WhatsApp number', '923001234567')}
          {f('address', 'Address')}{f('city', 'City')}
          {f('timings', 'Timings')}{f('years', 'Years in business', '15+')}
        </div>
      </div>
      <div className="actions" style={{ justifyContent: 'space-between' }}>
        <button type="button" className="b danger" onClick={() => { if (window.confirm('Reset all tiles, brands and settings to the demo data?')) { reset(); say('Demo data restored.'); } }}><RotateCcw />Reset demo data</button>
        <button className="b pri" type="submit"><Save />Save changes</button>
      </div>
    </form>
  </>;
};
