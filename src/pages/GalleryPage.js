import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { usePageTitle } from '../hooks/usePageTitle';
import PageHero from '../components/PageHero';
import Breadcrumb from '../components/Breadcrumb';
import GalleryGrid from '../components/GalleryGrid';
import ContactStrip from '../components/ContactStrip';

const GalleryPage = () => {
  const { t, isEn } = useLanguage();
  usePageTitle(
    isEn ? 'Collections' : 'Koleksiyonlar',
    isEn ? 'Season highlights from the brands at SAN Optik, Bayraklı.' : 'SAN Optik\'teki markaların sezon kampanyalarından seçmeler.'
  );

  return (
    <>
      <Breadcrumb items={[{ label: t('nav.store') }]} />
      <PageHero title={t('section.gallery')} subtitle={t('store.desc')} />
      <GalleryGrid showTitle={false} />
      <ContactStrip />
    </>
  );
};

export default GalleryPage;
