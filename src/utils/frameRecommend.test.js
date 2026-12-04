import { recommendFrames, recommendBrands } from './frameRecommend';

const brands = [
  { name: 'A', slug: 'a', category: 'luxury', collections: ['optik', 'gunes'] },
  { name: 'B', slug: 'b', category: 'everyday', collections: ['optik'] },
  { name: 'C', slug: 'c', category: 'sport', collections: ['gunes', 'spor'] },
  { name: 'D', slug: 'd', category: 'kids', collections: ['cocuk'] },
  { name: 'E', slug: 'e', category: 'premium', collections: ['optik', 'gunes'] },
];

describe('recommendFrames', () => {
  test('round face gets angular frames, best first', () => {
    expect(recommendFrames({ face: 'round', material: 'any' })).toEqual(['rectangle', 'wayfarer', 'square']);
  });
  test('metal preference pushes acetate-only frames back', () => {
    // square: round, oval, aviator, catEye; catEye is acetate only, aviator is metal
    expect(recommendFrames({ face: 'square', material: 'acetate' })).toEqual(['round', 'oval', 'catEye']);
    expect(recommendFrames({ face: 'round', material: 'metal' })).toEqual(['rectangle', 'browline', 'wayfarer']);
  });
  test('never recommends the shape to avoid for that face', () => {
    expect(recommendFrames({ face: 'round' }, 9)).not.toContain('round');
    expect(recommendFrames({ face: 'square' }, 9)).not.toContain('square');
  });
  test('unknown face gives nothing', () => {
    expect(recommendFrames({ face: 'x' })).toEqual([]);
  });
});

describe('recommendBrands', () => {
  test('filters by use and ranks by style', () => {
    expect(recommendBrands(brands, { usage: 'optik', style: 'klasik' }).map((b) => b.slug)).toEqual(['e', 'b', 'a']);
    expect(recommendBrands(brands, { usage: 'gunes', style: 'iddiali' }).map((b) => b.slug)[0]).toBe('a');
  });
  test('sport and kids', () => {
    expect(recommendBrands(brands, { usage: 'spor', style: 'moda' }).map((b) => b.slug)).toEqual(['c']);
    expect(recommendBrands(brands, { usage: 'cocuk', style: 'moda' }).map((b) => b.slug)).toEqual(['d']);
  });
});
