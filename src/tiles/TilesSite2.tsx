import React, { useState } from 'react';
import {
  MapPin, Phone, Clock, MessageCircle, BadgeCheck, CheckCircle2, Sparkles, Truck, Calculator, Layers, Star,
  ShieldCheck, Store, Ruler, Palette, Hammer, ChevronDown, ChevronUp, ArrowRight, Flame, Award, Package, Menu, X,
} from 'lucide-react';
import { CATEGORIES, SCENES, SPACES, TPHOTO, type Lead, type TilesState } from './tilesData';
import { NEEDS, rs, useTilesPage } from './useTilesPage';

/**
 * Tile shop, design 2: same look and feel as clinic design 1 (dark photo hero,
 * heavy Playfair headings, emerald + amber, glass booking card, WhatsApp first).
 */
const Pill: React.FC<{ children: React.ReactNode; dark?: boolean; amber?: boolean }> = ({ children, dark, amber }) => (
  <span className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.14em] ${
    amber ? 'bg-amber-400/10 text-amber-400 border border-amber-400/30' : dark ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30' : 'bg-emerald-100 text-emerald-800 border border-emerald-200'}`}>{children}</span>
);

const fallback = (e: React.SyntheticEvent<HTMLImageElement>) => { const t = e.currentTarget; t.onerror = null; t.src = TPHOTO(SCENES.showroom, 800); };

