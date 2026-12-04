/**
 * Face shape from MediaPipe Face Landmarker points: a rough estimate, not a measurement.
 *
 * Each width is divided by the cheekbone width, so camera distance does not matter.
 * The baseline is MediaPipe's canonical (average) face model, which reads as "oval";
 * every other shape is a deviation from it.
 */

// Landmark indices on the 468-point face mesh.
const P = {
  top: 10, // upper forehead, centre
  chin: 152, // chin, lowest point
  cheekL: 234, // widest point by the ears
  cheekR: 454,
  foreheadL: 54, // forehead, near the temples
  foreheadR: 284,
  jawL: 172, // jaw angle
  jawR: 397,
  chinL: 150, // lower jaw, either side of the chin
  chinR: 379,
  nose: 1, // nose tip
};

// Ratios measured on the canonical face model (scripts: see faceShape.test.js).
export const BASELINE = { length: 1.15, forehead: 0.82, jaw: 0.78, chin: 0.53 };

// Where each shape sits relative to the baseline: [length, forehead, jaw, chin].
const PROFILES = {
  oval: [0, 0, 0, 0],
  long: [0.16, 0, 0, 0],
  round: [-0.09, 0, 0.03, 0.03],
  square: [-0.05, 0.03, 0.08, 0.07],
  heart: [0, 0.05, -0.06, -0.06],
  diamond: [0, -0.07, -0.05, -0.04],
};
const WEIGHTS = [1, 1.5, 1.5, 1];

const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

/**
 * Landmarks come normalised to the frame (0–1 on each axis). Scale them back to pixels,
 * or a 4:3 camera would squash every width.
 */
export const measureFace = (landmarks, width = 1, height = 1) => {
  const pt = (i) => ({ x: landmarks[i].x * width, y: landmarks[i].y * height });
  const cheek = dist(pt(P.cheekL), pt(P.cheekR));
  if (!cheek) return null;
  const toLeft = dist(pt(P.nose), pt(P.cheekL));
  const toRight = dist(pt(P.nose), pt(P.cheekR));
  return {
    length: dist(pt(P.top), pt(P.chin)) / cheek,
    forehead: dist(pt(P.foreheadL), pt(P.foreheadR)) / cheek,
    jaw: dist(pt(P.jawL), pt(P.jawR)) / cheek,
    chin: dist(pt(P.chinL), pt(P.chinR)) / cheek,
    // 1 when the nose sits midway between the cheeks (looking straight at the camera).
    frontal: Math.min(toLeft, toRight) / Math.max(toLeft, toRight),
  };
};

/** A head turned more than a little skews every width. */
export const isFrontal = (m) => Boolean(m) && m.frontal >= 0.8;

export const averageMeasures = (list) => {
  const keys = ['length', 'forehead', 'jaw', 'chin', 'frontal'];
  const out = {};
  keys.forEach((k) => {
    out[k] = list.reduce((sum, m) => sum + m[k], 0) / list.length;
  });
  return out;
};

/**
 * Nearest profile wins. When the runner-up is nearly as close, it is returned too,
 * so the page can say "oval, or close to long".
 */
export const classifyFace = (m) => {
  const dev = [
    m.length - BASELINE.length,
    m.forehead - BASELINE.forehead,
    m.jaw - BASELINE.jaw,
    m.chin - BASELINE.chin,
  ];
  const ranked = Object.entries(PROFILES)
    .map(([shape, profile]) => ({
      shape,
      score: Math.sqrt(profile.reduce((s, p, i) => s + WEIGHTS[i] * (dev[i] - p) ** 2, 0)),
    }))
    .sort((a, b) => a.score - b.score);

  const [first, second] = ranked;
  const close = second.score - first.score < 0.015;
  return { shape: first.shape, alt: close ? second.shape : null };
};
