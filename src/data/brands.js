const importAll = (r) => {
  const images = {};
  r.keys().forEach((item) => {
    images[item.replace('./', '')] = r(item);
  });
  return images;
};

const brandImages = importAll(
  require.context('../assets/Brands', false, /\.(png|jpe?g|svg|PNG|jpg)$/)
);

const getImage = (name) => {
  const normalized = name.toLowerCase();
  const match = Object.entries(brandImages).find(([filename]) => {
    const baseName = filename.replace(/\.(png|jpe?g|svg)$/i, '');
    return baseName.toLowerCase() === normalized;
  });
  return match ? match[1] : null;
};

const logoScaleMap = {
  BenX: 1.4,
  Burberry: 1.35,
  Caretta: 1.2,
  Eschbah: 1.25,
  Fineline: 1.25,
  'Fisher Price': 1.2,
  Hawk: 1.4,
  Humphreys: 1.45,
  'Just Cavalli': 1.25,
  Mustang: 1.3,
  Oakley: 1.4,
  Osse: 1.35,
  Persol: 1.2,
  Police: 1.4,
  Prada: 1.15,
  Rococo: 1.2,
};

const slugify = (name) =>
  name
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^a-z0-9-]/g, '');

// Brand origin (country the brand comes from). null = not yet verified, so it is not shown.
// Unverified as of Dec 2026: Caretta, Goldberry, Rococo (confirm with the owner).
const ORIGIN_EN = { ABD: 'the USA', İtalya: 'Italy', Türkiye: 'Turkey', Fransa: 'France', İngiltere: 'the UK', Almanya: 'Germany' };
export const originLabel = (origin, isEn) => (isEn ? ORIGIN_EN[origin] || origin : origin);

const brandMeta = [
  { name: 'Guess', category: 'fashion', origin: 'ABD', collections: ['optik', 'gunes'] },
  { name: 'Rayban', category: 'premium', origin: 'ABD', collections: ['optik', 'gunes', 'klasik'] },
  { name: 'Vogue', category: 'fashion', origin: 'İtalya', collections: ['optik', 'gunes'] },
  { name: 'Furla', category: 'luxury', origin: 'İtalya', collections: ['optik', 'gunes'] },
  { name: 'Osse', category: 'everyday', origin: 'Türkiye', collections: ['optik', 'gunes'] },
  { name: 'Mustang', category: 'sport', origin: 'Almanya', collections: ['gunes', 'optik'] },
  { name: 'Hawk', category: 'sport', origin: 'Türkiye', collections: ['gunes', 'optik'] },
  { name: 'BenX', category: 'everyday', origin: 'Türkiye', collections: ['optik', 'cocuk'] },
  { name: 'Tom Ford', category: 'luxury', origin: 'ABD', collections: ['optik', 'gunes'] },
  { name: 'Police', category: 'fashion', origin: 'İtalya', collections: ['gunes', 'optik'] },
  { name: 'Lacoste', category: 'fashion', origin: 'Fransa', collections: ['gunes', 'optik'] },
  { name: 'Fisher Price', category: 'kids', origin: 'ABD', collections: ['cocuk'] },
  { name: 'Versace', category: 'luxury', origin: 'İtalya', collections: ['gunes', 'optik'] },
  { name: 'Burberry', category: 'luxury', origin: 'İngiltere', collections: ['gunes', 'optik'] },
  { name: 'Caretta', category: 'everyday', origin: null, collections: ['optik', 'gunes'] },
  { name: 'Goldberry', category: 'everyday', origin: null, collections: ['optik'] },
  { name: 'Miu Miu', category: 'luxury', origin: 'İtalya', collections: ['gunes', 'optik'] },
  { name: 'Prada', category: 'luxury', origin: 'İtalya', collections: ['gunes', 'optik'] },
  { name: 'Dolce Gabbana', category: 'luxury', origin: 'İtalya', collections: ['gunes', 'optik'] },
  { name: 'Persol', category: 'premium', origin: 'İtalya', collections: ['gunes', 'klasik'] },
  { name: 'Oakley', category: 'sport', origin: 'ABD', collections: ['gunes', 'spor'] },
  { name: 'Humphreys', category: 'everyday', origin: 'Almanya', collections: ['optik'] },
  { name: 'Titanflex', category: 'premium', origin: 'Almanya', collections: ['optik'] },
  { name: 'Fineline', category: 'everyday', origin: 'Almanya', collections: ['optik'] },
  { name: 'Eschbah', category: 'everyday', origin: 'Almanya', collections: ['optik'] },
  { name: 'Rococo', category: 'fashion', origin: null, collections: ['optik', 'gunes'] },
  { name: 'Just Cavalli', category: 'fashion', origin: 'İtalya', collections: ['gunes', 'optik'] },
];

// Official spelling shown to visitors; the key (file name / slug) stays as is.
const DISPLAY_NAMES = {
  Rayban: 'Ray-Ban',
  'Dolce Gabbana': 'Dolce&Gabbana',
};

// Readable collection names for the description sentence.
const COLLECTION_WORDS = {
  tr: { optik: 'optik', gunes: 'güneş', klasik: 'klasik', cocuk: 'çocuk', spor: 'spor' },
  en: { optik: 'optical', gunes: 'sunglass', klasik: 'classic', cocuk: 'kids', spor: 'sport' },
};
const listCollections = (keys, lang) => keys.map((k) => COLLECTION_WORDS[lang][k] || k).join(', ');

const TYPE_TR = { luxury: 'lüks', sport: 'spor', premium: 'şık', fashion: 'şık', everyday: 'şık', kids: 'şık' };

export const brands = brandMeta.map(({ name: key, ...brand }) => {
  const name = DISPLAY_NAMES[key] || key;
  return {
    ...brand,
    name,
    slug: slugify(key),
    image: getImage(key),
    logoScale: logoScaleMap[key] || 1.1,
    description: brand.origin
      ? `${name}, ${brand.origin} kökenli ${TYPE_TR[brand.category]} bir gözlük markasıdır. SAN Optik mağazamızda ${listCollections(brand.collections, 'tr')} koleksiyonlarıyla hizmetinizdeyiz.`
      : `${name}, ${TYPE_TR[brand.category]} bir gözlük markasıdır. SAN Optik mağazamızda ${listCollections(brand.collections, 'tr')} koleksiyonlarıyla hizmetinizdeyiz.`,
    descriptionEn: brand.origin
      ? `${name} is a ${brand.category} eyewear brand from ${ORIGIN_EN[brand.origin]}. Available at SAN Optik with ${listCollections(brand.collections, 'en')} collections.`
      : `${name} is a ${brand.category} eyewear brand. Available at SAN Optik with ${listCollections(brand.collections, 'en')} collections.`,
  };
});

export const getBrandBySlug = (slug) => brands.find((b) => b.slug === slug);

export const featuredBrandSlugs = ['rayban', 'prada', 'oakley', 'tom-ford', 'versace', 'guess', 'dolce-gabbana', 'miu-miu'];
