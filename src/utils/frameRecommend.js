import { FACE_SHAPES, FRAME_STYLES } from '../data/frameQuiz';

/**
 * Frame shapes for a face, best first. The material answer only reorders:
 * a frame that does not come in the preferred material drops to the end.
 */
export const recommendFrames = ({ face, material }, count = 3) => {
  const shape = FACE_SHAPES[face];
  if (!shape) return [];
  const fits = (key) => material === 'metal' ? FRAME_STYLES[key].metal : material === 'acetate' ? FRAME_STYLES[key].acetate : true;
  const ordered = [...shape.frames.filter(fits), ...shape.frames.filter((k) => !fits(k))];
  return ordered.slice(0, count);
};

// Which brand categories fit each style answer, closest first.
const STYLE_CATEGORIES = {
  klasik: ['premium', 'everyday'],
  moda: ['fashion', 'luxury'],
  iddiali: ['luxury', 'fashion'],
  sportif: ['sport', 'everyday'],
};

const fitsUsage = (brand, usage) => {
  if (usage === 'cocuk') return brand.collections.includes('cocuk') || brand.category === 'kids';
  if (usage === 'spor') return brand.category === 'sport' || brand.collections.includes('spor');
  return brand.collections.includes(usage);
};

/**
 * Brands the shop carries that fit the answers. `brands` is passed in (from data/brands)
 * so this stays a plain function.
 */
export const recommendBrands = (brands, { usage, style }, limit = 6) => {
  const cats = STYLE_CATEGORIES[style] || [];
  const rank = (b) => {
    const i = cats.indexOf(b.category);
    return i === -1 ? cats.length : i;
  };
  return brands
    .filter((b) => fitsUsage(b, usage))
    .map((b, i) => ({ b, i, r: usage === 'cocuk' ? 0 : rank(b) }))
    .sort((x, y) => x.r - y.r || x.i - y.i)
    .slice(0, limit)
    .map(({ b }) => b);
};