export const TilesSite2: React.FC<{ state: TilesState; addLead: (l: Omit<Lead, 'id' | 'at'>) => void }> = ({ state, addLead }) => {
  const { shop, tiles, brands, offer } = state;
  const p = useTilesPage(state, addLead);
  const { city, waLink, tel, areas, h1, faqs, go, quote, filters: f, calc: c, contact } = p;
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [menu, setMenu] = useState(false);
  const initial = (shop.name.trim()[0] || 'T').toUpperCase();
  const minPrice = Math.min(...tiles.map(t => t.price).filter(Boolean), 999999);
  const designs = Math.max(tiles.length * 60, 1200);

  return (
    <div className="min-h-screen bg-white text-slate-800 font-sans antialiased" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      <style>{`.pf{font-family:'Playfair Display',Georgia,serif}`}</style>

      {/* ---------- top bar */}
      <div className="bg-[#04261c] text-emerald-50 text-xs sm:text-sm">
        <div className="max-w-7xl mx-auto px-4 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4 text-amber-400" />{shop.address}</span>
            <span className="hidden sm:flex items-center gap-1.5"><Clock className="w-4 h-4 text-amber-400" />{shop.timings}</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden md:inline-flex items-center gap-1 bg-amber-400/15 text-amber-300 border border-amber-400/30 rounded-full px-3 py-0.5 text-[11px] font-extrabold uppercase tracking-wider"><Truck className="w-3.5 h-3.5" /> Free delivery in {city}</span>
            <a href={tel} className="flex items-center gap-1.5 font-bold"><Phone className="w-4 h-4 text-amber-400" />{shop.phone}</a>
          </div>
        </div>
      </div>

      {/* ---------- header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 h-[72px] flex items-center justify-between gap-3">
          <a href="#top" onClick={e => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="flex items-center gap-3 min-w-0">
            <span className="w-11 h-11 shrink-0 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white grid place-items-center font-extrabold text-lg shadow-lg shadow-emerald-600/30">{initial}</span>
            <span className="min-w-0">
              <span className="flex items-center gap-1.5 pf font-bold text-lg sm:text-xl text-slate-900 truncate">{shop.name}<BadgeCheck className="w-4 h-4 text-emerald-500 shrink-0" /></span>
              <span className="block text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider text-emerald-700 truncate">Tiles & Sanitary Showroom • {city}</span>
            </span>
          </a>
          <nav className="hidden lg:flex items-center gap-6 text-sm font-semibold text-slate-600">
            {[['spaces', 'Collections'], ['catalogue', 'Catalogue'], ['calculator', 'Calculator'], ['showroom', 'Showroom'], ['faq', 'FAQ']].map(([id, l]) => (
              <a key={id} href={`#${id}`} onClick={e => { e.preventDefault(); go(id); }} className="hover:text-emerald-700">{l}</a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <a href={tel} className="hidden sm:flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 text-slate-800 text-sm font-bold hover:bg-slate-200"><Phone className="w-4 h-4" />Call</a>
            <a href={waLink(`Assalam o Alaikum ${shop.name}, I want to ask about tiles.`)} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 text-white text-sm font-bold hover:bg-emerald-700 shadow-lg shadow-emerald-600/25"><MessageCircle className="w-4 h-4" /><span className="hidden sm:inline">WhatsApp Quote</span><span className="sm:hidden">WhatsApp</span></a>
            <button className="lg:hidden p-2" aria-label="Menu" aria-expanded={menu} onClick={() => setMenu(m => !m)}>{menu ? <X /> : <Menu />}</button>
          </div>
        </div>
        {menu && <div className="lg:hidden border-t border-slate-200 px-4 py-2 flex flex-col bg-white">
          {[['spaces', 'Collections'], ['catalogue', 'Catalogue'], ['calculator', 'Calculator'], ['showroom', 'Showroom'], ['faq', 'FAQ']].map(([id, l]) => <button key={id} className="text-left py-2.5 font-semibold" onClick={() => { setMenu(false); go(id); }}>{l}</button>)}
        </div>}
      </header>

      <main id="top">
        {/* ---------- hero */}
        <section className="relative bg-slate-950 text-white overflow-hidden" aria-label={h1}>
          <img src={TPHOTO(SCENES.living, 1800)} onError={fallback} alt="" className="absolute inset-0 w-full h-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/90 to-slate-950/60" />
          <div className="relative max-w-7xl mx-auto px-4 py-16 sm:py-24 grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <nav aria-label="Breadcrumb" className="text-xs text-slate-400 flex gap-2"><a href="#top">Home</a><span>/</span><a href="#catalogue">Tiles</a><span>/</span><span className="text-slate-200">{city}</span></nav>
              <Pill dark><Sparkles className="w-3.5 h-3.5" />#1 Rated Tile Showroom in {city}</Pill>
              <h1 id="main-local-seo-h1" className="pf font-black text-4xl sm:text-6xl lg:text-7xl leading-[1.05] tracking-tight">{h1}</h1>
              <p className="text-slate-300 text-base sm:text-lg max-w-2xl leading-relaxed">
                <span className="text-white font-semibold">{shop.name}</span> brings {designs.toLocaleString()}+ floor, wall, bathroom and kitchen tile designs under one roof, from Pakistani brands to imported Spanish porcelain. See full-size panels, get a WhatsApp quote in minutes and free delivery across {city}.
              </p>
              <div className="grid sm:grid-cols-2 gap-3 max-w-2xl">
                {['Imported Spanish & Chinese porcelain', `Free delivery across ${city}`, 'Exact box count for your room', 'Special rates for contractors'].map(t => (
                  <div key={t} className="flex items-center gap-2.5 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm"><ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />{t}</div>
                ))}
              </div>
              <div className="flex flex-wrap gap-3 pt-2">
                <a href={waLink(`Assalam o Alaikum ${shop.name}, please send me a tiles quote.`)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 px-6 py-4 rounded-xl font-extrabold text-slate-950 bg-gradient-to-r from-amber-400 to-orange-500 shadow-xl shadow-orange-500/30 hover:brightness-105"><Calculator className="w-5 h-5" />Get Free Price Quote</a>
                <button onClick={() => go('catalogue')} className="inline-flex items-center gap-2.5 px-6 py-4 rounded-xl font-bold bg-white/10 border border-white/20 hover:bg-white/15"><Layers className="w-5 h-5" />Browse Tile Designs</button>
              </div>
            </div>

            {/* glass quote card */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl bg-slate-900/80 backdrop-blur border border-white/10 p-5 sm:p-6 shadow-2xl shadow-emerald-900/30">
                <div className="relative rounded-2xl overflow-hidden h-44">
                  <img src={TPHOTO(SCENES.showroom, 900, 500)} onError={fallback} alt={`${shop.name} tile showroom in ${city}`} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-slate-950/30" />
                  <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 bg-slate-950/85 text-emerald-300 border border-emerald-400/40 rounded-full px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider"><Store className="w-3.5 h-3.5" />Tile Showroom</span>
                  <span className="absolute bottom-3 left-4 font-bold">{shop.name}</span>
                </div>
                <div className="flex items-center justify-between mt-5">
                  <span className="flex items-center gap-2 text-emerald-400 font-extrabold text-sm uppercase tracking-wider"><span className="relative flex w-3 h-3"><span className="absolute inline-flex w-full h-full rounded-full bg-emerald-400 opacity-60 animate-ping" /><span className="relative inline-flex w-3 h-3 rounded-full bg-emerald-500" /></span>Showroom open</span>
                  <span className="text-[11px] font-extrabold uppercase tracking-wider bg-amber-400/15 text-amber-300 border border-amber-400/30 rounded-full px-3 py-1">Today's rates</span>
                </div>
                <div className="grid grid-cols-2 gap-3 mt-4">
                  <div className="rounded-xl bg-white/5 border border-white/10 p-3.5"><div className="text-[11px] text-slate-400 uppercase tracking-wider font-bold">Prices from</div><div className="text-amber-300 font-extrabold mt-1">{rs(minPrice)} / sq ft</div></div>
                  <div className="rounded-xl bg-white/5 border border-white/10 p-3.5"><div className="text-[11px] text-slate-400 uppercase tracking-wider font-bold">Experience</div><div className="text-emerald-300 font-extrabold mt-1">{shop.years} years in {city}</div></div>
                </div>
                <div className="flex justify-between items-center rounded-xl bg-white/5 border border-white/10 px-4 py-3 mt-3 text-sm"><span className="text-slate-400">Timings</span><span className="font-semibold text-right">{shop.timings}</span></div>
                <a href={waLink(`Assalam o Alaikum ${shop.name}, please share today's tile rates.`)} target="_blank" rel="noopener noreferrer" className="mt-4 flex items-center justify-center gap-2 w-full py-4 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 font-extrabold uppercase tracking-wider text-sm hover:brightness-110"><MessageCircle className="w-5 h-5" />Get instant WhatsApp quote</a>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- stats band */}
        <section className="bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 text-white" aria-label="Highlights">
          <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            {[[`${designs.toLocaleString()}+`, 'Tile designs in stock'], [`${brands.length}+`, 'Local & imported brands'], ['4.9 ★', 'Google reviews rating'], [`${shop.years}`, `Years serving ${city}`]].map(([n, l], i) => (
              <div key={l}><div className={`pf font-black text-4xl sm:text-5xl ${i === 2 ? 'text-amber-300' : ''}`}>{n}</div><div className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-emerald-50/90 mt-2">{l}</div></div>
            ))}
          </div>
        </section>

        {offer.on && offer.text && (
          <div className="bg-amber-50 border-b border-amber-200 text-amber-900"><div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap items-center justify-center gap-2 text-sm font-semibold text-center"><Flame className="w-4 h-4 text-orange-500" />{offer.text}<a className="underline font-bold" href={waLink('Assalam o Alaikum, I want to ask about the current offer.')} target="_blank" rel="noopener noreferrer">Claim on WhatsApp</a></div></div>
        )}

        {/* ---------- spaces */}
        <section id="spaces" className="py-20 bg-slate-50 scroll-mt-20" aria-label="Collections">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <Pill>Collections by space</Pill>
              <h2 className="pf font-black text-3xl sm:text-5xl text-slate-900 mt-5">Tile Collections for Every Room in {city}</h2>
              <p className="text-slate-500 mt-4">Every collection is on display at {shop.name}, so you see the real colour and finish before you buy.</p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {SPACES.map(s => (
                <article key={s.key} className="group bg-white rounded-3xl border border-slate-200 shadow-sm hover:shadow-xl transition-shadow overflow-hidden flex flex-col">
                  <div className="relative h-52 overflow-hidden">
                    <img src={TPHOTO(s.photo, 800, 520)} onError={fallback} alt={`${s.title} in ${city}`} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <span className="absolute top-4 left-4 bg-emerald-600 text-white text-[11px] font-extrabold uppercase tracking-wider rounded-lg px-3 py-1.5 shadow">{tiles.filter(t => t.category === s.key).length} designs</span>
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="pf font-bold text-2xl text-slate-900">{s.title} in {city}</h3>
                    <p className="text-sm text-slate-500 mt-2 flex-1">{s.blurb}</p>
                    <button onClick={() => { f.setCat(s.key); f.setShowAll(false); go('catalogue'); }} className="mt-5 inline-flex items-center gap-1.5 text-emerald-700 font-extrabold text-sm">View designs <ArrowRight className="w-4 h-4" /></button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- catalogue */}
        <section id="catalogue" className="py-20 bg-white scroll-mt-20" aria-label="Catalogue">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto mb-10">
              <Pill>Latest arrivals & best sellers</Pill>
              <h2 className="pf font-black text-3xl sm:text-5xl text-slate-900 mt-5">Latest Tile Designs Available in {city}</h2>
              <p className="text-slate-500 mt-4">Prices per square foot. Tap “Quote” and the design goes straight to our WhatsApp.</p>
            </div>
            <div className="flex flex-wrap gap-2 justify-center mb-4" role="group" aria-label="Category">
              {(['All', ...CATEGORIES] as const).map(k => (
                <button key={k} aria-pressed={f.cat === k} onClick={() => { f.setCat(k); f.setShowAll(false); }}
                  className={`px-4 py-2 rounded-full text-sm font-bold border transition ${f.cat === k ? 'bg-emerald-600 text-white border-emerald-600 shadow-md shadow-emerald-600/25' : 'bg-white text-slate-700 border-slate-200 hover:border-emerald-400'}`}>{k === 'All' ? 'All tiles' : k}</button>
              ))}
            </div>
            <div className="flex flex-wrap gap-2 justify-center mb-10">
              <select aria-label="Size" value={f.size} onChange={e => f.setSize(e.target.value)} className="border border-slate-200 rounded-xl px-3 py-2 text-sm font-semibold"><option value="">All sizes</option>{f.sizes.map(s => <option key={s}>{s}</option>)}</select>
              <select aria-label="Finish" value={f.finish} onChange={e => f.setFinish(e.target.value)} className="border border-slate-200 rounded-xl px-3 py-2 text-sm font-semibold"><option value="">All finishes</option>{f.finishes.map(s => <option key={s}>{s}</option>)}</select>
              <select aria-label="Sort" value={f.sort} onChange={e => f.setSort(e.target.value as typeof f.sort)} className="border border-slate-200 rounded-xl px-3 py-2 text-sm font-semibold"><option value="featured">Featured first</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {f.shown.length === 0 && <p className="col-span-full text-center text-slate-500 py-12">No tiles match these filters.</p>}
              {f.shown.map(t => (
                <article key={t.id} className="group bg-white rounded-2xl sm:rounded-3xl border border-slate-200 shadow-sm hover:shadow-xl transition-shadow overflow-hidden flex flex-col">
                  <div className="relative aspect-square overflow-hidden bg-slate-100">
                    <img src={t.image} onError={fallback} alt={`${t.name} ${t.size} ${t.finish} tile`} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    {t.tag && <span className={`absolute top-3 left-3 text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider rounded-lg px-2.5 py-1 shadow ${t.tag === 'Sale' ? 'bg-orange-500 text-white' : t.tag === 'Imported' ? 'bg-slate-900 text-amber-300' : 'bg-emerald-600 text-white'}`}>{t.tag}</span>}
                    {!t.inStock && <span className="absolute inset-0 bg-white/70 grid place-items-center font-extrabold text-slate-900">Out of stock</span>}
                  </div>
                  <div className="p-4 sm:p-5 flex flex-col flex-1">
                    <h3 className="pf font-bold text-lg sm:text-xl text-slate-900">{t.name}</h3>
                    <p className="text-xs sm:text-sm text-slate-500 mt-1">{t.size} · {t.finish}</p>
                    <p className="text-xs text-slate-400 mt-0.5">{t.material} · {t.brand}</p>
                    <div className="mt-auto pt-4 flex items-center justify-between gap-2">
                      <span className="bg-emerald-50 text-emerald-800 rounded-lg px-2.5 py-1.5 text-xs sm:text-sm font-extrabold">{rs(t.price)}<span className="font-semibold text-emerald-700/70"> /sq ft</span></span>
                      <a href={quote(t)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-emerald-700 font-extrabold text-sm">Quote <ArrowRight className="w-4 h-4" /></a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
            {f.list.length > 12 && !f.showAll && <div className="text-center mt-10"><button onClick={() => f.setShowAll(true)} className="px-6 py-3 rounded-xl border-2 border-emerald-600 text-emerald-700 font-extrabold">Show all {f.list.length} designs</button></div>}
          </div>
        </section>

        {/* ---------- estimator */}
        <section id="calculator" className="py-20 bg-slate-950 text-white scroll-mt-20" aria-label="Tile calculator">
          <div className="max-w-6xl mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto mb-10">
              <Pill amber>Transparent pricing & estimator</Pill>
              <h2 className="pf font-black text-3xl sm:text-5xl mt-5">Tile Box & Cost Estimator for {city}</h2>
              <p className="text-slate-400 mt-4">Enter your room size. We add 10% for cutting (15% for diagonal) and round up to full boxes, the way tile fixers order.</p>
            </div>
            <div className="rounded-3xl bg-gradient-to-br from-slate-900 to-[#04261c] border border-white/10 p-5 sm:p-8 grid lg:grid-cols-2 gap-8">
              <div className="space-y-5">
                <div className="grid grid-cols-2 gap-3" role="group" aria-label="Surface">
                  {(['floor', 'wall'] as const).map(m => <button key={m} aria-pressed={c.mode === m} onClick={() => c.setMode(m)} className={`py-3 rounded-xl font-extrabold uppercase tracking-wider text-sm border ${c.mode === m ? 'bg-emerald-600 border-emerald-500 shadow-lg shadow-emerald-600/30' : 'border-white/15 text-slate-300'}`}>{m === 'floor' ? 'Floor' : 'Wall'}</button>)}
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <label className="text-sm text-slate-400 font-semibold">Length (ft)<input type="number" min={1} value={c.len} onChange={e => c.setLen(+e.target.value)} className="mt-1.5 w-full rounded-xl bg-slate-950 border border-white/15 px-4 py-3 text-white font-bold focus:border-emerald-500 outline-none" /></label>
                  <label className="text-sm text-slate-400 font-semibold">{c.mode === 'floor' ? 'Width' : 'Height'} (ft)<input type="number" min={1} value={c.wid} onChange={e => c.setWid(+e.target.value)} className="mt-1.5 w-full rounded-xl bg-slate-950 border border-white/15 px-4 py-3 text-white font-bold focus:border-emerald-500 outline-none" /></label>
                </div>
                <label className="block text-sm text-slate-400 font-semibold">Tile design<select value={c.calcTile?.id} onChange={e => c.setTileId(e.target.value)} className="mt-1.5 w-full rounded-xl bg-slate-950 border border-white/15 px-4 py-3 text-white font-semibold focus:border-emerald-500 outline-none">{tiles.map(t => <option key={t.id} value={t.id}>{t.name} · {t.size} · {rs(t.price)}/sq ft</option>)}</select></label>
                <div className="grid grid-cols-2 gap-3" role="group" aria-label="Layout">
                  {(['straight', 'diagonal'] as const).map(m => <button key={m} aria-pressed={c.layout === m} onClick={() => c.setLayout(m)} className={`py-3 rounded-xl font-bold text-sm border ${c.layout === m ? 'bg-white text-slate-900 border-white' : 'border-white/15 text-slate-300'}`}>{m === 'straight' ? 'Straight (+10%)' : 'Diagonal (+15%)'}</button>)}
                </div>
              </div>
              <div className="space-y-4">
                <div className="rounded-2xl bg-slate-950/70 border border-white/10 p-5 space-y-3 text-sm">
                  {[['Room area', `${c.area.toFixed(0)} sq ft`], ['With cutting allowance', `${c.withWaste.toFixed(0)} sq ft`], ['One box covers', `${c.perBox} sq ft`], ['Rate', `${rs(c.calcTile?.price || 0)} / sq ft`]].map(([k, v]) => (
                    <div key={k} className="flex justify-between"><span className="text-slate-400">{k}</span><span className="font-bold">{v}</span></div>
                  ))}
                </div>
                <div className="rounded-2xl bg-gradient-to-br from-emerald-600 to-teal-700 p-6 shadow-xl shadow-emerald-900/40" aria-live="polite">
                  <div className="text-xs font-extrabold uppercase tracking-wider text-emerald-100">You need</div>
                  <div className="pf font-black text-5xl sm:text-6xl mt-1">{c.boxes} boxes</div>
                  <div className="mt-2 text-emerald-50 font-semibold">Estimated tile cost: <span className="text-amber-300 font-extrabold">{rs(c.cost)}</span></div>
                  <a href={waLink(c.calcMessage)} target="_blank" rel="noopener noreferrer" className="mt-5 flex items-center justify-center gap-2 w-full py-4 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 font-extrabold uppercase tracking-wider text-sm"><MessageCircle className="w-5 h-5" />Claim WhatsApp price quote</a>
                </div>
                <p className="text-xs text-slate-500">Estimate only. Box sizes vary by brand. Adhesive, grout and labour not included.</p>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- showroom feature */}
        <section id="showroom" className="py-20 bg-slate-50 scroll-mt-20" aria-label="Showroom">
          <div className="max-w-7xl mx-auto px-4">
            <div className="bg-white rounded-[2rem] border border-slate-200 shadow-sm p-5 sm:p-10 grid lg:grid-cols-2 gap-10 items-center">
              <div className="grid grid-cols-2 gap-3">
                <img src={TPHOTO(SCENES.showroom2, 900, 600)} onError={fallback} alt={`${shop.name} showroom, ${city}`} loading="lazy" className="col-span-2 w-full h-60 object-cover rounded-2xl" />
                <img src={TPHOTO(SCENES.bath, 500, 400)} onError={fallback} alt={`Bathroom tile display in ${city}`} loading="lazy" className="w-full h-36 object-cover rounded-2xl" />
                <img src={TPHOTO(SCENES.kitchen2, 500, 400)} onError={fallback} alt={`Kitchen tile display in ${city}`} loading="lazy" className="w-full h-36 object-cover rounded-2xl" />
              </div>
              <div>
                <Pill>Visit the showroom</Pill>
                <h2 className="pf font-black text-3xl sm:text-5xl text-slate-900 mt-5">Visit Our Tile Showroom in {city}</h2>
                <p className="text-slate-600 mt-4 leading-relaxed">At {shop.name}, full-size panels of floor, wall and bathroom tiles are laid out side by side under real lighting. Bring your house plan or a photo of your room and our team will shortlist designs that fit your budget.</p>
                <ul className="grid sm:grid-cols-2 gap-3 mt-6">
                  {['Full-size display panels', 'Same-day stock check', 'Layout & border advice', 'Safe loading and delivery'].map(t => <li key={t} className="flex items-center gap-2 text-sm font-semibold text-slate-700"><CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />{t}</li>)}
                </ul>
                <div className="mt-6 space-y-2 text-sm">
                  <p className="flex items-start gap-2"><MapPin className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />{shop.address}</p>
                  <p className="flex items-start gap-2"><Clock className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />{shop.timings}</p>
                </div>
                <a href={`https://maps.google.com/?q=${encodeURIComponent(`${shop.name}, ${shop.address}`)}`} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-slate-900 text-white font-bold hover:bg-slate-800"><MapPin className="w-4 h-4" />Get directions</a>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- brands */}
        <section className="py-16 bg-white" aria-label="Brands">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <Pill>Brands we stock</Pill>
            <h2 className="pf font-black text-3xl sm:text-4xl text-slate-900 mt-5">Pakistani & Imported Tile Brands at {shop.name}</h2>
            <div className="flex flex-wrap justify-center gap-3 mt-8">
              {brands.map(b => <div key={b.name} className="px-5 py-3 rounded-2xl border border-slate-200 bg-slate-50"><span className="pf font-bold text-lg text-slate-900">{b.name}</span><span className="block text-[11px] font-bold uppercase tracking-wider text-emerald-700">{b.origin}</span></div>)}
            </div>
          </div>
        </section>

        {/* ---------- journey */}
        <section className="py-20 bg-gradient-to-b from-slate-950 to-[#04261c] text-white" aria-label="How it works">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <Pill dark>Simple buying process</Pill>
              <h2 className="pf font-black text-3xl sm:text-5xl mt-5">From Design to Delivery in {city}</h2>
              <p className="text-slate-400 mt-4">No guesswork and no wasted boxes, from choosing a tile to fixing it on site.</p>
            </div>
            <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {[[Palette, 'Choose your design', 'Browse online or visit the showroom and shortlist your favourites.'], [Ruler, 'Get exact quantity', 'Send room sizes and we work out boxes, borders and adhesive.'], [Truck, 'Delivery to your site', `Careful loading and delivery anywhere in ${city}.`], [Hammer, 'Fixing support', 'We connect you with trusted tile fixers and advise on layout.']].map(([I, t, d], i) => {
                const Icon = I as typeof Palette;
                return (
                  <li key={t as string} className="rounded-2xl bg-white/5 border border-white/10 p-6">
                    <div className="flex items-center justify-between"><span className="w-12 h-12 rounded-xl bg-emerald-500/15 text-emerald-400 grid place-items-center"><Icon className="w-6 h-6" /></span><span className="pf font-black text-3xl text-white/20">0{i + 1}</span></div>
                    <h3 className="font-extrabold text-lg mt-5">{t as string}</h3>
                    <p className="text-sm text-slate-400 mt-2">{d as string}</p>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        {/* ---------- dealer card */}
        <section className="py-20 bg-white" aria-label="About the shop">
          <div className="max-w-7xl mx-auto px-4">
            <div className="rounded-[2rem] bg-gradient-to-br from-slate-950 via-slate-900 to-[#04261c] text-white p-6 sm:p-12 grid lg:grid-cols-5 gap-10 items-center">
              <div className="lg:col-span-2">
                <Pill amber><Award className="w-3.5 h-3.5" />Trusted local dealer</Pill>
                <div className="w-24 h-24 rounded-2xl mt-6 bg-slate-950 border-2 border-emerald-500 grid place-items-center shadow-lg shadow-emerald-500/20"><Package className="w-11 h-11 text-amber-400" /></div>
                <h3 className="pf font-black text-3xl mt-6">{shop.name}</h3>
                <p className="text-emerald-400 font-bold mt-1">Tiles & Sanitary Showroom</p>
                <p className="text-slate-400 text-sm mt-1">{shop.address}</p>
              </div>
              <div className="lg:col-span-3">
                <h2 className="pf font-black text-3xl sm:text-4xl">Why {city} Homeowners & Builders Trust Us</h2>
                <p className="text-slate-300 mt-4">With <span className="text-amber-300 font-bold">{shop.years} years</span> supplying homes, offices and construction sites, {shop.name} is known in {city} for honest rates and stock you can count on.</p>
                <div className="grid sm:grid-cols-2 gap-3 mt-6">
                  {[[Store, 'Showroom', shop.address], [Clock, 'Timings', shop.timings], [Truck, 'Delivery', `All over ${city}${areas ? ' & nearby towns' : ''}`], [ShieldCheck, 'Returns', 'Sealed extra boxes within 7 days']].map(([I, t, d]) => {
                    const Icon = I as typeof Store;
                    return <div key={t as string} className="rounded-xl bg-white/5 border border-white/10 p-4"><div className="flex items-center gap-2 font-bold"><Icon className="w-4 h-4 text-emerald-400" />{t as string}</div><div className="text-sm text-slate-400 mt-1">{d as string}</div></div>;
                  })}
                </div>
                <a href={waLink(`Assalam o Alaikum ${shop.name}, I want to visit the showroom.`)} target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-600 font-extrabold hover:bg-emerald-700"><MessageCircle className="w-5 h-5" />Talk to the showroom on WhatsApp</a>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- reviews */}
        <section className="py-20 bg-slate-50" aria-label="Reviews">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <Pill>Customer reviews</Pill>
              <h2 className="pf font-black text-3xl sm:text-5xl text-slate-900 mt-5">What {city} Customers Say</h2>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                ['Ahmed Raza', areas?.local[0] || city, 'Whole house', 'We bought tiles for our whole house here. They worked out exact boxes for every room, so nothing was wasted, and delivery came on the promised day.'],
                ['Sana Malik', areas?.local[2] || city, 'Bathroom renovation', 'Huge variety of bathroom tiles. Seeing full-size panels helped us choose, and prices were better than two other shops we visited.'],
                ['Engr. Bilal Khan', areas?.local[3] || city, 'Contractor', 'I order regularly for my sites. Fair contractor rates, reliable stock, and they reply on WhatsApp quickly even late in the evening.'],
              ].map(([n, w, k, t]) => (
                <figure key={n} className="bg-white rounded-3xl border border-slate-200 p-7 shadow-sm flex flex-col">
                  <div className="flex gap-1 text-amber-400" aria-label="5 out of 5 stars">{[0, 1, 2, 3, 4].map(i => <Star key={i} className="w-5 h-5 fill-current" />)}</div>
                  <blockquote className="italic text-slate-700 mt-4 flex-1">“{t}”</blockquote>
                  <figcaption className="flex items-center justify-between gap-2 mt-6 pt-4 border-t border-slate-100">
                    <span><b className="block text-slate-900 text-sm">{n} ({w})</b><span className="text-xs text-slate-500">{k}</span></span>
                    <span className="text-xs font-extrabold text-emerald-700 bg-emerald-50 rounded-lg px-2.5 py-1">✓ Verified Buyer</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- areas */}
        <section className="py-20 bg-white" aria-label="Delivery areas">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <Pill>Delivery coverage</Pill>
            <h2 className="pf font-black text-3xl sm:text-5xl text-slate-900 mt-5">Tile Delivery Across {city}{areas ? ' & Nearby Towns' : ''}</h2>
            <p className="text-slate-500 mt-4 max-w-2xl mx-auto">{shop.name} delivers to homes, offices and construction sites in <strong className="text-slate-800">{city}</strong>{areas ? ' and the areas below' : ''}. Share your location on WhatsApp for the delivery charge.</p>
            <div className="flex flex-wrap justify-center gap-2.5 mt-8">
              <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-emerald-600 text-white text-sm font-bold"><Store className="w-4 h-4" />{city} (showroom)</span>
              {areas?.local.map(a => <span key={a} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-slate-100 text-slate-700 text-sm font-semibold"><MapPin className="w-4 h-4 text-emerald-600" />{a}</span>)}
              {areas?.nearby.map(([a, km]) => <span key={a} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-slate-200 text-slate-700 text-sm font-semibold"><Truck className="w-4 h-4 text-amber-500" />{a} · {km} km</span>)}
            </div>
          </div>
        </section>

        {/* ---------- faq */}
        <section id="faq" className="py-20 bg-slate-50 scroll-mt-20" aria-label="FAQ">
          <div className="max-w-3xl mx-auto px-4">
            <div className="text-center mb-10"><Pill>Questions & answers</Pill><h2 className="pf font-black text-3xl sm:text-5xl text-slate-900 mt-5">Tiles in {city}: Common Questions</h2></div>
            <div className="space-y-3">
              {faqs.map((q, i) => (
                <div key={q.q} className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
                  <button className="w-full flex items-center justify-between gap-4 p-5 text-left" aria-expanded={openFaq === i} onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                    <h3 className="font-bold text-slate-900">{q.q}</h3>{openFaq === i ? <ChevronUp className="w-5 h-5 text-emerald-600 shrink-0" /> : <ChevronDown className="w-5 h-5 text-emerald-600 shrink-0" />}
                  </button>
                  <p className={`px-5 pb-5 text-slate-600 text-sm leading-relaxed ${openFaq === i ? '' : 'hidden'}`}>{q.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- contact */}
        <section id="contact" className="py-20 bg-slate-950 text-white scroll-mt-20" aria-label="Contact">
          <div className="max-w-6xl mx-auto px-4 grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <Pill amber>Free quote in minutes</Pill>
              <h2 className="pf font-black text-3xl sm:text-5xl mt-5">Get a Free Tile Quote in {city}</h2>
              <p className="text-slate-400 mt-4">Tell us what you're tiling and we'll reply on WhatsApp with designs and today's prices.</p>
              <div className="mt-6 space-y-3">
                <a href={tel} className="flex items-center gap-3 font-bold"><span className="w-10 h-10 rounded-xl bg-white/10 grid place-items-center"><Phone className="w-5 h-5 text-amber-400" /></span>{shop.phone}</a>
                <p className="flex items-center gap-3"><span className="w-10 h-10 rounded-xl bg-white/10 grid place-items-center shrink-0"><MapPin className="w-5 h-5 text-amber-400" /></span>{shop.address}</p>
              </div>
            </div>
            <div className="rounded-3xl bg-slate-900 border border-white/10 p-6 sm:p-8">
              {contact.sent ? (
                <div className="text-center py-8"><CheckCircle2 className="w-14 h-14 mx-auto text-emerald-400" /><p className="pf font-black text-2xl mt-4">Thank you, {contact.form.name.split(' ')[0]}!</p><p className="text-slate-400 mt-2 text-sm">Your request was sent. If WhatsApp did not open, call {shop.phone}.</p></div>
              ) : (
                <form onSubmit={contact.submit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <label className="text-sm text-slate-400 font-semibold">Your name<input required value={contact.form.name} onChange={e => contact.setForm({ ...contact.form, name: e.target.value })} className="mt-1.5 w-full rounded-xl bg-slate-950 border border-white/15 px-4 py-3 text-white focus:border-emerald-500 outline-none" /></label>
                    <label className="text-sm text-slate-400 font-semibold">Phone / WhatsApp<input required inputMode="tel" value={contact.form.phone} onChange={e => contact.setForm({ ...contact.form, phone: e.target.value })} className="mt-1.5 w-full rounded-xl bg-slate-950 border border-white/15 px-4 py-3 text-white focus:border-emerald-500 outline-none" /></label>
                  </div>
                  <label className="block text-sm text-slate-400 font-semibold">I need<select value={contact.form.need} onChange={e => contact.setForm({ ...contact.form, need: e.target.value })} className="mt-1.5 w-full rounded-xl bg-slate-950 border border-white/15 px-4 py-3 text-white focus:border-emerald-500 outline-none">{NEEDS.map(o => <option key={o}>{o}</option>)}</select></label>
                  <label className="block text-sm text-slate-400 font-semibold">Room size or details (optional)<textarea rows={3} value={contact.form.message} onChange={e => contact.setForm({ ...contact.form, message: e.target.value })} placeholder="e.g. 2 bathrooms, 8x6 ft each" className="mt-1.5 w-full rounded-xl bg-slate-950 border border-white/15 px-4 py-3 text-white focus:border-emerald-500 outline-none" /></label>
                  <button type="submit" className="w-full flex items-center justify-center gap-2 py-4 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 font-extrabold uppercase tracking-wider text-sm"><MessageCircle className="w-5 h-5" />Send on WhatsApp</button>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-black text-slate-400 text-sm pt-14 pb-28">
        <div className="max-w-7xl mx-auto px-4 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div><p className="pf font-bold text-xl text-white">{shop.name}</p><p className="mt-3">{h1}. Floor, wall, bathroom, kitchen and outdoor tiles from Pakistani and imported brands.</p></div>
          <div><p className="text-white font-bold mb-3">Tiles in {city}</p><ul className="space-y-2">{SPACES.map(s => <li key={s.key}>{s.title}</li>)}</ul></div>
          <div><p className="text-white font-bold mb-3">Areas we serve</p><ul className="space-y-2">{[city, ...(areas?.local.slice(0, 5) || [])].map(a => <li key={a}>{a}</li>)}</ul></div>
          <div><p className="text-white font-bold mb-3">Contact</p><ul className="space-y-2"><li>{shop.address}</li><li><a href={tel}>{shop.phone}</a></li><li>{shop.timings}</li></ul></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 mt-10 pt-6 border-t border-white/10 flex flex-wrap justify-between gap-3 text-xs"><span>© {new Date().getFullYear()} {shop.name}, {city}.</span><a href="#admin" className="hover:text-white">Admin login</a></div>
      </footer>

      <a href={waLink(`Assalam o Alaikum ${shop.name}`)} target="_blank" rel="noopener noreferrer" className="fixed bottom-5 right-5 z-50 flex items-center gap-2 px-5 py-3.5 rounded-full bg-emerald-600 text-white font-extrabold shadow-2xl shadow-emerald-600/40 border-2 border-white/80 hover:bg-emerald-700"><MessageCircle className="w-6 h-6" /><span className="hidden sm:inline">WhatsApp Quote</span></a>
    </div>
  );
};
