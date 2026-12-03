import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { brands, featuredBrandSlugs } from '../data/brands';
import SeeAllLink from './SeeAllLink';

const BrandsGrid = ({ featuredOnly = false, showTitle = true }) => {
  const { t } = useLanguage();

  const displayBrands = featuredOnly
    ? brands.filter((b) => featuredBrandSlugs.includes(b.slug))
    : brands;

  return (
    <section className={showTitle ? 'bg-emerald-800 py-16 px-4 sm:px-6 lg:px-20' : ''} id="markalar">
      {showTitle && (
        <h2 className="section-title text-center text-white mb-10">
          {featuredOnly ? t('section.featuredBrands') : t('section.brands')}
        </h2>
      )}

      <div className={`grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 ${featuredOnly ? 'lg:grid-cols-4' : 'lg:grid-cols-5'} gap-6`}>
        {displayBrands.map((brand) => (
          <Link
            key={brand.slug}
            to={`/markalar/${brand.slug}`}
            className="bg-white rounded-xl overflow-hidden flex flex-col h-44 ring-1 ring-black/5 transition-shadow hover:shadow-[0_8px_24px_rgba(0,0,0,0.25)] focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-emerald-800"
          >
            <div className="flex-1 flex items-center justify-center px-2 pt-2 pb-1 min-h-0 overflow-hidden">
              {brand.image ? (
                <img
                  src={brand.image}
                  alt={brand.name}
                  className="w-full h-full object-contain"
                  style={{ transform: `scale(${brand.logoScale})` }}
                  loading="lazy"
                />
              ) : (
                <span className="text-emerald-800 font-bold">{brand.name}</span>
              )}
            </div>
            <div className="bg-emerald-200 bg-opacity-90 py-2 px-3 flex-shrink-0">
              <span className="text-emerald-900 font-semibold text-sm block text-center">
                {brand.name}
              </span>
            </div>
          </Link>
        ))}
      </div>

      {featuredOnly && <SeeAllLink to="/markalar" tone="dark">{t('cta.allBrands')}</SeeAllLink>}
    </section>
  );
};

export default BrandsGrid;
