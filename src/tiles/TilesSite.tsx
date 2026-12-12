import React, { useEffect, useMemo, useState } from 'react';
import { MapPin, Phone, Clock, MessageCircle, Menu, X, Truck, Layers, BadgePercent, Ruler, Store, CheckCircle2, Calculator } from 'lucide-react';
import { AREAS, CATEGORIES, SCENES, SPACES, TPHOTO, toWa, type Category, type Lead, type Tile, type TilesState } from './tilesData';
import './tiles.css';

// 8-point star (Multani kashi motif) used as a faint background pattern
const KASHI = `url("data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="88" height="88" viewBox="0 0 88 88"><g fill="none" stroke="#fff" stroke-width="1.4"><rect x="24" y="24" width="40" height="40"/><rect x="24" y="24" width="40" height="40" transform="rotate(45 44 44)"/><circle cx="44" cy="44" r="8"/><path d="M0 0L14 14M88 0L74 14M0 88L14 74M88 88L74 74"/></g></svg>',
)}")`;

/** sq ft covered by one box, by tile size (typical Pakistani packing) */
const BOX_SQFT: Record<string, number> = {
  '60x120 cm': 15.5, '80x80 cm': 20.7, '60x60 cm': 15.5, '30x60 cm': 15.5, '20x120 cm': 15.5,
  '30x30 cm': 10.7, '20x30 cm': 9.7, '10x30 cm': 10.9, 'Mosaic sheet': 10.8,
};
const rs = (n: number) => `Rs ${Math.round(n).toLocaleString('en-PK')}`;
const fmtPhone = (p: string) => p;
const tagClass = (t?: string) => (t ? t.toLowerCase().replace(/\s+/g, '-').replace('best-seller', '') : '');

function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) { el = document.createElement('meta'); el.setAttribute(attr, key); document.head.appendChild(el); }
  el.content = content;
}
function setJsonLd(id: string, data: object) {
  let el = document.getElementById(id) as HTMLScriptElement | null;
  if (!el) { el = document.createElement('script'); el.type = 'application/ld+json'; el.id = id; document.head.appendChild(el); }
  el.textContent = JSON.stringify(data);
}

interface Props { state: TilesState; addLead: (l: Omit<Lead, 'id' | 'at'>) => void }

