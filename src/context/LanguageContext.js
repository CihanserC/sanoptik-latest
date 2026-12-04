import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';

const STORAGE_KEY = 'sanoptik.lang';

const readStoredLang = () => {
  try {
    const v = window.localStorage.getItem(STORAGE_KEY);
    return v === 'en' || v === 'tr' ? v : 'tr';
  } catch {
    return 'tr';
  }
};

const translations = {
  tr: {
    'nav.home': 'Ana Sayfa',
    'nav.services': 'Hizmetler',
    'nav.brands': 'Markalar',
    'nav.quiz': 'Çerçeve Testi',
    'nav.store': 'Koleksiyonlar',
    'nav.about': 'Hakkımızda',
    'nav.blog': 'Blog',
    'nav.faq': 'SSS',
    'nav.contact': 'İletişim',
    'nav.appointment': 'Randevu İste',
    'cta.explore': 'SAN Optik\'i Keşfedin',
    'cta.appointment': 'Randevu İste',
    'cta.whatsapp': 'Bize Yazın',
    'cta.call': 'Ara',
    'cta.directions': 'Yol Tarifi',
    'cta.details': 'Hakkımızda',
    'cta.serviceDetails': 'Ayrıntılar',
    'cta.allBrands': 'Tüm markalar',
    'cta.allServices': 'Tüm hizmetler',
    'cta.readMore': 'Yazıyı oku',
    'cta.allPosts': 'Tüm yazılar',
    'cta.allCollections': 'Tüm koleksiyonlar',
    'cta.requestOnWhatsapp': "WhatsApp'tan randevu isteyin",
    'cta.allQuestions': 'Tüm sorular',
    'cta.send': 'Gönder',
    'cta.googleReviews': 'Google\'da yorumları okuyun',
    'section.services': 'Hizmetlerimiz',
    'section.brands': 'Markalarımız',
    'section.featuredBrands': 'Öne Çıkan Markalar',
    'section.howItWorks': 'Mağazada sizi neler bekliyor?',
    'section.reviews': 'Müşteri Yorumları',
    'section.googleReviews': 'Müşterilerimiz ne diyor?',
    'reviews.viaGoogle': 'Mağazamıza gelen müşterilerimizin değerlendirmeleri Google Haritalar\'daki sayfamızda. Seçmeden, olduğu gibi okuyun.',
    'section.faq': 'Sık Sorulan Sorular',
    'section.gallery': 'Koleksiyonlar',
    'section.campaign': 'Kampanyalar',
    'section.blog': 'Göz Sağlığı Blogu',
    'section.about': 'Hakkımızda',
    'section.contact': 'İletişim',
    'hero.subtitle': "Bayraklı'da gözlük, güneş gözlüğü ve lens. Dünyaca ünlü markalar arasından size yakışanı birlikte seçiyoruz.",
    'cta.whatsappHero': "WhatsApp'tan yazın",
    'cta.callUs': 'Arayın',
    'intro.title': 'Çerçevenizi acele etmeden, birlikte seçiyoruz',
    'visit.title': 'Mağazaya uğrayın',
    'visit.desc': "Adalet Mahallesi'ndeyiz. Gelmeden önce WhatsApp'tan yazabilir, yol tarifini tek dokunuşla açabilirsiniz.",
    'visit.sundayClosed': 'Pazar kapalı',
    'footer.signoff': 'Gözleriniz bizim için değerli.',
    'hero.tagline': 'Gözlüğün Sanatı, SAN Optik\'te Başlar',
    'quick.hours': 'Çalışma Saatleri',
    'quick.location': 'Konum',
    'quick.phone': 'Telefon',
    'campaign.title': 'Yaz Koleksiyonu 2026',
    'campaign.desc': 'Seçili güneş gözlüğü modellerinde özel fırsatlar. Mağazamızı ziyaret edin!',
    'campaign.cta': 'Kampanyayı İncele',
    'appointment.title': 'Randevu İsteyin',
    'appointment.name': 'Ad Soyad',
    'appointment.phone': 'Telefon',
    'appointment.date': 'Tercih Edilen Tarih',
    'appointment.time': 'Tercih Edilen Saat',
    'appointment.service': 'Hizmet',
    'appointment.note': 'Not (isteğe bağlı)',
    'appointment.success': 'WhatsApp açıldı. Mesajı göndermeniz yeterli; uygun saati size yazarak onaylayacağız.',
    'appointment.hint': 'Gönderdiğinizde WhatsApp hazır bir mesajla açılır. Randevu, biz size yazıp onayladığımızda kesinleşir.',
    'appointment.hours': 'Pazartesi–Cumartesi, 09:00–19:00 arası 30 dakikalık aralıklar. Pazar kapalıyız.',
    'appointment.closedDay': 'Pazar günleri kapalıyız. Lütfen başka bir gün seçin.',
    'appointment.pastTime': 'Bu saat geçti. Lütfen daha ileri bir saat seçin.',
    'appointment.submit': "WhatsApp'ta randevu iste",
    'appointment.notOpened': 'WhatsApp açılmadıysa:',
    'appointment.openWhatsapp': "mesajı WhatsApp'ta açın",
    'footer.privacy': 'Gizlilik Politikası',
    'footer.rights': 'Tüm hakları saklıdır.',
    'footer.contactUs': 'Bizimle İletişime Geçin',
    'breadcrumb.home': 'Ana Sayfa',
    'lang.switch': 'EN',
    'lang.switchLabel': 'Switch to English',
    'stats.brands': 'Marka',
    'stats.experience': 'Yıl Tecrübe',
    'stats.customers': 'Mutlu Müşteri',
    'store.visit': 'Mağazamızı Ziyaret Edin',
    'store.desc': 'Mağazamızda bulabileceğiniz markaların sezon kampanyalarından seçmeler. Modelleri yerinde denemek için uğrayın.',
    'privacy.title': 'Gizlilik Politikası',
  },
  en: {
    'nav.home': 'Home',
    'nav.services': 'Services',
    'nav.brands': 'Brands',
    'nav.quiz': 'Frame Quiz',
    'nav.store': 'Collections',
    'nav.about': 'About',
    'nav.blog': 'Blog',
    'nav.faq': 'FAQ',
    'nav.contact': 'Contact',
    'nav.appointment': 'Request a Time',
    'cta.explore': 'Explore SAN Optik',
    'cta.appointment': 'Request a Time',
    'cta.whatsapp': 'Message Us',
    'cta.call': 'Call',
    'cta.directions': 'Directions',
    'cta.details': 'About us',
    'cta.serviceDetails': 'Details',
    'cta.allBrands': 'All Brands',
    'cta.allServices': 'All Services',
    'cta.readMore': 'Read the article',
    'cta.allPosts': 'All articles',
    'cta.allCollections': 'All collections',
    'cta.requestOnWhatsapp': 'Request a time on WhatsApp',
    'cta.allQuestions': 'All questions',
    'cta.send': 'Send',
    'cta.googleReviews': 'Read our reviews on Google',
    'section.services': 'Our Services',
    'section.brands': 'Our Brands',
    'section.featuredBrands': 'Featured Brands',
    'section.howItWorks': 'What to expect at the shop',
    'section.reviews': 'Customer Reviews',
    'section.googleReviews': 'What our customers say',
    'reviews.viaGoogle': 'Reviews from customers who visited the shop are on our Google Maps listing. Read them there, unfiltered.',
    'section.faq': 'Frequently Asked Questions',
    'section.gallery': 'Collections',
    'section.campaign': 'Campaigns',
    'section.blog': 'Eye Health Blog',
    'section.about': 'About Us',
    'section.contact': 'Contact',
    'hero.subtitle': 'Glasses, sunglasses and lenses in Bayraklı. We help you choose the right frame from world-famous brands.',
    'cta.whatsappHero': 'Message us on WhatsApp',
    'cta.callUs': 'Call us',
    'intro.title': 'We choose your frame together, without rushing',
    'visit.title': 'Visit the shop',
    'visit.desc': 'We are in Adalet, Bayraklı. Message us on WhatsApp before you come, or open directions with one tap.',
    'visit.sundayClosed': 'Closed on Sundays',
    'footer.signoff': 'Your eyes matter to us.',
    'hero.tagline': 'The Art of Eyewear Begins at SAN Optik',
    'quick.hours': 'Opening Hours',
    'quick.location': 'Location',
    'quick.phone': 'Phone',
    'campaign.title': 'Summer Collection 2026',
    'campaign.desc': 'Special offers on selected sunglasses. Visit our store!',
    'campaign.cta': 'View Campaign',
    'appointment.title': 'Request a Time',
    'appointment.name': 'Full Name',
    'appointment.phone': 'Phone',
    'appointment.date': 'Preferred Date',
    'appointment.time': 'Preferred Time',
    'appointment.service': 'Service',
    'appointment.note': 'Note (optional)',
    'appointment.success': 'WhatsApp is open. Just send the message; we will reply to confirm a time.',
    'appointment.hint': 'Sending opens WhatsApp with a ready message. Your appointment is set once we reply to confirm.',
    'appointment.hours': 'Monday–Saturday, 30-minute slots from 09:00 to 19:00. Closed on Sundays.',
    'appointment.closedDay': 'We are closed on Sundays. Please pick another day.',
    'appointment.pastTime': 'That time has passed. Please pick a later time.',
    'appointment.submit': 'Request on WhatsApp',
    'appointment.notOpened': 'If WhatsApp did not open:',
    'appointment.openWhatsapp': 'open the message in WhatsApp',
    'footer.privacy': 'Privacy Policy',
    'footer.rights': 'All rights reserved.',
    'footer.contactUs': 'Contact Us',
    'breadcrumb.home': 'Home',
    'lang.switch': 'TR',
    'lang.switchLabel': 'Türkçeye geç',
    'stats.brands': 'Brands',
    'stats.experience': 'Years Experience',
    'stats.customers': 'Happy Customers',
    'store.visit': 'Visit Our Store',
    'store.desc': 'Highlights from the season campaigns of brands we carry. Come in to try the frames on.',
    'privacy.title': 'Privacy Policy',
  },
};

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState(readStoredLang);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* storage unavailable: choice lasts for this visit only */
    }
  }, [lang]);

  const t = useCallback(
    (key) => translations[lang][key] || key,
    [lang]
  );

  const toggleLang = useCallback(() => {
    setLang((prev) => (prev === 'tr' ? 'en' : 'tr'));
  }, []);

  const isEn = lang === 'en';

  return (
    <LanguageContext.Provider value={{ lang, t, toggleLang, isEn }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
};
