import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { brands } from '../data/brands';

/**
 * The whole range, on one wall: every brand the shop carries as a white label tile.
 */
const BrandsGrid = ({ showTitle = true }) => {
  const { t, isEn } = useLanguage();

  return (
    <section className={showTitle ? 'bg-lining-soft py-20 lg:py-28' : 'bg-lining-soft py-12 lg:py-16'} id="markalar" aria-labelledby={showTitle ? 'brands-title' : undefined}>
      <div className="max-w-case mx-auto px-4 sm:px-6 lg:px-10">
        {showTitle && (
          <div className="mb-10 lg:mb-12 grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-end">
            <h2 id="brands-title" className="stamp title text-shell lg:col-span-7">
              {t('section.brands')}
            </h2>
            <p className="lg:col-span-5 text-lg text-ink-soft">
              {isEn
                ? `${brands.length} brands, original products only. Come in and try the frames on.`
                : `${brands.length} marka, yalnızca orijinal ürün. Çerçeveleri mağazada deneyin.`}
            </p>
          </div>
        )}

        <ul className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-2 sm:gap-3">
          {brands.map((brand) => (
            <li key={brand.slug}>
              <Link
                to={`/markalar/${brand.slug}`}
                className="group flex flex-col h-full rounded-[14px] bg-white shadow-[0_1px_2px_rgba(15,59,44,0.08)] transition-shadow hover:shadow-[0_0_0_2px_#0F3B2C,0_10px_24px_-12px_rgba(15,59,44,0.35)]"
              >
                <span className="flex-1 flex items-center justify-center h-20 sm:h-24 px-3 overflow-hidden">
                  {brand.image ? (
                    <img
                      src={brand.image}
                      alt=""
                      className="max-w-[92%] max-h-full object-contain"
                      style={{ transform: `scale(${Math.min(brand.logoScale, 1.15)})` }}
                      loading="lazy"
                      decoding="async"
                    />
                  ) : null}
                </span>
                <span className="border-t border-dashed border-shell/20 px-2 py-1.5 text-center text-[0.8125rem] sm:text-[0.875rem] font-bold text-ink-soft group-hover:text-shell">
                  {brand.name}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default BrandsGrid;
