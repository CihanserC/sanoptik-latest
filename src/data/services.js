import { Eye, Glasses, Sun, Layers, ScanFace, Wrench } from 'lucide-react';

export const services = [
  {
    slug: 'goz-muayenesi',
    icon: Eye,
    title: 'Göz Ölçümü',
    titleEn: 'Vision Check',
    short: 'Numaranızı kontrol ediyor, reçetenize uygun camı birlikte belirliyoruz.',
    shortEn: 'We check your prescription and choose the right lenses with you.',
    description:
      'Mağazamızda gözlük numaranızı kontrol ediyor, reçetenize ve günlük kullanımınıza uygun lens ve çerçeve önerileri sunuyoruz. Gözünüzle ilgili bir şikâyetiniz varsa sizi bir göz doktoruna yönlendiriyoruz.',
    descriptionEn:
      'We check your glasses prescription and recommend lenses and frames that suit your prescription and daily routine. If you have an eye complaint, we refer you to an eye doctor.',
    features: ['Numara kontrolü', 'Reçeteye uygun cam seçimi', 'Kullanıma göre lens önerisi', 'Danışmanlık'],
    featuresEn: ['Prescription check', 'Lenses matched to your prescription', 'Lens advice for your routine', 'Consultation'],
  },
  {
    slug: 'numarali-gozluk',
    icon: Glasses,
    title: 'Numaralı Gözlük',
    titleEn: 'Prescription Glasses',
    short: 'Yüz tipinize ve tarzınıza uygun numaralı gözlük çözümleri.',
    shortEn: 'Prescription glasses tailored to your face shape and style.',
    description:
      'Geniş çerçeve koleksiyonumuzdan yüz hatlarınıza en uygun modeli seçmenize yardımcı oluyoruz. Tek odaklı, progresif ve bifokal lens seçenekleriyle görme konforunuzu maksimuma çıkarıyoruz.',
    descriptionEn:
      'We help you choose the best frame for your face from our wide collection. Single vision, progressive and bifocal lens options maximize your visual comfort.',
    features: ['Yüz tipine göre çerçeve önerisi', 'Anti-refle kaplama', 'İnce lens seçenekleri', 'Teslimde ayar'],
    featuresEn: ['Frame advice for your face shape', 'Anti-reflective coating', 'Thin lens options', 'Fitting at pickup'],
  },
  {
    slug: 'gunes-gozlugu',
    icon: Sun,
    title: 'Güneş Gözlüğü',
    titleEn: 'Sunglasses',
    short: 'UV korumalı, polarize ve numaralı güneş gözlüğü seçenekleri.',
    shortEn: 'UV-protected, polarized and prescription sunglasses.',
    description:
      'Dünyaca ünlü markaların güneş gözlüğü koleksiyonlarını mağazamızda bulabilirsiniz. UV400 koruma, polarize lens ve numaralı güneş gözlüğü seçenekleriyle gözlerinizi güneşin zararlı etkilerinden koruyoruz.',
    descriptionEn:
      'Find sunglasses collections from world-famous brands. UV400 protection, polarized lenses and prescription sunglasses protect your eyes from harmful sun rays.',
    features: ['UV400 koruma', 'Polarize lens', 'Numaralı güneş gözlüğü', 'Premium markalar'],
    featuresEn: ['UV400 protection', 'Polarized lenses', 'Prescription sunglasses', 'Premium brands'],
  },
  {
    slug: 'lens-cesitleri',
    icon: Layers,
    title: 'Lens Çeşitleri',
    titleEn: 'Lens Types',
    short: 'Progresif, mavi ışık filtreli, fotokromik ve daha fazlası.',
    shortEn: 'Progressive, blue light filter, photochromic and more.',
    description:
      'Günlük ihtiyaçlarınıza uygun lens teknolojileri sunuyoruz. Bilgisayar başında çalışanlar için mavi ışık filtresi, yaşlılık kaynaklı yakın görme sorunları için progresif lensler ve güneş ışığına duyarlı fotokromik lensler mevcuttur.',
    descriptionEn:
      'We offer lens technologies for your daily needs including blue light filters, progressive lenses and photochromic lenses.',
    features: ['Progresif lens', 'Mavi ışık filtresi', 'Fotokromik lens', 'Anti-refle kaplama'],
    featuresEn: ['Progressive lenses', 'Blue light filter', 'Photochromic lenses', 'Anti-reflective coating'],
  },
  {
    slug: 'cerceve-secimi',
    icon: ScanFace,
    title: 'Çerçeve Seçimi',
    titleEn: 'Frame Selection',
    short: 'Yüz tipinize ve yaşam tarzınıza özel çerçeve danışmanlığı.',
    shortEn: 'Personalized frame consultation for your face and lifestyle.',
    description:
      'Deneyimli ekibimiz, yüz şeklinize, cilt tonunuza ve yaşam tarzınıza göre en uygun çerçeveyi bulmanızda size rehberlik eder. Klasikten moderne, sportiften elegant modellere kadar geniş bir yelpaze sunuyoruz.',
    descriptionEn:
      'Our experienced team guides you to find the perfect frame based on your face shape, skin tone and lifestyle.',
    features: ['Yüz tipine göre öneri', 'Stil danışmanlığı', 'Geniş marka seçeneği', 'Çocuk koleksiyonları'],
    featuresEn: ['Advice for your face shape', 'Style consultation', 'Wide choice of brands', 'Kids collections'],
  },
  {
    slug: 'tamir-ayar',
    icon: Wrench,
    title: 'Tamir & Ayar',
    titleEn: 'Repair & Adjustment',
    short: 'Gözlük tamiri, vida değişimi ve profesyonel ayar hizmetleri.',
    shortEn: 'Glasses repair, screw replacement and professional adjustments.',
    description:
      'Gözlüklerinizin bakım ve onarımını yapıyoruz. Vida değişimi, burunluk ayarı, sap düzeltme ve temizlikle gözlüğünüz yeniden rahat oturur. Bizden aldığınız gözlüklerin ayarı için her zaman uğrayabilirsiniz.',
    descriptionEn:
      'We maintain and repair glasses: screw replacement, nose pad and temple adjustment, and cleaning. Drop by any time to have glasses bought from us adjusted.',
    features: ['Ayar', 'Vida ve burunluk değişimi', 'Temizlik', 'Sap düzeltme'],
    featuresEn: ['Adjustments', 'Screw and nose pad replacement', 'Cleaning', 'Temple straightening'],
  },
];

export const getServiceBySlug = (slug) => services.find((s) => s.slug === slug);

export const howItWorksSteps = [
  { step: 1, title: 'Yazın veya Uğrayın', titleEn: 'Message or Visit', desc: "WhatsApp'tan randevu isteyin ya da doğrudan mağazaya gelin.", descEn: 'Request a time on WhatsApp or come straight to the shop.' },
  { step: 2, title: 'Ölçüm ve Seçim', titleEn: 'Check and Choose', desc: 'Numaranızı kontrol eder, çerçeve ve camı birlikte seçeriz.', descEn: 'We check your prescription and choose the frame and lenses with you.' },
  { step: 3, title: 'Teslim ve Ayar', titleEn: 'Pickup and Fitting', desc: 'Gözlüğünüz hazır olunca haber veririz; teslimde yüzünüze göre ayarlarız.', descEn: 'We let you know when your glasses are ready and fit them to your face at pickup.' },
];