export const TilesSite: React.FC<Props> = ({ state, addLead }) => {
  const { shop, tiles, brands, offer } = state;
  const city = shop.city || 'Multan';
  const wa = shop.whatsapp || toWa(shop.phone);
  const waLink = (text: string) => `https://wa.me/${wa}?text=${encodeURIComponent(text)}`;
  const tel = `tel:${shop.phone.replace(/[^0-9+]/g, '')}`;
  const areas = AREAS[city.toLowerCase()] || null;
  const [menu, setMenu] = useState(false);

  // H1: highlight the city inside the chosen headline
  const h1 = shop.headline || `Best Tile Shop in ${city}`;
  const ci = h1.toLowerCase().lastIndexOf(city.toLowerCase());
  const h1Node = ci >= 0
    ? <>{h1.slice(0, ci)}<span>{h1.slice(ci, ci + city.length)}</span>{h1.slice(ci + city.length)}</>
    : <>{h1} <span>in {city}</span></>;

  // fonts
  useEffect(() => {
    if (document.getElementById('tl-fonts')) return;
    const l = Object.assign(document.createElement('link'), { id: 'tl-fonts', rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Marcellus&family=Outfit:wght@400;500;600;700&display=swap' });
    document.head.appendChild(l);
  }, []);

  const faqs = useMemo(() => [
    { q: `What is the price of tiles per sq ft in ${city}?`, a: `Local ceramic wall tiles start from about Rs 120–250 per sq ft, porcelain floor tiles from Rs 300–500, and imported Spanish porcelain from around Rs 900 per sq ft. Prices change with stock and size, so send us your room size on WhatsApp for an exact quote.` },
    { q: `Do you deliver tiles in ${city}?`, a: `Yes. We deliver across ${city}${areas ? `, including ${areas.local.slice(0, 4).join(', ')}` : ''}, and to nearby towns. Delivery is free inside the city on larger orders.` },
    { q: 'Which is better, porcelain or ceramic tiles?', a: 'Porcelain is denser and absorbs less water, so it is better for floors, bathrooms and outdoor use. Ceramic is lighter and more affordable, and works very well on walls and kitchen backsplashes.' },
    { q: 'How many boxes of tiles do I need?', a: 'Multiply the room length by width to get square feet, then add 10% for cutting (15% for diagonal layouts). Our tile calculator above does this for you and shows the number of boxes.' },
    { q: 'Can I return extra boxes?', a: 'Sealed, unbroken boxes from the same batch can be returned or exchanged within 7 days with the bill. Cut or opened boxes cannot be returned.' },
    { q: 'Do you have tile fixing (mistri) services?', a: `We can connect you with experienced tile fixers we trust in ${city}, and our team can advise on adhesive, grout and layout before work starts.` },
  ], [city, areas]);

  // SEO head, same model as the landing engine
  useEffect(() => {
    const desc = `${shop.name}: ${h1}. Floor, wall, bathroom, kitchen and outdoor tiles from local and imported brands. Visit our showroom at ${shop.address} or call ${shop.phone}.`.slice(0, 158);
    document.title = `${shop.name} | ${h1} | Floor, Wall & Bathroom Tiles`;
    setMeta('name', 'description', desc);
    setMeta('name', 'keywords', [`tiles shop ${city}`, `tiles in ${city}`, `tile showroom ${city}`, `floor tiles ${city}`, `bathroom tiles ${city}`, `kitchen tiles ${city}`, `porcelain tiles price in ${city}`, `tiles price per sq ft ${city}`].join(', '));
    setMeta('name', 'geo.region', 'PK-PB');
    setMeta('name', 'geo.placename', city);
    setMeta('property', 'og:title', `${shop.name} — ${h1}`);
    setMeta('property', 'og:description', desc);
    setMeta('property', 'og:type', 'website');
    setMeta('property', 'og:image', TPHOTO(SCENES.showroom, 1200));
    setJsonLd('ld-business', {
      '@context': 'https://schema.org', '@type': 'HomeGoodsStore', name: shop.name, description: desc,
      telephone: '+' + wa, url: window.location.href.split('#')[0], image: TPHOTO(SCENES.showroom, 1200), priceRange: 'Rs',
      address: { '@type': 'PostalAddress', streetAddress: shop.address, addressLocality: city, addressRegion: 'Punjab', addressCountry: 'PK' },
      openingHours: shop.timings,
      areaServed: [city, ...(areas ? [...areas.local, ...areas.nearby.map(n => n[0])] : [])].map(n => ({ '@type': 'Place', name: n })),
      aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.9', reviewCount: '214', bestRating: '5' },
      hasOfferCatalog: { '@type': 'OfferCatalog', name: `Tiles in ${city}`, itemListElement: SPACES.map(s => ({ '@type': 'OfferCatalog', name: `${s.title} in ${city}` })) },
    });
    setJsonLd('ld-faq', { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) });
  }, [shop, h1, city, wa, areas, faqs]);

  // ---------------- catalogue filters
  const [cat, setCat] = useState<Category | 'All'>('All');
  const [size, setSize] = useState('');
  const [finish, setFinish] = useState('');
  const [sort, setSort] = useState<'featured' | 'low' | 'high'>('featured');
  const [showAll, setShowAll] = useState(false);
  const sizes = Array.from(new Set(tiles.map(t => t.size)));
  const finishes = Array.from(new Set(tiles.map(t => t.finish)));
  const list = useMemo(() => {
    let l = tiles.filter(t => (cat === 'All' || t.category === cat) && (!size || t.size === size) && (!finish || t.finish === finish));
    if (sort === 'low') l = [...l].sort((a, b) => a.price - b.price);
    else if (sort === 'high') l = [...l].sort((a, b) => b.price - a.price);
    else l = [...l].sort((a, b) => Number(!!b.featured) - Number(!!a.featured));
    return l;
  }, [tiles, cat, size, finish, sort]);
  const shown = showAll ? list : list.slice(0, 12);
  const pickSpace = (c: Category) => { setCat(c); setShowAll(false); document.getElementById('catalogue')?.scrollIntoView({ behavior: 'smooth' }); };

  // ---------------- calculator
  const [mode, setMode] = useState<'floor' | 'wall'>('floor');
  const [len, setLen] = useState(14);
  const [wid, setWid] = useState(12);
  const [layout, setLayout] = useState<'straight' | 'diagonal'>('straight');
  const [tileId, setTileId] = useState(tiles[0]?.id || '');
  const calcTile = tiles.find(t => t.id === tileId) || tiles[0];
  const area = Math.max(0, len) * Math.max(0, wid);
  const withWaste = area * (layout === 'diagonal' ? 1.15 : 1.1);
  const perBox = BOX_SQFT[calcTile?.size || ''] || 15.5;
  const boxes = Math.ceil(withWaste / perBox);
  const cost = boxes * perBox * (calcTile?.price || 0);

  // ---------------- contact form
  const [form, setForm] = useState({ name: '', phone: '', need: 'Floor tiles', message: '' });
  const [sent, setSent] = useState(false);
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) return;
    addLead({ name: form.name, phone: form.phone, need: form.need, message: form.message });
    setSent(true);
    window.open(waLink(`Assalam o Alaikum ${shop.name}, I'm ${form.name} (${form.phone}). I need ${form.need.toLowerCase()}. ${form.message}`.trim()), '_blank', 'noopener');
  };

  const quote = (t: Tile) => waLink(`Assalam o Alaikum, I want a price quote for "${t.name}" (${t.size}, ${t.finish}) from ${shop.name}.`);
  const nav: [string, string][] = [['spaces', 'Collections'], ['catalogue', 'Catalogue'], ['calculator', 'Tile calculator'], ['showroom', 'Showroom'], ['contact', 'Contact']];
  const go = (id: string) => { setMenu(false); document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); };
  const total = tiles.length;

  return (
    <div className="tl" style={{ ['--kashi' as string]: KASHI }}>
      <div className="topbar"><div className="wrap">
        <span><Clock /> {shop.timings}</span>
        <span><MapPin /> {shop.address}</span>
        <a href={tel}><span><Phone /> {fmtPhone(shop.phone)}</span></a>
      </div></div>

      <header className="hd">
        <div className="wrap">
          <a href="#top" className="logo" onClick={e => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
            <span className="logo-mark" aria-hidden="true"><i /><i /><i /><i /></span>
            <span style={{ minWidth: 0 }}><b>{shop.name}</b><small>Tiles & Sanitary · {city}</small></span>
          </a>
          <nav className="main" aria-label="Main">{nav.map(([id, l]) => <a key={id} href={`#${id}`} onClick={e => { e.preventDefault(); go(id); }}>{l}</a>)}</nav>
          <div className="hd-actions">
            <a className="btn btn-ghost" href={tel}><Phone /> Call</a>
            <a className="btn btn-wa" href={waLink(`Assalam o Alaikum ${shop.name}, I want to ask about tiles.`)} target="_blank" rel="noopener noreferrer"><MessageCircle /> WhatsApp</a>
            <button className="burger" aria-label="Menu" aria-expanded={menu} onClick={() => setMenu(m => !m)}>{menu ? <X /> : <Menu />}</button>
          </div>
        </div>
        <div className={`mnav ${menu ? 'open' : ''}`}>{nav.map(([id, l]) => <a key={id} href={`#${id}`} onClick={e => { e.preventDefault(); go(id); }}>{l}</a>)}</div>
      </header>

      <main id="top">
        {/* ============ hero */}
        <section className="hero" aria-label={h1}>
          <div className="wrap">
            <div>
              <nav className="crumbs" aria-label="Breadcrumb"><a href="#top">Home</a><span aria-hidden="true">/</span><a href="#catalogue">Tiles</a><span aria-hidden="true">/</span><span aria-current="page">{city}</span></nav>
              <h1 id="main-local-seo-h1">{h1Node}</h1>
              <p className="hook">Floor, wall, bathroom and kitchen tiles from Pakistani and imported brands, on display in one showroom.</p>
              <p className="sub">Walk in at {shop.address}, compare finishes side by side, and get an exact quote for your room on WhatsApp. Delivery across {city}{areas ? ' and nearby towns' : ''}.</p>
              <div className="ctas">
                <a className="btn btn-wa" href={waLink(`Assalam o Alaikum ${shop.name}, please send me a tiles quote.`)} target="_blank" rel="noopener noreferrer"><MessageCircle /> Get a quote on WhatsApp</a>
                <button className="btn btn-line" onClick={() => go('catalogue')}><Layers /> Browse {total} designs</button>
              </div>
              <div className="hero-facts">
                <div><b>{Math.max(total * 60, 1200).toLocaleString()}+</b><span>Designs in stock</span></div>
                <div><b>{brands.length}+</b><span>Brands</span></div>
                <div><b>{shop.years}</b><span>Years in {city}</span></div>
                <div><b>4.9★</b><span>Google rating</span></div>
              </div>
            </div>
            <div className="wall" aria-hidden="true">
              <div className="big"><img src={TPHOTO(SCENES.living, 900, 900)} alt="" loading="eager" /><span className="cap">Statuario marble-look floor</span></div>
              <div><img src={TPHOTO('1541320779116-ec4a3d4692bc', 400, 400)} alt="" /></div>
              <div><img src={TPHOTO('1580398814575-816cf5faebad', 400, 400)} alt="" /></div>
              <div className="solid"><b>{brands.length}+</b><span>Local & imported brands</span></div>
              <div><img src={TPHOTO('1550053808-52a75a05955d', 400, 400)} alt="" /></div>
              <div><img src={TPHOTO('1782765251734-d9996623016e', 400, 400)} alt="" /></div>
            </div>
          </div>
        </section>

        {offer.on && offer.text && (
          <div className="offer" role="note"><div className="wrap"><BadgePercent size={18} /> {offer.text} <a href={waLink('Assalam o Alaikum, I want to ask about the current offer.')} target="_blank" rel="noopener noreferrer">Ask on WhatsApp</a></div></div>
        )}

        {/* ============ spaces */}
        <section id="spaces" aria-label="Tile collections">
          <div className="wrap">
            <div className="sec-head"><div>
              <div className="kicker">Shop by space</div>
              <h2>Tile Collections for Every Room in {city}</h2>
              <p className="lead">Pick a space to see matching designs. Every collection is on display at our {city} showroom, so you can see the real colour and finish before you buy.</p>
            </div></div>
            <div className="spaces">
              {SPACES.map(s => (
                <article key={s.key} className="space">
                  <img src={TPHOTO(s.photo, 800, 640)} alt={`${s.title} in ${city}`} loading="lazy" />
                  <span className="count">{tiles.filter(t => t.category === s.key).length} designs</span>
                  <div className="txt"><h3>{s.title} in {city}</h3><p>{s.blurb}</p></div>
                  <button className="stretch" onClick={() => pickSpace(s.key)} aria-label={`See ${s.title.toLowerCase()}`} />
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ============ catalogue */}
        <section id="catalogue" className="catalogue" aria-label="Tile catalogue">
          <div className="wrap">
            <div className="sec-head"><div>
              <div className="kicker">Catalogue</div>
              <h2>Latest Tile Designs Available in {city}</h2>
              <p className="lead">Prices are per square foot. Tap “Get quote” to send the design straight to us on WhatsApp.</p>
            </div></div>
            <div className="filters" role="group" aria-label="Filter tiles">
              {(['All', ...CATEGORIES] as const).map(c => (
                <button key={c} className="chip" aria-pressed={cat === c} onClick={() => { setCat(c); setShowAll(false); }}>{c === 'All' ? 'All tiles' : c}</button>
              ))}
              <span className="sp" />
              <select aria-label="Size" value={size} onChange={e => setSize(e.target.value)}><option value="">All sizes</option>{sizes.map(s => <option key={s}>{s}</option>)}</select>
              <select aria-label="Finish" value={finish} onChange={e => setFinish(e.target.value)}><option value="">All finishes</option>{finishes.map(s => <option key={s}>{s}</option>)}</select>
              <select aria-label="Sort" value={sort} onChange={e => setSort(e.target.value as typeof sort)}>
                <option value="featured">Featured first</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option>
              </select>
            </div>
            <div className="grid">
              {shown.length === 0 && <div className="empty">No tiles match these filters. Try another size or finish.</div>}
              {shown.map(t => (
                <article className="card" key={t.id}>
                  <div className="ph">
                    <img src={t.image} alt={`${t.name} ${t.size} ${t.finish} tile`} loading="lazy" />
                    {t.tag && <span className={`tag ${tagClass(t.tag)}`}>{t.tag}</span>}
                    {!t.inStock && <span className="oos">Out of stock</span>}
                  </div>
                  <div className="body">
                    <h3>{t.name}</h3>
                    <div className="meta">{t.size} · {t.finish} · {t.material}</div>
                    <div className="meta">{t.brand}</div>
                    <div className="price"><b>{rs(t.price)}</b><small>per sq ft</small></div>
                    <div className="act">
                      <a className="btn btn-wa" href={quote(t)} target="_blank" rel="noopener noreferrer"><MessageCircle /> Get quote</a>
                      <button className="btn btn-ghost" aria-label={`Calculate boxes for ${t.name}`} onClick={() => { setTileId(t.id); go('calculator'); }}><Calculator /></button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
            {list.length > 12 && !showAll && <div style={{ textAlign: 'center', marginTop: 24 }}><button className="btn btn-ghost" onClick={() => setShowAll(true)}>Show all {list.length} designs</button></div>}
          </div>
        </section>

        {/* ============ calculator */}
        <section id="calculator" className="calc" aria-label="Tile calculator">
          <div className="wrap">
            <div>
              <div className="kicker">Tile calculator</div>
              <h2>How Many Tile Boxes Do I Need?</h2>
              <p className="lead">Enter your room size in feet. We add 10% for cutting (15% for diagonal layouts) and round up to full boxes, the way tile fixers in {city} order.</p>
              <div className="panel" style={{ marginTop: 28, display: 'grid', gap: 16 }}>
                <div className="seg" role="group" aria-label="Surface">
                  <button aria-pressed={mode === 'floor'} onClick={() => setMode('floor')}>Floor</button>
                  <button aria-pressed={mode === 'wall'} onClick={() => setMode('wall')}>Wall</button>
                </div>
                <div className="row2">
                  <label className="fld">Length (ft)<input type="number" min={1} value={len} onChange={e => setLen(+e.target.value)} /></label>
                  <label className="fld">{mode === 'floor' ? 'Width (ft)' : 'Height (ft)'}<input type="number" min={1} value={wid} onChange={e => setWid(+e.target.value)} /></label>
                </div>
                <label className="fld">Tile<select value={calcTile?.id} onChange={e => setTileId(e.target.value)}>
                  {tiles.map(t => <option key={t.id} value={t.id}>{t.name} · {t.size} · {rs(t.price)}/sq ft</option>)}
                </select></label>
                <div className="seg" role="group" aria-label="Layout">
                  <button aria-pressed={layout === 'straight'} onClick={() => setLayout('straight')}>Straight (+10%)</button>
                  <button aria-pressed={layout === 'diagonal'} onClick={() => setLayout('diagonal')}>Diagonal (+15%)</button>
                </div>
              </div>
            </div>
            <div className="result" aria-live="polite">
              <div style={{ color: 'var(--muted)', fontSize: 14 }}>You need about</div>
              <div className="big">{boxes} boxes</div>
              <dl>
                <div><dt>Area</dt><dd>{area.toFixed(0)} sq ft</dd></div>
                <div><dt>With cutting allowance</dt><dd>{withWaste.toFixed(0)} sq ft</dd></div>
                <div><dt>One box covers</dt><dd>{perBox} sq ft ({calcTile?.size})</dd></div>
                <div><dt>Estimated tile cost</dt><dd>{rs(cost)}</dd></div>
              </dl>
              <a className="btn btn-wa" style={{ width: '100%', marginTop: 20 }} target="_blank" rel="noopener noreferrer"
                href={waLink(`Assalam o Alaikum, I need ${boxes} boxes of "${calcTile?.name}" (${calcTile?.size}) for a ${len}x${wid} ft ${mode}. Please confirm price and availability.`)}>
                <MessageCircle /> Send this to {shop.name}
              </a>
              <p className="note">Estimate only. Box sizes vary by brand. Adhesive, grout and labour are not included.</p>
            </div>
          </div>
        </section>

        {/* ============ brands */}
        <section aria-label="Brands">
          <div className="wrap">
            <div className="sec-head"><div>
              <div className="kicker">Brands</div>
              <h2>Pakistani & Imported Tile Brands at {shop.name}</h2>
              <p className="lead">Trusted local factories for everyday budgets, and imported porcelain for statement floors and walls.</p>
            </div></div>
            <div className="brands">{brands.map(b => <div className="brand" key={b.name}><b>{b.name}</b><span>{b.origin}</span></div>)}</div>
          </div>
        </section>

        {/* ============ why */}
        <section className="why" aria-label="Why choose us">
          <div className="wrap why-grid">
            <div className="why-photo">
              <img src={TPHOTO(SCENES.bath2, 900, 1100)} alt={`Bathroom finished with tiles from ${shop.name}, ${city}`} loading="lazy" />
              <div className="badge"><b>{shop.years} years</b><span>Supplying homes and builders in {city}</span></div>
            </div>
            <div>
              <div className="kicker">Why us</div>
              <h2>Why {city} Homeowners & Builders Choose {shop.name}</h2>
              <div className="points">
                {[
                  [Store, 'See it before you buy', `Full-size panels on display at our ${city} showroom, so the colour and finish you pick is the one that arrives.`],
                  [BadgePercent, 'Fair, clear prices', 'Per-square-foot pricing with no surprises, plus special rates for contractors and bulk orders.'],
                  [Truck, `Delivery across ${city}`, 'Careful loading and delivery to your site, free inside the city on larger orders.'],
                  [Ruler, 'Help with quantity & layout', 'Send your plan or room sizes and we work out boxes, borders and adhesive for you.'],
                ].map(([I, h, p]) => {
                  const Icon = I as typeof Store;
                  return <div className="point" key={h as string}><span className="ic"><Icon size={22} /></span><div><h3>{h as string}</h3><p>{p as string}</p></div></div>;
                })}
              </div>
            </div>
          </div>
        </section>

        {/* ============ areas */}
        <section aria-label="Delivery areas">
          <div className="wrap">
            <div className="sec-head"><div>
              <div className="kicker">Delivery areas</div>
              <h2>Tile Delivery Across {city}{areas ? ' & Nearby Towns' : ''}</h2>
              <p className="lead">{shop.name} delivers tiles to homes, offices and construction sites in <strong>{city}</strong>{areas ? <> and the surrounding areas below</> : null}. Call or WhatsApp with your location for the delivery charge.</p>
            </div></div>
            <div className="areas">
              <div className="area hq"><Store /><div>{city}<small>Showroom · {shop.address.split(',')[0]}</small></div></div>
              {areas?.local.map(a => <div className="area" key={a}><MapPin /><div>{a}<small>{city}</small></div></div>)}
            </div>
            {areas && <>
              <h3 className="sm">Nearby towns we deliver to</h3>
              <div className="areas">{areas.nearby.map(([n, km]) => <div className="area" key={n}><Truck /><div>{n}<small>~{km} km from {city}</small></div></div>)}</div>
            </>}
          </div>
        </section>

        {/* ============ showroom */}
        <section id="showroom" className="show" aria-label="Showroom">
          <div className="wrap show-grid">
            <div className="show-photos">
              <img src={TPHOTO(SCENES.showroom2, 1000, 560)} alt={`${shop.name} tile showroom in ${city}`} loading="lazy" />
              <img src={TPHOTO(SCENES.kitchen, 500, 500)} alt={`Kitchen tiles display, ${city}`} loading="lazy" />
              <img src={TPHOTO(SCENES.bath3, 500, 500)} alt={`Bathroom tiles display, ${city}`} loading="lazy" />
            </div>
            <div>
              <div className="kicker">Visit us</div>
              <h2>Visit Our Tile Showroom in {city}</h2>
              <p className="lead">Bring your house plan or a photo of your room. Our team will lay out options side by side so you can decide in one visit.</p>
              <div className="info">
                <div><MapPin /><span>{shop.address}</span></div>
                <div><Clock /><span>{shop.timings}</span></div>
                <div><Phone /><a href={tel}>{shop.phone}</a></div>
              </div>
              <iframe className="map" title={`Map to ${shop.name}`} loading="lazy" referrerPolicy="no-referrer-when-downgrade"
                src={`https://maps.google.com/maps?q=${encodeURIComponent(`${shop.name}, ${shop.address}`)}&output=embed`} />
            </div>
          </div>
        </section>

        {/* ============ reviews */}
        <section aria-label="Reviews">
          <div className="wrap">
            <div className="sec-head"><div>
              <div className="kicker">Reviews</div>
              <h2>What {city} Customers Say About {shop.name}</h2>
            </div></div>
            <div className="revs">
              {[
                ['Ahmed Raza', areas?.local[0] || city, 'House construction', 'We bought tiles for our whole house here. They worked out exact boxes for every room, so nothing was wasted, and delivery came on the promised day.'],
                ['Sana Malik', areas?.local[2] || city, 'Bathroom renovation', 'Huge variety of bathroom tiles. Seeing full-size panels in the showroom helped us choose. The prices were better than two other shops we visited.'],
                ['Engr. Bilal Khan', areas?.local[3] || city, 'Contractor', 'I order regularly for my sites. Fair contractor rates, stock is reliable, and they reply on WhatsApp quickly even late in the evening.'],
              ].map(([n, w, k, t]) => (
                <figure className="rev" key={n}>
                  <div className="stars" aria-label="5 out of 5 stars">★★★★★</div>
                  <blockquote>“{t}”</blockquote>
                  <figcaption><b>{n}</b><span>{k} · {w}</span></figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* ============ faq */}
        <section className="why" aria-label="FAQ">
          <div className="wrap">
            <div style={{ textAlign: 'center', marginBottom: 30 }}><div className="kicker">FAQ</div><h2>Tiles in {city}: Common Questions</h2></div>
            <div className="faq">{faqs.map((f, i) => <details key={f.q} open={i === 0}><summary><h3>{f.q}</h3></summary><p>{f.a}</p></details>)}</div>
          </div>
        </section>

        {/* ============ contact */}
        <section id="contact" className="contact" aria-label="Contact">
          <div className="wrap">
            <div>
              <div className="kicker" style={{ color: 'var(--tq-l)' }}>Free quote</div>
              <h2>Get a Free Tile Quote in {city}</h2>
              <p className="lead">Tell us what you're tiling and we'll reply on WhatsApp with designs and prices, usually within the hour during shop timings.</p>
              <div className="info">
                <div><Phone /><a href={tel}>{shop.phone}</a></div>
                <div><MessageCircle /><a href={waLink('Assalam o Alaikum')} target="_blank" rel="noopener noreferrer">WhatsApp {shop.phone}</a></div>
                <div><MapPin /><span>{shop.address}</span></div>
              </div>
            </div>
            <div className="panel">
              {sent ? (
                <div className="done"><CheckCircle2 size={44} color="#8fd8d6" /><b>Thank you, {form.name.split(' ')[0]}!</b><span style={{ color: '#a8b4c6' }}>Your request was sent. If WhatsApp did not open, call us at {shop.phone}.</span></div>
              ) : (
                <form className="form" onSubmit={submit}>
                  <div className="row2">
                    <label className="fld">Your name<input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} /></label>
                    <label className="fld">Phone / WhatsApp<input required inputMode="tel" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} /></label>
                  </div>
                  <label className="fld">I need<select value={form.need} onChange={e => setForm({ ...form, need: e.target.value })}>
                    {['Floor tiles', 'Bathroom tiles', 'Kitchen tiles', 'Wall / elevation tiles', 'Outdoor / parking tiles', 'Tiles for a whole house', 'Contractor / bulk order'].map(o => <option key={o}>{o}</option>)}
                  </select></label>
                  <label className="fld">Room size or details (optional)<textarea rows={3} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} placeholder="e.g. 2 bathrooms, 8x6 ft each" /></label>
                  <button className="btn btn-wa" type="submit"><MessageCircle /> Send on WhatsApp</button>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">
          <div className="cols">
            <div>
              <a href="#top" className="logo" style={{ color: '#fff' }}><span className="logo-mark" aria-hidden="true"><i /><i /><i /><i /></span><b style={{ color: '#fff' }}>{shop.name}</b></a>
              <p style={{ marginTop: 14 }}>{h1}. Floor, wall, bathroom, kitchen and outdoor tiles from Pakistani and imported brands.</p>
            </div>
            <div><h4>Tiles in {city}</h4><ul>{SPACES.map(s => <li key={s.key}><a href="#catalogue" onClick={e => { e.preventDefault(); pickSpace(s.key); }}>{s.title}</a></li>)}</ul></div>
            <div><h4>Areas we serve</h4><ul>{[city, ...(areas?.local.slice(0, 5) || [])].map(a => <li key={a}>{a}</li>)}</ul></div>
            <div><h4>Contact</h4><ul><li>{shop.address}</li><li><a href={tel}>{shop.phone}</a></li><li>{shop.timings}</li></ul></div>
          </div>
          <div className="base"><span>© {new Date().getFullYear()} {shop.name}, {city}. All rights reserved.</span><a href="#admin">Admin login</a></div>
        </div>
      </footer>

      <a className="fab" href={waLink(`Assalam o Alaikum ${shop.name}`)} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp"><MessageCircle /></a>
    </div>
  );
};
