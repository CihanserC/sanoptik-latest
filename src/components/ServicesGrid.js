import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { services } from '../data/services';

/**
 * Services as the case's outer shell: one stitched panel, an index of pockets inside.
 */
const ServicesGrid = ({ limit, showTitle = true, detailed = false }) => {
  const { t, isEn } = useLanguage();
  const items = limit ? services.slice(0, limit) : services;

  return (
    <section className={showTitle ? 'bg-lining-soft px-3 sm:px-5 lg:px-6' : 'px-3 sm:px-5 lg:px-6 pt-10'} id="hizmetler" aria-labelledby={showTitle ? 'services-title' : undefined}>
      <div className="shell stitch rounded-[2rem] sm:rounded-[2.75rem] max-w-[90rem] mx-auto">
        <div className="relative z-10 max-w-case mx-auto px-5 sm:px-8 lg:px-12 py-14 lg:py-20">
          {showTitle && (
            <div className="flex flex-wrap items-end justify-between gap-6 mb-10 lg:mb-14">
              <h2 id="services-title" className="stamp title text-foil">
                {t('section.services')}
              </h2>
              {limit && (
                <Link to="/hizmetler" className="inline-flex items-center gap-2 min-h-[2.75rem] text-foil font-bold underline decoration-foil/40 hover:decoration-foil">
                  {t('cta.allServices')}
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              )}
            </div>
          )}
          <ul className="grid md:grid-cols-2 gap-x-14">
            {items.map((service, i) => {
              const Icon = service.icon;
              return (
                <li key={service.slug} className={`border-b-[1.5px] border-dashed border-foil/25 ${i === 0 ? 'border-t-[1.5px]' : ''} ${i === 1 ? 'md:border-t-[1.5px]' : ''}`}>
                  <Link
                    to={`/hizmetler/${service.slug}`}
                    className="group grid grid-cols-[auto_1fr_auto] gap-x-5 items-start py-6 lg:py-7"
                  >
                    <Icon className="w-7 h-7 mt-0.5 text-foil/70" aria-hidden="true" />
                    <span>
                      <span className="stamp block text-[1.1875rem] lg:text-[1.3125rem] text-foil group-hover:underline decoration-2 underline-offset-4">
                        {isEn ? service.titleEn : service.title}
                      </span>
                      <span className="block mt-2 text-foil/80">{isEn ? service.shortEn : service.short}</span>
                      {detailed && (
                        <span className="mt-4 flex flex-wrap gap-2">
                          {(isEn ? service.featuresEn : service.features).map((f) => (
                            <span key={f} className="text-[0.875rem] px-3 py-1 rounded-full border border-dashed border-foil/35 text-foil/90">
                              {f}
                            </span>
                          ))}
                        </span>
                      )}
                    </span>
                    <ArrowUpRight className="w-6 h-6 mt-0.5 text-foil/50 group-hover:text-foil transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default ServicesGrid;
