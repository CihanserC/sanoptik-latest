import React from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { usePageTitle } from '../hooks/usePageTitle';
import { getBrandBySlug, brands, originLabel } from '../data/brands';
import Breadcrumb from '../components/Breadcrumb';
import PageHero from '../components/PageHero';
import ContactStrip from '../components/ContactStrip';

const collectionLabels = {
  optik: { tr: 'Optik Gözlük', en: 'Optical' },
  gunes: { tr: 'Güneş Gözlüğü', en: 'Sunglasses' },
  klasik: { tr: 'Klasik', en: 'Classic' },
  cocuk: { tr: 'Çocuk', en: 'Kids' },
  spor: { tr: 'Spor', en: 'Sport' },
};

const CATEGORY_LABELS = {
  tr: { luxury: 'Lüks', premium: 'Premium', fashion: 'Moda', sport: 'Spor', everyday: 'Günlük', kids: 'Çocuk' },
  en: { luxury: 'Luxury', premium: 'Premium', fashion: 'Fashion', sport: 'Sport', everyday: 'Everyday', kids: 'Kids' },
};

const BrandDetailPage = () => {
  const { slug } = useParams();
  const brand = getBrandBySlug(slug);
  const { t, isEn } = useLanguage();

  usePageTitle(brand?.name ?? null, brand ? (isEn ? brand.descriptionEn : brand.description) : null);

  if (!brand) return <Navigate to="/markalar" replace />;

  const lang = isEn ? 'en' : 'tr';
  const sameCategory = brands.filter((b) => b.category === brand.category && b.slug !== brand.slug).slice(0, 6);

  return (
    <>
      <Breadcrumb items={[{ label: t('nav.brands'), href: '/markalar' }, { label: brand.name }]} />
      <PageHero title={brand.name} subtitle={isEn ? brand.descriptionEn : brand.description} />

      <section className="bg-lining-soft py-16 lg:py-20">
        <div className="max-w-case mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {brand.image && (
            <div className="lg:col-span-5 rounded-[2rem] bg-white h-64 lg:h-80 flex items-center justify-center p-10 shadow-[0_1px_2px_rgba(15,59,44,0.08),0_18px_40px_-24px_rgba(15,59,44,0.4)] overflow-hidden">
              <img src={brand.image} alt={`${brand.name} logo`} className="max-w-full max-h-full object-contain" style={{ transform: `scale(${brand.logoScale})` }} />
            </div>
          )}
          <div className="lg:col-span-7">
            <dl className="grid grid-cols-2 border-t-[1.5px] border-dashed border-shell/25">
              {brand.origin && (
                <div className="py-4 border-b-[1.5px] border-dashed border-shell/25">
                  <dt className="stamp-sm text-[0.75rem] text-ink-soft">{isEn ? 'Origin' : 'Köken'}</dt>
                  <dd className="mt-1 text-xl font-bold">{originLabel(brand.origin, isEn)}</dd>
                </div>
              )}
              <div className={`py-4 border-b-[1.5px] border-dashed border-shell/25 ${brand.origin ? '' : 'col-span-2'}`}>
                <dt className="stamp-sm text-[0.75rem] text-ink-soft">{isEn ? 'Category' : 'Kategori'}</dt>
                <dd className="mt-1 text-xl font-bold">{CATEGORY_LABELS[lang][brand.category] || brand.category}</dd>
              </div>
              <div className="col-span-2 py-4 border-b-[1.5px] border-dashed border-shell/25">
                <dt className="stamp-sm text-[0.75rem] text-ink-soft">{isEn ? 'Collections' : 'Koleksiyonlar'}</dt>
                <dd className="mt-3 flex flex-wrap gap-2">
                  {brand.collections.map((col) => (
                    <span key={col} className="px-3.5 py-1.5 rounded-full bg-shell text-foil font-bold text-[0.9375rem]">
                      {collectionLabels[col]?.[lang] || col}
                    </span>
                  ))}
                </dd>
              </div>
            </dl>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/randevu" className="btn btn-shell">
                {isEn ? `Try ${brand.name} in the shop` : `${brand.name} mağazada deneyin`}
              </Link>
              <Link to="/markalar" className="btn btn-line text-shell">
                <ArrowLeft className="w-5 h-5" aria-hidden="true" />
                {t('cta.allBrands')}
              </Link>
            </div>
          </div>
        </div>

        {sameCategory.length > 0 && (
          <nav className="max-w-case mx-auto px-4 sm:px-6 lg:px-10 mt-16" aria-label={isEn ? 'Similar brands' : 'Benzer markalar'}>
            <h2 className="stamp-sm text-[0.8125rem] text-ink-soft mb-3">{isEn ? 'Also in the shop' : 'Mağazada ayrıca'}</h2>
            <ul className="flex flex-wrap gap-2">
              {sameCategory.map((b) => (
                <li key={b.slug}>
                  <Link to={`/markalar/${b.slug}`} className="inline-flex items-center min-h-[2.75rem] px-4 rounded-full border-[1.5px] border-shell/25 text-shell font-bold hover:border-shell hover:bg-lining">
                    {b.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </section>
      <ContactStrip />
    </>
  );
};

export default BrandDetailPage;
