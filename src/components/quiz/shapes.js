import React from 'react';

/* Line drawings for the quiz: face outlines and frame shapes. Decorative; the label beside them carries the meaning. */

const FACE_PATHS = {
  oval: 'M50 10 C72 10 84 32 84 58 C84 88 68 112 50 112 C32 112 16 88 16 58 C16 32 28 10 50 10 Z',
  round: 'M50 14 C74 14 90 34 90 60 C90 88 72 108 50 108 C28 108 10 88 10 60 C10 34 26 14 50 14 Z',
  square: 'M18 26 C18 14 28 10 50 10 C72 10 82 14 82 26 L83 82 C83 100 70 110 50 110 C30 110 17 100 17 82 Z',
  heart: 'M50 10 C74 10 88 22 88 42 C88 70 66 98 50 112 C34 98 12 70 12 42 C12 22 26 10 50 10 Z',
  long: 'M50 6 C70 6 78 20 78 38 L78 86 C78 106 66 116 50 116 C34 116 22 106 22 86 L22 38 C22 20 30 6 50 6 Z',
  diamond: 'M50 8 C60 8 68 24 86 54 C78 82 64 106 50 112 C36 106 22 82 14 54 C32 24 40 8 50 8 Z',
};

export const FaceShapeIcon = ({ shape, className = '' }) => (
  <svg viewBox="0 0 100 122" className={className} aria-hidden="true" focusable="false">
    <path d={FACE_PATHS[shape]} fill="currentColor" fillOpacity="0.08" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
    {/* eyes and brow line, faint, so the outline reads as a face */}
    <path d="M34 54 h10 M56 54 h10" stroke="currentColor" strokeOpacity="0.45" strokeWidth="3" strokeLinecap="round" />
    <path d="M44 84 Q50 88 56 84" fill="none" stroke="currentColor" strokeOpacity="0.45" strokeWidth="3" strokeLinecap="round" />
  </svg>
);

// Left lens only, in a 60-wide half; the right lens is the mirror image.
const LENS = {
  rectangle: <rect x="8" y="14" width="44" height="22" rx="5" />,
  square: <rect x="9" y="8" width="43" height="34" rx="6" />,
  round: <circle cx="31" cy="25" r="16" />,
  oval: <ellipse cx="31" cy="25" rx="22" ry="14" />,
  catEye: <path d="M5 9 Q28 11 52 16 Q54 34 38 38 Q16 42 10 27 Z" />,
  aviator: <path d="M8 13 Q30 9 53 14 Q56 30 43 39 Q25 46 13 33 Q6 25 8 13 Z" />,
  browline: (
    <>
      <path d="M9 18 Q9 40 30 40 Q51 40 51 18" />
      <path d="M7 15 Q30 9 53 15" strokeWidth="6" strokeLinecap="round" />
    </>
  ),
  wayfarer: <path d="M5 11 L53 14 Q54 33 45 38 L16 38 Q8 36 5 11 Z" />,
  geometric: <path d="M15 9 L45 9 L55 25 L45 41 L15 41 L6 25 Z" />,
  wrap: <path d="M2 18 Q4 8 30 10 Q54 11 56 18 Q55 34 40 37 Q18 40 8 32 Q3 27 2 18 Z" />,
  oversized: <path d="M4 10 Q6 4 30 4 Q54 4 55 12 Q57 38 40 44 Q16 48 8 38 Q2 28 4 10 Z" />,
};

export const FrameIcon = ({ frame, className = '' }) => (
  <svg viewBox="0 0 120 50" className={className} aria-hidden="true" focusable="false">
    <g fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round">
      <g>{LENS[frame]}</g>
      <g transform="translate(120 0) scale(-1 1)">{LENS[frame]}</g>
      <path d="M52 21 Q60 15 68 21" strokeLinecap="round" />
    </g>
  </svg>
);
