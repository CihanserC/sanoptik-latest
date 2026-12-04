import { BASELINE, classifyFace, measureFace, isFrontal, averageMeasures } from './faceShape';

const shifted = ([l, f, j, c]) => ({
  length: BASELINE.length + l,
  forehead: BASELINE.forehead + f,
  jaw: BASELINE.jaw + j,
  chin: BASELINE.chin + c,
  frontal: 1,
});

describe('classifyFace', () => {
  test.each([
    ['oval', [0, 0, 0, 0]],
    ['long', [0.18, 0, 0, 0]],
    ['round', [-0.1, 0, 0.03, 0.03]],
    ['square', [-0.05, 0.03, 0.09, 0.08]],
    ['heart', [0, 0.06, -0.07, -0.06]],
    ['diamond', [0, -0.08, -0.05, -0.04]],
  ])('%s', (shape, dev) => {
    expect(classifyFace(shifted(dev)).shape).toBe(shape);
  });

  test('offers a second shape when two are nearly as close', () => {
    const result = classifyFace(shifted([0.08, 0, 0, 0])); // halfway between oval and long
    expect(['oval', 'long']).toContain(result.shape);
    expect(['oval', 'long']).toContain(result.alt);
  });

  test('no second shape for a clear case', () => {
    expect(classifyFace(shifted([0, 0, 0, 0])).alt).toBeNull();
  });
});

describe('measureFace', () => {
  const face = (overrides = {}) => {
    const lm = [];
    const set = (i, x, y) => { lm[i] = { x, y }; };
    set(10, 0.5, 0.1); set(152, 0.5, 0.7);
    set(234, 0.25, 0.4); set(454, 0.75, 0.4);
    set(54, 0.3, 0.2); set(284, 0.7, 0.2);
    set(172, 0.32, 0.55); set(397, 0.68, 0.55);
    set(150, 0.37, 0.62); set(379, 0.63, 0.62);
    set(1, 0.5, 0.42);
    Object.entries(overrides).forEach(([i, [x, y]]) => set(Number(i), x, y));
    return lm;
  };

  test('ratios are relative to cheekbone width, in pixels', () => {
    const m = measureFace(face(), 100, 100);
    expect(m.length).toBeCloseTo(0.6 / 0.5);
    expect(m.forehead).toBeCloseTo(0.4 / 0.5);
    expect(m.frontal).toBeCloseTo(1);
    expect(isFrontal(m)).toBe(true);
  });

  test('a 4:3 frame is scaled back before measuring', () => {
    const m = measureFace(face(), 640, 480);
    expect(m.length).toBeCloseTo((0.6 * 480) / (0.5 * 640));
  });

  test('a turned head is not frontal', () => {
    const m = measureFace(face({ 1: [0.36, 0.42] }), 100, 100);
    expect(isFrontal(m)).toBe(false);
  });

  test('averageMeasures', () => {
    const avg = averageMeasures([shifted([0, 0, 0, 0]), shifted([0.1, 0, 0, 0])]);
    expect(avg.length).toBeCloseTo(BASELINE.length + 0.05);
  });
});
