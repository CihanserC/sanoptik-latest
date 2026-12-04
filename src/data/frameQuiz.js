// "Which frame suits you?" quiz content. Every text in TR and EN.
// The advice is the general rule of thumb opticians use (contrast the face's lines);
// the page presents it as a starting point to try on in the shop, not a verdict.

export const FACE_SHAPES = {
  oval: {
    name: 'Oval',
    nameEn: 'Oval',
    desc: 'Alın ve çene dengeli, yüz boyu genişliğinden biraz uzun.',
    descEn: 'Forehead and jaw in balance, face a little longer than it is wide.',
    why: 'Oval yüz çoğu çerçeveyi taşır. Yüzünüzün en geniş yeri kadar ya da biraz daha geniş bir çerçeve dengeyi korur.',
    whyEn: 'An oval face carries most frames. A frame as wide as, or slightly wider than, the widest part of your face keeps the balance.',
    frames: ['wayfarer', 'rectangle', 'aviator', 'geometric'],
    avoid: 'oversized',
  },
  round: {
    name: 'Yuvarlak',
    nameEn: 'Round',
    desc: 'Yanaklar dolgun, yüz boyu ve genişliği birbirine yakın, çene yumuşak.',
    descEn: 'Full cheeks, length and width about the same, soft jawline.',
    why: 'Köşeli ve yatay çizgili çerçeveler yuvarlak hatlara karşıtlık yaratır, yüzü daha uzun ve belirgin gösterir.',
    whyEn: 'Angular, horizontal frames contrast with soft curves and make the face look longer and more defined.',
    frames: ['rectangle', 'wayfarer', 'square', 'browline', 'geometric'],
    avoid: 'round',
  },
  square: {
    name: 'Kare',
    nameEn: 'Square',
    desc: 'Alın ve çene geniş, çene hattı belirgin ve köşeli.',
    descEn: 'Broad forehead and jaw, a strong, angular jawline.',
    why: 'Yuvarlak ve oval çerçeveler belirgin çene hattını yumuşatır.',
    whyEn: 'Round and oval frames soften a strong jawline.',
    frames: ['round', 'oval', 'aviator', 'catEye'],
    avoid: 'square',
  },
  heart: {
    name: 'Kalp',
    nameEn: 'Heart',
    desc: 'Alın geniş, yüz çeneye doğru daralıyor.',
    descEn: 'Wide forehead, the face narrows towards the chin.',
    why: 'Alt kısmı biraz daha geniş ya da ince çizgili, hafif çerçeveler üst yüzün genişliğini dengeler.',
    whyEn: 'Light frames, or frames a little wider at the bottom, balance a wider upper face.',
    frames: ['aviator', 'oval', 'round', 'rectangle'],
    avoid: 'browline',
  },
  long: {
    name: 'Uzun',
    nameEn: 'Long',
    desc: 'Yüz boyu genişliğinden belirgin şekilde uzun, yanaklar düz.',
    descEn: 'Face clearly longer than it is wide, straight cheeks.',
    why: 'Dikey derinliği olan, yüzü kaplayan çerçeveler uzunluğu böler ve yüzü daha dengeli gösterir.',
    whyEn: 'Deep frames that cover more of the face break up the length and look more balanced.',
    frames: ['square', 'wayfarer', 'geometric', 'round'],
    avoid: 'small',
  },
  diamond: {
    name: 'Elmas',
    nameEn: 'Diamond',
    desc: 'Elmacık kemikleri en geniş yer, alın ve çene daha dar.',
    descEn: 'Cheekbones are the widest part, forehead and jaw are narrower.',
    why: 'Üst çizgisi vurgulu çerçeveler alnı genişletir ve elmacık kemiklerini dengeler.',
    whyEn: 'Frames with a strong top line widen the brow and balance the cheekbones.',
    frames: ['catEye', 'browline', 'oval', 'round'],
    avoid: 'narrow',
  },
};

export const FACE_ORDER = ['oval', 'round', 'square', 'heart', 'long', 'diamond'];

