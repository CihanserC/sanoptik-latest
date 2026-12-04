import React, { useEffect, useRef, useState } from 'react';
import { MapPin, Phone, Navigation } from 'lucide-react';
import animationVideo3 from '../assets/animations/animation-3.mp4';
import heroPoster from '../assets/hero-poster.webp';
import logo from '../assets/logo.webp';
import { useLanguage } from '../context/LanguageContext';
import { usePageTitle } from '../hooks/usePageTitle';
import QuickAppointment from '../components/QuickAppointment';
import HowItWorks from '../components/HowItWorks';
import FrameQuizTeaser from '../components/FrameQuizTeaser';
import ServicesGrid from '../components/ServicesGrid';
import BrandsGrid from '../components/BrandsGrid';
import VisitUs from '../components/VisitUs';
import GalleryGrid from '../components/GalleryGrid';
import GoogleReviews from '../components/GoogleReviews';
import FAQ from '../components/FAQ';
import BlogPreview from '../components/BlogPreview';
import { SITE } from '../data/site';
import { useOpenStatus } from '../utils/openStatus';

const usePrefersReducedMotion = () => {
  const [reduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  return reduced;
};

/** The case lid that hinges open over the cavity once, on first load. */
const LidFlap = ({ onDone }) => (
  <div
    className="lid-flap absolute inset-0 z-[3] rounded-[inherit] shell stitch flex flex-col items-center justify-center gap-4"
    onAnimationEnd={onDone}
    aria-hidden="true"
  >
    <img src={logo} alt="" className="w-20 h-20 object-contain opacity-30 mix-blend-luminosity" />
    <span className="stamp deboss text-[2.25rem] sm:text-[2.75rem]">SAN OPTİK</span>
  </div>
);

const HomePage = () => {
  const videoRef = useRef(null);
  const { t, isEn } = useLanguage();
  const openStatus = useOpenStatus(isEn);
  const reducedMotion = usePrefersReducedMotion();
  const [lidOpen, setLidOpen] = useState(reducedMotion);

  usePageTitle(
    null,
    isEn
      ? 'SAN Optik - Eyewear store in Bayraklı, Izmir. World-famous brands, one-to-one attention.'
      : 'SAN Optik - İzmir Bayraklı gözlük ve lens mağazası. Dünyaca ünlü markalar, birebir ilgi.'
  );

  useEffect(() => {
    if (videoRef.current && !reducedMotion) videoRef.current.playbackRate = 0.6;
  }, [reducedMotion]);

  return (
    <>
      {/* The opened case: copy and the appointment card on the lining, the video in the cavity. */}
      <section className="lining" aria-labelledby="home-title">
        <div className="max-w-case mx-auto px-4 sm:px-6 lg:px-10 pt-6 sm:pt-10 lg:pt-12 pb-14 lg:pb-16 grid grid-cols-1 gap-y-7 gap-x-12 lg:grid-cols-12">
          <div className="order-1 lg:order-none lg:col-span-6 lg:row-start-1 lg:pt-4">
            <h1 id="home-title" className="stamp display text-shell">
              {t('intro.title')}
            </h1>
            <p className="mt-4 sm:mt-5 text-lg sm:text-xl text-ink-soft max-w-[46ch]">{t('hero.subtitle')}</p>
            <p className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[1rem]">
              <span className="inline-flex items-center gap-2 font-bold text-ink">
                <span
                  className={`w-2.5 h-2.5 rounded-full ${openStatus.open ? 'bg-leaf shadow-[0_0_0_3px_rgba(30,107,74,0.2)]' : 'border-2 border-ink-soft'}`}
                  aria-hidden="true"
                />
                {openStatus.label}
              </span>
              <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-ink-soft hover:text-shell hover:underline">
                <MapPin className="w-4 h-4" aria-hidden="true" />
                {isEn ? SITE.addressShortEn : SITE.addressShort}
              </a>
            </p>
          </div>

          <div className="order-3 lg:order-none lg:col-start-7 lg:col-span-6 lg:row-start-1 lg:row-span-2 relative">
            <div className="absolute left-1/2 lg:left-[59%] -translate-x-1/2 -top-1.5 z-[4] flex gap-16 sm:gap-24" aria-hidden="true">
              <span className="rivet" />
              <span className="rivet" />
            </div>
            <div className="cavity rounded-[1.5rem] sm:rounded-[2rem] aspect-[2/1] sm:aspect-[16/9] lg:aspect-auto lg:h-full lg:min-h-[38rem] lg:max-h-[46rem] lg:w-[82%] lg:ml-auto">
              {reducedMotion ? (
                <img src={heroPoster} alt="" className="absolute inset-0 w-full h-full object-cover object-[72%_50%]" />
              ) : (
                <video
                  ref={videoRef}
                  autoPlay
                  loop
                  muted
                  playsInline
                  poster={heroPoster}
                  preload="auto"
                  className="cavity-media absolute inset-0 w-full h-full object-cover object-[72%_50%]"
                  aria-hidden="true"
                >
                  <source src={animationVideo3} type="video/mp4" />
                </video>
              )}
              {!lidOpen && <LidFlap onDone={() => setLidOpen(true)} />}
            </div>
          </div>

          <div className="order-2 lg:order-none lg:col-span-6 lg:row-start-2">
            <QuickAppointment />
            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-1">
              <a href={`tel:${SITE.phoneRaw}`} className="inline-flex items-center gap-2 min-h-[2.75rem] link">
                <Phone className="w-4 h-4" aria-hidden="true" />
                {isEn ? 'Or call' : 'Ya da arayın'} <span className="tnum">{SITE.phone}</span>
              </a>
              <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 min-h-[2.75rem] link">
                <Navigation className="w-4 h-4" aria-hidden="true" />
                {t('cta.directions')}
              </a>
            </div>
          </div>
        </div>
      </section>

      <HowItWorks />
      <FrameQuizTeaser />
      <ServicesGrid limit={6} />
      <BrandsGrid />
      <VisitUs />
      <GalleryGrid limit={4} />

      <section className="bg-lining-soft py-10" aria-label={t('section.googleReviews')}>
        <div className="max-w-case mx-auto px-4 sm:px-6 lg:px-10">
          <GoogleReviews />
        </div>
      </section>

      <section className="bg-lining-soft pb-20">
        <div className="max-w-case mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <FAQ limit={4} />
          </div>
          <div className="lg:col-span-5">
            <BlogPreview limit={3} />
          </div>
        </div>
      </section>
    </>
  );
};

export default HomePage;
