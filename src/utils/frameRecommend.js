import { FACE_SHAPES, FRAME_STYLES } from '../data/frameQuiz';

// For sport and kids the style question is skipped: the brand range is too small for it to matter.
export const SKIPS_STYLE = ['spor', 'cocuk'];
export const effectiveStyle = ({ usage, style }) => (SKIPS_STYLE.includes(usage) ? undefined : style);

// Bold looks, moved forward when they suit the face anyway.
const BOLD = ['catEye', 'geometric'];

/**
 * Frame shapes for the answers, best first.
 * 1. The face shape gives the candidates (never the shape to avoid).
 * 2. A bold style moves bold shapes from that list to the front.
 * 3. The material answer drops shapes that don't come in it to the back.
 * 4. The use adds its own shape: a wrap for sport (first), an oversized pair for sun (second),
 *    unless the face shape advises against big frames.
 */
export const recommendFrames = (answers, count = 3) => {
  const { face, material, usage } = answers;
  const shape = FACE_SHAPES[face];
  if (!shape) return [];

  let list = [...shape.frames];

  if (effectiveStyle(answers) === 'iddiali') {
    list = [...list.filter((k) => BOLD.includes(k)), ...list.filter((k) => !BOLD.includes(k))];
  }

  const fits = (key) => (material === 'metal' ? FRAME_STYLES[key].metal : material === 'acetate' ? FRAME_STYLES[key].acetate : true);
  list = [...list.filter(fits), ...list.filter((k) => !fits(k))];

  if (usage === 'spor') list = ['wrap', ...list];
  if (usage === 'gunes' && shape.avoid !== 'oversized') list.splice(1, 0, 'oversized');

  return list.slice(0, count);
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
 * Brands the shop carries that fit the use and style. They are not matched to the
 * face shape: which models come in which shape is not known here.
 * `brands` is passed in (from data/brands) so this stays a plain function.
 */
export const recommendBrands = (brands, answers, limit = 6) => {
  const cats = STYLE_CATEGORIES[effectiveStyle(answers)] || [];
  const rank = (b) => {
    const i = cats.indexOf(b.category);
    return i === -1 ? cats.length : i;
  };
  return brands
    .filter((b) => fitsUsage(b, answers.usage))
    .map((b, i) => ({ b, i, r: rank(b) }))
    .sort((x, y) => x.r - y.r || x.i - y.i)
    .slice(0, limit)
    .map(({ b }) => b);
};