export const FRAME_STYLES = {
  rectangle: { name: 'Dikdörtgen', nameEn: 'Rectangle', metal: true, acetate: true },
  square: { name: 'Kare', nameEn: 'Square', metal: false, acetate: true },
  round: { name: 'Yuvarlak', nameEn: 'Round', metal: true, acetate: true },
  oval: { name: 'Oval', nameEn: 'Oval', metal: true, acetate: true },
  catEye: { name: 'Kedi göz', nameEn: 'Cat-eye', metal: false, acetate: true },
  aviator: { name: 'Pilot (damla)', nameEn: 'Aviator', metal: true, acetate: false },
  browline: { name: 'Kaş çerçeve', nameEn: 'Browline', metal: true, acetate: true },
  wayfarer: { name: 'Wayfarer', nameEn: 'Wayfarer', metal: false, acetate: true },
  geometric: { name: 'Geometrik', nameEn: 'Geometric', metal: true, acetate: true },
  // Added by the use answer rather than the face shape; the note says why.
  wrap: {
    name: 'Sarmal spor',
    nameEn: 'Sport wrap',
    metal: false,
    acetate: true,
    note: 'Spor için: yüze oturur, kaymaz, yandan da korur.',
    noteEn: 'For sport: sits close, stays put, shields the sides.',
  },
  oversized: {
    name: 'Büyük güneş',
    nameEn: 'Oversized sun',
    metal: true,
    acetate: true,
    note: 'Güneş için: daha geniş cam, gözü daha iyi korur.',
    noteEn: 'For sun: larger lenses cover and protect more.',
  },
};

export const AVOID_TEXT = {
  oversized: { tr: 'Yüzden çok daha geniş, aşırı büyük çerçeveler oranı bozabilir.', en: 'Frames much wider than your face can upset the proportions.' },
  round: { tr: 'Küçük ve tamamen yuvarlak çerçeveler yüzü daha da yuvarlak gösterebilir.', en: 'Small, fully round frames can make the face look rounder.' },
  square: { tr: 'Keskin köşeli, kare çerçeveler çene hattını sertleştirebilir.', en: 'Sharp, square frames can harden the jawline.' },
  browline: { tr: 'Üstü kalın, ağır çerçeveler alnı daha da geniş gösterebilir.', en: 'Heavy, top-weighted frames can make the forehead look wider.' },
  small: { tr: 'Küçük ve dar çerçeveler yüzü daha uzun gösterebilir.', en: 'Small, narrow frames can make the face look longer.' },
  narrow: { tr: 'Dar ve ince dikdörtgen çerçeveler elmacık kemiklerini öne çıkarabilir.', en: 'Narrow, thin rectangles can exaggerate the cheekbones.' },
};

export const QUESTIONS = [
  {
    id: 'usage',
    title: 'Gözlüğü en çok ne için kullanacaksınız?',
    titleEn: 'What will you use the glasses for most?',
    options: [
      { value: 'optik', label: 'Günlük, numaralı gözlük', labelEn: 'Everyday prescription glasses' },
      { value: 'gunes', label: 'Güneş gözlüğü', labelEn: 'Sunglasses' },
      { value: 'spor', label: 'Spor ve açık hava', labelEn: 'Sport and outdoors' },
      { value: 'cocuk', label: 'Çocuğum için', labelEn: 'For my child' },
    ],
  },
  {
    id: 'style',
    title: 'Tarzınızı en iyi hangisi anlatıyor?',
    titleEn: 'Which best describes your style?',
    options: [
      { value: 'klasik', label: 'Sade ve klasik', labelEn: 'Simple and classic' },
      { value: 'moda', label: 'Modaya uygun', labelEn: 'On trend' },
      { value: 'iddiali', label: 'İddialı, dikkat çeken', labelEn: 'Bold, eye-catching' },
      { value: 'sportif', label: 'Rahat ve sportif', labelEn: 'Relaxed and sporty' },
    ],
  },
  {
    id: 'material',
    title: 'Nasıl bir çerçeve hissi istersiniz?',
    titleEn: 'What kind of frame feel do you prefer?',
    options: [
      { value: 'metal', label: 'İnce ve hafif (metal)', labelEn: 'Thin and light (metal)' },
      { value: 'acetate', label: 'Kalın ve belirgin (asetat)', labelEn: 'Thick and defined (acetate)' },
      { value: 'any', label: 'Fark etmez, deneyerek karar veririm', labelEn: "No preference, I'll decide by trying" },
    ],
  },
];

export const findOption = (questionId, value) =>
  QUESTIONS.find((q) => q.id === questionId)?.options.find((o) => o.value === value);
