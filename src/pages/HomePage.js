import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Info, MapPin, Navigation } from 'lucide-react';
import { motion } from 'framer-motion';
import animationVideo2 from '../assets/animations/animation-2.mp4';
import animationVideo3 from '../assets/animations/animation-3.mp4';
import glassesImage from '../assets/Glasses2.png';
import { useLanguage } from '../context/LanguageContext';
import { usePageTitle } from '../hooks/usePageTitle';
import QuickInfoBar from '../components/QuickInfoBar';
import ServicesGrid from '../components/ServicesGrid';
import BrandsGrid from '../components/BrandsGrid';
import HowItWorks from '../components/HowItWorks';
import ReviewsSection from '../components/ReviewsSection';
import GalleryGrid from '../components/GalleryGrid';
import BlogPreview from '../components/BlogPreview';
import FAQ from '../components/FAQ';
import VisitUs from '../components/VisitUs';
import { WhatsAppIcon } from '../components/WhatsAppButton';
import { SITE } from '../data/site';
import { buildQuickWhatsAppUrl } from '../utils/whatsapp';
import { useOpenStatus } from '../utils/openStatus';

const HomePage = () => {
  const videoRef = useRef(null);
  const { t, isEn } = useLanguage();
  const openStatus = useOpenStatus(isEn);
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  usePageTitle(
    null,
    isEn
      ? 'SAN Optik - Eyewear store in Bayraklı, Izmir. World-famous brands, expert team.'
      : 'SAN Optik - İzmir Bayraklı gözlük ve lens mağazası. Dünyaca ünlü markalar, uzman ekip.'
  );

  useEffect(() => {
    if (videoRef.current && !prefersReducedMotion) {
      videoRef.current.playbackRate = 0.5;
    }
  }, [prefersReducedMotion]);

  return (
    <>
      {/* Hero: brand line, what + where, and the two actions a neighbour needs */}
      <section className="relative w-full h-[78svh] min-h-[34rem] overflow-hidden bg-emerald-950">
        {!prefersReducedMotion ? (
          <video
            ref={videoRef}
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover z-0"
            aria-hidden="true"
          >
            <source src={animationVideo3} type="video/mp4" />
          </video>
        ) : (
          <img src={glassesImage} alt="" className="absolute inset-0 w-full h-full object-cover z-0" aria-hidden="true" />
        )}
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-emerald-950/90 via-emerald-950/45 to-emerald-950/25" />
        <div className="relative z-20 h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-end pb-12 sm:pb-16 text-white">
          <motion.h1
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.08] tracking-[-0.02em] text-balance"
          >
            {t('hero.tagline')}
          </motion.h1>
          <p className="mt-5 max-w-[34rem] text-lg sm:text-xl leading-relaxed text-white/90">
            {t('hero.subtitle')}
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <a
              href={buildQuickWhatsAppUrl(isEn)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 min-h-[3.25rem] px-7 rounded-full bg-white text-emerald-950 text-base font-semibold hover:bg-emerald-50 transition-colors"
            >
              <WhatsAppIcon className="w-5 h-5 text-[#1DA851]" />
              {t('cta.whatsappHero')}
            </a>
            <a
              href={SITE.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 min-h-[3.25rem] px-7 rounded-full border border-white/60 text-white text-base font-semibold hover:bg-white/10 transition-colors"
            >
              <Navigation className="w-5 h-5" aria-hidden="true" />
              {t('cta.directions')}
            </a>
          </div>

          <p className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm sm:text-base text-white/85">
            <span className="inline-flex items-center gap-2">
              <MapPin className="w-4 h-4" aria-hidden="true" />
              {isEn ? SITE.addressShortEn : SITE.addressShort}
            </span>
            <span className="inline-flex items-center gap-2">
              <span
                className={`w-2 h-2 rounded-full ${openStatus.open ? 'bg-emerald-300' : 'bg-amber-300'}`}
                aria-hidden="true"
              />
              {openStatus.label}
            </span>
          </p>
        </div>
      </section>

      <QuickInfoBar />

      {/* Intro */}
      <section className="relative min-h-[60vh] bg-white">
        <div className="absolute inset-0 z-0">
          <img src={glassesImage} alt="Gözlük koleksiyonu" className="w-full h-full object-cover" loading="lazy" />
          <div className="absolute inset-0 bg-black/30" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-3xl text-white">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
              {t('intro.title')}
            </h2>
            <p className="text-lg leading-relaxed mb-6 max-w-[65ch]">
              {isEn
                ? 'SAN Optik combines quality eyewear with style, offering a perfect shopping experience. With modern technology and our expert team, we help you make the right choice for your eye health.'
                : 'San optik, kaliteli gözlükleri şıklıkla buluştururken her müşterisine mükemmel bir alışveriş deneyimi sunmayı amaçlar. Modern teknolojilerle donatılmış mağazamızda uzman ekibimiz eşliğinde en doğru seçimi yapmanıza yardımcı oluyoruz.'}
            </p>
            <Link to="/hakkimizda" className="inline-flex items-center gap-2 text-emerald-300 font-semibold hover:text-white transition-colors">
              <Info className="w-4 h-4" />
              {t('cta.details')}
            </Link>
          </div>
        </div>
      </section>

      {!prefersReducedMotion && (
        <section className="relative bg-white w-full" aria-hidden="true">
          <video autoPlay loop muted playsInline className="w-full h-auto object-contain">
            <source src={animationVideo2} type="video/mp4" />
          </video>
        </section>
      )}

      <ServicesGrid limit={6} />
      <div className="bg-emerald-500 py-12 px-4 sm:px-6 lg:px-20">
        <BrandsGrid featuredOnly showTitle />
      </div>
      <VisitUs />
      <HowItWorks />
      <ReviewsSection />
      <GalleryGrid limit={4} />
      <BlogPreview limit={3} />
      <FAQ limit={4} />
    </>
  );
};

export default HomePage;
