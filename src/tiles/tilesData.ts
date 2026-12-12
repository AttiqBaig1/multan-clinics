/** Default content for the tile shop demo (Multan / Pakistan). The admin panel edits a copy of this. */

export const TPHOTO = (id: string, w = 1200, h?: number) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}${h ? `&h=${h}` : ''}&q=80`;

export const SCENES = {
  showroom: '1706629503571-c165023a7792',
  showroom2: '1706629503586-2731f65587ae',
  living: '1782803432396-e168aa0e54a1',
  living2: '1771371097061-3befd4b71b59',
  living3: '1708540084677-dc5838b37627',
  bath: '1701251786408-d0320ecaad8d',
  bath2: '1765745518673-b562b7304a53',
  bath3: '1584622650111-993a426fbf0a',
  kitchen: '1785535573676-5dafa00b3c8b',
  kitchen2: '1722605090433-41d1183a792d',
  kitchen3: '1772372043910-6127856f428d',
  outdoor: '1761637822930-fb1c1a3df94d',
  pavers: '1789586971877-04f24f2775ed',
  multani: '1709215375158-e612323aaf36',
};

export type Category = 'Floor' | 'Wall' | 'Bathroom' | 'Kitchen' | 'Outdoor' | 'Decor';
export const CATEGORIES: Category[] = ['Floor', 'Wall', 'Bathroom', 'Kitchen', 'Outdoor', 'Decor'];
export const FINISHES = ['Glossy', 'Matt', 'Satin', 'Rustic', 'Polished'];
export const SIZES = ['60x120 cm', '80x80 cm', '60x60 cm', '30x60 cm', '20x120 cm', '30x30 cm', '20x30 cm', '10x30 cm', 'Mosaic sheet'];

export interface Tile {
  id: string;
  name: string;
  brand: string;
  category: Category;
  size: string;
  finish: string;
  material: string;
  price: number;          // Rs per sq ft
  image: string;          // full URL or data: URL
  tag?: string;           // New, Best seller, Imported, Sale
  inStock: boolean;
  featured?: boolean;
}

const t = (id: string, name: string, brand: string, category: Category, size: string, finish: string, material: string, price: number, photo: string, extra: Partial<Tile> = {}): Tile =>
  ({ id, name, brand, category, size, finish, material, price, image: TPHOTO(photo, 700, 700), inStock: true, ...extra });

export const DEFAULT_TILES: Tile[] = [
  t('t1', 'Statuario Bianco', 'Spanish Import', 'Floor', '60x120 cm', 'Polished', 'Glazed porcelain', 1150, '1566041510394-cf7c8fe21800', { tag: 'Imported', featured: true }),
  t('t2', 'Nero Marquina', 'Spanish Import', 'Floor', '60x120 cm', 'Polished', 'Glazed porcelain', 1250, '1550053808-52a75a05955d', { tag: 'Imported', featured: true }),
  t('t3', 'Carrara Grey', 'Master', 'Floor', '60x60 cm', 'Glossy', 'Porcelain', 365, '1566305977571-5666677c6e98', { tag: 'Best seller', featured: true }),
  t('t4', 'Oak Plank', 'Stile', 'Floor', '20x120 cm', 'Matt', 'Wood-look porcelain', 420, '1580398814575-816cf5faebad', { featured: true }),
  t('t5', 'Herringbone Walnut', 'Stile', 'Floor', '20x120 cm', 'Matt', 'Wood-look porcelain', 460, '1580398425599-3cd49b289433'),
  t('t6', 'Terrazzo Speckle', 'Chinese Import', 'Floor', '60x60 cm', 'Matt', 'Porcelain', 390, '1774356599784-c7589417c134', { tag: 'New', featured: true }),
  t('t7', 'Cemento Grey', 'Oreal', 'Floor', '80x80 cm', 'Matt', 'Porcelain', 340, '1787602525716-3c36be37d5fb'),
  t('t8', 'Onyx Beige', 'Chinese Import', 'Wall', '60x120 cm', 'Polished', 'Glazed porcelain', 780, '1584354273341-3eb96574e5be', { tag: 'Imported' }),
  t('t9', 'Classic Subway White', 'Master', 'Kitchen', '10x30 cm', 'Glossy', 'Ceramic', 210, '1781445781804-dff17e05bd53', { tag: 'Best seller', featured: true }),
  t('t10', 'Verde Checker', 'Time', 'Kitchen', '20x30 cm', 'Glossy', 'Ceramic', 230, '1740351107849-f768c4d68df2'),
  t('t11', 'Sage Square', 'Time', 'Bathroom', '30x30 cm', 'Satin', 'Ceramic', 190, '1523350165414-082d792c4bcc'),
  t('t12', 'Aqua Mosaic', 'Chinese Import', 'Bathroom', 'Mosaic sheet', 'Glossy', 'Glass mosaic', 520, '1782765251734-d9996623016e', { tag: 'New', featured: true }),
  t('t13', 'Cobalt Glaze', 'Master', 'Bathroom', '30x60 cm', 'Glossy', 'Ceramic', 240, '1646997181412-d0432602a8c4'),
  t('t14', 'Multani Blue Floral', 'Handmade Multani', 'Decor', '20x30 cm', 'Glossy', 'Hand-painted ceramic', 650, '1541320779116-ec4a3d4692bc', { tag: 'Handmade', featured: true }),
  t('t15', 'Kashi Star', 'Handmade Multani', 'Decor', '20x30 cm', 'Glossy', 'Hand-painted ceramic', 690, '1709215375158-e612323aaf36', { tag: 'Handmade' }),
  t('t16', 'Moroccan Patchwork', 'Spanish Import', 'Decor', '20x30 cm', 'Matt', 'Cement-look porcelain', 560, '1647102256335-7a7370d99924', { tag: 'Imported' }),
  t('t17', 'Star Encaustic', 'Oreal', 'Floor', '60x60 cm', 'Matt', 'Cement-look porcelain', 410, '1703867110039-dc2ad34be121'),
  t('t18', 'Rhombus 3D White', 'Chinese Import', 'Wall', '30x60 cm', 'Matt', 'Ceramic', 330, '1580398562556-d33329a0f29b'),
  t('t19', 'Wave Relief', 'Chinese Import', 'Wall', '30x60 cm', 'Satin', 'Ceramic', 350, '1765556556784-7656ee0a1bd8'),
  t('t20', 'Grey Paver Block', 'Local', 'Outdoor', '20x30 cm', 'Rustic', 'Concrete paver', 120, '1789586971877-04f24f2775ed', { tag: 'Sale' }),
];

export const DEFAULT_BRANDS = [
  { name: 'Master', origin: 'Pakistan' },
  { name: 'Stile', origin: 'Pakistan' },
  { name: 'Oreal', origin: 'Pakistan' },
  { name: 'Time', origin: 'Pakistan' },
  { name: 'Spanish Import', origin: 'Spain' },
  { name: 'Chinese Import', origin: 'China' },
  { name: 'Handmade Multani', origin: 'Multan' },
];

export const SPACES: { key: Category; title: string; photo: string; blurb: string }[] = [
  { key: 'Floor', title: 'Floor Tiles', photo: SCENES.living, blurb: 'Large-format porcelain, marble-look and wood-look floors for lounges and bedrooms.' },
  { key: 'Bathroom', title: 'Bathroom Tiles', photo: SCENES.bath, blurb: 'Anti-slip floors, full-height wall tiles and mosaics for washrooms of every size.' },
  { key: 'Kitchen', title: 'Kitchen Tiles', photo: SCENES.kitchen, blurb: 'Stain-proof backsplash and floor tiles that wipe clean after daily cooking.' },
  { key: 'Wall', title: 'Wall & Elevation Tiles', photo: SCENES.living2, blurb: 'Feature walls, TV walls and 3D textures that make a room look finished.' },
  { key: 'Outdoor', title: 'Outdoor & Parking Tiles', photo: SCENES.outdoor, blurb: 'Heavy-duty pavers and rustic tiles for porches, car parking and lawns.' },
  { key: 'Decor', title: 'Multani & Designer Tiles', photo: SCENES.multani, blurb: 'Hand-painted Multani blue tiles and patterned designer pieces.' },
];

/** Multan neighbourhoods and nearby towns for the delivery / service-area section. */
export const AREAS: Record<string, { local: string[]; nearby: [string, number][] }> = {
  multan: {
    local: ['DHA Multan', 'Bosan Road', 'Gulgasht Colony', 'Multan Cantt', 'Model Town', 'Wapda Town', 'Shah Rukn-e-Alam Colony', 'Buch Villas', 'Mumtazabad', 'New Multan', 'Shalimar Colony', 'Royal Orchard'],
    nearby: [['Shujabad', 45], ['Muzaffargarh', 35], ['Khanewal', 55], ['Lodhran', 80], ['Jalalpur Pirwala', 95], ['Kabirwala', 70]],
  },
  lahore: {
    local: ['DHA Lahore', 'Bahria Town', 'Gulberg', 'Johar Town', 'Model Town', 'Wapda Town', 'Valencia', 'Askari', 'Cantt', 'Faisal Town'],
    nearby: [['Sheikhupura', 40], ['Kasur', 55], ['Muridke', 35], ['Raiwind', 40]],
  },
  bahawalpur: {
    local: ['Model Town A', 'Model Town B', 'Satellite Town', 'Shahdrah', 'Cantt', 'Baghdad-ul-Jadeed', 'DHA Bahawalpur'],
    nearby: [['Ahmedpur East', 50], ['Hasilpur', 95], ['Lodhran', 70], ['Yazman', 50]],
  },
  faisalabad: {
    local: ['D Ground', 'Peoples Colony', 'Madina Town', 'Canal Road', 'Jinnah Colony', 'Gulberg', 'Wapda City', 'Eden Valley'],
    nearby: [['Jaranwala', 40], ['Samundri', 45], ['Chak Jhumra', 25], ['Gojra', 60]],
  },
};

export interface ShopInfo {
  name: string; owner: string; phone: string; whatsapp: string; address: string; city: string;
  timings: string; headline: string; email: string; years: string;
}

export interface Offer { on: boolean; text: string }
export interface Lead { id: string; at: number; name: string; phone: string; need: string; message: string; done?: boolean }

export interface TilesState {
  shop: ShopInfo;
  tiles: Tile[];
  brands: { name: string; origin: string }[];
  offer: Offer;
  leads: Lead[];
}

export const toWa = (phone: string) => {
  let d = (phone || '').replace(/\D/g, '');
  if (d.startsWith('0092')) d = d.slice(2);
  if (d.startsWith('03')) d = '92' + d.slice(1);
  else if (d.length === 10 && d.startsWith('3')) d = '92' + d;
  return d;
};

export function defaultState(shop: Partial<ShopInfo>): TilesState {
  const city = shop.city || 'Multan';
  const name = shop.name || `${city} Tiles & Sanitary`;
  return {
    shop: {
      name,
      owner: shop.owner || '',
      phone: shop.phone || '0300 1234567',
      whatsapp: shop.whatsapp || toWa(shop.phone || '03001234567'),
      address: shop.address || `Bosan Road, ${city}`,
      city,
      timings: shop.timings || 'Mon–Sat 10:00 AM – 9:00 PM · Sun 2:00 PM – 8:00 PM',
      headline: shop.headline || `Best Tile Shop in ${city}`,
      email: shop.email || '',
      years: shop.years || '15+',
    },
    tiles: DEFAULT_TILES,
    brands: DEFAULT_BRANDS,
    offer: { on: true, text: 'Winter offer: up to 15% off imported Spanish porcelain. Free delivery inside the city on orders over 500 sq ft.' },
    leads: [],
  };
}

/** Headline options shown in the dashboard. */
export const tilesH1Options = (city = 'Multan') => [
  `Best Tile Shop in ${city}`,
  `#1 Tiles Showroom in ${city}`,
  `Premium Tiles & Sanitary Store in ${city}`,
  `${city}'s Largest Tile Collection`,
  `Imported & Local Tiles in ${city}`,
  `Top-Rated Tile Store in ${city}`,
  `Floor & Wall Tiles Showroom in ${city}`,
  `Trusted Tile Dealer in ${city}`,
];
