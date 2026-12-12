import type React from 'react';
import { useEffect, useMemo, useState } from 'react';
import { AREAS, SCENES, SPACES, TPHOTO, toWa, type Category, type Lead, type Tile, type TilesState } from './tilesData';

/** Logic shared by both tile shop designs: SEO head, filters, calculator, quote form. */

export const BOX_SQFT: Record<string, number> = {
  '60x120 cm': 15.5, '80x80 cm': 20.7, '60x60 cm': 15.5, '30x60 cm': 15.5, '20x120 cm': 15.5,
  '30x30 cm': 10.7, '20x30 cm': 9.7, '10x30 cm': 10.9, 'Mosaic sheet': 10.8,
};
export const rs = (n: number) => `Rs ${Math.round(n).toLocaleString('en-PK')}`;
export const NEEDS = ['Floor tiles', 'Bathroom tiles', 'Kitchen tiles', 'Wall / elevation tiles', 'Outdoor / parking tiles', 'Tiles for a whole house', 'Contractor / bulk order'];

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

export function useTilesPage(state: TilesState, addLead: (l: Omit<Lead, 'id' | 'at'>) => void) {
  const { shop, tiles } = state;
  const city = shop.city || 'Multan';
  const wa = shop.whatsapp || toWa(shop.phone);
  const waLink = (text: string) => `https://wa.me/${wa}?text=${encodeURIComponent(text)}`;
  const tel = `tel:${shop.phone.replace(/[^0-9+]/g, '')}`;
  const areas = AREAS[city.toLowerCase()] || null;
  const h1 = shop.headline || `Best Tile Shop in ${city}`;

  const faqs = useMemo(() => [
    { q: `What is the price of tiles per sq ft in ${city}?`, a: `Local ceramic wall tiles start from about Rs 120–250 per sq ft, porcelain floor tiles from Rs 300–500, and imported Spanish porcelain from around Rs 900 per sq ft. Prices change with stock and size, so send us your room size on WhatsApp for an exact quote.` },
    { q: `Do you deliver tiles in ${city}?`, a: `Yes. We deliver across ${city}${areas ? `, including ${areas.local.slice(0, 4).join(', ')}` : ''}, and to nearby towns. Delivery is free inside the city on larger orders.` },
    { q: 'Which is better, porcelain or ceramic tiles?', a: 'Porcelain is denser and absorbs less water, so it is better for floors, bathrooms and outdoor use. Ceramic is lighter and more affordable, and works very well on walls and kitchen backsplashes.' },
    { q: 'How many boxes of tiles do I need?', a: 'Multiply the room length by width to get square feet, then add 10% for cutting (15% for diagonal layouts). Our tile calculator does this for you and shows the number of boxes.' },
    { q: 'Can I return extra boxes?', a: 'Sealed, unbroken boxes from the same batch can be returned or exchanged within 7 days with the bill. Cut or opened boxes cannot be returned.' },
    { q: 'Do you have tile fixing (mistri) services?', a: `We can connect you with experienced tile fixers we trust in ${city}, and our team can advise on adhesive, grout and layout before work starts.` },
  ], [city, areas]);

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

  // catalogue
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

  // calculator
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
  const calcMessage = `Assalam o Alaikum, I need ${boxes} boxes of "${calcTile?.name}" (${calcTile?.size}) for a ${len}x${wid} ft ${mode}. Please confirm price and availability.`;

  // quote form
  const [form, setForm] = useState({ name: '', phone: '', need: NEEDS[0], message: '' });
  const [sent, setSent] = useState(false);
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) return;
    addLead({ name: form.name, phone: form.phone, need: form.need, message: form.message });
    setSent(true);
    window.open(waLink(`Assalam o Alaikum ${shop.name}, I'm ${form.name} (${form.phone}). I need ${form.need.toLowerCase()}. ${form.message}`.trim()), '_blank', 'noopener');
  };
  const quote = (t: Tile) => waLink(`Assalam o Alaikum, I want a price quote for "${t.name}" (${t.size}, ${t.finish}) from ${shop.name}.`);
  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return {
    city, wa, waLink, tel, areas, h1, faqs, go, quote,
    filters: { cat, setCat, size, setSize, finish, setFinish, sort, setSort, showAll, setShowAll, sizes, finishes, list, shown },
    calc: { mode, setMode, len, setLen, wid, setWid, layout, setLayout, tileId, setTileId, calcTile, area, withWaste, perBox, boxes, cost, calcMessage },
    contact: { form, setForm, sent, submit },
  };
}
