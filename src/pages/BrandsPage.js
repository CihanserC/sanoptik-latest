import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { usePageTitle } from '../hooks/usePageTitle';
import PageHero from '../components/PageHero';
import Breadcrumb from '../components/Breadcrumb';
import BrandsGrid from '../components/BrandsGrid';
import ContactStrip from '../components/ContactStrip';
import animationVideo1 from '../assets/animations/animation-1.mp4';
import { brands } from '../data/brands';

const BrandsPage = () => {
  const { t, isEn } = useLanguage();
  const [reducedMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  usePageTitle(
    isEn ? 'Brands' : 'Markalar',
    isEn ? `${brands.length} eyewear brands at SAN Optik, Izmir.` : `SAN Optik'te ${brands.length} gözlük markası.`
  );

  return (
    <>
      <Breadcrumb items={[{ label: t('nav.brands') }]} />
      <PageHero
        title={t('section.brands')}
        subtitle={isEn ? `${brands.length} brands. Original products from world-renowned names.` : `${brands.length} marka. Dünyaca ünlü markaların orijinal ürünleri.`}
      />
      <BrandsGrid showTitle={false} />
      {!reducedMotion && (
        <div className="bg-lining-soft pb-16" aria-hidden="true">
          <div className="max-w-case mx-auto px-4 sm:px-6 lg:px-10">
            <div className="cavity aspect-[21/9]">
              <video autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover">
                <source src={animationVideo1} type="video/mp4" />
              </video>
            </div>
          </div>
        </div>
      )}
      <ContactStrip />
    </>
  );
};

export default BrandsPage;
