import React, { useState } from 'react';
import animationVideo4 from '../assets/animations/animation-4.mp4';
import heroPoster from '../assets/hero-poster.webp';
import { Heart, Award, Users, ThumbsUp } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { usePageTitle } from '../hooks/usePageTitle';
import PageHero from '../components/PageHero';
import Breadcrumb from '../components/Breadcrumb';
import HowItWorks from '../components/HowItWorks';
import ContactStrip from '../components/ContactStrip';

const AboutPage = () => {
  const { t, isEn } = useLanguage();
  const [reducedMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  usePageTitle(
    isEn ? 'About Us' : 'Hakkımızda',
    isEn ? 'About SAN Optik - a neighbourhood optician in Bayraklı, Izmir.' : 'SAN Optik hakkında - Bayraklı\'da birebir ilgiyle gözlük seçimi.'
  );

  const values = [
    { icon: Heart, title: isEn ? 'Your health matters' : 'Sağlığınız önemli', desc: isEn ? 'We take our work seriously and care about your health.' : 'Yaptığımız işin ciddiyetinin farkındayız. Sağlığınızı düşünüyoruz.' },
    { icon: Award, title: isEn ? 'Original products' : 'Orijinal ürün', desc: isEn ? 'We work with world-famous brands. No counterfeit products.' : 'Dünyaca ünlü markalarla çalışıyoruz. Orijinal olmayan ürün satmıyoruz.' },
    { icon: Users, title: isEn ? 'One-to-one attention' : 'Birebir ilgi', desc: isEn ? 'We look after each customer personally and never rush you while you choose.' : 'Her müşterimizle tek tek ilgileniyor, seçim yaparken sizi acele ettirmiyoruz.' },
    { icon: ThumbsUp, title: isEn ? 'Look good' : 'İyi görün', desc: isEn ? 'Quality at fair prices. Look good and see well!' : 'Kaliteye uygun fiyatlarla sahip olun. Hem iyi görünün hem de iyi görün!' },
  ];

  return (
    <>
      <Breadcrumb items={[{ label: t('nav.about') }]} />
      <PageHero title={t('section.about')} subtitle={t('intro.title')} />

      <section className="bg-lining-soft py-16 lg:py-24">
        <div className="max-w-case mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <div className="space-y-6 text-xl lg:text-[1.375rem] leading-relaxed text-ink max-w-[46ch]">
              <p>
                {isEn
                  ? 'SAN Optik is a neighbourhood optician in Adalet, Bayraklı. We help you choose glasses without rushing and one to one: we try frames on with you and talk through your prescription and daily routine.'
                  : 'SAN Optik, Bayraklı Adalet Mahallesi\'nde bir mahalle optiğidir. Gözlük seçerken sizinle birebir ve acele etmeden ilgileniyoruz: çerçeveleri birlikte deniyor, numaranızı ve günlük kullanımınızı konuşuyoruz.'}
              </p>
              <p>
                {isEn
                  ? 'Our shelves hold a wide selection, from world-famous names to local brands, and every product we sell is original. We fit your glasses to your face at pickup, and you can drop by for adjustments any time.'
                  : 'Raflarımızda dünyaca ünlü markalardan yerli markalara geniş bir seçki var ve sattığımız her ürün orijinaldir. Gözlüğünüzü teslim ederken yüzünüze göre ayarlıyoruz; ayar için her zaman uğrayabilirsiniz.'}
              </p>
            </div>

            <ul className="mt-14 grid sm:grid-cols-2 gap-x-10 border-t-[1.5px] border-dashed border-shell/25">
              {values.map(({ icon: Icon, title, desc }) => (
                <li key={title} className="flex gap-4 py-6 border-b-[1.5px] border-dashed border-shell/25">
                  <Icon className="w-6 h-6 mt-0.5 shrink-0 text-shell" aria-hidden="true" />
                  <div>
                    <h2 className="stamp text-[1.0625rem] text-shell">{title}</h2>
                    <p className="mt-1.5 text-ink-soft">{desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="cavity aspect-[3/4] max-w-md mx-auto">
              {reducedMotion ? (
                <img src={heroPoster} alt="" className="absolute inset-0 w-full h-full object-cover" />
              ) : (
                <video autoPlay loop muted playsInline poster={heroPoster} className="absolute inset-0 w-full h-full object-cover scale-[1.4]" aria-hidden="true">
                  <source src={animationVideo4} type="video/mp4" />
                </video>
              )}
            </div>
          </div>
        </div>
      </section>

      <HowItWorks />
      <ContactStrip />
    </>
  );
};

export default AboutPage;
