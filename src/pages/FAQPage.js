import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { usePageTitle } from '../hooks/usePageTitle';
import PageHero from '../components/PageHero';
import Breadcrumb from '../components/Breadcrumb';
import FAQ from '../components/FAQ';
import ContactStrip from '../components/ContactStrip';

const FAQPage = () => {
  const { t, isEn } = useLanguage();
  usePageTitle(
    isEn ? 'FAQ' : 'Sık Sorulan Sorular',
    isEn ? 'Frequently asked questions about SAN Optik services.' : 'SAN Optik hizmetleri hakkında sık sorulan sorular.'
  );

  return (
    <>
      <Breadcrumb items={[{ label: t('nav.faq') }]} />
      <PageHero title={t('section.faq')} />
      <section className="bg-lining-soft py-14 lg:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <FAQ showTitle={false} />
        </div>
      </section>
      <ContactStrip />
    </>
  );
};

export default FAQPage;
